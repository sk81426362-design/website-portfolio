import { PROFILE_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="no-print bg-[#070C17] py-8 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="text-xs">
          <p className="font-display font-semibold text-slate-200">
            {PROFILE_INFO.name}
          </p>
          <p className="mt-1 text-slate-500">
            © 2026 {PROFILE_INFO.name} · {PROFILE_INFO.location}
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-5 text-xs font-medium"
        >
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#experience" className="transition-colors hover:text-white">
            Experience
          </a>
          <a href="#credentials" className="transition-colors hover:text-white">
            Credentials
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a
            href={PROFILE_INFO.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cyan-300"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE_INFO.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cyan-300"
          >
            GitHub
          </a>
          <a
            href={PROFILE_INFO.links.credly}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cyan-300"
          >
            Credly
          </a>
        </nav>
      </div>
    </footer>
  );
}
