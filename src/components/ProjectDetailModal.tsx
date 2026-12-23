import {
  Code2,
  ExternalLink,
  FileText,
  GitFork,
  HeartPulse,
  Star,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { HIDDEN_DEMO_REPOS } from '../data/profile';
import {
  fetchRepoLanguages,
  fetchRepoReadme,
  formatRelativeDate,
  formatRepoName,
  formatRepoSize,
} from '../services/github';
import type { FeaturedProjectMeta, GitHubRepo, ReadmeResult } from '../types/github';
import { SafeMarkdown } from './SafeMarkdown';

interface ProjectDetailModalProps {
  meta: FeaturedProjectMeta | null;
  repo: GitHubRepo | null;
  onClose: () => void;
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#0284c7',
  JavaScript: '#f59e0b',
  CSS: '#60a5fa',
  HTML: '#f97316',
  Python: '#38bdf8',
  C: '#94a3b8',
};

export function ProjectDetailModal({ meta, repo, onClose }: ProjectDetailModalProps) {
  const [readme, setReadme] = useState<ReadmeResult | null>(null);
  const [readmeLoading, setReadmeLoading] = useState(false);
  const [languages, setLanguages] = useState<Record<string, number>>({});
  const [imageFailed, setImageFailed] = useState(false);

  const repoName = repo?.name ?? meta?.repoName ?? null;
  const isHealthcare = meta?.themeVariant === 'healthcare';
  const hideDemo = repoName ? HIDDEN_DEMO_REPOS.has(repoName.toLowerCase()) : false;

  useEffect(() => {
    setImageFailed(false);
  }, [meta?.image]);

  useEffect(() => {
    if (!repoName) return;

    let cancelled = false;
    setReadmeLoading(true);
    setReadme(null);
    setLanguages({});

    Promise.all([fetchRepoReadme(repoName), fetchRepoLanguages(repoName)]).then(
      ([readmeRes, langRes]) => {
        if (cancelled) return;
        setReadme(readmeRes);
        setLanguages(langRes);
        setReadmeLoading(false);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [repoName]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const title = meta?.displayTitle ?? (repo ? formatRepoName(repo.name) : 'Project Details');
  const description =
    repo?.description || meta?.summary || 'Public software repository hosted on GitHub.';
  const liveUrl = hideDemo ? '' : repo?.homepage?.trim() || meta?.liveUrl || '';
  const repoUrl = repo?.html_url || meta?.repoUrl || '';

  const langEntries = Object.entries(languages).sort(([, a], [, b]) => b - a);
  const totalBytes = langEntries.reduce((sum, [, value]) => sum + value, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#040605]/85 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden rounded-2xl border shadow-2xl ${
          isHealthcare
            ? 'border-[#B9D8EC] bg-[#F4F9FD] text-[#0C2233]'
            : 'border-[#2A3832] bg-[#0E1311] text-[#F2F5F3]'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className={`absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
            isHealthcare
              ? 'bg-white/95 border-[#B9D8EC] text-[#0C2233] hover:border-[#0284C7] hover:text-[#0284C7]'
              : 'bg-[#080B0A]/85 border-[#2A3832] text-[#F2F5F3] hover:border-emerald-400 hover:text-emerald-300'
          }`}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="overflow-y-auto flex-1">
          {meta && (
            <div
              className={`relative aspect-[16/8] w-full overflow-hidden border-b ${
                isHealthcare
                  ? 'bg-[#E6F2FA] border-[#CBE1F2]'
                  : 'bg-[#080B0A] border-[#1D2723]'
              }`}
            >
              {!imageFailed ? (
                <img
                  src={meta.image}
                  alt={meta.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className={`flex h-full w-full items-center justify-center ${
                    isHealthcare ? 'bg-[#E0F2FE]' : 'bg-[#131A17]'
                  }`}
                >
                  {isHealthcare ? (
                    <HeartPulse className="h-8 w-8 text-[#0284C7]" aria-hidden="true" />
                  ) : (
                    <Code2 className="h-8 w-8 text-emerald-400" aria-hidden="true" />
                  )}
                </div>
              )}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 ${
                  isHealthcare
                    ? 'bg-gradient-to-t from-[#F4F9FD] via-[#F4F9FD]/15 to-transparent'
                    : 'bg-gradient-to-t from-[#0E1311] via-[#0E1311]/20 to-transparent'
                }`}
              />
            </div>
          )}

          <div className="p-6 sm:p-8">
            <div
              className={`flex flex-wrap items-center gap-2 text-xs mb-3 pr-10 ${
                isHealthcare ? 'text-[#4B6B82]' : 'text-[#96A49E]'
              }`}
            >
              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  isHealthcare ? 'text-[#0284C7]' : 'text-emerald-400'
                }`}
              >
                {isHealthcare && <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />}
                {meta?.category ?? (repo?.fork ? 'Forked Repository' : 'GitHub Repository')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{repo?.language || meta?.verifiedStack[0] || 'Code'}</span>
              {repo?.pushed_at && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Updated {formatRelativeDate(repo.pushed_at)}</span>
                </>
              )}
            </div>

            <h3
              id="project-modal-title"
              className={`font-display text-2xl sm:text-3xl font-semibold tracking-tight ${
                isHealthcare ? 'text-[#0C2233]' : 'text-[#F2F5F3]'
              }`}
            >
              {title}
            </h3>

            <p
              className={`mt-4 text-sm sm:text-[15px] leading-[1.7] ${
                isHealthcare ? 'text-[#335166]' : 'text-[#96A49E]'
              }`}
            >
              {description}
            </p>

            {/* Healthcare ECG accent line solely on Life Save Home Care */}
            {isHealthcare && (
              <svg
                viewBox="0 0 360 20"
                aria-hidden="true"
                className="mt-4 h-4 w-48 opacity-80"
              >
                <path
                  d="M0 11 L70 11 L82 11 L90 2 L98 18 L106 7 L114 11 L200 11 L212 11 L220 3 L228 17 L236 8 L244 11 L360 11"
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-ecg"
                />
              </svg>
            )}

            {/* Primary actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isHealthcare
                      ? 'bg-[#0284C7] text-white hover:bg-[#0369A1]'
                      : 'bg-emerald-500 text-[#04120C] hover:bg-emerald-400'
                  }`}
                >
                  Open Live Site
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    isHealthcare
                      ? 'border-[#B9D8EC] bg-white text-[#0C2233] hover:border-[#0284C7] hover:text-[#0284C7]'
                      : 'border-[#2A3832] bg-[#080B0A] text-[#F2F5F3] hover:border-emerald-400 hover:text-emerald-300'
                  }`}
                >
                  View on GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {/* Verified repo metrics */}
            <div
              className={`mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y text-xs ${
                isHealthcare ? 'border-[#CBE1F2]' : 'border-[#1D2723]'
              }`}
            >
              <div>
                <p className={isHealthcare ? 'text-[#5A7B92]' : 'text-[#66756F]'}>Stars</p>
                <p
                  className={`mt-1 inline-flex items-center gap-1.5 font-mono text-sm tabular-nums ${
                    isHealthcare ? 'text-[#0C2233]' : 'text-[#F2F5F3]'
                  }`}
                >
                  <Star className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  {repo?.stargazers_count ?? 0}
                </p>
              </div>
              <div>
                <p className={isHealthcare ? 'text-[#5A7B92]' : 'text-[#66756F]'}>Forks</p>
                <p
                  className={`mt-1 inline-flex items-center gap-1.5 font-mono text-sm tabular-nums ${
                    isHealthcare ? 'text-[#0C2233]' : 'text-[#F2F5F3]'
                  }`}
                >
                  <GitFork className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  {repo?.forks_count ?? 0}
                </p>
              </div>
              <div>
                <p className={isHealthcare ? 'text-[#5A7B92]' : 'text-[#66756F]'}>Repo Size</p>
                <p
                  className={`mt-1 font-mono text-sm tabular-nums ${
                    isHealthcare ? 'text-[#0C2233]' : 'text-[#F2F5F3]'
                  }`}
                >
                  {repo ? formatRepoSize(repo.size) : '—'}
                </p>
              </div>
              <div>
                <p className={isHealthcare ? 'text-[#5A7B92]' : 'text-[#66756F]'}>Branch</p>
                <p
                  className={`mt-1 font-mono text-sm ${
                    isHealthcare ? 'text-[#0C2233]' : 'text-[#F2F5F3]'
                  }`}
                >
                  {repo?.default_branch || 'main'}
                </p>
              </div>
            </div>

            {/* Highlights & Stack */}
            {meta && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4
                    className={`text-xs font-medium mb-2.5 ${
                      isHealthcare ? 'text-[#5A7B92]' : 'text-[#66756F]'
                    }`}
                  >
                    Key Scope
                  </h4>
                  <ul
                    className={`space-y-1.5 text-sm ${
                      isHealthcare ? 'text-[#335166]' : 'text-[#96A49E]'
                    }`}
                  >
                    {meta.highlights.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4
                    className={`text-xs font-medium mb-2.5 ${
                      isHealthcare ? 'text-[#5A7B92]' : 'text-[#66756F]'
                    }`}
                  >
                    Verified Stack
                  </h4>
                  <p
                    className={`font-mono text-xs leading-loose ${
                      isHealthcare ? 'text-[#0D9488] font-medium' : 'text-[#CBD5D0]'
                    }`}
                  >
                    {meta.verifiedStack.join(' · ')}
                  </p>
                </div>
              </div>
            )}

            {/* Live GitHub language breakdown */}
            {totalBytes > 0 && (
              <div
                className={`mt-6 pt-6 border-t ${
                  isHealthcare ? 'border-[#CBE1F2]' : 'border-[#1D2723]'
                }`}
              >
                <h4
                  className={`text-xs font-medium mb-3 ${
                    isHealthcare ? 'text-[#5A7B92]' : 'text-[#66756F]'
                  }`}
                >
                  Language Composition
                </h4>
                <div
                  className={`flex h-2 w-full overflow-hidden rounded-full ${
                    isHealthcare ? 'bg-[#DCECF8]' : 'bg-[#131A17]'
                  }`}
                >
                  {langEntries.map(([lang, bytes]) => {
                    const pct = (bytes / totalBytes) * 100;
                    if (pct < 0.5) return null;
                    return (
                      <div
                        key={lang}
                        style={{
                          width: `${pct}%`,
                          backgroundColor:
                            isHealthcare && lang === 'TypeScript'
                              ? '#0284c7'
                              : LANG_COLORS[lang] ?? '#10b981',
                        }}
                        title={`${lang} (${pct.toFixed(1)}%)`}
                      />
                    );
                  })}
                </div>
                <div
                  className={`mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs ${
                    isHealthcare ? 'text-[#335166]' : 'text-[#96A49E]'
                  }`}
                >
                  {langEntries.map(([lang, bytes]) => (
                    <span key={lang} className="inline-flex items-center gap-1.5 tabular-nums">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            isHealthcare && lang === 'TypeScript'
                              ? '#0284c7'
                              : LANG_COLORS[lang] ?? '#10b981',
                        }}
                        aria-hidden="true"
                      />
                      <span>{lang}</span>
                      <span className={isHealthcare ? 'text-[#5A7B92]' : 'text-[#66756F]'}>
                        {((bytes / totalBytes) * 100).toFixed(1)}%
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* README section */}
            <div
              className={`mt-7 pt-6 border-t ${
                isHealthcare ? 'border-[#CBE1F2]' : 'border-[#1D2723]'
              }`}
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <h4
                  className={`inline-flex items-center gap-2 text-xs font-medium ${
                    isHealthcare ? 'text-[#5A7B92]' : 'text-[#66756F]'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  README Documentation
                </h4>
                {readme && readme.source !== 'unavailable' && (
                  <span
                    className={`text-xs ${isHealthcare ? 'text-[#5A7B92]' : 'text-[#66756F]'}`}
                  >
                    {readme.source === 'live'
                      ? 'Loaded from GitHub'
                      : readme.source === 'cached'
                        ? 'Cached from GitHub'
                        : 'Summary fallback'}
                  </span>
                )}
              </div>

              {readmeLoading ? (
                <div className="space-y-2.5 py-2 animate-pulse">
                  <div
                    className={`h-4 w-1/3 rounded ${
                      isHealthcare ? 'bg-[#DCECF8]' : 'bg-[#131A17]'
                    }`}
                  />
                  <div
                    className={`h-3 w-full rounded ${
                      isHealthcare ? 'bg-[#DCECF8]' : 'bg-[#131A17]'
                    }`}
                  />
                  <div
                    className={`h-3 w-5/6 rounded ${
                      isHealthcare ? 'bg-[#DCECF8]' : 'bg-[#131A17]'
                    }`}
                  />
                  <div
                    className={`h-3 w-2/3 rounded ${
                      isHealthcare ? 'bg-[#DCECF8]' : 'bg-[#131A17]'
                    }`}
                  />
                </div>
              ) : readme?.content ? (
                <div
                  className={`rounded-xl border p-5 ${
                    isHealthcare
                      ? 'border-[#CBE1F2] bg-white'
                      : 'border-[#1D2723] bg-[#0B0F0D]'
                  }`}
                >
                  <SafeMarkdown
                    markdown={readme.content}
                    tone={isHealthcare ? 'light' : 'dark'}
                  />
                </div>
              ) : (
                <p
                  className={`text-xs py-3 ${
                    isHealthcare ? 'text-[#5A7B92]' : 'text-[#66756F]'
                  }`}
                >
                  {readme?.error || 'No README documentation is available for this repository.'}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
