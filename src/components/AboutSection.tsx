import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { useInView } from '../hooks/useInView';
import { StageFrame } from './StageFrame';

const CHAPTERS = [
  {
    id: 'background',
    num: '01',
    title: 'Background',
    statement: 'Java & Full Stack Developer.',
    body: PROFILE.intro,
    facts: [
      { label: 'FOCUS', value: 'Software Engineering & Java Development' },
      { label: 'LEARNING', value: 'Java, DSA & Backend Technologies' },
      { label: 'STATUS', value: 'Open to entry-level opportunities' },
    ],
  },
  {
    id: 'focus',
    num: '02',
    title: 'Focus',
    statement: 'Practical web applications and clean code.',
    body: 'Experienced in developing and deploying responsive business websites and full-stack web apps, while strengthening core backend engineering skills.',
    facts: [
      { label: 'LANGUAGES', value: 'Java · C · JavaScript · TypeScript' },
      { label: 'FRONTEND', value: 'React.js · HTML5 · CSS3 · Tailwind CSS' },
      { label: 'BACKEND', value: 'Node.js · Express.js · REST APIs' },
    ],
  },
  {
    id: 'education',
    num: '03',
    title: 'Education',
    statement: 'B.Tech in Computer Science & Engineering.',
    body: `${PROFILE.education.institution} (${PROFILE.education.period}).`,
    facts: [
      { label: 'DEGREE', value: 'B.Tech in CSE' },
      { label: 'PERIOD', value: PROFILE.education.period },
      { label: 'INTEREST', value: 'Software Engineering & Java Development' },
    ],
  },
] as const;

export function AboutSection() {
  const [activeId, setActiveId] = useState<(typeof CHAPTERS)[number]['id']>('education');
  const active = CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0];
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="relative min-h-[92svh] flex items-center py-24 sm:py-28 overflow-hidden stage-grid"
      style={{
        background:
          'radial-gradient(ellipse 52% 48% at 50% 48%, rgba(16, 185, 129, 0.12) 0%, rgba(10, 22, 18, 0.34) 55%, rgba(7, 10, 9, 0.28) 100%)',
      }}
    >
      <StageFrame index="02" label="ABOUT & EDUCATION" />

      <div
        className={`relative z-10 mx-auto w-full max-w-6xl px-7 sm:px-12 pt-6 reveal-stage ${
          inView ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Luminous Rotating Editorial Orb Dial */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative h-64 w-64 sm:h-72 sm:w-72 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full animate-orb-spin"
                style={{
                  background:
                    'conic-gradient(transparent 0deg, rgba(52,211,153,0.32) 45deg, transparent 105deg, rgba(243,238,217,0.18) 170deg, transparent 225deg, rgba(16,185,129,0.28) 295deg, transparent 360deg)',
                  WebkitMask:
                    'radial-gradient(closest-side, transparent 44%, #000 58%, transparent 100%)',
                  mask: 'radial-gradient(closest-side, transparent 44%, #000 58%, transparent 100%)',
                }}
              />
              <svg viewBox="0 0 220 220" aria-hidden="true" className="h-full w-full">
                <circle cx="110" cy="110" r="96" fill="none" stroke="rgba(243,238,217,0.14)" strokeWidth="1" />
                <circle
                  cx="110"
                  cy="110"
                  r="76"
                  fill="none"
                  stroke="rgba(52,211,153,0.35)"
                  strokeWidth="1"
                  strokeDasharray="3 7"
                />
                {Array.from({ length: 24 }).map((_, i) => {
                  const angle = (i * 15 * Math.PI) / 180;
                  const long = i % 6 === 0;
                  const r1 = long ? 86 : 91;
                  const r2 = 96;
                  return (
                    <line
                      key={i}
                      x1={110 + Math.cos(angle) * r1}
                      y1={110 + Math.sin(angle) * r1}
                      x2={110 + Math.cos(angle) * r2}
                      y2={110 + Math.sin(angle) * r2}
                      stroke={long ? '#34d399' : 'rgba(243,238,217,0.25)'}
                      strokeWidth={long ? 2 : 1}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="poster-title text-5xl sm:text-6xl text-[#F3EED9] tabular-nums">
                  {active.num}
                </span>
                <span className="mt-1 font-script italic font-bold text-lg text-emerald-400">
                  {active.title}
                </span>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="About chapters"
              className="mt-8 flex flex-wrap justify-center items-center gap-2"
            >
              {CHAPTERS.map((chapter) => {
                const isActive = chapter.id === activeId;
                return (
                  <button
                    key={chapter.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveId(chapter.id)}
                    className={`rounded-md px-4 py-2 font-display text-xs font-black tracking-[0.04em] transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-emerald-400 text-[#06100B] btn-tactile'
                        : 'bg-[#0c1210] text-[#98ABA2] border border-[#1d2b25] hover:text-[#F3EED9]'
                    }`}
                  >
                    {chapter.num}. {chapter.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Concise Editorial Story Panel */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-black tracking-[-0.03em] leading-[1.06] text-[#F3EED9]">
              {active.statement}
            </h2>

            <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#98ABA2] max-w-[56ch]">
              {active.body}
            </p>

            <dl className="mt-7 divide-y divide-[#F3EED9]/12 border-y border-[#F3EED9]/12">
              {active.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <dt className="font-mono text-[11px] tracking-[0.12em] text-emerald-400">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-semibold text-[#F3EED9] sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a
                href={PROFILE.previousPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F3EED9] border-b border-emerald-400/70 pb-1 hover:text-emerald-300 transition-colors"
              >
                PREVIOUS PORTFOLIO
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span className="font-mono text-xs text-[#62756C]">
                B.Tech CSE · {PROFILE.education.period}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
