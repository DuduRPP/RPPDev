import * as React from 'react';
import { createMap } from 'svg-dotted-map';
import { cn } from '@/lib/utils';

export interface DottedMapMarker {
  id: string;
  lat: number;
  lng: number;
  label: string;
  isBase?: boolean;
  labelPlacement?: 'top' | 'bottom';
  labelWidth?: number;
}

export interface DottedMapArc {
  from: string;
  to: string;
  curveOffset?: number;
}

interface DottedMapProps {
  width?: number;
  height?: number;
  mapSamples?: number;
  dotRadius?: number;
  markers: readonly DottedMapMarker[];
  arcs?: readonly DottedMapArc[];
  ariaLabel: string;
  className?: string;
}

const DEFAULT_REGION = {
  lat: { min: -56, max: 72 },
  lng: { min: -165, max: 175 },
};

export function DottedMap({
  width = 180,
  height = 76,
  mapSamples = 2900,
  dotRadius = 0.56,
  markers,
  arcs = [],
  ariaLabel,
  className,
}: DottedMapProps) {
  const { points, plottedMarkers, markerById } = React.useMemo(() => {
    const map = createMap({
      width,
      height,
      mapSamples,
      region: DEFAULT_REGION,
    });
    const plotted = map.addMarkers(
      markers.map((marker) => ({
        lat: marker.lat,
        lng: marker.lng,
        id: marker.id,
        label: marker.label,
        isBase: marker.isBase,
        labelPlacement: marker.labelPlacement,
        labelWidth: marker.labelWidth,
      })),
    );
    const lookup = new Map(plotted.map((item) => [item.id, item]));
    return { points: map.points, plottedMarkers: plotted, markerById: lookup };
  }, [height, mapSamples, markers, width]);

  const scale = 4;
  const vbWidth = width * scale;
  const vbHeight = height * scale;

  return (
    <svg
      viewBox={`0 0 ${vbWidth} ${vbHeight}`}
      role="img"
      aria-label={ariaLabel}
      className={cn('block h-auto w-full select-none', className)}
    >
      <g fill="var(--color-map-dot)">
        {points.map((point, index) => (
          <circle
            key={index}
            cx={Number((point.x * scale).toFixed(1))}
            cy={Number((point.y * scale).toFixed(1))}
            r={Number((dotRadius * scale).toFixed(2))}
          />
        ))}
      </g>

      <g fill="none" stroke="var(--accent)" strokeLinecap="round">
        {arcs.map((arc) => {
          const from = markerById.get(arc.from);
          const to = markerById.get(arc.to);
          if (!from || !to) return null;
          const x1 = from.x * scale;
          const y1 = from.y * scale;
          const x2 = to.x * scale;
          const y2 = to.y * scale;
          const mx = (x1 + x2) / 2;
          const my = Math.min(y1, y2) - (arc.curveOffset ?? 44);
          return (
            <path
              key={`${arc.from}-${arc.to}`}
              d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`}
              strokeWidth="1.65"
              strokeDasharray="4.5 4.5"
              strokeOpacity="0.82"
            />
          );
        })}
      </g>

      <g>
        {plottedMarkers.map((marker) => {
          const cx = marker.x * scale;
          const cy = marker.y * scale;
          const pillW = marker.labelWidth ?? Math.max(76, marker.label.length * 6.8 + 22);
          const pillH = 22;
          const pillX = Math.max(8, Math.min(vbWidth - pillW - 8, cx - pillW / 2));
          const pillY =
            marker.labelPlacement === 'top'
              ? Math.max(6, cy - pillH - 13)
              : Math.min(vbHeight - pillH - 6, cy + 13);

          return (
            <g key={marker.id} data-map-marker={marker.id}>
              <circle
                cx={cx}
                cy={cy}
                r={marker.isBase ? 11 : 9}
                fill="var(--accent)"
                fillOpacity="0.18"
                className="animate-map-ping"
              />
              <circle
                cx={cx}
                cy={cy}
                r={marker.isBase ? 9.5 : 8}
                fill="var(--accent)"
                fillOpacity="0.16"
              />
              <circle
                cx={cx}
                cy={cy}
                r={marker.isBase ? 4.8 : 4.2}
                fill="var(--accent)"
                stroke="var(--bg-card)"
                strokeWidth="1.8"
              />
              {/* Hidden below 640px so small mobile screens show crisp pins + readable legend pills below */}
              <g className="hidden sm:inline" data-map-callout={marker.id}>
                <rect
                  x={pillX}
                  y={pillY}
                  width={pillW}
                  height={pillH}
                  rx="11"
                  fill="var(--bg-card)"
                  stroke={marker.isBase ? 'var(--accent-border)' : 'var(--border-default)'}
                  strokeWidth="1.1"
                />
                <text
                  x={pillX + pillW / 2}
                  y={pillY + 14.5}
                  textAnchor="middle"
                  fill={marker.isBase ? 'var(--accent-text-dark)' : 'var(--text-primary)'}
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                >
                  {marker.label}
                </text>
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
