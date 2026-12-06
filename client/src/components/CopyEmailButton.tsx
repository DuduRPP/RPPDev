import * as React from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  failedHint: string;
  emailElementId: string;
}

export function CopyEmailButton({
  email,
  copyLabel,
  copiedLabel,
  failedHint,
  emailElementId,
}: CopyEmailButtonProps) {
  const [status, setStatus] = React.useState<'idle' | 'copied' | 'failed'>('idle');
  const buttonRef = React.useRef<HTMLButtonElement | null>(null);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerConfetti = async () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    try {
      const { default: confetti } = await import('canvas-confetti');
      const rect = buttonRef.current?.getBoundingClientRect();
      const origin = rect
        ? {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight,
          }
        : { x: 0.5, y: 0.7 };

      confetti({
        particleCount: 28,
        spread: 56,
        startVelocity: 24,
        scalar: 0.75,
        ticks: 110,
        colors: ['#B82E1C', '#F26449', '#C9973E', '#F2C2CB'],
        origin,
        disableForReducedMotion: true,
      });
    } catch {
      // Confetti is decorative; ignore errors silently.
    }
  };

  const selectEmailText = () => {
    const target = document.getElementById(emailElementId);
    if (!target) return;
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(target);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(email);
      setStatus('copied');
      void triggerConfetti();
      timerRef.current = window.setTimeout(() => setStatus('idle'), 2800);
    } catch {
      setStatus('failed');
      selectEmailText();
    }
  };

  return (
    <div className="contents">
      <button
        ref={buttonRef}
        type="button"
        data-copy-email
        data-status={status}
        onClick={handleCopy}
        className="js-only inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-solid)] px-4 text-xs font-semibold text-[#FDFCFA] shadow-xs cursor-pointer transition-colors hover:bg-[var(--accent-solid-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:flex-none"
      >
        {status === 'copied' ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copiedLabel}</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copyLabel}</span>
          </>
        )}
      </button>

      <span
        role="status"
        aria-live="polite"
        data-copy-status
        className={
          status === 'failed'
            ? 'mt-2 basis-full rounded-lg border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--accent-text-dark)]'
            : status === 'copied'
              ? 'sr-only'
              : 'sr-only'
        }
      >
        {status === 'copied' ? copiedLabel : status === 'failed' ? failedHint : ''}
      </span>
    </div>
  );
}
