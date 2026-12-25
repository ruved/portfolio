import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Copy,
  FileText,
  Layers,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { SystemTab } from './ArchitectureExplorer';

interface CommandPaletteProps {
  open: boolean;
  theme: 'dark' | 'light';
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onJumpToSystem: (tab: SystemTab) => void;
}

interface PaletteCommand {
  id: string;
  label: string;
  category: string;
  run: () => void;
}

export function CommandPalette({
  open,
  theme,
  onClose,
  onToggleTheme,
  onOpenResume,
  onJumpToSystem,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, [open, onClose]);

  const commands: PaletteCommand[] = useMemo(
    () => [
      {
        id: 'go-aegisflow',
        label: 'System 01: AegisFlow Hybrid RAG & Policy Gate',
        category: 'Simulator',
        run: () => {
          onJumpToSystem('aegisflow');
          onClose();
        },
      },
      {
        id: 'go-barclays',
        label: 'System 02: Barclays 5M+/day Kafka Outbox & DLQ',
        category: 'Simulator',
        run: () => {
          onJumpToSystem('barclays');
          onClose();
        },
      },
      {
        id: 'go-oracle',
        label: 'System 03: Oracle IC3 Latency Profiler & RBAC Gate',
        category: 'Simulator',
        run: () => {
          onJumpToSystem('oracle');
          onClose();
        },
      },
      {
        id: 'go-exp',
        label: 'Jump to Experience Timeline',
        category: 'Navigate',
        run: () => {
          document
            .getElementById('experience')
            ?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'go-skills',
        label: 'Jump to Technical Stack & Principles',
        category: 'Navigate',
        run: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'go-contact',
        label: 'Jump to Hiring & Contact',
        category: 'Navigate',
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'open-resume',
        label: 'Open ATS Resume Preview / Print PDF',
        category: 'Action',
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.links.email})`,
        category: 'Action',
        run: () => {
          void navigator.clipboard?.writeText(PROFILE.links.email);
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn Profile',
        category: 'External',
        run: () => {
          window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      ...(PROFILE.links.github
        ? [
            {
              id: 'open-github',
              label: 'Open GitHub Profile (github.com/ruved)',
              category: 'External',
              run: () => {
                window.open(PROFILE.links.github!, '_blank', 'noopener,noreferrer');
                onClose();
              },
            },
          ]
        : []),
      ...(PROFILE.links.aegisflowRepo
        ? [
            {
              id: 'open-aegisflow',
              label: 'Open AegisFlow Repository on GitHub',
              category: 'External',
              run: () => {
                window.open(PROFILE.links.aegisflowRepo!, '_blank', 'noopener,noreferrer');
                onClose();
              },
            },
          ]
        : []),
      {
        id: 'toggle-theme',
        label:
          theme === 'dark' ? 'Switch to Light Paper Theme' : 'Switch to Dark Theme',
        category: 'Preferences',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ],
    [onClose, onJumpToSystem, onOpenResume, onToggleTheme, theme]
  );

  const filtered = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#0B0D12]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-zinc-200 px-4 py-3 dark:border-white/[0.08]">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to architecture, experience, resume, or action..."
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            aria-label="Close palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-xs text-slate-500">
              No matching commands.
            </div>
          ) : (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                type="button"
                onClick={cmd.run}
                className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-slate-800 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80"
              >
                <span className="flex items-center gap-2.5">
                  {cmd.id === 'open-resume' ? (
                    <FileText className="h-4 w-4 text-emerald-500" />
                  ) : cmd.id === 'copy-email' ? (
                    <Copy className="h-4 w-4 text-emerald-500" />
                  ) : cmd.id === 'toggle-theme' ? (
                    theme === 'dark' ? (
                      <Sun className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Moon className="h-4 w-4 text-emerald-500" />
                    )
                  ) : (
                    <Layers className="h-4 w-4 text-emerald-500" />
                  )}
                  <span>{cmd.label}</span>
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-slate-400">
                  <span>{cmd.category}</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
