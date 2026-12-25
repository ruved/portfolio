import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="no-print border-t border-zinc-200/80 py-8 dark:border-white/[0.07]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-zinc-500">
        <div>
          © {new Date().getFullYear()} {PROFILE.name} · Distributed Java &amp; Applied AI
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-300"
          >
            LinkedIn
          </a>
          {PROFILE.links.github && (
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-900 dark:hover:text-zinc-300"
            >
              GitHub
            </a>
          )}
          <a
            href={`mailto:${PROFILE.links.email}`}
            className="hover:text-zinc-900 dark:hover:text-zinc-300"
          >
            {PROFILE.links.email}
          </a>
          <span className="hidden sm:inline">⌘K / Ctrl+K</span>
        </div>
      </div>
    </footer>
  );
}
