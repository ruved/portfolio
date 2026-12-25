import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { FlashCard } from './FlashCard';

interface RoleFlashItem {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  headlineMetric: string;
  shortTags: string[];
  details: string[];
}

const EXPERIENCE_FLASHCARDS: RoleFlashItem[] = [
  {
    id: 'oracle',
    company: 'Oracle',
    role: 'Senior Software Engineer IC3',
    period: 'Nov 2024 – Present',
    current: true,
    headlineMetric: '~30% ↓ REST p95 · ~40% ↓ Batch SQL · Agentic Payroll',
    shortTags: ['Java 17/21', 'Oracle DB', 'RBAC Agents'],
    details: [
      'Led Payroll-to-Payslip & Analytical Reporting localization + end-to-end NL agentic payroll app.',
      'Built RBAC schema-validated Java tool backend enforcing per-user permissions.',
      'Cut REST p95 (580 → 405 ms) & batch SQL (14 → 8.4 s) via JVM/index/cache tuning.',
    ],
  },
  {
    id: 'barclays',
    company: 'Barclays',
    role: 'Full Stack Java Developer',
    period: 'Jun 2022 – Nov 2024',
    headlineMetric: '5M+ Kafka Events/Day · Outbox & DLQ · Elasticsearch',
    shortTags: ['Apache Kafka', 'Spring Boot', 'Elasticsearch'],
    details: [
      'Built greenfield Spring Boot + Kafka microservices at 5M+ daily events with backpressure.',
      'Transactional outbox, idempotent producers (acks=all) & automated DLQ replay.',
      'Custom Elasticsearch shard layout & multithreaded regional compliance pipelines.',
    ],
  },
  {
    id: 'maq',
    company: 'MAQ Software',
    role: 'Software Engineer',
    period: 'Aug 2021 – Jun 2022',
    headlineMetric: 'Multi-TB Azure Databricks · 10% ↓ Spark Runtime',
    shortTags: ['Databricks', 'Spark', 'PySpark'],
    details: [
      'Built Azure Databricks & Apache Spark ETL workflows on multi-terabyte datasets.',
      'Optimized Spark transformations, cutting pipeline runtimes by 10%.',
    ],
  },
];

export function ExperienceTimeline() {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const allFlipped = EXPERIENCE_FLASHCARDS.every((item) => flippedMap[item.id]);

  const toggleOne = (id: string) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    const nextState = !allFlipped;
    const next: Record<string, boolean> = {};
    for (const item of EXPERIENCE_FLASHCARDS) {
      next[item.id] = nextState;
    }
    setFlippedMap(next);
  };

  return (
    <section id="experience" className="scroll-mt-16 py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
              Track Record · Interactive Flash Cards
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-[1.75rem] dark:text-white">
              5 years of production ownership.
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-zinc-300 px-3.5 py-1.5 font-mono text-[11px] text-zinc-700 transition-colors hover:border-zinc-400 sm:self-auto dark:border-white/15 dark:text-zinc-300 dark:hover:border-white/30"
          >
            <RotateCw className="h-3 w-3 text-emerald-500" />
            <span>{allFlipped ? 'Flip All Front' : 'Flip All Details'}</span>
          </button>
        </div>

        <div className="mt-5 grid auto-rows-fr grid-cols-1 gap-3.5 md:grid-cols-3">
          {EXPERIENCE_FLASHCARDS.map((item) => (
            <FlashCard
              key={item.id}
              flipped={Boolean(flippedMap[item.id])}
              onToggle={() => toggleOne(item.id)}
              ariaLabel={`${item.company} ${item.role} flash card. Click to flip for details.`}
              front={
                <>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] text-zinc-500 dark:text-zinc-400">
                        {item.period}
                      </span>
                      {item.current && (
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9.5px] font-medium text-emerald-600 dark:text-emerald-400">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-zinc-950 dark:text-white">
                      {item.company}
                    </h3>
                    <div className="mt-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                      {item.role}
                    </div>
                    <p className="mt-3.5 font-mono text-[11.5px] leading-relaxed text-emerald-700 dark:text-emerald-300">
                      {item.headlineMetric}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-200/70 pt-3 dark:border-white/[0.07]">
                    <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      {item.shortTags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] text-zinc-500 group-hover:text-emerald-500 dark:text-zinc-400">
                      <span>Flip</span>
                      <RotateCw className="h-3 w-3" />
                    </span>
                  </div>
                </>
              }
              back={
                <>
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-emerald-500/20 pb-2">
                      <span className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                        {item.company} · {item.role}
                      </span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5">
                      {item.details.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-[11.5px] leading-snug text-zinc-700 dark:text-zinc-200"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-500" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 flex justify-end border-t border-emerald-500/20 pt-2.5 font-mono text-[10.5px] text-emerald-600 dark:text-emerald-400">
                    <span className="inline-flex items-center gap-1">
                      <span>Flip back</span>
                      <RotateCw className="h-3 w-3" />
                    </span>
                  </div>
                </>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
