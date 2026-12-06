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
  animationDuration = 650,
}: HighlighterProps) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [annotated, setAnnotated] = React.useState(false);

  React.useEffect(() => {
    const element = ref.current;
    if (!element || prefersReduced) {
      setAnnotated(false);
      return;
    }

    let annotation: ReturnType<typeof annotate> | null = null;

    const applyAnnotation = () => {
      annotation?.remove();
      const computedAccent = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent')
        .trim() || '#B82E1C';
      annotation = annotate(element, {
        type: 'underline',
        color: computedAccent,
        strokeWidth,
        animationDuration,
        iterations: 1,
        padding: 1,
        multiline: true,
      });
      annotation.show();
      setAnnotated(true);
    };

    applyAnnotation();

    const observer = new MutationObserver(() => {
      applyAnnotation();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      observer.disconnect();
      annotation?.remove();
    };
  }, [animationDuration, prefersReduced, strokeWidth]);

  return (
    <span
      ref={ref}
      className={cn(
        'relative inline font-bold text-[var(--text-primary)]',
        !annotated && 'highlighter-static',
        className,
      )}
    >
      {children}
    </span>
  );
}
