import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
} from 'lucide-react';
import { IMPACT_METRICS, PROFILE } from '../data/profile';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.links.email}`;
    }
  };

  const showPhoto = Boolean(PROFILE.links.avatarImage) && !avatarFailed;

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="dot-matrix pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-300/80 bg-white/70 px-3 py-1 text-[11px] font-medium text-zinc-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono tracking-wide">
                IC3 @ ORACLE · TIER-1 BACKEND &amp; APPLIED AI
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] dark:bg-gradient-to-b dark:from-white dark:via-white dark:to-zinc-400 dark:bg-clip-text dark:text-transparent">
              Distributed Java Systems &amp; Production Agentic AI.
            </h1>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-400">
              <span className="font-medium text-zinc-950 dark:text-zinc-100">Ruved Aalam</span> — 5M+ event/day Kafka streams, sub-second Oracle JVM APIs &amp; local LoRA agentic systems.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="#architecture"
                className="group relative inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <span>Launch Live Simulators</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white/80 px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 dark:border-white/15 dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-white/30 dark:hover:bg-white/[0.06]"
              >
                <FileText className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                <span>Resume</span>
              </button>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white/80 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-400 dark:border-white/10 dark:bg-transparent dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>

              {PROFILE.links.github && (
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white/80 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-400 dark:border-white/10 dark:bg-transparent dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full px-3 py-2 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Copied email
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.links.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Editorial Portrait / Identity Orbit Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center lg:col-span-4 lg:items-end"
          >
            <div className="relative flex flex-col items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-emerald-500/10 blur-2xl dark:bg-emerald-500/12"
              />
              <div className="relative flex aspect-[4/5] w-44 items-center justify-center rounded-3xl border border-zinc-300/80 p-1.5 sm:w-52 dark:border-white/10">
                <div className="relative h-full w-full overflow-hidden rounded-[20px] border border-zinc-300/90 bg-zinc-100 dark:border-white/15 dark:bg-[#0B0E14]">
                  {showPhoto ? (
                    <>
                      <img
                        src={PROFILE.links.avatarImage ?? undefined}
                        alt="Ruved Aalam portrait"
                        onError={() => setAvatarFailed(true)}
                        className="h-full w-full object-cover object-center contrast-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-black/10 dark:bg-gradient-to-t dark:from-[#050608]/55 dark:via-transparent dark:to-transparent dark:ring-white/10"
                      />
                    </>
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center">
                      <svg
                        viewBox="0 0 200 200"
                        className="absolute inset-0 h-full w-full opacity-55"
                        aria-hidden="true"
                      >
                        <circle
                          cx="100"
                          cy="100"
                          r="78"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="0.75"
                          strokeDasharray="4 6"
                          className="text-emerald-500/50"
                        />
                        <circle
                          cx="100"
                          cy="100"
                          r="54"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="0.75"
                          className="text-zinc-400/30 dark:text-white/15"
                        />
                      </svg>
                      <span className="font-display text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
                        RA<span className="text-emerald-500">.</span>
                      </span>
                      <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                        Java · AI Systems
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-4 text-center font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                Oracle IC3 · ex-Barclays · Jadavpur Univ. ’21
              </div>
            </div>
          </motion.div>
        </div>

        {/* Open Hairline Metric Strip (Zero Card Boxes) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-10 border-t border-zinc-200/80 pt-6 dark:border-white/[0.08]"
        >
          <div className="grid grid-cols-2 gap-y-5 lg:grid-cols-4 lg:divide-x lg:divide-zinc-200/80 dark:lg:divide-white/[0.08]">
            {IMPACT_METRICS.map((metric, idx) => (
              <div
                key={metric.id}
                className={idx === 0 ? 'lg:pr-5' : 'lg:px-5'}
              >
                <div className="font-mono text-[10.5px] text-emerald-600 dark:text-emerald-400">
                  {metric.delta}
                </div>
                <div className="mt-0.5 font-display text-xl font-bold tracking-tight whitespace-nowrap text-zinc-950 sm:text-2xl dark:text-white">
                  {metric.value}
                </div>
                <div className="mt-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {metric.label}
                </div>
                <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-500">
                  {metric.context}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="hairline-x h-px w-full" />
    </section>
  );
}
