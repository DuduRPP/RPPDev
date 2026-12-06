import * as React from 'react';
import { Download, FileText, Printer, X } from 'lucide-react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import type { ResumePdfMetadata } from '@/lib/resume-pdf';

interface ResumeModalProps {
  resumeHref: string;
  triggerLabel: string;
  pdf: ResumePdfMetadata;
  copy: {
    eyebrow: string;
    closeLabel: string;
    downloadPdf: string;
    printSavePdf: string;
    fullPageLink: string;
    previewDescription: string;
    noPdfNote: string;
  };
  children?: React.ReactNode;
}

export function ResumeModal({
  resumeHref,
  triggerLabel,
  pdf,
  copy,
  children,
}: ResumeModalProps) {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLAnchorElement | null>(null);
  const returnFocusRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const handleExternalOpen = () => {
      if (document.activeElement instanceof HTMLElement) {
        returnFocusRef.current = document.activeElement;
      }
      setOpen(true);
    };
    window.addEventListener('rppdev:open-resume-modal', handleExternalOpen);
    return () => window.removeEventListener('rppdev:open-resume-modal', handleExternalOpen);
  }, []);

  React.useEffect(() => {
    if (open) {
      document.body.dataset.resumeModalOpen = 'true';
    } else {
      delete document.body.dataset.resumeModalOpen;
    }
    return () => {
      delete document.body.dataset.resumeModalOpen;
    };
  }, [open]);

  const handleTriggerClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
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
    returnFocusRef.current = triggerRef.current;
    setOpen(true);
  };

  return (
    <>
      <a
        ref={triggerRef}
        href={resumeHref}
        onClick={handleTriggerClick}
        data-resume-trigger
        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-solid)] px-5 py-2.5 text-[14px] font-semibold text-[#FDFCFA] no-underline shadow-xs transition-colors hover:bg-[var(--accent-solid-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:w-auto"
      >
        <FileText className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        <span>{triggerLabel}</span>
      </a>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          data-resume-dialog-content
          overlayProps={{ 'data-resume-dialog-overlay': '' } as React.HTMLAttributes<HTMLDivElement>}
          onCloseAutoFocus={(event) => {
            if (returnFocusRef.current) {
              event.preventDefault();
              returnFocusRef.current.focus();
            }
          }}
          className="max-w-[880px] gap-0 p-0 print:static print:translate-x-0 print:translate-y-0 print:transform-none"
        >
          <div className="no-print sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-grid)] bg-[var(--bg-card)] px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[var(--accent-text-dark)]">
                {copy.eyebrow}
              </span>
              <DialogTitle className="sr-only">{triggerLabel}</DialogTitle>
              <DialogDescription className="sr-only">
                {pdf.available ? copy.previewDescription : copy.noPdfNote}
              </DialogDescription>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {pdf.available ? (
                <>
                  <a
                    href={pdf.href}
                    download={pdf.downloadName}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-3.5 text-xs font-semibold text-[#FDFCFA] no-underline transition-colors hover:bg-[var(--accent-solid-hover)]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.downloadPdf}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-3.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer transition-colors hover:border-[var(--border-strong)]"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.printSavePdf}</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  data-resume-print-primary
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-3.5 text-xs font-semibold text-[#FDFCFA] cursor-pointer transition-colors hover:bg-[var(--accent-solid-hover)]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.printSavePdf}</span>
                </button>
              )}

              <a
                href={resumeHref}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--border-strong)]"
              >
                <span>{copy.fullPageLink}</span>
                <span aria-hidden="true">→</span>
              </a>

              <DialogClose asChild>
                <button
                  type="button"
                  aria-label={copy.closeLabel}
                  className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)]/70 text-[var(--text-primary)] cursor-pointer transition-colors hover:border-[var(--border-strong)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </DialogClose>
            </div>
          </div>

          <div className="relative bg-[var(--bg-canvas)]/70 p-3 sm:p-5 print:bg-white print:p-0">
            {children}
            {!pdf.available && (
              <p className="no-print mt-3 text-center font-mono text-[10.5px] text-[var(--text-muted)]">
                {copy.noPdfNote}
              </p>
            )}
          </div>
          <div
            aria-hidden="true"
            className="no-print pointer-events-none sticky bottom-0 h-5 w-full bg-gradient-to-t from-[var(--bg-card)]/90 to-transparent"
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
