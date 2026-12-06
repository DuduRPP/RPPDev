import * as React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { useMotionAllowed } from '@/lib/use-motion-allowed';
import { cn } from '@/lib/utils';

interface MagicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  gradientSize?: number;
  dashed?: boolean;
}

export function MagicCard({
  children,
  className,
  gradientSize = 220,
  dashed = false,
  ...props
}: MagicCardProps) {
  const motionAllowed = useMotionAllowed();
  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);
  const [hovered, setHovered] = React.useState(false);

  const handlePointerMove = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!motionAllowed || event.pointerType === 'touch') return;
      const rect = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
    },
    [mouseX, mouseY, motionAllowed],
  );

  const background = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, color-mix(in srgb, var(--accent) 11%, transparent), transparent 75%)`;

  return (
    <div
      onPointerEnter={(event) => {
        if (motionAllowed && event.pointerType !== 'touch') {
          setHovered(true);
        }
      }}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={handlePointerMove}
      className={cn(
        'group relative overflow-hidden rounded-2xl border bg-[var(--bg-card)] transition-colors duration-200',
        dashed
          ? 'border-dashed border-[var(--border-strong)] hover:border-[var(--text-muted)]'
          : 'border-[var(--border-default)] hover:border-[var(--border-strong)]',
        className,
      )}
      {...props}
    >
      {motionAllowed && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{ background, opacity: hovered ? 1 : 0 }}
        />
      )}
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
