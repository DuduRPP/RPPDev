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
  const formatter = React.useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const [displayValue, setDisplayValue] = React.useState(() =>
    prefersReduced ? formatter.format(value) : formatter.format(0),
  );
  const motionValue = useMotionValue(prefersReduced ? value : 0);
  const springValue = useSpring(motionValue, { damping: 32, stiffness: 140 });

  React.useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(formatter.format(value));
      return;
    }
    motionValue.set(value);
  }, [formatter, motionValue, prefersReduced, value]);

  React.useEffect(() => {
    if (prefersReduced) return;
    return springValue.on('change', (latest) => {
      setDisplayValue(formatter.format(Math.round(latest)));
    });
  }, [formatter, prefersReduced, springValue]);

  return <span className={cn('tabular-nums', className)}>{displayValue}</span>;
}
