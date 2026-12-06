import * as React from 'react';
import { annotate } from 'rough-notation';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

interface HighlighterProps {
  children: React.ReactNode;
  className?: string;
  strokeWidth?: number;
  animationDuration?: number;
}

export function Highlighter({
  children,
  className,
  strokeWidth = 2,
  animationDuration = 400,
}: HighlighterProps) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [annotated, setAnnotated] = React.useState(false);

  React.useEffect(() => {
    const element = ref.current;
    if (!element || prefersReduced !== false) {
      setAnnotated(false);
      return;
    }

    let annotation: ReturnType<typeof annotate> | null = null;
    let cancelled = false;

    const applyAnnotation = (animate: boolean) => {
      if (cancelled) return;
      annotation?.remove();
      const computedAccent = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent')
        .trim() || '#B82E1C';
      annotation = annotate(element, {
        type: 'underline',
        color: computedAccent,
        strokeWidth,
        animate,
        animationDuration,
        iterations: 1,
        padding: 1,
        multiline: false,
      });
      annotation.show();
      setAnnotated(true);
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => applyAnnotation(true));
    } else {
      applyAnnotation(true);
    }

    const themeObserver = new MutationObserver(() => applyAnnotation(false));
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const resizeObserver = new ResizeObserver(() => applyAnnotation(false));
    resizeObserver.observe(element);

    return () => {
      cancelled = true;
      themeObserver.disconnect();
      resizeObserver.disconnect();
      annotation?.remove();
    };
  }, [animationDuration, prefersReduced, strokeWidth]);

  return (
    <span
      ref={ref}
      className={cn(
        'relative inline whitespace-nowrap font-bold text-[var(--text-primary)]',
        !annotated && 'highlighter-static',
        className,
      )}
    >
      {children}
    </span>
  );
}
