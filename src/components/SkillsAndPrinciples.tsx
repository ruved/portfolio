import { useState } from 'react';
import { ExternalLink, RotateCw } from 'lucide-react';
import { EDUCATION, PROFILE, SKILL_GROUPS } from '../data/profile';
import { FlashCard } from './FlashCard';

interface StackFlashItem {
  id: string;
  title: string;
  frontSummary: string;
  extraCount: string;
  backItems: string[];
}

const STACK_FLASHCARDS: StackFlashItem[] = [
  {
    id: 'backend',
    title: 'Backend & Kafka',
    frontSummary: 'Java 17/21 · Spring Boot · Apache Kafka',
    extraCount: '+7 capabilities',
    backItems: SKILL_GROUPS[1].items,
  },
  {
    id: 'ai',
    title: 'AI & Agentic',
    frontSummary: 'LangGraph · Hybrid RAG · LoRA (Qwen2.5)',
    extraCount: '+9 capabilities',
    backItems: SKILL_GROUPS[3].items,
  },
  {
    id: 'data',
    title: 'Data & Cloud',
    frontSummary: 'Oracle DB · Elasticsearch · Kubernetes',
    extraCount: '+6 capabilities',
    backItems: SKILL_GROUPS[2].items,
  },
  {
    id: 'foundations',
    title: 'Languages & Education',
    frontSummary: 'Jadavpur Univ. B.E. (8.8/10) · Python · C++',
    extraCount: '2 degrees + 4 langs',
    backItems: [
      ...SKILL_GROUPS[0].items,
      ...EDUCATION.map((e) => `${e.institution} (${e.score}, ${e.year})`),
    ],
  },
];

export function SkillsAndPrinciples() {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const allFlipped = STACK_FLASHCARDS.every((item) => flippedMap[item.id]);

  const codingProfiles = [
    PROFILE.links.leetcode
      ? { name: 'LeetCode', url: PROFILE.links.leetcode }
      : null,
    PROFILE.links.codechef
      ? { name: 'CodeChef', url: PROFILE.links.codechef }
      : null,
  ].filter((item): item is { name: string; url: string } => item !== null);

  const toggleAll = () => {
    const nextState = !allFlipped;
    const next: Record<string, boolean> = {};
    for (const item of STACK_FLASHCARDS) {
      next[item.id] = nextState;
    }
    setFlippedMap(next);
  };

  return (
    <section id="skills" className="scroll-mt-16 py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
              Stack &amp; Credentials · Flash Cards
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-[1.75rem] dark:text-white">
              Core toolkit at a glance.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {codingProfiles.map((profile) => (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-3 py-1.5 font-mono text-[11px] text-zinc-800 hover:border-zinc-400 dark:border-white/15 dark:text-zinc-200 dark:hover:border-white/30"
              >
                <span>{profile.name}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}

            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-3.5 py-1.5 font-mono text-[11px] text-zinc-700 transition-colors hover:border-zinc-400 dark:border-white/15 dark:text-zinc-300 dark:hover:border-white/30"
            >
              <RotateCw className="h-3 w-3 text-emerald-500" />
              <span>{allFlipped ? 'Flip All Front' : 'Expand Full Stack'}</span>
            </button>
          </div>
        </div>

        <div
          id="education"
          className="scroll-mt-20 mt-5 grid auto-rows-fr grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STACK_FLASHCARDS.map((card) => (
            <FlashCard
              key={card.id}
              flipped={Boolean(flippedMap[card.id])}
              onToggle={() =>
                setFlippedMap((prev) => ({ ...prev, [card.id]: !prev[card.id] }))
              }
              ariaLabel={`${card.title} flash card. Click to flip for full stack list.`}
              front={
                <>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      {card.extraCount}
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold text-zinc-950 dark:text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {card.frontSummary}
                    </p>
                  </div>
                  <div className="mt-4 flex justify-end border-t border-zinc-200/70 pt-2.5 font-mono text-[10.5px] text-zinc-500 group-hover:text-emerald-500 dark:border-white/[0.07] dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <span>Flip</span>
                      <RotateCw className="h-3 w-3" />
                    </span>
                  </div>
                </>
              }
              back={
                <>
                  <div>
                    <div className="font-display text-xs font-bold text-zinc-950 dark:text-white">
                      {card.title}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {card.backItems.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-emerald-500/25 bg-white/70 px-1.5 py-0.5 font-mono text-[9.5px] leading-tight text-zinc-800 dark:bg-black/40 dark:text-zinc-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2.5 flex justify-end border-t border-emerald-500/20 pt-2 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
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
