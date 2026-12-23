import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

const MENU_CHAPTERS = [
  { num: '01', label: 'HOME', href: '#top' },
  { num: '02', label: 'ABOUT', href: '#about' },
  { num: '03', label: 'WORK', href: '#work' },
  { num: '04', label: 'SKILLS', href: '#skills' },
  { num: '05', label: 'CONTACT', href: '#contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      {/* Floating corner UI chrome */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between px-4 py-4 sm:px-7 sm:py-5">
        <a
          href="#top"
          aria-label="Ritesh Kumar home"
          className="pointer-events-auto grid h-11 w-14 sm:h-12 sm:w-16 place-items-center rounded-lg bg-[#F3EED9] text-[#06100B] btn-tactile-light hover:-rotate-3 transition-transform"
        >
          <span className="font-serif italic font-black text-xl sm:text-2xl leading-none tracking-tight">
            RK
          </span>
        </a>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hidden sm:inline-flex h-10 sm:h-11 items-center justify-center rounded-md bg-[#F3EED9] px-4 font-display text-[11px] font-black tracking-[0.06em] text-[#06100B] btn-tactile-light whitespace-nowrap"
          >
            EMAIL
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-md bg-emerald-400 px-4 font-display text-[11px] font-black tracking-[0.06em] text-[#06100B] btn-tactile whitespace-nowrap"
          >
            <Menu className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
            MENU
          </button>
        </div>
      </header>

      {/* Fullscreen Poster Chapter Menu Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between px-6 py-6 sm:px-12 sm:py-8 overflow-y-auto"
          style={{
            background:
              'repeating-radial-gradient(circle at 50% 110%, #0d2b20 0 6vmax, #06140f 6vmax 12vmax)',
          }}
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
            <span className="font-serif italic font-black text-2xl text-[#F3EED9]">
              Ritesh Kumar
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-[#F3EED9] px-4 font-display text-[11px] font-black tracking-[0.06em] text-[#06100B] btn-tactile-light"
            >
              <X className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />
              CLOSE
            </button>
          </div>

          <nav className="mx-auto my-8 w-full max-w-6xl">
            <ul className="space-y-1 sm:space-y-2">
              {MENU_CHAPTERS.map((chapter) => (
                <li key={chapter.href} className="overflow-hidden">
                  <a
                    href={chapter.href}
                    onClick={() => setMenuOpen(false)}
                    className="group inline-flex items-start gap-4 sm:gap-6 py-1 transition-transform duration-200 hover:translate-x-3 hover:-rotate-1"
                  >
                    <span className="poster-title text-[clamp(2.5rem,min(8.5svh,12vw),6.4rem)] leading-[0.98] text-emerald-400 group-hover:text-[#F3EED9] transition-colors">
                      {chapter.label}
                    </span>
                    <span className="mt-2 font-mono text-xs sm:text-sm font-bold text-[#F3EED9]/80 tabular-nums">
                      {chapter.num}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#F3EED9]/15 pt-5 font-display text-xs font-bold tracking-[0.06em] text-[#F3EED9]/90">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-b border-current pb-0.5 hover:text-emerald-300 transition-colors"
              >
                GITHUB
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.previousPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-b border-current pb-0.5 hover:text-emerald-300 transition-colors"
              >
                PREVIOUS PORTFOLIO
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-current pb-0.5 hover:text-emerald-300 transition-colors"
              >
                {PROFILE.email.toUpperCase()}
              </a>
            </div>
            <span className="font-mono text-[11px] text-[#98ABA2]">{PROFILE.location}</span>
          </div>
        </div>
      )}
    </>
  );
}
