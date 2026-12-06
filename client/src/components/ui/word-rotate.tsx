import * as React from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

interface WordRotateProps {
  words: readonly string[];
  duration?: number;
  className?: string;
}

export function WordRotate({ words, duration = 3200, className }: WordRotateProps) {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated || prefersReduced || words.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, duration);
    return () => window.clearInterval(timer);
  }, [duration, hydrated, prefersReduced, words.length]);

  const currentWord = prefersReduced ? words[0] : words[index] ?? words[0];

  if (!hydrated || prefersReduced || words.length <= 1) {
    return <span className={cn('inline-block', className)}>{words[0]}</span>;
  }

  return (
    <MotionConfig reducedMotion="user">
      <span className={cn('relative inline-flex overflow-hidden align-middle', className)}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currentWord}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="inline-block whitespace-nowrap"
          >
            {currentWord}
          </motion.span>
        </AnimatePresence>
      </span>
    </MotionConfig>
  );
}
