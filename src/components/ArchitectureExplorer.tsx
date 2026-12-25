import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Database,
  ExternalLink,
  FileCode2,
  FlaskConical,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import {
  AEGIS_ABLATIONS,
  AEGIS_PROOF_LINKS,
  AEGIS_SCENARIOS,
  BARCLAYS_TRADEOFFS,
  KAFKA_FAULT_MODES,
  ORACLE_LATENCY_PROFILER,
  ORACLE_TRADEOFFS,
} from '../data/simulators';

export type SystemTab = 'aegisflow' | 'barclays' | 'oracle';

interface ArchitectureExplorerProps {
  activeTab: SystemTab;
  onSelectTab: (tab: SystemTab) => void;
}

const TABS: { id: SystemTab; code: string; label: string }[] = [
  { id: 'aegisflow', code: '01', label: 'AegisFlow RAG & Policy' },
  { id: 'barclays', code: '02', label: 'Barclays 5M+/day Kafka' },
  { id: 'oracle', code: '03', label: 'Oracle IC3 Latency & RBAC' },
];

export function ArchitectureExplorer({
  activeTab,
  onSelectTab,
}: ArchitectureExplorerProps) {
  const [aegisIdx, setAegisIdx] = useState(0);
  const [pulseCount, setPulseCount] = useState(1);
  const [showAegisTrace, setShowAegisTrace] = useState(false);
  const [showAblations, setShowAblations] = useState(false);
  const [showBarclaysTradeoffs, setShowBarclaysTradeoffs] = useState(false);
  const [showOracleTradeoffs, setShowOracleTradeoffs] = useState(false);
  const [kafkaModeId, setKafkaModeId] = useState<
    'normal' | 'backpressure' | 'fault-recovery'
  >('normal');
  const [tunedAfter, setTunedAfter] = useState(true);
  const [rbacRoleIdx, setRbacRoleIdx] = useState(0);

  const aegis = AEGIS_SCENARIOS[aegisIdx];
  const kafkaMode =
    KAFKA_FAULT_MODES.find((m) => m.id === kafkaModeId) ?? KAFKA_FAULT_MODES[0];
  const rbacSample = ORACLE_LATENCY_PROFILER.rbacRoles[rbacRoleIdx];

  const handleSelectAegis = (index: number) => {
    setAegisIdx(index);
    setPulseCount((c) => c + 1);
  };

  return (
    <section id="architecture" className="scroll-mt-16 pb-8 pt-9 sm:pb-10 sm:pt-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
              Interactive Systems
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-[1.75rem] dark:text-white">
              Inspect the architecture live.
            </h2>
          </div>
          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            Visual pipelines first · Expand drawers for JSON, tradeoffs &amp; repo proof
          </p>
        </div>

        {/* Minimal Pill Tab Switcher */}
        <div
          role="tablist"
          aria-label="Interactive system simulators"
          className="mt-5 flex flex-wrap gap-2 border-b border-zinc-200/80 pb-3.5 dark:border-white/[0.08]"
        >
          {TABS.map((tab) => {
            const selected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectTab(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  selected
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="sys-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-zinc-300 bg-white shadow-xs dark:border-white/15 dark:bg-white/[0.07]"
                  />
                )}
                <span className="relative z-10 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  {tab.code}
                </span>
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Unified Canvas Surface */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/80 backdrop-blur-sm dark:border-white/[0.08] dark:bg-[#0B0D12]/90">
          {activeTab === 'aegisflow' && (
            <motion.div
              key="aegisflow"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16 }}
              className="p-4 sm:p-6"
            >
              <div className="flex flex-col gap-3 border-b border-zinc-200/80 pb-4 lg:flex-row lg:items-center lg:justify-between dark:border-white/[0.07]">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>AEGISFLOW v1.0 · 163/163 TESTS · 0/175 BYPASSES</span>
                  {PROFILE.links.aegisflowRepo && (
                    <a
                      href={PROFILE.links.aegisflowRepo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
                    >
                      <span>GitHub Repo</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {AEGIS_SCENARIOS.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => handleSelectAegis(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        idx === aegisIdx
                          ? 'border-emerald-500/60 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                          : 'border-zinc-200 text-zinc-600 hover:border-zinc-300 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/25'
                      }`}
                    >
                      <Play className="h-3 w-3" />
                      <span>{sc.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Prompt Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-4 py-2.5 font-mono text-xs dark:border-white/[0.07] dark:bg-black/40">
                <div className="min-w-0 truncate">
                  <span className="text-emerald-600 dark:text-emerald-400">
                    $ prompt &gt;{' '}
                  </span>
                  <span className="text-zinc-900 dark:text-zinc-100">
                    "{aegis.prompt}"
                  </span>
                </div>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {aegis.citationBadge}
                </span>
              </div>

              {/* Animated SVG Signal Pipeline */}
              <div className="mt-3.5 overflow-x-auto pb-1">
                <svg
                  key={pulseCount}
                  viewBox="0 0 860 112"
                  className="h-24 w-full min-w-[660px]"
                  aria-label="AegisFlow animated data pipeline"
                >
                  {[
                    { x1: 155, x2: 225 },
                    { x1: 380, x2: 450 },
                    { x1: 605, x2: 675 },
                  ].map((line, i) => (
                    <line
                      key={i}
                      x1={line.x1}
                      y1={56}
                      x2={line.x2}
                      y2={56}
                      stroke={
                        i === 2 && !aegis.policyDecision.allowed
                          ? '#f43f5e'
                          : '#10b981'
                      }
                      strokeWidth="2"
                      className="animate-beam"
                    />
                  ))}

                  {[
                    {
                      x: 10,
                      title: '1. Hybrid Retrieval',
                      sub: aegis.cacheStatus,
                      ok: true,
                    },
                    {
                      x: 225,
                      title: '2. RRF + E5 Context',
                      sub: `${aegis.tokenBudget.used}/${aegis.tokenBudget.limit} tok cap`,
                      ok: true,
                    },
                    {
                      x: 450,
                      title: '3. LangGraph + LoRA',
                      sub: aegis.checkpointId,
                      ok: true,
                    },
                    {
                      x: 675,
                      title: '4. Policy Boundary',
                      sub: aegis.policyDecision.allowed
                        ? 'ALLOWED · SHA-256 Audit'
                        : 'DENIED · 0% Bypass',
                      ok: aegis.policyDecision.allowed,
                    },
                  ].map((node) => (
                    <g key={node.title} transform={`translate(${node.x}, 20)`}>
                      <rect
                        width="175"
                        height="72"
                        rx="12"
                        className={
                          node.ok
                            ? 'fill-zinc-100 stroke-zinc-300 dark:fill-[#11151E] dark:stroke-white/15'
                            : 'fill-rose-500/10 stroke-rose-500/60'
                        }
                        strokeWidth="1.2"
                      />
                      <text
                        x="14"
                        y="30"
                        className="fill-zinc-950 font-sans text-[12px] font-semibold dark:fill-white"
                      >
                        {node.title}
                      </text>
                      <text
                        x="14"
                        y="50"
                        className={
                          node.ok
                            ? 'fill-emerald-600 font-mono text-[10.5px] dark:fill-emerald-400'
                            : 'fill-rose-500 font-mono text-[10.5px]'
                        }
                      >
                        {node.sub}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Compact Verdict Bar + Progressive Disclosure Toggles */}
              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-zinc-200/80 pt-4 sm:flex-row sm:items-center dark:border-white/[0.07]">
                <div className="flex items-center gap-2 text-xs">
                  {aegis.policyDecision.allowed ? (
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <ShieldAlert className="h-4 w-4 shrink-0 text-rose-500" />
                  )}
                  <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                    {aegis.policyDecision.rule}
                  </span>
                  <span className="hidden text-zinc-500 md:inline dark:text-zinc-400">
                    — {aegis.policyDecision.note}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAegisTrace((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-3 py-1 font-mono text-[11px] text-zinc-700 hover:border-zinc-400 dark:border-white/15 dark:text-zinc-300 dark:hover:border-white/30"
                  >
                    <span>
                      {showAegisTrace ? 'Hide Trace & Proof' : 'Trace, JSON & Proof'}
                    </span>
                    <ChevronDown
                      className={`h-3 w-3 transition-transform ${
                        showAegisTrace ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowAblations((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-3 py-1 font-mono text-[11px] text-zinc-700 hover:border-zinc-400 dark:border-white/15 dark:text-zinc-300 dark:hover:border-white/30"
                  >
                    <FlaskConical className="h-3 w-3 text-emerald-500" />
                    <span>{showAblations ? 'Hide Ablations' : 'Ablations (E3–E10)'}</span>
                  </button>
                </div>
              </div>

              {/* Collapsed-by-Default Deep Trace + Direct Repo Proof Links */}
              {showAegisTrace && (
                <div className="mt-5 space-y-5 border-t border-zinc-200/80 pt-5 dark:border-white/[0.07]">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        RRF Hybrid Retrieval Scores
                      </div>
                      <div className="mt-3 space-y-3">
                        {aegis.retrievalMatches.map((match) => (
                          <div
                            key={match.chunkId}
                            className="border-b border-zinc-200/60 pb-3 last:border-b-0 dark:border-white/[0.06]"
                          >
                            <div className="flex items-center justify-between font-mono text-xs">
                              <span className="text-zinc-900 dark:text-zinc-200">
                                {match.source}{' '}
                                <span className="text-zinc-400">({match.chunkId})</span>
                              </span>
                              <span className="text-emerald-600 dark:text-emerald-400">
                                RRF {match.rrfScore.toFixed(3)}
                              </span>
                            </div>
                            <div className="mt-2 grid grid-cols-2 gap-3 font-mono text-[10px] text-zinc-500">
                              <div>
                                <div className="flex justify-between">
                                  <span>ChromaDB Dense</span>
                                  <span>{match.denseScore.toFixed(2)}</span>
                                </div>
                                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                                  <div
                                    style={{ width: `${match.denseScore * 100}%` }}
                                    className="h-full rounded-full bg-sky-500"
                                  />
                                </div>
                              </div>
                              <div>
                                <div className="flex justify-between">
                                  <span>SQLite FTS5 BM25</span>
                                  <span>{match.bm25Score.toFixed(2)}</span>
                                </div>
                                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                                  <div
                                    style={{ width: `${match.bm25Score * 100}%` }}
                                    className="h-full rounded-full bg-emerald-500"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-6 lg:border-l lg:border-zinc-200/80 lg:pl-6 dark:lg:border-white/[0.07]">
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        <span>Tool Proposal Payload</span>
                        <span>
                          E5 Cap: {aegis.tokenBudget.used}/{aegis.tokenBudget.limit} tok
                        </span>
                      </div>
                      <pre className="mt-3 overflow-x-auto rounded-xl border border-zinc-200/80 bg-zinc-50 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-800 dark:border-white/[0.07] dark:bg-black/50 dark:text-zinc-200">
                        {aegis.toolCallJson}
                      </pre>
                    </div>
                  </div>

                  {/* Verified Repo Artifact Links */}
                  <div className="border-t border-zinc-200/60 pt-4 dark:border-white/[0.06]">
                    <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <FileCode2 className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Verified Source Artifacts (github.com/ruved/AegisFlow)</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {AEGIS_PROOF_LINKS.map((artifact) => (
                        <a
                          key={artifact.path}
                          href={artifact.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[11px] text-zinc-700 transition-colors hover:border-emerald-500/50 hover:text-zinc-950 dark:border-white/10 dark:bg-black/40 dark:text-zinc-300 dark:hover:text-white"
                        >
                          <span>{artifact.label}</span>
                          <span className="text-zinc-400">({artifact.path})</span>
                          <ExternalLink className="h-3 w-3 text-emerald-500" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Collapsed-by-Default Ablations */}
              {showAblations && (
                <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 border-t border-zinc-200/80 pt-5 sm:grid-cols-2 dark:border-white/[0.07]">
                  {AEGIS_ABLATIONS.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 border-b border-zinc-200/60 pb-2.5 text-xs dark:border-white/[0.06]"
                    >
                      <div>
                        <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                          {item.area}
                        </span>
                        <div className="mt-0.5 text-zinc-500 dark:text-zinc-400">
                          {item.impact}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          item.status === 'ACCEPTED'
                            ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-500/12 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'barclays' && (
            <motion.div
              key="barclays"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16 }}
              className="p-4 sm:p-6"
            >
              <div className="flex flex-col gap-3 border-b border-zinc-200/80 pb-4 lg:flex-row lg:items-center lg:justify-between dark:border-white/[0.07]">
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  <Activity className="h-3.5 w-3.5" />
                  <span>BARCLAYS · 5M+ DAILY KAFKA EVENTS &amp; OUTBOX REPLAY</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {KAFKA_FAULT_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setKafkaModeId(mode.id)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        mode.id === kafkaModeId
                          ? 'border-emerald-500/60 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                          : 'border-zinc-200 text-zinc-600 hover:border-zinc-300 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/25'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3.5 overflow-x-auto pb-1">
                <svg
                  viewBox="0 0 860 175"
                  className="h-36 w-full min-w-[660px]"
                  aria-label="Barclays Kafka Outbox and DLQ flow"
                >
                  <line
                    x1="165"
                    y1="52"
                    x2="230"
                    y2="52"
                    stroke="#10b981"
                    strokeWidth="2"
                    className="animate-beam"
                  />
                  <line
                    x1="385"
                    y1="52"
                    x2="450"
                    y2="52"
                    stroke={kafkaModeId === 'backpressure' ? '#f59e0b' : '#10b981'}
                    strokeWidth="2"
                    className="animate-beam"
                  />
                  <line
                    x1="605"
                    y1="52"
                    x2="675"
                    y2="52"
                    stroke={kafkaModeId === 'fault-recovery' ? '#f59e0b' : '#10b981'}
                    strokeWidth="2"
                    className="animate-beam"
                  />
                  <path
                    d="M 527 86 L 527 132 L 675 132"
                    fill="none"
                    stroke={kafkaModeId === 'fault-recovery' ? '#f59e0b' : '#52525b'}
                    strokeWidth={kafkaModeId === 'fault-recovery' ? '2.2' : '1.2'}
                    className={kafkaModeId === 'fault-recovery' ? 'animate-beam' : ''}
                  />

                  {[
                    { x: 10, title: 'Spring Boot + ACID', sub: kafkaMode.outboxState },
                    { x: 230, title: 'Kafka Producer', sub: kafkaMode.kafkaAck },
                    { x: 450, title: 'Backpressure Consumer', sub: kafkaMode.consumerState },
                    { x: 675, title: 'Elasticsearch Shards', sub: kafkaMode.esState },
                  ].map((node) => (
                    <g key={node.title} transform={`translate(${node.x}, 18)`}>
                      <rect
                        width="175"
                        height="68"
                        rx="12"
                        className="fill-zinc-100 stroke-zinc-300 dark:fill-[#11151E] dark:stroke-white/15"
                        strokeWidth="1.2"
                      />
                      <text
                        x="14"
                        y="28"
                        className="fill-zinc-950 font-sans text-[12px] font-semibold dark:fill-white"
                      >
                        {node.title}
                      </text>
                      <text
                        x="14"
                        y="48"
                        className="fill-emerald-600 font-mono text-[10px] dark:fill-emerald-400"
                      >
                        {node.sub}
                      </text>
                    </g>
                  ))}

                  <g transform="translate(675, 102)">
                    <rect
                      width="175"
                      height="58"
                      rx="12"
                      className={
                        kafkaModeId === 'fault-recovery'
                          ? 'fill-amber-500/12 stroke-amber-400/70'
                          : 'fill-zinc-100/70 stroke-zinc-300/70 dark:fill-[#0E1118] dark:stroke-white/10'
                      }
                      strokeWidth="1.2"
                    />
                    <text
                      x="14"
                      y="24"
                      className="fill-zinc-950 font-sans text-[11.5px] font-semibold dark:fill-white"
                    >
                      Automated DLQ Replay
                    </text>
                    <text
                      x="14"
                      y="42"
                      className={
                        kafkaModeId === 'fault-recovery'
                          ? 'fill-amber-500 font-mono text-[10px] dark:fill-amber-300'
                          : 'fill-zinc-500 font-mono text-[10px]'
                      }
                    >
                      {kafkaMode.dlqState}
                    </text>
                  </g>
                </svg>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-zinc-200/80 pt-4 sm:flex-row sm:items-center dark:border-white/[0.07]">
                <p className="max-w-2xl text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-300">
                  {kafkaMode.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                    {kafkaMode.invariant}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowBarclaysTradeoffs((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-3 py-1 font-mono text-[11px] text-zinc-700 hover:border-zinc-400 dark:border-white/15 dark:text-zinc-300 dark:hover:border-white/30"
                  >
                    <span>
                      {showBarclaysTradeoffs
                        ? 'Hide Tradeoffs'
                        : 'Engineering Tradeoffs'}
                    </span>
                    <ChevronDown
                      className={`h-3 w-3 transition-transform ${
                        showBarclaysTradeoffs ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              {showBarclaysTradeoffs && (
                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-zinc-200/80 pt-5 md:grid-cols-3 dark:border-white/[0.07]">
                  {BARCLAYS_TRADEOFFS.map((item) => (
                    <div
                      key={item.decision}
                      className="border-b border-zinc-200/60 pb-3 md:border-b-0 md:border-r md:pr-4 md:last:border-r-0 dark:border-white/[0.06]"
                    >
                      <div className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.decision}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'oracle' && (
            <motion.div
              key="oracle"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16 }}
              className="p-4 sm:p-6"
            >
              <div className="flex flex-col gap-3 border-b border-zinc-200/80 pb-4 lg:flex-row lg:items-center lg:justify-between dark:border-white/[0.07]">
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  <Zap className="h-3.5 w-3.5" />
                  <span>ORACLE IC3 · JVM/SQL PROFILER &amp; RBAC TOOL GATE</span>
                </div>

                <div className="inline-flex shrink-0 rounded-full border border-zinc-200 bg-zinc-100 p-1 dark:border-white/10 dark:bg-black/40">
                  <button
                    type="button"
                    onClick={() => setTunedAfter(false)}
                    className={`whitespace-nowrap rounded-full px-3.5 py-1 font-mono text-xs transition-colors ${
                      !tunedAfter
                        ? 'bg-white text-zinc-950 shadow-xs dark:bg-white/15 dark:text-white'
                        : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
                    }`}
                  >
                    Baseline
                  </button>
                  <button
                    type="button"
                    onClick={() => setTunedAfter(true)}
                    className={`whitespace-nowrap rounded-full px-3.5 py-1 font-mono text-xs transition-colors ${
                      tunedAfter
                        ? 'bg-emerald-500 font-semibold text-zinc-950'
                        : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
                    }`}
                  >
                    After Tuning
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-6">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="flex items-center gap-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        <Cpu className="h-4 w-4 text-emerald-500" />
                        {ORACLE_LATENCY_PROFILER.restApi.label}
                      </span>
                      <span className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                        {tunedAfter
                          ? `${ORACLE_LATENCY_PROFILER.restApi.afterMs} ms (~30% ↓)`
                          : `${ORACLE_LATENCY_PROFILER.restApi.beforeMs} ms`}
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                      <motion.div
                        animate={{
                          width: tunedAfter ? `${(405 / 580) * 100}%` : '100%',
                        }}
                        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                        className={`h-full rounded-full ${
                          tunedAfter ? 'bg-emerald-500' : 'bg-zinc-500'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="flex items-center gap-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        <Database className="h-4 w-4 text-emerald-500" />
                        {ORACLE_LATENCY_PROFILER.batchQuery.label}
                      </span>
                      <span className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                        {tunedAfter
                          ? `${ORACLE_LATENCY_PROFILER.batchQuery.afterSec} s (~40% ↓)`
                          : `${ORACLE_LATENCY_PROFILER.batchQuery.beforeSec}.0 s`}
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                      <motion.div
                        animate={{
                          width: tunedAfter ? `${(8.4 / 14) * 100}%` : '100%',
                        }}
                        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                        className={`h-full rounded-full ${
                          tunedAfter ? 'bg-emerald-500' : 'bg-zinc-500'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 lg:border-l lg:border-zinc-200/80 lg:pl-6 dark:lg:border-white/[0.07]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      RBAC Tool Gate
                    </span>
                    <div className="flex gap-1.5">
                      {ORACLE_LATENCY_PROFILER.rbacRoles.map((r, i) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setRbacRoleIdx(i)}
                          className={`rounded-full border px-2.5 py-1 font-mono text-[10.5px] transition-colors ${
                            i === rbacRoleIdx
                              ? 'border-emerald-500/60 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                              : 'border-zinc-200 text-zinc-500 dark:border-white/10 dark:text-zinc-400'
                          }`}
                        >
                          {r.id === 'analyst' ? 'Analyst Role' : 'Auditor Role'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl border border-zinc-200/80 bg-zinc-50 p-3.5 font-mono text-xs dark:border-white/[0.07] dark:bg-black/50">
                    <div className="text-zinc-900 dark:text-zinc-100">
                      {rbacSample.tool}
                    </div>
                    <div
                      className={`mt-2.5 flex items-start gap-2 rounded-lg px-3 py-2 ${
                        rbacSample.rbacAuthorized
                          ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-500/12 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {rbacSample.rbacAuthorized ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>{rbacSample.result}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex justify-end border-t border-zinc-200/80 pt-4 dark:border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => setShowOracleTradeoffs((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-3 py-1 font-mono text-[11px] text-zinc-700 hover:border-zinc-400 dark:border-white/15 dark:text-zinc-300 dark:hover:border-white/30"
                >
                  <span>
                    {showOracleTradeoffs
                      ? 'Hide Tradeoffs'
                      : 'Engineering Tradeoffs'}
                  </span>
                  <ChevronDown
                    className={`h-3 w-3 transition-transform ${
                      showOracleTradeoffs ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {showOracleTradeoffs && (
                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-zinc-200/80 pt-5 md:grid-cols-3 dark:border-white/[0.07]">
                  {ORACLE_TRADEOFFS.map((item) => (
                    <div
                      key={item.decision}
                      className="border-b border-zinc-200/60 pb-3 md:border-b-0 md:border-r md:pr-4 md:last:border-r-0 dark:border-white/[0.06]"
                    >
                      <div className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.decision}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>

      <div className="hairline-x mt-8 h-px w-full" />
    </section>
  );
}
