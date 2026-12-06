import * as React from 'react';
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { cn } from '@/lib/utils';

interface NumberTickerProps {
  value: number;
  locale: string;
  className?: string;
}

export function NumberTicker({ value, locale, className }: NumberTickerProps) {
  const prefersReduced = useReducedMotion();
  const motionAllowed = prefersReduced === false;
  const formatter = React.useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const [displayValue, setDisplayValue] = React.useState(() =>
    motionAllowed ? formatter.format(0) : formatter.format(value),
  );
  const motionValue = useMotionValue(motionAllowed ? 0 : value);
  const springValue = useSpring(motionValue, { damping: 32, stiffness: 140 });

  React.useEffect(() => {
    if (!motionAllowed) {
      setDisplayValue(formatter.format(value));
      return;
    }
    motionValue.set(value);
  }, [formatter, motionAllowed, motionValue, value]);

  React.useEffect(() => {
    if (!motionAllowed) return;
    return springValue.on('change', (latest) => {
      setDisplayValue(formatter.format(Math.round(latest)));
    });
  }, [formatter, motionAllowed, springValue]);

  return <span className={cn('tabular-nums', className)}>{displayValue}</span>;
}
