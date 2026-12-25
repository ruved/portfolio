import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface FlashCardProps {
  flipped: boolean;
  onToggle: () => void;
  front: ReactNode;
  back: ReactNode;
  ariaLabel: string;
  className?: string;
}

export function FlashCard({
  flipped,
  onToggle,
  front,
  back,
  ariaLabel,
  className = '',
}: FlashCardProps) {
  return (
    <div
      className={`h-full [perspective:1200px] ${className}`}
    >
      <motion.button
        type="button"
        onClick={onToggle}
        aria-pressed={flipped}
        aria-label={ariaLabel}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className="group relative grid h-full w-full cursor-pointer grid-cols-1 grid-rows-1 rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70"
      >
        {/* Front Face */}
        <div
          aria-hidden={flipped}
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className={`col-start-1 row-start-1 flex h-full w-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white/80 p-4 transition-colors group-hover:border-zinc-300 sm:p-5 dark:border-white/[0.08] dark:bg-[#0B0D12]/90 dark:group-hover:border-white/20 ${
            flipped ? 'pointer-events-none' : ''
          }`}
        >
          {front}
        </div>

        {/* Back Face */}
        <div
          aria-hidden={!flipped}
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className={`col-start-1 row-start-1 flex h-full w-full flex-col justify-between rounded-2xl border border-emerald-500/40 bg-emerald-50/40 p-4 sm:p-5 dark:border-emerald-500/35 dark:bg-[#0D1318] ${
            !flipped ? 'pointer-events-none' : ''
          }`}
        >
          {back}
        </div>
      </motion.button>
    </div>
  );
}
