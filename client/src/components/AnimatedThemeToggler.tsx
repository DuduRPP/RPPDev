import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AnimatedThemeTogglerProps {
  darkModeLabel: string;
  lightModeLabel: string;
  visibleLabel?: string;
  className?: string;
}

const STORAGE_KEY = 'resume-theme';

function readDomDark(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.dataset.theme === 'dark';
}

function applyTheme(dark: boolean): void {
  const root = document.documentElement;
  if (dark) {
    root.dataset.theme = 'dark';
  } else {
    delete root.dataset.theme;
  }
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', dark ? '#0E1520' : '#F7F5F0');
  try {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
  } catch {
    // Ignore SecurityError / QuotaExceededError in restricted storage environments.
  }
}

export function AnimatedThemeToggler({
  darkModeLabel,
  lightModeLabel,
  visibleLabel,
  className,
}: AnimatedThemeTogglerProps) {
  const buttonRef = React.useRef<HTMLButtonElement | null>(null);
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    setIsDark(readDomDark());

    const observer = new MutationObserver(() => {
      setIsDark(readDomDark());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  const handleToggle = () => {
    const nextDark = !isDark;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || prefersReduced || !buttonRef.current) {
      applyTheme(nextDark);
      setIsDark(nextDark);
      return;
    }

    const rect = buttonRef.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      applyTheme(nextDark);
      setIsDark(nextDark);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 380,
            easing: 'ease-in-out',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {
        // Fallback already applied inside startViewTransition callback.
      });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleToggle}
      aria-pressed={isDark}
      aria-label={darkModeLabel}
      title={isDark ? lightModeLabel : darkModeLabel}
      data-theme-toggle
      className={cn(
        'js-only inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors cursor-pointer hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
        className,
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
      )}
      {visibleLabel && <span>{visibleLabel}</span>}
    </button>
  );
}
