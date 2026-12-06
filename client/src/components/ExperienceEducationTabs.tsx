import * as React from 'react';
import { Award } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatTenure } from '@/lib/tenure';
import type { Locale, OrganizationLogo } from '@/content/site-config';
import type { PortfolioLocaleContent } from '@/content/portfolio';

interface ExperienceEducationTabsProps {
  locale: Locale;
  basePrefix: string;
  initialTenure: string;
  sidiMonogram: string;
  unicampMonogram: string;
  sidiLogo?: OrganizationLogo;
  unicampLogo?: OrganizationLogo;
  tabsAriaLabel: string;
  experienceTab: string;
  educationTab: string;
  experience: PortfolioLocaleContent['about']['experience'];
  education: PortfolioLocaleContent['about']['education'];
}

function OrgMark({
  monogram,
  logo,
  basePrefix,
}: {
  monogram: string;
  logo?: OrganizationLogo;
  basePrefix: string;
}) {
  if (logo) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] p-1.5">
        <img
          src={`${basePrefix}${logo.lightSrc}`}
          alt=""
          width={logo.width}
          height={logo.height}
          className={logo.darkSrc ? 'theme-img-light h-full w-full object-contain' : 'h-full w-full object-contain'}
        />
        {logo.darkSrc && (
          <img
            src={`${basePrefix}${logo.darkSrc}`}
            alt=""
            width={logo.width}
            height={logo.height}
            className="theme-img-dark h-full w-full object-contain"
          />
        )}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] font-mono text-[12px] font-bold tracking-tight text-[var(--text-primary)]"
    >
      {monogram}
    </div>
  );
}

export function ExperienceEducationTabs({
  locale,
  basePrefix,
  initialTenure,
  sidiMonogram,
  unicampMonogram,
  sidiLogo,
  unicampLogo,
  tabsAriaLabel,
  experienceTab,
  educationTab,
  experience,
  education,
}: ExperienceEducationTabsProps) {
  const [tenure, setTenure] = React.useState(initialTenure);

  React.useEffect(() => {
    setTenure(formatTenure(experience.startDate, locale));
  }, [experience.startDate, locale]);

  const barClass = (tone: 'accent' | 'strong' | 'default') => {
    if (tone === 'accent') return 'border-l-[3px] border-l-[var(--accent)]';
    if (tone === 'strong') return 'border-l-[3px] border-l-[var(--border-strong)]';
    return 'border-l-[3px] border-l-[var(--border-default)]';
  };

  return (
    <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-4 sm:p-6">
      <Tabs defaultValue="experience" aria-label={tabsAriaLabel}>
        <TabsList aria-label={tabsAriaLabel}>
          <TabsTrigger value="experience" className="group">
            <span
              aria-hidden="true"
              className="hidden h-1.5 w-1.5 rounded-full bg-[var(--accent)] group-data-[state=active]:inline-block"
            />
            <span>{experienceTab}</span>
          </TabsTrigger>
          <TabsTrigger value="education" className="group">
            <span
              aria-hidden="true"
              className="hidden h-1.5 w-1.5 rounded-full bg-[var(--accent)] group-data-[state=active]:inline-block"
            />
            <span>{educationTab}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="experience" forceMount data-tab-panel="experience">
          <h3 className="nojs-panel-heading mb-3 hidden font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
            {experienceTab}
          </h3>

          {/* Role Header */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div className="flex items-start gap-3">
              <OrgMark monogram={sidiMonogram} logo={sidiLogo} basePrefix={basePrefix} />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[15.5px] font-bold leading-snug tracking-[-0.01em] text-[var(--text-primary)] sm:text-[16.5px]">
                    {experience.role}
                  </h3>
                  <span
                    data-intern-badge
                    className="inline-flex items-center rounded-full border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]"
                  >
                    {experience.internBadge}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] text-[var(--text-secondary)]">
                  {experience.contextLine}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-1 sm:items-end sm:text-right">
              <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                <span className="font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                  {experience.dateRangePrefix}
                </span>
                <span
                  data-tenure-pill
                  className="inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--accent-text-dark)] tabular-nums"
                >
                  {tenure}
                </span>
              </div>
              <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                {experience.location}
              </span>
            </div>
          </div>

          {/* Award wash + distinct Experience AI tools chip */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-3 py-1.5 text-[11.5px] font-semibold text-[var(--accent-text-dark)]">
              <Award className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{experience.award}</span>
            </span>
            <span className="inline-flex items-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)]/60 px-2.5 py-1.5 font-mono text-[10.5px] text-[var(--text-secondary)]">
              {experience.toolsChip}
            </span>
          </div>

          {/* 3 uniform nested SiDi project cards */}
          <div className="mt-4 space-y-3">
            {experience.projects.map((project) => (
              <div
                key={project.index}
                data-experience-project={project.index}
                className={`rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)]/55 p-3.5 sm:p-4 ${barClass(project.barTone)}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-[13.5px] font-bold tracking-[-0.01em] text-[var(--text-primary)] sm:text-[14px]">
                    <span className="font-mono text-[12px] text-[var(--text-muted)] tabular-nums">
                      {project.index} ·{' '}
                    </span>
                    {project.title}
                  </h4>
                  <span
                    className={
                      project.metricAccent
                        ? 'inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-text-dark)] tabular-nums'
                        : 'font-mono text-[10.5px] text-[var(--text-muted)] tabular-nums'
                    }
                  >
                    {project.metric}
                  </span>
                </div>

                {project.bullets.length === 1 ? (
                  <p className="mt-2 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                    {project.bullets[0]}
                  </p>
                ) : (
                  <ul className="mt-2 space-y-1.5 list-none pl-0 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-[2px] text-[12px] text-[var(--text-muted)]"
                        >
                          •
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <p className="mt-2.5 font-mono text-[10px] tracking-[0.01em] text-[var(--text-muted)]">
                  {project.stackLine}
                </p>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="education" forceMount data-tab-panel="education">
          <h3 className="nojs-panel-heading mb-3 hidden font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
            {educationTab}
          </h3>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div className="flex items-start gap-3">
              <OrgMark monogram={unicampMonogram} logo={unicampLogo} basePrefix={basePrefix} />
              <div className="min-w-0">
                <h3 className="text-[15.5px] font-bold leading-snug tracking-[-0.01em] text-[var(--text-primary)] sm:text-[16.5px]">
                  {education.institution}
                </h3>
                <p className="mt-0.5 text-[13px] font-semibold text-[var(--accent-text-dark)]">
                  {education.degreeLine}
                </p>
                <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">
                  {education.unitsLine}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-0.5 font-mono text-[11px] text-[var(--text-muted)] tabular-nums sm:items-end sm:text-right">
              <span className="font-medium text-[var(--text-secondary)]">{education.period}</span>
              <span className="text-[10.5px]">{education.location}</span>
            </div>
          </div>

          <ul className="mt-4 space-y-2 list-none pl-0 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
            {education.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)]/55 px-3.5 py-2.5"
              >
                <span aria-hidden="true" className="mt-[2px] text-[var(--accent-text-dark)]">
                  •
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Full Unicamp coursework list (matching ResumeSheet.astro) */}
          <div className="mt-4">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {education.courseworkLabel}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {education.coursework.map((course) => (
                <span
                  key={course}
                  className="inline-flex items-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)]/65 px-2.5 py-1 text-[12px] font-medium text-[var(--text-primary)]"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
