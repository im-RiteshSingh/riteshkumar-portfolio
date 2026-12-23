export interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  location: string | null;
  avatar_url: string;
  html_url: string;
  blog: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  size: number;
  fork: boolean;
  has_pages: boolean;
  topics: string[];
  pushed_at: string;
  updated_at: string;
  created_at: string;
  default_branch: string;
}

export interface FeaturedProjectMeta {
  repoName: string;
  displayTitle: string;
  category: string;
  year: string;
  image: string;
  imageAlt: string;
  shortRole: string;
  summary: string;
  verifiedStack: string[];
  highlights: string[];
  fallbackReadme: string;
  liveUrl: string;
  repoUrl: string;
  themeVariant?: 'default' | 'healthcare';
  accentColor?: string;
}

export type DataSourceStatus = 'live' | 'cached' | 'fallback';

export interface GitHubRateLimit {
  remaining: number | null;
  limit: number | null;
  resetAt: number | null;
}

export interface PortfolioGitHubState {
  user: GitHubUser;
  repos: GitHubRepo[];
  source: DataSourceStatus;
  lastSyncedAt: number | null;
  rateLimit: GitHubRateLimit;
  warning: string | null;
}

export interface ReadmeResult {
  content: string | null;
  source: DataSourceStatus | 'unavailable';
  error?: string;
}
