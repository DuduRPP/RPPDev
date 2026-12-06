interface ProjectDiagramProps {
  diagramKey: 'shamu' | 'rppdev' | 'django-api' | 'spring-boot-api';
  figureLabel?: string;
  badgeLabel?: string;
  badgeVariant?: 'accent' | 'dashed' | 'muted';
  caption?: string;
  large?: boolean;
}

export function ProjectDiagram({
  diagramKey,
  figureLabel,
  badgeLabel,
  badgeVariant = 'muted',
  caption,
  large = false,
}: ProjectDiagramProps) {
  const badgeClasses =
    badgeVariant === 'accent'
      ? 'border border-[var(--accent-border)] bg-[var(--accent-subtle)] text-[var(--accent-text-dark)]'
      : 'border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)]/80 text-[var(--text-muted)]';

  return (
    <div
      className={
        large
          ? 'flex min-h-[138px] flex-col justify-between rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)]/75 p-3.5 sm:p-4'
          : 'flex min-h-[158px] flex-col justify-between rounded-xl border border-[var(--border-grid)] bg-[var(--bg-subtle)]/70 p-3.5'
      }
    >
      {(figureLabel || badgeLabel) && (
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] font-medium tracking-[0.06em] text-[var(--text-muted)]">
            {figureLabel}
          </span>
          {badgeLabel && (
            <span
              className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[9.5px] font-semibold ${badgeClasses}`}
            >
              {badgeLabel}
            </span>
          )}
        </div>
      )}

      <div className="my-3 flex items-center justify-center overflow-x-auto">
        {diagramKey === 'shamu' && (
          <svg
            viewBox="0 0 320 82"
            aria-hidden="true"
            className="h-auto w-full max-w-[330px]"
          >
            <g fill="none" stroke="var(--border-strong)" strokeWidth="1.2">
              <line x1="60" y1="41" x2="82" y2="41" />
              <path d="M168 33 H184 V21 H196" />
              <path d="M168 49 H184 V61 H196" />
              <path d="M250 21 H260 V41 H266" />
              <path d="M250 61 H260 V41 H266" />
            </g>
            {/* Issue */}
            <rect x="6" y="25" width="54" height="32" rx="7" fill="var(--bg-card)" stroke="var(--border-default)" strokeWidth="1.1" />
            <text x="33" y="44" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-mono)">Issue</text>

            {/* Shamu Orchestrator */}
            <rect x="82" y="18" width="86" height="46" rx="9" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x="125" y="38" textAnchor="middle" fill="var(--accent-text-dark)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">Shamu</text>
            <text x="125" y="51" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6" fontFamily="var(--font-mono)">Orchestrator</text>

            {/* Worktree + Review */}
            <rect x="196" y="8" width="54" height="26" rx="6" fill="var(--bg-card)" stroke="var(--border-default)" strokeWidth="1.1" />
            <text x="223" y="24" textAnchor="middle" fill="var(--text-primary)" fontSize="8.3" fontFamily="var(--font-mono)">Worktree</text>

            <rect x="196" y="48" width="54" height="26" rx="6" fill="var(--bg-card)" stroke="var(--border-default)" strokeWidth="1.1" />
            <text x="223" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="8.3" fontFamily="var(--font-mono)">Review</text>

            {/* Ready PR */}
            <rect x="266" y="26" width="50" height="30" rx="7" fill="var(--text-primary)" />
            <text x="291" y="44" textAnchor="middle" fill="var(--bg-card)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">Ready PR</text>
          </svg>
        )}

        {diagramKey === 'rppdev' && (
          <svg
            viewBox="0 0 320 82"
            aria-hidden="true"
            className="h-auto w-full max-w-[330px]"
          >
            <line
              x1="138"
              y1="26"
              x2="176"
              y2="26"
              stroke="var(--accent)"
              strokeWidth="1.3"
              strokeDasharray="4 3"
            />
            <line
              x1="138"
              y1="57"
              x2="176"
              y2="57"
              stroke="var(--border-strong)"
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />

            <rect x="10" y="11" width="128" height="30" rx="7" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.35" />
            <text x="74" y="29" textAnchor="middle" fill="var(--accent-text-dark)" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)">Astro + GH Pages</text>

            <rect x="10" y="45" width="128" height="26" rx="7" fill="var(--bg-card)" stroke="var(--border-default)" strokeWidth="1.1" />
            <text x="74" y="61" textAnchor="middle" fill="var(--text-primary)" fontSize="8.6" fontFamily="var(--font-mono)">CI · Playwright</text>

            <rect x="176" y="10" width="134" height="62" rx="9" fill="var(--bg-card)" fillOpacity="0.65" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="243" y="30" textAnchor="middle" fill="var(--text-primary)" fontSize="9.2" fontWeight="600" fontFamily="var(--font-mono)">Planned AWS</text>
            <text x="243" y="44" textAnchor="middle" fill="var(--text-muted)" fontSize="7.7" fontFamily="var(--font-mono)">S3 + CloudFront</text>
            <text x="243" y="56" textAnchor="middle" fill="var(--text-muted)" fontSize="7.7" fontFamily="var(--font-mono)">API + Counter + IaC</text>
          </svg>
        )}

        {(diagramKey === 'django-api' || diagramKey === 'spring-boot-api') && (
          <svg
            viewBox="0 0 320 76"
            aria-hidden="true"
            className="h-auto w-full max-w-[330px]"
          >
            <line x1="92" y1="38" x2="122" y2="38" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="204" y1="38" x2="232" y2="38" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
            <rect x="14" y="20" width="78" height="36" rx="7" fill="var(--bg-card)" stroke="var(--border-default)" strokeDasharray="3 2" />
            <text x="53" y="41" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.8" fontFamily="var(--font-mono)">REST / OpenAPI</text>
            <rect x="122" y="16" width="82" height="44" rx="8" fill="var(--accent-subtle)" stroke="var(--accent-border)" strokeDasharray="3 2" />
            <text x="163" y="41" textAnchor="middle" fill="var(--accent-text-dark)" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)">
              {diagramKey === 'django-api' ? 'Django API' : 'Spring Boot'}
            </text>
            <rect x="232" y="20" width="74" height="36" rx="7" fill="var(--bg-card)" stroke="var(--border-default)" strokeDasharray="3 2" />
            <text x="269" y="41" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.8" fontFamily="var(--font-mono)">
              {diagramKey === 'django-api' ? 'PostgreSQL' : 'SQL + Docker'}
            </text>
          </svg>
        )}
      </div>

      {caption && (
        <p className="font-mono text-[9.5px] text-[var(--text-muted)]">{caption}</p>
      )}
    </div>
  );
}
