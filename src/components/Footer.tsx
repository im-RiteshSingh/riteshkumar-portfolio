import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[#F3EED9]/12 bg-[#070a09]/55 backdrop-blur-sm py-7">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-display text-[11px] font-bold tracking-[0.06em] text-[#F3EED9]/75">
        <p>
          © {new Date().getFullYear()} {PROFILE.name.toUpperCase()} <span aria-hidden="true">·</span>{' '}
          {PROFILE.location.toUpperCase()}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            GITHUB
          </a>
          <a
            href={PROFILE.previousPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            PREVIOUS PORTFOLIO
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            EMAIL
          </a>
        </div>
      </div>
    </footer>
  );
}
