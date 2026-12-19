import * as React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useMotionAllowed } from '@/lib/use-motion-allowed';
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
  orientation = 'horizontal',
  className,
  children,
  ...props
}: DockProps) {
  const motionAllowed = useMotionAllowed();
  const mousePos = useMotionValue(Infinity);

  return (
    <DockContext.Provider value={{ mousePos, orientation }}>
      <div
        onMouseMove={(event) => {
          if (!motionAllowed) return;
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

type SafeDivProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'
>;

interface DockIconProps extends SafeDivProps {
  children: React.ReactNode;
}

export const DockIcon = React.forwardRef<HTMLDivElement, DockIconProps>(
  ({ children, className, style, ...props }, forwardedRef) => {
    const ctx = React.useContext(DockContext);
    const motionAllowed = useMotionAllowed();
    const innerRef = React.useRef<HTMLDivElement | null>(null);
    const fallbackMouse = useMotionValue(Infinity);
    const mousePos = ctx?.mousePos ?? fallbackMouse;
    const orientation = ctx?.orientation ?? 'horizontal';

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        innerRef.current = node;
        if (typeof forwardedRef === 'function') {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef],
    );

    const distance = useTransform(mousePos, (val) => {
      const bounds = innerRef.current?.getBoundingClientRect();
      if (!bounds || !Number.isFinite(val)) return Infinity;
      const center =
        orientation === 'vertical'
          ? bounds.top + bounds.height / 2
          : bounds.left + bounds.width / 2;
      return val - center;
    });

    const scaleRaw = useTransform(distance, [-96, 0, 96], [1, 1.12, 1]);
    const scale = useSpring(scaleRaw, { mass: 0.12, stiffness: 220, damping: 18 });

    if (!motionAllowed) {
      return (
        <div
          ref={setRefs}
          style={style}
          className={cn('flex items-center justify-center', className)}
          {...props}
        >
          {children}
        </div>
      );
    }

    return (
      <motion.div
        ref={setRefs}
        style={{ ...style, scale }}
        className={cn('flex items-center justify-center', className)}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);
DockIcon.displayName = 'DockIcon';
