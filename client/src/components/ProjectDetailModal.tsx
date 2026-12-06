import * as React from 'react';
import { X } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { BentoGrid } from '@/components/ui/bento-grid';
import { MagicCard } from '@/components/ui/magic-card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { ProjectDiagram } from './ProjectDiagram';
import type { PortfolioLocaleContent, ProjectItem } from '@/content/portfolio';

interface ProjectDetailModalProps {
  basePrefix: string;
  items: readonly ProjectItem[];
  liveSiteLabel: string;
  githubLabel: string;
  modalCopy: PortfolioLocaleContent['projects']['modal'];
}

export function ProjectDetailModal({
  basePrefix,
  items,
  liveSiteLabel,
  githubLabel,
  modalCopy,
}: ProjectDetailModalProps) {
  const [selectedId, setSelectedId] = React.useState<ProjectItem['id'] | null>(null);
  const [activeTab, setActiveTab] = React.useState<'architecture' | 'screenshots'>('architecture');
  const [slideIndex, setSlideIndex] = React.useState(0);
  const triggerRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  const featured = items.filter((item) => !item.isPlaceholder);
  const placeholders = items.filter((item) => item.isPlaceholder);
  const selected = items.find((item) => item.id === selectedId) ?? null;

  const openModal = (id: ProjectItem['id']) => {
    setSelectedId(id);
    setActiveTab('architecture');
    setSlideIndex(0);
  };

  const screenshotSlides = selected
    ? selected.gallery.filter((slide) => slide.kind === 'screenshot' && slide.imageSrc)
    : [];
  const diagramSlides = selected
    ? selected.gallery.filter((slide) => slide.kind === 'diagram')
    : [];
  const activeSlides = activeTab === 'screenshots' && screenshotSlides.length > 0
    ? screenshotSlides
    : diagramSlides;
  const activeSlide = activeSlides[slideIndex] ?? activeSlides[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-4">
        {/* Featured 2-column Bento grid with aligned footer action rows */}
        <BentoGrid>
          {featured.map((project) => (
            <MagicCard key={project.id} data-project-card={project.id} className="p-4 sm:p-5">
              <ProjectDiagram
                diagramKey={project.id}
                figureLabel={project.figureLabel}
                badgeLabel={project.badgeLabel}
                badgeVariant={project.badgeVariant}
                caption={project.diagramCaption}
              />

              <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
                <div>
                  <h3 className="font-[var(--font-display)] text-[19px] font-bold leading-snug tracking-[-0.01em] text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className={
                          tag.dashed
                            ? 'inline-flex items-center rounded-md border border-dashed border-[var(--border-strong)] bg-transparent px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]'
                            : 'inline-flex items-center rounded-md border border-[var(--border-default)] bg-[var(--bg-subtle)]/70 px-2 py-0.5 font-mono text-[10.5px] font-medium text-[var(--text-secondary)]'
                        }
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Consistent horizontally aligned footer row across desktop and mobile */}
                <div
                  data-project-footer={project.id}
                  className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-grid)] pt-3"
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[project.id] = el;
                    }}
                    type="button"
                    data-project-details={project.id}
                    onClick={() => openModal(project.id)}
                    className="js-only inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)]/75 px-3 text-[12px] font-semibold text-[var(--text-primary)] cursor-pointer transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
                  >
                    <span>{project.actionLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-3 text-[12px] font-semibold">
                    {project.links.website && (
                      <a
                        href={project.links.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1 text-[var(--accent-text-dark)] no-underline hover:underline"
                      >
                        <span>{liveSiteLabel}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {project.links.repo && (
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1 text-[var(--text-primary)] no-underline hover:text-[var(--accent-text-dark)] hover:underline"
                      >
                        <span>{githubLabel}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </MagicCard>
          ))}
        </BentoGrid>

        {/* Dashed Placeholder Row (Django & Spring Boot slots) */}
        <BentoGrid>
          {placeholders.map((project) => (
            <MagicCard
              key={project.id}
              dashed
              data-project-card={project.id}
              className="p-4"
            >
              <div className="flex h-full flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9.5px] font-medium tracking-[0.06em] text-[var(--text-muted)]">
                      {project.figureLabel}
                    </span>
                    <span className="inline-flex items-center rounded-md border border-dashed border-[var(--border-strong)] px-2 py-0.5 font-mono text-[9.5px] font-medium text-[var(--text-muted)]">
                      {project.badgeLabel}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center gap-2">
                    {project.placeholderIcon && (
                      <>
                        <img
                          src={`${basePrefix}${project.placeholderIcon.light}`}
                          alt=""
                          width={18}
                          height={18}
                          loading="lazy"
                          className={
                            project.placeholderIcon.dark
                              ? 'theme-img-light h-[18px] w-[18px] shrink-0 object-contain'
                              : 'h-[18px] w-[18px] shrink-0 object-contain'
                          }
                        />
                        {project.placeholderIcon.dark && (
                          <img
                            src={`${basePrefix}${project.placeholderIcon.dark}`}
                            alt=""
                            width={18}
                            height={18}
                            loading="lazy"
                            className="theme-img-dark h-[18px] w-[18px] shrink-0 object-contain"
                          />
                        )}
                      </>
                    )}
                    <h3 className="text-[15px] font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-[12.8px] leading-[1.55] text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                    {project.tags.map((t) => t.label).join(' · ')}
                  </span>
                  <button
                    ref={(el) => {
                      triggerRefs.current[project.id] = el;
                    }}
                    type="button"
                    data-project-details={project.id}
                    onClick={() => openModal(project.id)}
                    className="js-only inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2 text-[11.5px] font-semibold text-[var(--text-primary)] cursor-pointer transition-colors hover:text-[var(--accent-text-dark)]"
                  >
                    <span>{project.actionLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </MagicCard>
          ))}
        </BentoGrid>
      </div>

      {/* Scrollable Multi-Media Project Detail Dialog */}
      <Dialog
        open={selected !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setSelectedId(null);
          }
        }}
      >
        {selected && (
          <DialogContent
            data-project-dialog={selected.id}
            onCloseAutoFocus={(event) => {
              const trigger = triggerRefs.current[selected.id];
              if (trigger) {
                event.preventDefault();
                trigger.focus();
              }
            }}
            className="max-w-[780px] gap-0 p-5 sm:p-6"
          >
            {/* Single-line eyebrow header */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--accent-text-dark)]">
                  {selected.isPlaceholder ? modalCopy.placeholderEyebrow : modalCopy.eyebrow}
                </span>
                <span className="hidden font-mono text-[10.5px] text-[var(--text-muted)] sm:inline">
                  {modalCopy.escHint}
                </span>
              </div>

              <DialogClose asChild>
                <button
                  type="button"
                  aria-label={modalCopy.closeLabel}
                  className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)]/70 text-[var(--text-primary)] cursor-pointer transition-colors hover:border-[var(--border-strong)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </DialogClose>
            </div>

            {/* Title + non-wrapping tech line + optional Screenshots tab (ONLY when real screenshots exist) */}
            <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <DialogTitle className="font-[var(--font-display)] text-[24px] font-bold leading-tight tracking-[-0.02em] sm:text-[26px]">
                  {selected.title}
                </DialogTitle>
                <DialogDescription className="mt-1 overflow-x-auto whitespace-nowrap font-mono text-[11px] text-[var(--text-muted)]">
                  {selected.techLine}
                </DialogDescription>
              </div>

              {screenshotSlides.length > 0 && (
                <div
                  role="tablist"
                  className="inline-flex shrink-0 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'architecture'}
                    onClick={() => {
                      setActiveTab('architecture');
                      setSlideIndex(0);
                    }}
                    className={`min-h-[36px] rounded-md px-3 text-xs font-semibold cursor-pointer ${
                      activeTab === 'architecture'
                        ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-2xs'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {modalCopy.architectureTab}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'screenshots'}
                    onClick={() => {
                      setActiveTab('screenshots');
                      setSlideIndex(0);
                    }}
                    className={`min-h-[36px] rounded-md px-3 text-xs font-semibold cursor-pointer ${
                      activeTab === 'screenshots'
                        ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-2xs'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {modalCopy.screenshotsTabPrefix} ({screenshotSlides.length})
                  </button>
                </div>
              )}
            </div>

            {/* Active Stage (with slide selector if multiple slides exist) */}
            <div
              className={
                activeSlides.length > 1
                  ? 'mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_168px]'
                  : 'mt-4'
              }
            >
              <div>
                {activeSlide?.kind === 'screenshot' && activeSlide.imageSrc ? (
                  <figure className="overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)]">
                    <img
                      src={`${basePrefix}${activeSlide.imageSrc}`}
                      alt={activeSlide.imageAlt ?? selected.title}
                      width={activeSlide.width ?? 1280}
                      height={activeSlide.height ?? 800}
                      className="block h-auto w-full object-cover"
                    />
                    <figcaption className="border-t border-[var(--border-grid)] px-3 py-2 font-mono text-[10.5px] text-[var(--text-muted)]">
                      {activeSlide.caption}
                    </figcaption>
                  </figure>
                ) : (
                  <ProjectDiagram
                    diagramKey={activeSlide?.diagramKey ?? selected.id}
                    figureLabel={selected.figureLabel}
                    badgeLabel={selected.badgeLabel}
                    badgeVariant={selected.badgeVariant}
                    caption={activeSlide?.caption ?? selected.diagramCaption}
                    large
                  />
                )}
              </div>

              {activeSlides.length > 1 && (
                <div className="flex gap-2 overflow-x-auto sm:flex-col">
                  {activeSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`min-h-[44px] shrink-0 rounded-xl border px-3 py-2 text-left font-mono text-[11px] font-semibold cursor-pointer transition-colors ${
                        idx === slideIndex
                          ? 'border-[var(--accent)] bg-[var(--accent-subtle)] text-[var(--accent-text-dark)]'
                          : 'border-[var(--border-default)] bg-[var(--bg-subtle)]/70 text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {slide.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3-Column Technical Breakdown */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)]/70 p-3.5">
                <h4 className="font-mono text-[9.5px] font-bold tracking-[0.1em] text-[var(--accent-text-dark)]">
                  {modalCopy.overviewHeading}
                </h4>
                <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[var(--text-secondary)]">
                  {selected.overview}
                </p>
                <p className="mt-2 text-[12px] leading-[1.55] text-[var(--text-muted)]">
                  {selected.problem}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)]/70 p-3.5">
                <h4 className="font-mono text-[9.5px] font-bold tracking-[0.1em] text-[var(--accent-text-dark)]">
                  {modalCopy.architectureHeading}
                </h4>
                <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[var(--text-secondary)]">
                  {selected.architecture}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)]/70 p-3.5">
                <h4 className="font-mono text-[9.5px] font-bold tracking-[0.1em] text-[var(--accent-text-dark)]">
                  {modalCopy.highlightsHeading}
                </h4>
                <ul className="mt-1.5 space-y-1.5 list-none pl-0 text-[12px] leading-[1.55] text-[var(--text-secondary)]">
                  {selected.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span aria-hidden="true" className="text-[var(--accent-text-dark)]">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Verified Typed Link Buttons (optional store/docs links render ONLY when configured) */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-grid)] pt-4">
              {selected.links.website && (
                <a
                  href={selected.links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--accent-solid)] px-4 text-xs font-semibold text-[#FDFCFA] no-underline transition-colors hover:bg-[var(--accent-solid-hover)]"
                >
                  <span>{modalCopy.liveWebsiteCta}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {selected.links.repo && (
                <a
                  href={selected.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold no-underline transition-colors ${
                    selected.links.website
                      ? 'border border-[var(--border-default)] bg-[var(--bg-subtle)]/75 text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                      : 'bg-[var(--accent-solid)] text-[#FDFCFA] hover:bg-[var(--accent-solid-hover)]'
                  }`}
                >
                  <span>{modalCopy.githubRepoCta}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {selected.links.googlePlay && (
                <a
                  href={selected.links.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)] px-3.5 text-xs font-semibold text-[var(--text-primary)] no-underline hover:border-[var(--border-strong)]"
                >
                  <span>{modalCopy.googlePlayCta}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {selected.links.appStore && (
                <a
                  href={selected.links.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)] px-3.5 text-xs font-semibold text-[var(--text-primary)] no-underline hover:border-[var(--border-strong)]"
                >
                  <span>{modalCopy.appStoreCta}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {selected.links.docs && (
                <a
                  href={selected.links.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)] px-3.5 text-xs font-semibold text-[var(--text-primary)] no-underline hover:border-[var(--border-strong)]"
                >
                  <span>{modalCopy.docsCta}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {selected.isPlaceholder && (
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {modalCopy.placeholderNote}
                </p>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </MotionConfig>
  );
}
