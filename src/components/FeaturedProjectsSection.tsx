import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  HeartPulse,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FEATURED_PROJECTS } from '../data/profile';
import { useInView } from '../hooks/useInView';
import { formatRelativeDate } from '../services/github';
import type { DataSourceStatus, FeaturedProjectMeta, GitHubRepo } from '../types/github';
import { StageFrame } from './StageFrame';

interface FeaturedProjectsSectionProps {
  repos: GitHubRepo[];
  source: DataSourceStatus;
  onSelectProject: (meta: FeaturedProjectMeta, repo: GitHubRepo | null) => void;
}

const PROJECT_ACCENTS = [
  '#0ea5e9', // Life Save Home Care — Clinical Sky Blue (Healthcare Theme)
  '#14b8a6', // CareSaathi — Teal
  '#5eead4', // NTRL — Steel Mint
  '#d4b483', // Vayoda Real Estate — Warm Gold
  '#6ee7b7', // Jindal Steel — Silver Emerald
  '#f43f5e', // Movie Streaming & Download — Cinema Ruby
];

export function FeaturedProjectsSection({
  repos,
  source,
  onSelectProject,
}: FeaturedProjectsSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const dragStartXRef = useRef<number | null>(null);
  const { ref: sectionRef, inView } = useInView<HTMLElement>();

  const count = FEATURED_PROJECTS.length;
  const repoMap = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
  const activeProject = FEATURED_PROJECTS[activeIdx];
  const isHealthcare = activeProject.themeVariant === 'healthcare';
  const activeRepo = repoMap.get(activeProject.repoName.toLowerCase()) ?? null;
  const accent = activeProject.accentColor ?? PROJECT_ACCENTS[activeIdx % PROJECT_ACCENTS.length];

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % count);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        const section = document.getElementById('work');
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4) {
          if (event.key === 'ArrowLeft') goPrev();
          if (event.key === 'ArrowRight') goNext();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [count]);

  const onPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest('button, a')) return;
    dragStartXRef.current = event.clientX;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: py * -6, ry: px * 7 });

    if (dragStartXRef.current !== null) {
      setDragOffset(event.clientX - dragStartXRef.current);
    }
  };

  const onPointerUp = () => {
    if (dragStartXRef.current !== null) {
      if (dragOffset < -60) {
        goNext();
      } else if (dragOffset > 60) {
        goPrev();
      }
      dragStartXRef.current = null;
      setDragOffset(0);
      setIsDragging(false);
    }
  };

  const getRelativeOffset = (idx: number) => {
    let diff = idx - activeIdx;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className={`relative min-h-[96svh] flex flex-col justify-between py-24 sm:py-28 overflow-hidden stage-grid select-none transition-all duration-700 ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{
        background: isHealthcare
          ? `radial-gradient(ellipse 62% 56% at 50% 46%, rgba(14, 165, 233, 0.24), transparent 70%), radial-gradient(ellipse 46% 42% at 88% 16%, rgba(20, 184, 166, 0.18), transparent 68%), linear-gradient(145deg, rgba(7, 25, 38, 0.62) 0%, rgba(10, 37, 54, 0.68) 52%, rgba(12, 49, 68, 0.64) 100%)`
          : `radial-gradient(ellipse 58% 52% at 50% 48%, ${accent}2a, transparent 70%), radial-gradient(ellipse 42% 40% at 14% 88%, ${accent}1a, transparent 70%), linear-gradient(135deg, rgba(7, 10, 9, 0.42) 0%, rgba(11, 18, 15, 0.52) 55%, rgba(14, 23, 20, 0.46) 100%)`,
      }}
    >
      <StageFrame index="03" label="SELECTED WORK" />

      {/* Top HUD metadata */}
      <div
        className={`relative z-10 mx-auto w-full max-w-6xl px-7 sm:px-12 text-center pt-4 reveal-stage ${
          inView ? 'is-visible' : ''
        }`}
      >
        <p className="font-mono text-[11px] text-[#B8CCD6]">
          <span className="text-[#F3EED9] tabular-nums">
            {String(activeIdx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>{' '}
          <span aria-hidden="true">·</span>{' '}
          {isHealthcare ? (
            <span className="inline-flex items-center gap-1.5 text-sky-300 font-medium">
              <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />
              Healthcare Theme
            </span>
          ) : (
            <span>Drag or use arrows</span>
          )}{' '}
          <span aria-hidden="true">·</span>{' '}
          {source === 'live'
            ? 'Live GitHub sync'
            : source === 'cached'
              ? 'Cached GitHub data'
              : 'Verified local snapshot'}
        </p>

        {/* Subtle animated ECG pulse line when Life Save Home Care is active */}
        {isHealthcare && (
          <svg
            viewBox="0 0 360 22"
            aria-hidden="true"
            className="mx-auto mt-2.5 h-5 w-56 opacity-80"
          >
            <path
              d="M0 12 L90 12 L102 12 L110 3 L118 20 L126 8 L134 12 L220 12 L232 12 L240 4 L248 19 L256 9 L264 12 L360 12"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-ecg"
            />
          </svg>
        )}
      </div>

      {/* 3D Perspective Draggable Card Deck */}
      <div
        className="relative z-10 mx-auto my-8 sm:my-10 w-full max-w-6xl px-5 h-[360px] sm:h-[430px] flex items-center justify-center"
        style={{ perspective: '1400px' }}
      >
        {FEATURED_PROJECTS.map((project, idx) => {
          const offset = getRelativeOffset(idx);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const hidden = abs > 2;
          const cardIsHealth = project.themeVariant === 'healthcare';
          const dragShift = isDragging ? dragOffset * 0.28 : 0;

          const translateX = offset * 56 + dragShift * 0.2;
          const translateZ = isCenter ? 0 : -abs * 180;
          const rotateY = isCenter ? tilt.ry : offset * -22;
          const rotateX = isCenter ? tilt.rx : 0;
          const scale = isCenter ? 1 : Math.max(0.68, 1 - abs * 0.16);
          const opacity = hidden ? 0 : isCenter ? 1 : abs === 1 ? 0.42 : 0.15;

          const repo = repoMap.get(project.repoName.toLowerCase()) ?? null;

          return (
            <div
              key={project.repoName}
              style={{
                transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: 10 - abs,
                pointerEvents: isCenter ? 'auto' : abs === 1 ? 'auto' : 'none',
                transition: isDragging
                  ? 'none'
                  : 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, border-color 420ms ease',
              }}
              onClick={() => {
                if (!isCenter) {
                  setActiveIdx(idx);
                }
              }}
              className={`absolute w-[84%] sm:w-[64%] md:w-[54%] max-w-[620px] aspect-[16/10] rounded-2xl overflow-hidden border-2 bg-[#0a0f0d] shadow-[0_32px_80px_rgba(0,0,0,0.85)] ${
                isCenter
                  ? cardIsHealth
                    ? 'cursor-default border-sky-300/70 shadow-[0_32px_90px_rgba(14,165,233,0.3)]'
                    : 'cursor-default border-[#F3EED9]/35'
                  : 'cursor-pointer border-[#1d2b25]'
              }`}
            >
              {!imageErrors[project.repoName] ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImageErrors((prev) => ({ ...prev, [project.repoName]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#0d1411] p-6">
                  <Code2 className="h-8 w-8 text-emerald-400 mb-2" aria-hidden="true" />
                  <p className="font-display text-lg font-bold text-[#F3EED9]">
                    {project.displayTitle}
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 ${
                  cardIsHealth
                    ? 'bg-gradient-to-t from-[#062436]/92 via-[#062436]/18 to-transparent'
                    : 'bg-gradient-to-t from-[#050807]/90 via-[#050807]/15 to-transparent'
                }`}
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium"
                    style={{ color: cardIsHealth ? '#7DD3FC' : accent }}
                  >
                    {cardIsHealth && <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />}
                    {String(idx + 1).padStart(2, '0')} · {project.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-3xl font-black tracking-tight text-white truncate">
                    {project.displayTitle}
                  </h3>
                </div>
                {isCenter && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project, repo)}
                    className={`shrink-0 inline-flex h-10 items-center gap-1.5 rounded-lg px-3.5 font-display text-[11px] font-black tracking-[0.04em] text-[#06100B] btn-tactile-light whitespace-nowrap ${
                      cardIsHealth ? 'bg-[#E0F2FE]' : 'bg-[#F3EED9]'
                    }`}
                  >
                    OPEN
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* Left / Right stage arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous project"
          className={`absolute left-2 sm:left-6 z-20 grid h-11 w-11 place-items-center rounded-full border-2 border-[#040806] bg-[#0c1210]/90 text-[#F3EED9] shadow-[3px_3px_0_#040806] transition-colors ${
            isHealthcare
              ? 'hover:bg-sky-400 hover:text-[#041824]'
              : 'hover:bg-emerald-400 hover:text-[#06100B]'
          }`}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next project"
          className={`absolute right-2 sm:right-6 z-20 grid h-11 w-11 place-items-center rounded-full border-2 border-[#040806] bg-[#0c1210]/90 text-[#F3EED9] shadow-[3px_3px_0_#040806] transition-colors ${
            isHealthcare
              ? 'hover:bg-sky-400 hover:text-[#041824]'
              : 'hover:bg-emerald-400 hover:text-[#06100B]'
          }`}
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Active project dossier summary & direct links */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-7 sm:px-10 text-center">
        <p className="text-sm sm:text-[15px] leading-[1.65] text-[#dce8ee] max-w-2xl mx-auto">
          {activeRepo?.description || activeProject.summary}
        </p>

        <p className="mt-3 font-mono text-[11px] sm:text-xs text-[#9cb4bf]">
          {activeProject.verifiedStack.join(' · ')}
          {activeRepo && (
            <>
              {' '}
              <span aria-hidden="true">·</span> Updated {formatRelativeDate(activeRepo.pushed_at)}
            </>
          )}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onSelectProject(activeProject, activeRepo)}
            className={`inline-flex h-11 items-center gap-2 rounded-lg px-5 font-display text-xs font-black tracking-[0.05em] btn-tactile whitespace-nowrap ${
              isHealthcare
                ? 'bg-sky-400 text-[#051a28]'
                : 'bg-emerald-400 text-[#06100B]'
            }`}
          >
            {isHealthcare && <HeartPulse className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />}
            INSPECT CASE STUDY
            <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
          </button>
          <a
            href={activeRepo?.homepage || activeProject.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-11 items-center gap-2 rounded-lg px-5 font-display text-xs font-black tracking-[0.05em] text-[#06100B] btn-tactile-light whitespace-nowrap ${
              isHealthcare ? 'bg-[#E0F2FE]' : 'bg-[#F3EED9]'
            }`}
          >
            LIVE SITE
            <ExternalLink className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
          </a>
          <a
            href={activeRepo?.html_url || activeProject.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-11 items-center px-3 font-mono text-xs text-white underline underline-offset-4 transition-colors whitespace-nowrap ${
              isHealthcare ? 'hover:text-sky-300' : 'hover:text-emerald-300'
            }`}
          >
            GitHub Source
          </a>
        </div>

        {/* Bottom 5-project direct switcher */}
        <div
          role="tablist"
          aria-label="Featured projects"
          className="mt-9 flex flex-wrap items-center justify-center gap-2"
        >
          {FEATURED_PROJECTS.map((project, idx) => {
            const active = idx === activeIdx;
            const itemIsHealth = project.themeVariant === 'healthcare';
            return (
              <button
                key={project.repoName}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveIdx(idx)}
                className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors whitespace-nowrap ${
                  active
                    ? itemIsHealth
                      ? 'bg-sky-400/20 text-sky-100 border border-sky-300/50'
                      : 'bg-[#F3EED9]/16 text-[#F3EED9] border border-[#F3EED9]/35'
                    : 'text-[#8aa2ad] hover:text-white border border-transparent'
                }`}
              >
                {String(idx + 1).padStart(2, '0')} {project.displayTitle}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
