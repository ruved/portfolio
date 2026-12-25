import { useEffect, useState } from 'react';
import { Command, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: 'architecture', label: 'Simulators', href: '#architecture' },
  { id: 'experience', label: 'Track Record', href: '#experience' },
  { id: 'skills', label: 'Stack', href: '#skills' },
  { id: 'contact', label: 'Connect', href: '#contact' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenResume,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const updateActive = () => {
      if (window.scrollY < 120) {
        setActiveId('');
        return;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveId('contact');
        return;
      }
      const probeY = window.innerHeight * 0.35;
      let current = '';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          current = sec.id;
          break;
        }
        if (rect.top <= probeY) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-zinc-200/70 bg-[#FAF9F6]/80 backdrop-blur-xl transition-colors dark:border-white/[0.07] dark:bg-[#050608]/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-zinc-950 dark:text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-300 bg-zinc-950 font-mono text-[11px] font-semibold text-white transition-colors group-hover:border-emerald-400/60 dark:border-white/15 dark:bg-white/[0.04]">
            RA<span className="text-emerald-400">.</span>
          </span>
          <span className="font-display text-sm font-semibold tracking-tight">
            {PROFILE.name}
          </span>
          <span className="hidden font-mono text-[11px] text-zinc-500 sm:inline dark:text-zinc-500">
            / IC3 @ Oracle
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100/80 px-3 py-1 font-mono text-[11px] text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 lg:inline-flex dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white"
            aria-label="Open quick navigation command palette"
          >
            <Command className="h-3 w-3" />
            <span>Jump</span>
            <kbd className="text-[10px] text-zinc-500">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-400 sm:inline-flex dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-white/30 dark:hover:bg-white/[0.08]"
          >
            <FileText className="h-3 w-3 text-emerald-500 dark:text-emerald-400" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 md:hidden dark:border-white/10 dark:text-zinc-200"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-[#FAF9F6] px-4 py-3 md:hidden dark:border-white/[0.08] dark:bg-[#080A0E]">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-200/50 dark:text-zinc-300 dark:hover:bg-white/[0.05]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="mt-1 flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-left text-sm font-medium text-zinc-900 dark:border-white/10 dark:text-zinc-100"
            >
              <FileText className="h-4 w-4 text-emerald-500" />
              <span>View / Save Resume PDF</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
