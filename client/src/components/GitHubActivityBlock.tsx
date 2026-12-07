import * as React from 'react';
import { Terminal } from '@/components/ui/terminal';
import {
  formatRepoLanguage,
  githubActivity,
  githubStatusCopy,
} from '@/content/github-activity';
import type { Locale } from '@/content/site-config';
import type { PortfolioLocaleContent } from '@/content/portfolio';
import {
  readGitHubCache,
  refreshGitHubActivity,
  type GitHubActivityData,
  type GitHubDataSource,
} from '@/lib/github-api';

interface GitHubActivityBlockProps {
  locale: Locale;
  basePrefix: string;
  copy: PortfolioLocaleContent['projects']['github'];
}

interface GitHubBlockState {
  data: GitHubActivityData;
  heatmapStatus: GitHubDataSource;
  reposStatus: GitHubDataSource;
}

const HEATMAP_FILLS = [
  'var(--heatmap-0)',
  'var(--heatmap-1)',
  'var(--heatmap-2)',
  'var(--heatmap-3)',
  'var(--heatmap-4)',
] as const;

const BUNDLED_DATA: GitHubActivityData = {
  totalContributions: githubActivity.totalContributions,
  weeks: githubActivity.weeks,
  terminalRepos: githubActivity.terminalRepos,
  recentRepos: githubActivity.recentRepos,
};

const INITIAL_STATE: GitHubBlockState = {
  data: BUNDLED_DATA,
  heatmapStatus: 'snapshot',
  reposStatus: 'snapshot',
};

export function GitHubActivityBlock({
  locale,
  basePrefix,
  copy,
}: GitHubActivityBlockProps) {
  const [state, setState] = React.useState<GitHubBlockState>(INITIAL_STATE);

  React.useEffect(() => {
    const cached = readGitHubCache();
    if (cached) {
      setState({
        data: cached.data,
        heatmapStatus: 'cached',
        reposStatus: 'cached',
      });
      if (cached.isFresh) {
        return;
      }
    }

    const controller = new AbortController();
    refreshGitHubActivity({
      username: githubActivity.username,
      fallback: cached ? cached.data : BUNDLED_DATA,
      fallbackStatus: cached ? 'cached' : 'snapshot',
      signal: controller.signal,
    }).then((result) => {
      if (!controller.signal.aborted && result) {
        setState(result);
      }
    });

    return () => {
      controller.abort();
    };
  }, []);

  const { data, heatmapStatus, reposStatus } = state;
  const overallStatus: GitHubDataSource =
    heatmapStatus === 'live' || reposStatus === 'live'
      ? 'live'
      : heatmapStatus === 'cached' || reposStatus === 'cached'
        ? 'cached'
        : 'snapshot';
  const statusNote =
    heatmapStatus === 'live'
      ? githubStatusCopy.liveNote[locale]
      : heatmapStatus === 'cached'
        ? githubStatusCopy.cachedNote[locale]
        : copy.snapshotNote;
  const heatmapAriaLabel =
    heatmapStatus === 'snapshot'
      ? copy.heatmapAriaLabel
      : githubStatusCopy.formatHeatmapAriaLabel(locale, data.totalContributions);

  const cellSize = 10;
  const gap = 3;
  const step = cellSize + gap;
  const cols = data.weeks.length; // 53
  const rows = 7;
  const vbWidth = cols * step - gap;
  const vbHeight = rows * step - gap;

  return (
    <div
      id="github"
      data-github-status={overallStatus}
      data-heatmap-status={heatmapStatus}
      data-repos-status={reposStatus}
      className="mt-6 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-4 sm:p-5"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-display text-[18px] font-bold tracking-[-0.01em] text-[var(--text-primary)] sm:text-[19px]">
          <img
            src={`${basePrefix}/images/tech/github-light.svg`}
            alt=""
            width={18}
            height={18}
            loading="lazy"
            className="theme-img-light h-[18px] w-[18px] shrink-0"
          />
          <img
            src={`${basePrefix}/images/tech/github-dark.svg`}
            alt=""
            width={18}
            height={18}
            loading="lazy"
            className="theme-img-dark h-[18px] w-[18px] shrink-0"
          />
          <span>{copy.heading}</span>
          <span
            aria-hidden="true"
            className="font-display text-[12.5px] font-medium text-[var(--text-muted)]"
          >
            {copy.kanji}
          </span>
        </h3>

        <div className="flex flex-wrap items-center gap-3">
          <span className="hidden font-mono text-[11px] font-semibold text-[var(--accent-text-dark)] tabular-nums sm:inline">
            {data.totalContributions} {copy.contributionsSuffix}
          </span>
          <span className="inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--accent-text-dark)] tabular-nums sm:hidden">
            {data.totalContributions} {copy.contributionsShortSuffix}
          </span>
          <a
            href={githubActivity.allReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-1 rounded-xl bg-[var(--text-primary)] px-3.5 text-[11.5px] font-semibold text-[var(--bg-card)] no-underline transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <span>{copy.viewAllCta}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* Real 53-week (371-day) SVG contribution heatmap */}
      <div className="mt-4 rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)]/70 p-3 sm:p-3.5">
        <div className="overflow-x-auto pb-1">
          <svg
            data-github-heatmap
            viewBox={`0 0 ${vbWidth} ${vbHeight}`}
            role="img"
            aria-label={heatmapAriaLabel}
            className="block h-auto w-full min-w-[295px]"
          >
            {data.weeks.map((week, colIdx) => (
              <g key={colIdx} transform={`translate(${colIdx * step}, 0)`}>
                {week.days.map((day, rowIdx) => (
                  <rect
                    key={day.date}
                    data-date={day.date}
                    data-count={day.count}
                    data-level={day.level}
                    x={0}
                    y={rowIdx * step}
                    width={cellSize}
                    height={cellSize}
                    rx={2.1}
                    fill={HEATMAP_FILLS[day.level]}
                  >
                    <title>{`${day.date}: ${day.count}`}</title>
                  </rect>
                ))}
              </g>
            ))}
          </svg>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[var(--text-muted)]">
          <span data-github-note>{statusNote}</span>
          <div className="inline-flex items-center gap-1" aria-hidden="true">
            <span className="mr-0.5">{copy.legendLess}</span>
            {HEATMAP_FILLS.map((fill, idx) => (
              <span
                key={idx}
                className="inline-block h-2.5 w-2.5 rounded-[2px]"
                style={{ backgroundColor: fill }}
              />
            ))}
            <span className="ml-0.5">{copy.legendMore}</span>
          </div>
        </div>
      </div>

      {/* Terminal + Recent Public Repos */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-stretch">
        <Terminal title={copy.terminalTitle}>
          <p className="mb-2.5 text-[#F1F4F8]">
            <span className="mr-2 text-[#F26449]" aria-hidden="true">$</span>
            <span className="font-semibold">{githubActivity.terminalCommand}</span>
          </p>
          {/* Aligned tabular columns so null language ('-') never creates '- · Nov 2026' adjacent punctuation */}
          <ul className="m-0 list-none space-y-1.5 p-0">
            {data.terminalRepos.map((repo, idx) => {
              const langDisplay = formatRepoLanguage(repo.language);
              return (
                <li key={repo.name}>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-terminal-repo={repo.name}
                    data-language={langDisplay}
                    className="grid grid-cols-[minmax(0,1fr)_82px_68px] items-center gap-2 rounded px-1 py-0.5 text-[11px] no-underline transition-colors hover:bg-white/6 tabular-nums"
                  >
                    <span
                      className={
                        idx === 0
                          ? 'truncate font-semibold text-[#F78871]'
                          : 'truncate font-medium text-[#F1F4F8]'
                      }
                    >
                      {repo.name}
                    </span>
                    <span className="truncate text-[#B8C3D1]">{langDisplay}</span>
                    <span className="text-right text-[#96A4B8]">{repo.updated[locale]}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Terminal>

        <div className="flex flex-col justify-between gap-2">
          {data.recentRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[46px] flex-1 items-center justify-between gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)]/55 px-3.5 py-2.5 no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]/55"
            >
              <div className="min-w-0">
                <p className="truncate text-[13px] font-bold text-[var(--text-primary)]">
                  {repo.name}
                </p>
                <p className="truncate font-mono text-[10.5px] text-[var(--text-muted)]">
                  {repo.summary[locale]}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-xs text-[var(--accent-text-dark)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Mobile full-width View all repos link */}
      <a
        href={githubActivity.allReposUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)]/70 px-4 text-xs font-semibold text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--border-strong)] sm:hidden"
      >
        <span>{copy.viewAllMobileCta}</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
