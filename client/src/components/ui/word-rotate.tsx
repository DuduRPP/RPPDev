import * as React from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

interface WordRotatePair {
  primary: string;
  secondary: string;
}

interface WordRotateProps {
  pairs: readonly WordRotatePair[];
  duration?: number;
  className?: string;
}

export function WordRotate({ pairs, duration = 3600, className }: WordRotateProps) {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated || prefersReduced !== false || pairs.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % pairs.length);
    }, duration);
    return () => window.clearInterval(timer);
  }, [duration, hydrated, pairs.length, prefersReduced]);

  const current = prefersReduced !== false ? pairs[0] : pairs[index] ?? pairs[0];

  if (!hydrated || prefersReduced !== false || pairs.length <= 1) {
    return (
      <div className={cn('flex flex-wrap items-center gap-x-2.5 gap-y-1.5', className)}>
        <span className="inline-flex items-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2.5 py-1 text-[var(--accent-text-dark)]">
          {pairs[0].primary}
        </span>
        <span className="text-[var(--text-secondary)]">
          <span aria-hidden="true" className="mr-1.5 text-[var(--text-muted)]">·</span>
          {pairs[0].secondary}
        </span>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className={cn('flex flex-wrap items-center gap-x-2.5 gap-y-1.5', className)}>
        <span className="inline-flex overflow-hidden rounded-lg border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2.5 py-1 text-[var(--accent-text-dark)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current.primary}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="inline-block whitespace-nowrap"
            >
              {current.primary}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="inline-flex items-center overflow-hidden text-[var(--text-secondary)]">
          <span aria-hidden="true" className="mr-1.5 text-[var(--text-muted)]">·</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current.secondary}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="inline-block whitespace-nowrap"
            >
              {current.secondary}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
    </MotionConfig>
  );
}
