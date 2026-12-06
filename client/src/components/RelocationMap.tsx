import { DottedMap, type DottedMapArc, type DottedMapMarker } from '@/components/ui/dotted-map';
import type { PortfolioLocaleContent } from '@/content/portfolio';

interface RelocationMapProps {
  copy: PortfolioLocaleContent['contact']['map'];
}

const ARCS: readonly DottedMapArc[] = [
  { from: 'campinas', to: 'europe', curveOffset: 38 },
  { from: 'campinas', to: 'japan', curveOffset: 62 },
];

export function RelocationMap({ copy }: RelocationMapProps) {
  const markers: DottedMapMarker[] = copy.locations.map((loc) => ({
    id: loc.id,
    lat: loc.lat,
    lng: loc.lng,
    label: loc.mapLabel,
    isBase: loc.isBase,
    labelPlacement: loc.labelPlacement,
    labelWidth: loc.labelWidth,
  }));

  return (
    <div
      data-relocation-map-card
      className="mt-4 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[var(--text-primary)]">
          <span className="hidden text-[14px] font-bold tracking-[-0.01em] sm:inline">
            {copy.heading}
          </span>
          <span className="font-mono text-[11px] font-bold tracking-[0.1em] sm:hidden">
            {copy.eyebrow}
          </span>
        </h3>
        <span className="hidden font-mono text-[10.5px] text-[var(--text-muted)] tabular-nums sm:inline">
          {copy.metaRight}
        </span>
        <span className="font-mono text-[10.5px] font-semibold text-[var(--accent-text-dark)] tabular-nums sm:hidden">
          {copy.targetDate}
        </span>
      </div>

      <div className="mt-3 overflow-hidden rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)]/75 px-2 py-2 sm:px-3 sm:py-3">
        <DottedMap
          markers={markers}
          arcs={ARCS}
          ariaLabel={copy.ariaLabel}
        />
      </div>

      {/* Unified legend pill styling across desktop and mobile: vermilion tint for base (Campinas, BR), neutral border for targets (Europe, Japan) */}
      <ul className="mt-3 flex list-none flex-wrap items-center gap-2 p-0 m-0">
        {copy.locations.map((loc) => (
          <li
            key={loc.id}
            data-map-legend={loc.id}
            data-is-base={loc.isBase ? 'true' : 'false'}
            className={
              loc.isBase
                ? 'inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-3 py-1 text-[11.5px] font-semibold text-[var(--accent-text-dark)]'
                : 'inline-flex items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-subtle)]/55 px-3 py-1 text-[11.5px] font-medium text-[var(--text-secondary)]'
            }
          >
            <span
              aria-hidden="true"
              className={
                loc.isBase
                  ? 'h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]'
                  : 'h-2 w-2 shrink-0 rounded-full bg-[var(--text-muted)]'
              }
            />
            <span className={loc.isBase ? 'text-[var(--accent-text-dark)]' : 'font-semibold text-[var(--text-primary)]'}>
              {loc.label}
            </span>
            <span className="font-mono text-[10.5px] opacity-85">({loc.detail})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
