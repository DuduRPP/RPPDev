import * as React from 'react';
import { MotionConfig } from 'motion/react';
import { fetchVisitorCount } from '@/lib/visitor-counter';
import { NumberTicker } from '@/components/ui/number-ticker';
import type { Locale } from '@/content/site-config';

interface VisitorCounterProps {
  label: string;
  locale: Locale;
}

export function VisitorCounter({ label, locale }: VisitorCounterProps) {
  const [count, setCount] = React.useState<number | null>(null);

  React.useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="visitor-counter-api"]');
    const endpoint = meta?.content?.trim() ?? '';
    if (!endpoint) {
      return;
    }

    let cancelled = false;
    fetchVisitorCount(endpoint).then((value) => {
      if (!cancelled && value !== null) {
        setCount(value);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const isLive = count !== null;

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-visitor-counter
        data-state={isLive ? 'live' : 'placeholder'}
        className="inline-flex min-w-[104px] items-center justify-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-card-glass)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] shadow-2xs backdrop-blur-[2px] tabular-nums"
      >
        {isLive ? (
          <span
            data-counter-dot
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
          />
        ) : (
          <span
            data-counter-dot
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full border border-[var(--text-muted)]"
          />
        )}
        <span>{label}</span>
        <span className="font-semibold text-[var(--text-primary)] tabular-nums">
          {isLive ? <NumberTicker value={count} locale={locale} /> : '--'}
        </span>
      </div>
    </MotionConfig>
  );
}
