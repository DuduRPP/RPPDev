import * as React from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.35,
  yOffset = 6,
}: BlurFadeProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0.92, y: yOffset }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration, ease: 'easeOut' }}
        className={cn(className)}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
