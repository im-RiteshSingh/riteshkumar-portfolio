import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DynamicBackground } from './components/DynamicBackground';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SectionRail } from './components/SectionRail';
import { SkillsSection } from './components/SkillsSection';
import { FALLBACK_GITHUB_REPOS, FALLBACK_GITHUB_USER } from './data/profile';
import { fetchGitHubPortfolio } from './services/github';
import type {
  FeaturedProjectMeta,
  GitHubRepo,
  PortfolioGitHubState,
} from './types/github';

interface ActiveSelection {
  meta: FeaturedProjectMeta | null;
  repo: GitHubRepo | null;
}

export default function App() {
  const [githubState, setGithubState] = useState<PortfolioGitHubState>({
    user: FALLBACK_GITHUB_USER,
    repos: FALLBACK_GITHUB_REPOS,
    source: 'fallback',
    lastSyncedAt: null,
    rateLimit: { remaining: null, limit: null, resetAt: null },
    warning: null,
  });
  const [loading, setLoading] = useState(true);
  const [selection, setSelection] = useState<ActiveSelection | null>(null);

  const loadPortfolio = useCallback(async () => {
    setLoading(true);
    const result = await fetchGitHubPortfolio({ forceRefresh: false });
    setGithubState(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadPortfolio();
  }, [loadPortfolio]);

  const handleSelectFeatured = useCallback(
    (meta: FeaturedProjectMeta, repo: GitHubRepo | null) => {
      setSelection({ meta, repo });
    },
    [],
  );

  return (
    <div className="relative min-h-screen bg-[#070A09] text-[#F3EED9] flex flex-col">
      <DynamicBackground />
      <ScrollProgressBar />
      <Header />
      <SectionRail />

      <main className="relative z-10 flex-1">
        <HeroSection
          user={githubState.user}
          repos={githubState.repos}
          loading={loading}
          onSelectProject={handleSelectFeatured}
        />
        <AboutSection />
        <FeaturedProjectsSection
          repos={githubState.repos}
          source={githubState.source}
          onSelectProject={handleSelectFeatured}
        />
        <SkillsSection />
        <ContactSection />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      {selection && (
        <ProjectDetailModal
          meta={selection.meta}
          repo={selection.repo}
          onClose={() => setSelection(null)}
        />
      )}
    </div>
  );
}
