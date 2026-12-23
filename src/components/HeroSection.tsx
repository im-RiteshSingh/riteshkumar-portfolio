import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  HeartPulse,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { FEATURED_PROJECTS, PROFILE } from '../data/profile';
import type { FeaturedProjectMeta, GitHubRepo, GitHubUser } from '../types/github';

interface HeroSectionProps {
  user: GitHubUser;
  repos: GitHubRepo[];
  loading: boolean;
  onSelectProject: (meta: FeaturedProjectMeta, repo: GitHubRepo | null) => void;
}

export function HeroSection({ user, repos, loading, onSelectProject }: HeroSectionProps) {
  const [channelIdx, setChannelIdx] = useState(0);
  const [rollKey, setRollKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [spot, setSpot] = useState({ x: 50, y: 32 });

  const activeProject = FEATURED_PROJECTS[channelIdx];
  const isHealthcare = activeProject.themeVariant === 'healthcare';
  const repoMap = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
  const activeRepo = repoMap.get(activeProject.repoName.toLowerCase()) ?? null;

  const switchChannel = (nextIdx: number) => {
    setChannelIdx(nextIdx);
    setRollKey((k) => k + 1);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setChannelIdx((prev) => (prev + 1) % FEATURED_PROJECTS.length);
      setRollKey((k) => k + 1);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setIsPaused(true);
    switchChannel((channelIdx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length);
  };

  const handleNext = () => {
    setIsPaused(true);
    switchChannel((channelIdx + 1) % FEATURED_PROJECTS.length);
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  };

  const spotColor = isHealthcare ? 'rgba(14, 165, 233, 0.22)' : 'rgba(16, 185, 129, 0.19)';

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 transition-colors duration-700"
      style={{
        background: `radial-gradient(ellipse 58% 50% at ${spot.x}% ${spot.y}%, ${spotColor} 0%, rgba(9, 26, 20, 0.24) 48%, rgba(7, 10, 9, 0.1) 84%)`,
      }}
    >
      {/* Ambient concentric rings with gentle parallax shift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${(spot.x - 50) * -0.25}px, ${(spot.y - 32) * -0.25}px, 0)`,
        }}
      >
        <div
          className={`h-[520px] w-[520px] sm:h-[760px] sm:w-[760px] rounded-full border transition-colors duration-700 ${
            isHealthcare ? 'border-sky-400/18' : 'border-emerald-400/12'
          }`}
        />
        <div className="absolute h-[360px] w-[360px] sm:h-[540px] sm:w-[540px] rounded-full border border-[#F3EED9]/8" />
        <div
          className={`absolute h-[700px] w-[700px] sm:h-[1040px] sm:w-[1040px] rounded-full border transition-colors duration-700 ${
            isHealthcare ? 'border-teal-300/12' : 'border-emerald-400/6'
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Monumental Poster Hero Title */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <p className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.2em] text-emerald-300 mb-4">
              {PROFILE.title.toUpperCase()}
            </p>

            <h1 className="flex flex-col items-center lg:items-start">
              <span className="poster-title text-[clamp(3.1rem,7.2vw,5.8rem)] leading-[0.92] tracking-[-0.02em] text-[#F3EED9]">
                RITESH
              </span>
              <span className="font-script italic font-black text-[clamp(2.9rem,6.6vw,5.4rem)] leading-[0.92] text-emerald-400 -mt-1 sm:-mt-2">
                Kumar
              </span>
            </h1>

            <p className="mt-5 font-display text-lg sm:text-xl font-bold text-[#F3EED9]/95 max-w-md mx-auto lg:mx-0">
              {PROFILE.headline}
            </p>

            <p className="mt-3 text-sm sm:text-[15px] leading-[1.65] text-[#98ABA2] max-w-[48ch] mx-auto lg:mx-0">
              {PROFILE.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#work"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-emerald-400 px-6 font-display text-xs font-black tracking-[0.06em] text-[#06100B] btn-tactile whitespace-nowrap"
              >
                SEE MY WORK
                <ArrowDownRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#F3EED9] px-6 font-display text-xs font-black tracking-[0.06em] text-[#06100B] btn-tactile-light whitespace-nowrap"
              >
                GITHUB ({loading ? '—' : user.public_repos})
                <ExternalLink className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Sculpted Retro-Modern Studio TV Showcase (shifts to clinical blue/teal for Life Save Home Care) */}
          <div
            className="lg:col-span-6 animate-float-slow"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className={`relative mx-auto max-w-[540px] rounded-[28px] border-[3px] border-[#040806] p-4 sm:p-5 transition-all duration-700 ${
                isHealthcare
                  ? 'bg-gradient-to-b from-[#0d3b59] via-[#0a2a40] to-[#071c2b] shadow-[0_28px_70px_rgba(14,165,233,0.22),inset_0_2px_0_rgba(224,242,254,0.24)]'
                  : 'bg-gradient-to-b from-[#1a2621] via-[#111916] to-[#0a100e] shadow-[0_28px_70px_rgba(0,0,0,0.75),inset_0_2px_0_rgba(243,238,217,0.14)]'
              }`}
            >
              {/* Inner TV Bezel */}
              <div className="rounded-[22px] bg-[#060b0d] p-2.5 sm:p-3 shadow-[inset_0_4px_14px_rgba(0,0,0,0.9),0_1px_0_rgba(243,238,217,0.08)]">
                {/* Rounded CRT Glass Screen */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#050807]">
                  {!imageErrors[activeProject.repoName] ? (
                    <img
                      key={activeProject.repoName}
                      src={activeProject.image}
                      alt={activeProject.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImageErrors((prev) => ({ ...prev, [activeProject.repoName]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#0d1411] p-6 text-center">
                      <Code2 className="h-8 w-8 text-emerald-400 mb-2" aria-hidden="true" />
                      <p className="font-display text-lg font-bold text-[#F3EED9]">
                        {activeProject.displayTitle}
                      </p>
                    </div>
                  )}

                  {/* Scanlines & glass curved sheen */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 tv-scanlines ${
                      isHealthcare ? 'opacity-20' : 'opacity-60'
                    }`}
                  />
                  <div
                    key={rollKey}
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-transparent to-transparent animate-tv-roll ${
                      isHealthcare ? 'via-sky-300/30' : 'via-emerald-300/20'
                    }`}
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 tv-glass" />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${
                      isHealthcare
                        ? 'bg-gradient-to-t from-[#052438]/92 via-[#052438]/20 to-transparent'
                        : 'bg-gradient-to-t from-[#050807]/90 via-[#050807]/15 to-transparent'
                    }`}
                  />

                  {/* Subtle animated ECG pulse accent solely for Life Save Home Care */}
                  {isHealthcare && (
                    <svg
                      viewBox="0 0 260 28"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-20 h-6 w-full opacity-75"
                    >
                      <path
                        d="M0 16 L60 16 L72 16 L80 4 L88 26 L96 10 L104 16 L160 16 L172 16 L180 6 L188 24 L196 12 L204 16 L260 16"
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-ecg"
                      />
                    </svg>
                  )}

                  {/* Screen OSD */}
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 font-mono text-[11px] font-medium text-[#F3EED9]/95">
                    <span className="tabular-nums bg-[#050807]/70 px-2 py-0.5 rounded">
                      CH {String(channelIdx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`bg-[#050807]/70 px-2 py-0.5 rounded ${
                        isHealthcare ? 'text-sky-300' : 'text-emerald-300'
                      }`}
                    >
                      {activeProject.year}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] truncate ${
                          isHealthcare ? 'text-sky-300' : 'text-emerald-300'
                        }`}
                      >
                        {isHealthcare && <HeartPulse className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                        {activeProject.category.toUpperCase()}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectProject(activeProject, activeRepo)}
                        className={`mt-1 font-display text-lg sm:text-2xl font-black tracking-tight text-white transition-colors text-left truncate block ${
                          isHealthcare ? 'hover:text-sky-300' : 'hover:text-emerald-300'
                        }`}
                      >
                        {activeProject.displayTitle}
                      </button>
                    </div>

                    <a
                      href={activeRepo?.homepage || activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live website for ${activeProject.displayTitle}`}
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#06100B] btn-tactile-light ${
                        isHealthcare ? 'bg-[#E0F2FE]' : 'bg-[#F3EED9]'
                      }`}
                    >
                      <ExternalLink className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Sculpted TV Lower Control Panel */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
                <div className="hidden sm:flex flex-col gap-1 w-16" aria-hidden="true">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-1 w-full rounded-full bg-[#060a08] shadow-[0_1px_0_rgba(243,238,217,0.1)]"
                    />
                  ))}
                </div>

                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="TV project channels"
                >
                  {FEATURED_PROJECTS.map((proj, idx) => {
                    const active = idx === channelIdx;
                    const projIsHealth = proj.themeVariant === 'healthcare';
                    return (
                      <button
                        key={proj.repoName}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        aria-label={`Switch to ${proj.displayTitle}`}
                        onClick={() => {
                          setIsPaused(true);
                          switchChannel(idx);
                        }}
                        className={`h-8 w-8 rounded-md font-mono text-xs font-bold tabular-nums transition-all ${
                          active
                            ? projIsHealth
                              ? 'bg-sky-400 text-[#051b29] border-2 border-[#040806] shadow-[2px_2px_0_#040806]'
                              : 'bg-emerald-400 text-[#06100B] border-2 border-[#040806] shadow-[2px_2px_0_#040806]'
                            : 'bg-[#080d0b] text-[#98ABA2] border border-[#1d2b25] hover:text-[#F3EED9]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous channel"
                    className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#040806] bg-gradient-to-b from-[#2b3b34] to-[#161f1b] text-[#F3EED9] shadow-[2px_2px_0_#040806] hover:text-emerald-300 active:translate-y-0.5 transition-all"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next channel"
                    className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#040806] bg-gradient-to-b from-[#2b3b34] to-[#161f1b] text-[#F3EED9] shadow-[2px_2px_0_#040806] hover:text-emerald-300 active:translate-y-0.5 transition-all"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-3 text-center font-mono text-[11px] text-[#62756C]">
              Click a channel or title to inspect the full case study &amp; GitHub README
            </p>
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#98ABA2] hover:text-emerald-300 transition-colors"
      >
        <span className="font-mono text-[10px] tracking-[0.2em]">SCROLL</span>
        <ArrowDownRight className="h-3.5 w-3.5 rotate-45 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
