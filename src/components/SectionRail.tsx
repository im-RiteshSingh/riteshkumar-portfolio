import { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'top', num: '01', label: 'Intro' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'work', num: '03', label: 'Work' },
  { id: 'skills', num: '04', label: 'Skills' },
  { id: 'contact', num: '05', label: 'Contact' },
];

export function SectionRail() {
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const elements = CHAPTERS.map((chapter) => document.getElementById(chapter.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Chapter progress navigation"
      className="hidden xl:flex fixed right-7 top-1/2 -translate-y-1/2 z-30 flex-col gap-3"
    >
      {CHAPTERS.map((chapter) => {
        const active = activeId === chapter.id;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            title={chapter.label}
            aria-label={`Jump to ${chapter.label}`}
            className="group flex items-center justify-end gap-2.5 text-right"
          >
            <span
              className={`font-mono text-[10px] tracking-wider transition-all duration-150 ${
                active
                  ? 'opacity-100 text-emerald-400'
                  : 'opacity-0 group-hover:opacity-100 text-[#F3EED9]'
              }`}
            >
              {chapter.num}
            </span>
            <span
              className={`h-[2px] transition-all duration-200 ${
                active
                  ? 'w-7 bg-emerald-400'
                  : 'w-3 bg-[#F3EED9]/25 group-hover:w-5 group-hover:bg-[#F3EED9]/70'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
