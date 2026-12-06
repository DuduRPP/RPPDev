import * as React from 'react';
import { motion } from 'motion/react';
import { useMotionAllowed } from '@/lib/use-motion-allowed';
import { cn } from '@/lib/utils';

interface BorderBeamProps {
  size?: number;
  duration?: number;
  borderWidth?: number;
  colorFrom?: string;
  colorTo?: string;
  className?: string;
  active?: boolean;
}

export function BorderBeam({
  className,
  size = 90,
  duration = 5,
  colorFrom = 'var(--accent)',
  colorTo = 'transparent',
  borderWidth = 1.5,
  active = true,
}: BorderBeamProps) {
  const motionAllowed = useMotionAllowed();

  if (!motionAllowed || !active) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      style={{ '--border-beam-width': `${borderWidth}px` } as React.CSSProperties}
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] border-(length:--border-beam-width) border-transparent',
        '[mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]',
        className,
      )}
    >
      <motion.div
        className="aspect-square"
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          background: `linear-gradient(to left, ${colorFrom}, ${colorFrom}, ${colorTo})`,
        }}
        initial={{ offsetDistance: '0%' }}
        animate={{ offsetDistance: '100%' }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
        }}
      />
    </div>
  );
}
