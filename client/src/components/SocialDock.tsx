import * as React from 'react';
import { BookOpen } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { Dock, DockIcon } from '@/components/ui/dock';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface SocialDockProps {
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

export function SocialDock({
  basePrefix,
  githubUrl,
  linkedinUrl,
  email,
  resumeHref,
  blogHref,
  labels,
}: SocialDockProps) {
  const [tabletVisible, setTabletVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setTabletVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const renderItems = (tooltipSide: 'left' | 'top') => (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <DockIcon>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={labels.github}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-transparent text-[var(--text-primary)] transition-colors hover:border-[var(--border-default)] hover:bg-[var(--bg-subtle)]"
            >
              <img
                src={`${basePrefix}/images/tech/github-light.svg`}
                alt=""
                width={18}
                height={18}
                className="theme-img-light h-[18px] w-[18px]"
              />
              <img
                src={`${basePrefix}/images/tech/github-dark.svg`}
                alt=""
                width={18}
                height={18}
                className="theme-img-dark h-[18px] w-[18px]"
              />
            </a>
          </DockIcon>
        </TooltipTrigger>
        <TooltipContent side={tooltipSide}>{labels.github}</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <DockIcon>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={labels.linkedin}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-transparent transition-colors hover:border-[var(--border-default)] hover:bg-[var(--bg-subtle)]"
            >
              <img
                src={`${basePrefix}/images/tech/linkedin.svg`}
                alt=""
                width={18}
                height={18}
                className="theme-img-light h-[18px] w-[18px]"
              />
              <img
                src={`${basePrefix}/images/tech/linkedin-dark.svg`}
                alt=""
                width={18}
                height={18}
                className="theme-img-dark h-[18px] w-[18px]"
              />
            </a>
          </DockIcon>
        </TooltipTrigger>
        <TooltipContent side={tooltipSide}>{labels.linkedin}</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <DockIcon>
            <a
              href={`mailto:${email}`}
              aria-label={labels.email}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-transparent transition-colors hover:border-[var(--border-default)] hover:bg-[var(--bg-subtle)]"
            >
              <img
                src={`${basePrefix}/images/tech/mail-light.svg`}
                alt=""
                width={18}
                height={18}
                className="theme-img-light h-[18px] w-[18px]"
              />
              <img
                src={`${basePrefix}/images/tech/mail-dark.svg`}
                alt=""
                width={18}
                height={18}
                className="theme-img-dark h-[18px] w-[18px]"
              />
            </a>
          </DockIcon>
        </TooltipTrigger>
        <TooltipContent side={tooltipSide}>{labels.email}</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <DockIcon>
            <a
              href={resumeHref}
              onClick={openResumeModal}
              aria-label={labels.resume}
              title={labels.resume}
              data-dock-resume
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-solid)] font-mono text-[11px] font-bold tracking-wider text-[#FDFCFA] no-underline shadow-xs transition-colors hover:bg-[var(--accent-solid-hover)]"
            >
              {labels.resumeShort}
            </a>
          </DockIcon>
        </TooltipTrigger>
        <TooltipContent side={tooltipSide}>{labels.resume}</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <DockIcon>
            <a
              href={blogHref}
              aria-label={labels.blog}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-transparent text-[var(--accent-text-dark)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-subtle)]"
            >
              <BookOpen className="h-[17px] w-[17px]" strokeWidth={1.85} aria-hidden="true" />
            </a>
          </DockIcon>
        </TooltipTrigger>
        <TooltipContent side={tooltipSide}>{labels.blog}</TooltipContent>
      </Tooltip>
    </>
  );

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={180}>
        {/* Desktop >= 1080px: right outer viewport rail, never overlaps 840px main lane */}
        <aside
          data-social-dock="desktop"
          aria-label={labels.ariaLabel}
          className="no-print fixed bottom-10 z-30 hidden min-[1080px]:block"
          style={{ left: 'calc(75vw + 182px)' }}
        >
          <Dock orientation="vertical">{renderItems('left')}</Dock>
        </aside>

        {/* Tablet 768px..1079px: scroll-revealed bottom horizontal pill */}
        <aside
          data-social-dock="tablet"
          data-visible={tabletVisible ? 'true' : 'false'}
          aria-label={labels.ariaLabel}
          aria-hidden={!tabletVisible}
          inert={!tabletVisible || undefined}
          className="no-print fixed bottom-5 left-1/2 z-30 hidden -translate-x-1/2 transition-[opacity,transform] duration-200 md:block min-[1080px]:hidden"
          style={{
            opacity: tabletVisible ? 1 : 0,
            pointerEvents: tabletVisible ? 'auto' : 'none',
            transform: `translate(-50%, ${tabletVisible ? '0px' : '12px'})`,
          }}
        >
          <Dock orientation="horizontal">{renderItems('top')}</Dock>
        </aside>
      </TooltipProvider>
    </MotionConfig>
  );
}
