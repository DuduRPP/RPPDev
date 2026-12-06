import * as React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { cn } from '@/lib/utils';

type DockContextValue = {
  mousePos: ReturnType<typeof useMotionValue<number>>;
  orientation: 'vertical' | 'horizontal';
};

const DockContext = React.createContext<DockContextValue | null>(null);

interface DockProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'vertical' | 'horizontal';
  children: React.ReactNode;
}

export function Dock({
  orientation = 'vertical',
  className,
  children,
  ...props
}: DockProps) {
  const prefersReduced = useReducedMotion();
  const mousePos = useMotionValue(Infinity);

  return (
    <DockContext.Provider value={{ mousePos, orientation }}>
      <div
        onMouseMove={(event) => {
          if (prefersReduced) return;
          mousePos.set(orientation === 'vertical' ? event.clientY : event.clientX);
        }}
        onMouseLeave={() => mousePos.set(Infinity)}
        className={cn(
          'flex items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-card-glass)] p-1.5 shadow-sm backdrop-blur-md',
          orientation === 'vertical' ? 'flex-col' : 'flex-row',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </DockContext.Provider>
  );
}

interface DockIconProps {
  children: React.ReactNode;
  className?: string;
}

export function DockIcon({ children, className }: DockIconProps) {
  const ctx = React.useContext(DockContext);
  const prefersReduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement | null>(null);
  const fallbackMouse = useMotionValue(Infinity);
  const mousePos = ctx?.mousePos ?? fallbackMouse;
  const orientation = ctx?.orientation ?? 'vertical';

  const distance = useTransform(mousePos, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds || !Number.isFinite(val)) return Infinity;
    const center =
      orientation === 'vertical'
        ? bounds.top + bounds.height / 2
        : bounds.left + bounds.width / 2;
    return val - center;
  });

  const scaleRaw = useTransform(distance, [-96, 0, 96], [1, 1.12, 1]);
  const scale = useSpring(scaleRaw, { mass: 0.12, stiffness: 220, damping: 18 });

  if (prefersReduced) {
    return (
      <div className={cn('flex items-center justify-center', className)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{ scale }}
      className={cn('flex items-center justify-center', className)}
    >
      {children}
    </motion.div>
  );
}
