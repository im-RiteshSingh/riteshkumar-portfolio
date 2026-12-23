import {
  FALLBACK_GITHUB_REPOS,
  FALLBACK_GITHUB_USER,
  FEATURED_PROJECTS,
  GITHUB_USERNAME,
  HIDDEN_DEMO_REPOS,
} from '../data/profile';
import type {
  GitHubRateLimit,
  GitHubRepo,
  GitHubUser,
  PortfolioGitHubState,
  ReadmeResult,
} from '../types/github';

const CACHE_KEY_PORTFOLIO = `rk_gh_portfolio_v1_${GITHUB_USERNAME}`;
const CACHE_KEY_README_PREFIX = `rk_gh_readme_v1_${GITHUB_USERNAME}_`;
const CACHE_KEY_LANGS_PREFIX = `rk_gh_langs_v1_${GITHUB_USERNAME}_`;
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const README_TTL_MS = 60 * 60 * 1000; // 60 minutes

interface CacheEntry<T> {
  timestamp: number;
  data: T;
}

function readCache<T>(key: string, ttlMs: number): { value: T; fresh: boolean; timestamp: number } | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry<T>;
    if (!parsed || typeof parsed.timestamp !== 'number' || !parsed.data) return null;
    const age = Date.now() - parsed.timestamp;
    return { value: parsed.data, fresh: age < ttlMs, timestamp: parsed.timestamp };
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, data: T): void {
  try {
    const payload: CacheEntry<T> = { timestamp: Date.now(), data };
    window.localStorage.setItem(key, JSON.stringify(payload));
  } catch {
    // Storage quota or privacy mode — ignore silently.
  }
}

function parseRateLimit(headers: Headers): GitHubRateLimit {
  const remaining = headers.get('x-ratelimit-remaining');
  const limit = headers.get('x-ratelimit-limit');
  const reset = headers.get('x-ratelimit-reset');
  return {
    remaining: remaining !== null ? Number.parseInt(remaining, 10) : null,
    limit: limit !== null ? Number.parseInt(limit, 10) : null,
    resetAt: reset !== null ? Number.parseInt(reset, 10) * 1000 : null,
  };
}

function decodeBase64Utf8(base64: string): string {
  const cleaned = base64.replace(/\s/g, '');
  const binary = window.atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8').decode(bytes);
}

function sanitizeRepos(repos: GitHubRepo[]): GitHubRepo[] {
  return repos.map((repo) =>
    HIDDEN_DEMO_REPOS.has(repo.name.toLowerCase()) ? { ...repo, homepage: null } : repo,
  );
}

export async function fetchGitHubPortfolio(options?: {
  forceRefresh?: boolean;
}): Promise<PortfolioGitHubState> {
  const forceRefresh = options?.forceRefresh === true;
  const cached = readCache<{ user: GitHubUser; repos: GitHubRepo[]; rateLimit: GitHubRateLimit }>(
    CACHE_KEY_PORTFOLIO,
    CACHE_TTL_MS,
  );

  if (cached && cached.fresh && !forceRefresh) {
    return {
      user: cached.value.user,
      repos: sanitizeRepos(cached.value.repos),
      source: 'cached',
      lastSyncedAt: cached.timestamp,
      rateLimit: cached.value.rateLimit,
      warning: null,
    };
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers: { Accept: 'application/vnd.github+json' },
      }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, {
        headers: { Accept: 'application/vnd.github+json' },
      }),
    ]);

    const rateLimit = parseRateLimit(reposRes.headers);

    if (userRes.status === 403 || reposRes.status === 403 || userRes.status === 429 || reposRes.status === 429) {
      const resetNote = rateLimit.resetAt
        ? ` Resets around ${new Date(rateLimit.resetAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`
        : '';
      if (cached) {
        return {
          user: cached.value.user,
          repos: sanitizeRepos(cached.value.repos),
          source: 'cached',
          lastSyncedAt: cached.timestamp,
          rateLimit,
          warning: `GitHub API rate limit reached. Showing cached public data.${resetNote}`,
        };
      }
      return {
        user: FALLBACK_GITHUB_USER,
        repos: sanitizeRepos(FALLBACK_GITHUB_REPOS),
        source: 'fallback',
        lastSyncedAt: null,
        rateLimit,
        warning: `GitHub API rate limit reached. Showing verified local repository metadata.${resetNote}`,
      };
    }

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API returned status ${userRes.status}/${reposRes.status}`);
    }

    const user = (await userRes.json()) as GitHubUser;
    const rawRepos = (await reposRes.json()) as GitHubRepo[];

    if (!Array.isArray(rawRepos)) {
      throw new Error('Unexpected repository payload from GitHub API');
    }

    const repos = sanitizeRepos(rawRepos);
    writeCache(CACHE_KEY_PORTFOLIO, { user, repos, rateLimit });

    return {
      user,
      repos,
      source: 'live',
      lastSyncedAt: Date.now(),
      rateLimit,
      warning: null,
    };
  } catch {
    if (cached) {
      return {
        user: cached.value.user,
        repos: sanitizeRepos(cached.value.repos),
        source: 'cached',
        lastSyncedAt: cached.timestamp,
        rateLimit: cached.value.rateLimit,
        warning: 'Could not reach GitHub right now. Displaying previously cached data.',
      };
    }
    return {
      user: FALLBACK_GITHUB_USER,
      repos: sanitizeRepos(FALLBACK_GITHUB_REPOS),
      source: 'fallback',
      lastSyncedAt: null,
      rateLimit: { remaining: null, limit: null, resetAt: null },
      warning: 'Could not reach GitHub right now. Displaying verified local repository snapshot.',
    };
  }
}

export async function fetchRepoReadme(repoName: string): Promise<ReadmeResult> {
  const cacheKey = `${CACHE_KEY_README_PREFIX}${repoName}`;
  const cached = readCache<string>(cacheKey, README_TTL_MS);

  if (cached && cached.fresh) {
    return { content: cached.value, source: 'cached' };
  }

  const featuredFallback = FEATURED_PROJECTS.find((p) => p.repoName === repoName)?.fallbackReadme;

  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${repoName}/readme`, {
      headers: { Accept: 'application/vnd.github+json' },
    });

    if (res.status === 404) {
      if (featuredFallback) {
        return { content: featuredFallback, source: 'fallback' };
      }
      return { content: null, source: 'unavailable', error: 'No README file found in this repository.' };
    }

    if (res.status === 403 || res.status === 429) {
      if (cached) return { content: cached.value, source: 'cached' };
      if (featuredFallback) {
        return { content: featuredFallback, source: 'fallback' };
      }
      return {
        content: null,
        source: 'unavailable',
        error: 'GitHub API rate limit reached while loading README.',
      };
    }

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const payload = (await res.json()) as { content?: string; encoding?: string };
    if (!payload.content) {
      return { content: featuredFallback ?? null, source: featuredFallback ? 'fallback' : 'unavailable' };
    }

    const decoded = payload.encoding === 'base64' ? decodeBase64Utf8(payload.content) : payload.content;
    writeCache(cacheKey, decoded);
    return { content: decoded, source: 'live' };
  } catch {
    if (cached) return { content: cached.value, source: 'cached' };
    if (featuredFallback) return { content: featuredFallback, source: 'fallback' };
    return { content: null, source: 'unavailable', error: 'Unable to fetch README from GitHub.' };
  }
}

export async function fetchRepoLanguages(repoName: string): Promise<Record<string, number>> {
  const cacheKey = `${CACHE_KEY_LANGS_PREFIX}${repoName}`;
  const cached = readCache<Record<string, number>>(cacheKey, README_TTL_MS);
  if (cached && cached.fresh) {
    return cached.value;
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${repoName}/languages`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) {
      return cached ? cached.value : {};
    }
    const data = (await res.json()) as Record<string, number>;
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      writeCache(cacheKey, data);
      return data;
    }
    return {};
  } catch {
    return cached ? cached.value : {};
  }
}

export function formatRepoName(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

export function formatRepoSize(kb: number): string {
  if (!Number.isFinite(kb) || kb <= 0) return '—';
  if (kb >= 1024) {
    return `${(kb / 1024).toFixed(1)} MB`;
  }
  return `${kb} KB`;
}
