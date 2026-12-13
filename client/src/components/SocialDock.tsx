import * as React from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import { Dock, DockIcon } from '@/components/ui/dock';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { Locale } from '@/content/site-config';
import { useMotionAllowed } from '@/lib/use-motion-allowed';

interface SocialDockProps {
  locale?: Locale;
  basePrefix: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  resumeHref: string;
  blogHref: string;
  labels: {
    ariaLabel: string;
    github: string;
    linkedin: string;
    email: string;
    resume: string;
    resumeShort: string;
    blog: string;
  };
}

const DOCK_STORAGE_KEY = 'rppdev-dock-expanded';

const DOCK_TOGGLE_LABELS: Record<Locale, { expand: string; collapse: string }> = {
  en: { expand: 'Open quick links', collapse: 'Close quick links' },
  ja: { expand: 'クイックリンクを開く', collapse: 'クイックリンクを閉じる' },
  'pt-BR': { expand: 'Abrir atalhos', collapse: 'Fechar atalhos' },
};

const DOCK_ITEM_CLASS =
  'inline-flex h-11 w-11 items-center justify-center rounded-full border border-transparent text-[var(--text-primary)] transition-colors hover:border-[var(--border-default)] hover:bg-[var(--bg-subtle)]';

function readStoredExpanded(): boolean {
  try {
    return window.sessionStorage.getItem(DOCK_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function writeStoredExpanded(value: boolean): void {
  try {
    window.sessionStorage.setItem(DOCK_STORAGE_KEY, String(value));
  } catch {
    // Ignore storage errors in sandboxed or restricted contexts.
  }
}

function ThemedSocialIcon({
  lightSrc,
  darkSrc,
}: {
  lightSrc: string;
  darkSrc: string;
}) {
  return (
    <>
      <img
        src={lightSrc}
        alt=""
        width={18}
        height={18}
        className="theme-img-light h-[18px] w-[18px]"
      />
      <img
        src={darkSrc}
        alt=""
        width={18}
        height={18}
        className="theme-img-dark h-[18px] w-[18px]"
      />
    </>
  );
}

function DockTooltipItem({
  tooltip,
  children,
}: {
  tooltip: string;
  children: React.ReactElement;
}) {
  return (
    <DockIcon>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent side="top">{tooltip}</TooltipContent>
      </Tooltip>
    </DockIcon>
  );
}

export function SocialDock({
  locale = 'en',
  basePrefix,
  githubUrl,
  linkedinUrl,
  email,
  resumeHref,
  blogHref,
  labels,
}: SocialDockProps) {
  const [expanded, setExpanded] = React.useState(false);
  const motionAllowed = useMotionAllowed();
  const toggleCopy = DOCK_TOGGLE_LABELS[locale] ?? DOCK_TOGGLE_LABELS.en;
  const expandBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const collapseBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const pendingFocusTarget = React.useRef<'expand' | 'collapse' | null>(null);
  const hasToggledRef = React.useRef(false);

  React.useEffect(() => {
    setExpanded(readStoredExpanded());
  }, []);

  React.useEffect(() => {
    if (pendingFocusTarget.current === 'collapse' && expanded) {
      pendingFocusTarget.current = null;
      collapseBtnRef.current?.focus();
    } else if (pendingFocusTarget.current === 'expand' && !expanded) {
      pendingFocusTarget.current = null;
      expandBtnRef.current?.focus();
    }
  }, [expanded]);

  const toggleDock = (nextExpanded: boolean, event: React.MouseEvent<HTMLButtonElement>) => {
    hasToggledRef.current = true;
    if (event.detail === 0) {
      pendingFocusTarget.current = nextExpanded ? 'collapse' : 'expand';
    }
    setExpanded(nextExpanded);
    writeStoredExpanded(nextExpanded);
  };

  const openResumeModal = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    window.dispatchEvent(new CustomEvent('rppdev:open-resume-modal'));
  };

  const externalItems = [
    {
      href: githubUrl,
      label: labels.github,
      lightSrc: `${basePrefix}/images/tech/github-light.svg`,
      darkSrc: `${basePrefix}/images/tech/github-dark.svg`,
      external: true,
    },
    {
      href: linkedinUrl,
      label: labels.linkedin,
      lightSrc: `${basePrefix}/images/tech/linkedin.svg`,
      darkSrc: `${basePrefix}/images/tech/linkedin-dark.svg`,
      external: true,
    },
    {
      href: `mailto:${email}`,
      label: labels.email,
      lightSrc: `${basePrefix}/images/tech/mail-light.svg`,
      darkSrc: `${basePrefix}/images/tech/mail-dark.svg`,
      external: false,
    },
  ] as const;

  const dockContent = expanded ? (
    <Dock orientation="horizontal" data-dock-bar>
      {externalItems.map((item) => (
        <DockTooltipItem key={item.label} tooltip={item.label}>
          <a
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            className={DOCK_ITEM_CLASS}
          >
            <ThemedSocialIcon lightSrc={item.lightSrc} darkSrc={item.darkSrc} />
          </a>
        </DockTooltipItem>
      ))}

      <DockTooltipItem tooltip={labels.resume}>
        <a
          href={resumeHref}
          onClick={openResumeModal}
          aria-label={labels.resume}
          data-dock-resume
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-solid)] font-mono text-[11px] font-bold tracking-wider text-[#FDFCFA] no-underline shadow-xs transition-colors hover:bg-[var(--accent-solid-hover)]"
        >
          {labels.resumeShort}
        </a>
      </DockTooltipItem>

      <DockTooltipItem tooltip={labels.blog}>
        <a
          href={blogHref}
          aria-label={labels.blog}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-transparent text-[var(--accent-text-dark)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-subtle)]"
        >
          <BookOpen className="h-[17px] w-[17px]" strokeWidth={1.85} aria-hidden="true" />
        </a>
      </DockTooltipItem>

      <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-[var(--border-default)]" />

      <DockTooltipItem tooltip={toggleCopy.collapse}>
        <button
          ref={collapseBtnRef}
          type="button"
          data-dock-toggle
          data-dock-collapse
          aria-expanded={true}
          aria-label={toggleCopy.collapse}
          onClick={(event) => toggleDock(false, event)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-transparent text-[var(--text-muted)] transition-colors cursor-pointer hover:border-[var(--border-default)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
        >
          <ChevronDown className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden="true" />
        </button>
      </DockTooltipItem>
    </Dock>
  ) : (
    <button
      ref={expandBtnRef}
      type="button"
      data-dock-toggle
      data-dock-expand
      aria-expanded={false}
      aria-label={toggleCopy.expand}
      onClick={(event) => toggleDock(true, event)}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-card-glass)] px-4 py-2 font-mono text-[11.5px] font-semibold tracking-[0.02em] text-[var(--text-primary)] shadow-sm backdrop-blur-md transition-colors cursor-pointer hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
      <span>{labels.ariaLabel}</span>
      <ChevronUp className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={2} aria-hidden="true" />
    </button>
  );

  const animateEntrance = hasToggledRef.current && motionAllowed;

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={120}>
        <aside
          data-social-dock
          data-expanded={expanded ? 'true' : 'false'}
          aria-label={labels.ariaLabel}
          className="no-print fixed bottom-5 left-1/2 z-30 hidden -translate-x-1/2 items-center justify-center print:hidden md:flex"
        >
          <motion.div
            key={expanded ? 'expanded' : 'collapsed'}
            initial={animateEntrance ? { opacity: 0, y: 6 } : false}
            animate={motionAllowed ? { opacity: 1, y: 0 } : undefined}
            transition={
              animateEntrance
                ? { duration: 0.16, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0 }
            }
          >
            {dockContent}
          </motion.div>
        </aside>
      </TooltipProvider>
    </MotionConfig>
  );
}
