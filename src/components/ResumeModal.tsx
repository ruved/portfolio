import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
  SYSTEM_CASE_STUDIES,
} from '../data/profile';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const aegisFlow = SYSTEM_CASE_STUDIES[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ruved Aalam Resume Preview"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/75 p-3 backdrop-blur-xs sm:p-6 print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="print-only-sheet relative w-full max-w-4xl rounded-2xl border border-slate-300 bg-white p-6 text-slate-900 shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="font-mono text-xs text-slate-500">
            ATS-Structured Resume · Print or Save as PDF
          </div>
          <div className="flex items-center gap-2">
            {PROFILE.links.resumePdf && (
              <a
                href={PROFILE.links.resumePdf}
                download
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
              aria-label="Close resume preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable ATS Resume Sheet */}
        <div className="space-y-5 text-sm leading-snug text-slate-800">
          <header className="flex flex-col justify-between gap-2 border-b border-slate-300 pb-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950">
                RUVED AALAM
              </h2>
              <p className="text-xs font-medium text-slate-600">
                linkedin.com/in/ruvedaalamcse · github.com/ruved · portfolioruved.netlify.app
              </p>
            </div>
            <div className="font-mono text-xs text-slate-700 sm:text-right">
              <div>{PROFILE.links.email}</div>
            </div>
          </header>

          <p className="text-xs leading-relaxed text-slate-700">
            Senior engineer, 5 years in distributed Java (Kafka, Elasticsearch, Oracle DB),
            plus agentic AI (workflows, RAG, tool calling) for enterprise payroll.
            Targeting lead/senior backend and applied AI/LLM platform roles.
          </p>

          <section>
            <h3 className="border-b border-slate-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-950">
              Experience
            </h3>
            <div className="mt-2.5 space-y-3">
              {EXPERIENCE.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-semibold text-slate-950">
                      {exp.role}, {exp.company}
                    </div>
                    <div className="font-mono text-xs text-slate-600">{exp.period}</div>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-slate-700">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="border-b border-slate-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-950">
              Technical Skills
            </h3>
            <div className="mt-2 space-y-1 text-xs text-slate-700">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <span className="font-semibold text-slate-950">
                    {group.category}:{' '}
                  </span>
                  <span>{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="border-b border-slate-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-950">
              Projects
            </h3>
            <div className="mt-2">
              <div className="font-semibold text-slate-950">
                {aegisFlow.subtitle} | {aegisFlow.period} | {aegisFlow.title}
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-slate-700">
                {aegisFlow.nodes.map((node) => (
                  <li key={node.id}>{node.summary}</li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <h3 className="border-b border-slate-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-950">
              Education
            </h3>
            <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
              {EDUCATION.map((edu) => (
                <li key={edu.institution}>
                  <span className="font-semibold text-slate-950">
                    {edu.institution}
                  </span>{' '}
                  | {edu.degree} | {edu.score} | {edu.year}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
