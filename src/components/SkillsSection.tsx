import { useRef, useState } from 'react';
import { STACK_GROUPS } from '../data/profile';
import { useInView } from '../hooks/useInView';
import { StageFrame } from './StageFrame';

const DOMAIN_NOTES = [
  'Core programming and problem solving with Java, C, JavaScript, and TypeScript.',
  'Responsive, modern user interfaces built with React.js, HTML5, CSS3, and Tailwind CSS.',
  'Server-side logic and APIs using Node.js, Express.js, and RESTful architecture.',
  'Data storage and version control across SQL, MongoDB, Firebase, Git, and GitHub.',
];

const SEGMENT_COUNT = STACK_GROUPS.length;
const STEP_DEG = 360 / SEGMENT_COUNT;

export function SkillsSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [angleDeg, setAngleDeg] = useState(0);
  const [dragging, setDragging] = useState(false);
  const { ref: sectionRef, inView } = useInView<HTMLElement>();

  const gearRef = useRef<HTMLDivElement | null>(null);
  const startPointerAngleRef = useRef<number | null>(null);
  const startGearAngleRef = useRef(0);

  const getPointerAngle = (clientX: number, clientY: number) => {
    const el = gearRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const selectIndex = (idx: number) => {
    setSelectedIdx(idx);
    setAngleDeg(-idx * STEP_DEG);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    startPointerAngleRef.current = getPointerAngle(event.clientX, event.clientY);
    startGearAngleRef.current = angleDeg;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (startPointerAngleRef.current === null) return;
    const current = getPointerAngle(event.clientX, event.clientY);
    const delta = current - startPointerAngleRef.current;
    setAngleDeg(startGearAngleRef.current + delta);
  };

  const onPointerUp = () => {
    if (startPointerAngleRef.current === null) return;
    startPointerAngleRef.current = null;
    setDragging(false);

    const snapped = Math.round(angleDeg / STEP_DEG) * STEP_DEG;
    const normalizedIdx =
      ((-Math.round(snapped / STEP_DEG) % SEGMENT_COUNT) + SEGMENT_COUNT) % SEGMENT_COUNT;
    setAngleDeg(snapped);
    setSelectedIdx(normalizedIdx);
  };

  const activeGroup = STACK_GROUPS[selectedIdx];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-[92svh] flex items-center py-24 sm:py-28 overflow-hidden stage-grid"
      style={{
        background:
          'radial-gradient(46% 54% at 30% 50%, rgba(16, 185, 129, 0.18), transparent 72%), radial-gradient(40% 42% at 90% 92%, rgba(243, 238, 217, 0.06), transparent 70%), linear-gradient(135deg, rgba(7, 10, 9, 0.34) 0%, rgba(11, 18, 15, 0.44) 55%, rgba(14, 25, 21, 0.38) 100%)',
      }}
    >
      <StageFrame index="04" label="TECH STACK" />

      <div
        className={`relative z-10 mx-auto w-full max-w-6xl px-7 sm:px-12 pt-6 reveal-stage ${
          inView ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Interactive Draggable Precision Gear Dial */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div
              ref={gearRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              role="region"
              aria-label="Draggable technology stack dial"
              className={`relative aspect-square w-full max-w-[360px] sm:max-w-[400px] touch-none select-none ${
                dragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {/* Fixed 12 o'clock emerald pointer */}
              <svg
                viewBox="0 0 320 320"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full pointer-events-none z-10"
              >
                <polygon
                  points="160,12 151,29 169,29"
                  fill="#34d399"
                  className="drop-shadow-[0_0_8px_rgba(52,211,153,0.75)]"
                />
                <circle
                  cx="160"
                  cy="160"
                  r="136"
                  fill="none"
                  stroke="rgba(52,211,153,0.18)"
                  strokeWidth="1"
                />
              </svg>

              {/* Rotating Gear Body */}
              <svg
                viewBox="0 0 320 320"
                aria-hidden="true"
                className="h-full w-full drop-shadow-[0_24px_50px_rgba(0,0,0,0.7)]"
                style={{
                  transform: `rotate(${angleDeg}deg)`,
                  transition: dragging
                    ? 'none'
                    : 'transform 780ms cubic-bezier(0.65, 0, 0.2, 1.15)',
                }}
              >
                {Array.from({ length: 24 }).map((_, i) => {
                  const a = (i * 15 * Math.PI) / 180;
                  const long = i % 6 === 0;
                  const rIn = long ? 104 : 112;
                  const rOut = long ? 128 : 124;
                  return (
                    <line
                      key={i}
                      x1={160 + Math.cos(a) * rIn}
                      y1={160 + Math.sin(a) * rIn}
                      x2={160 + Math.cos(a) * rOut}
                      y2={160 + Math.sin(a) * rOut}
                      stroke={long ? '#34d399' : 'rgba(243,238,217,0.32)'}
                      strokeWidth={long ? 4 : 2}
                      strokeLinecap="round"
                    />
                  );
                })}

                <circle cx="160" cy="160" r="102" fill="#0d1512" stroke="#2b3f36" strokeWidth="2" />
                <circle
                  cx="160"
                  cy="160"
                  r="86"
                  fill="none"
                  stroke="rgba(52,211,153,0.28)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />

                {STACK_GROUPS.map((group, i) => {
                  const deg = i * STEP_DEG - 90;
                  const rad = (deg * Math.PI) / 180;
                  const tx = 160 + Math.cos(rad) * 66;
                  const ty = 160 + Math.sin(rad) * 66;
                  return (
                    <g key={group.label} transform={`translate(${tx}, ${ty})`}>
                      <text
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={i === selectedIdx ? '#34d399' : '#98ABA2'}
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {String(i + 1).padStart(2, '0')}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Center static readout */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-16">
                <span className="font-mono text-[11px] text-emerald-400 tabular-nums">
                  {String(selectedIdx + 1).padStart(2, '0')} /{' '}
                  {String(SEGMENT_COUNT).padStart(2, '0')}
                </span>
                <p className="mt-1 font-display text-lg sm:text-xl font-black text-[#F3EED9] leading-tight">
                  {activeGroup.label}
                </p>
                <p className="mt-1 font-mono text-[10px] text-[#62756C]">DRAG TO SPIN</p>
              </div>
            </div>
          </div>

          {/* Right: Active Domain Stack Details */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,4vw,3.3rem)] font-black tracking-[-0.03em] leading-[1.02] text-[#F3EED9]">
              Tech{' '}
              <span className="font-script italic font-bold text-emerald-400">stack</span>
            </h2>

            <p className="mt-4 text-sm text-[#98ABA2] max-w-md">
              Spin the dial or select a category to inspect the languages, frameworks, and tools I
              work with.
            </p>

            <div className="mt-8 divide-y divide-[#F3EED9]/12 border-y border-[#F3EED9]/12">
              {STACK_GROUPS.map((group, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={group.label}
                    type="button"
                    onClick={() => selectIndex(idx)}
                    className={`w-full py-4 px-4 -mx-4 sm:mx-0 sm:px-5 text-left rounded-xl transition-colors ${
                      active ? 'bg-emerald-400/10' : 'hover:bg-[#F3EED9]/4'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3.5">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            active ? 'text-emerald-400' : 'text-[#62756C]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3
                          className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight ${
                            active ? 'text-[#F3EED9]' : 'text-[#98ABA2]'
                          }`}
                        >
                          {group.label}
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-[#62756C] tabular-nums shrink-0">
                        {group.items.length}
                      </span>
                    </div>

                    {active && (
                      <div className="mt-2.5 pl-7 space-y-2">
                        <p className="text-sm leading-relaxed text-[#98ABA2]">
                          {DOMAIN_NOTES[idx]}
                        </p>
                        <p className="font-mono text-xs sm:text-[13px] leading-relaxed text-emerald-300">
                          {group.items.join(' · ')}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
