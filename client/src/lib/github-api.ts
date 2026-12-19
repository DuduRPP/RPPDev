import type {
  ContributionDay,
  ContributionLevel,
  ContributionWeek,
  PublicRepoSnapshot,
} from '../content/github-activity.ts';

export type GitHubLocale = 'en' | 'ja' | 'pt-BR';
export type GitHubDataSource = 'snapshot' | 'cached' | 'live';

export interface GitHubActivityData {
  totalContributions: number;
  weeks: readonly ContributionWeek[];
  terminalRepos: readonly PublicRepoSnapshot[];
  recentRepos: readonly PublicRepoSnapshot[];
}

export interface GitHubReposResult {
  terminalRepos: readonly PublicRepoSnapshot[];
  recentRepos: readonly PublicRepoSnapshot[];
}

export interface GitHubContributionsResult {
  totalContributions: number;
  weeks: readonly ContributionWeek[];
}

export interface ReadGitHubCacheResult {
  data: GitHubActivityData;
  savedAt: number;
  isFresh: boolean;
}

export interface FetchGitHubOptions {
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
  signal?: AbortSignal;
}

export interface CacheOptions {
  storage?: Storage | null;
  now?: number;
  ttlMs?: number;
}

export interface RefreshGitHubActivityOptions extends FetchGitHubOptions, CacheOptions {
  username?: string;
  fallback: GitHubActivityData;
  fallbackStatus: 'snapshot' | 'cached';
}

export interface RefreshGitHubActivityResult {
  data: GitHubActivityData;
  heatmapStatus: GitHubDataSource;
  reposStatus: GitHubDataSource;
}

export const GITHUB_CACHE_KEY = 'rppdev-github-activity-v1';
export const GITHUB_CACHE_TTL_MS = 30 * 60 * 1000;
export const DEFAULT_TIMEOUT_MS = 4000;

const DAY_MS = 86_400_000;
const WEEKS_COUNT = 53;
const DAYS_PER_WEEK = 7;
const TOTAL_DAYS = WEEKS_COUNT * DAYS_PER_WEEK;
const EN_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;
const PT_MONTHS = [
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
  'Nov',
  'Dez',
] as const;
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const FEATURED_REPO_NAMES = new Set(['dudurpp', 'rppdev', 'shamu']);

interface ParsedRepoEntry {
  snapshot: PublicRepoSnapshot;
  isFork: boolean;
  isArchived: boolean;
  isPrivate: boolean;
  pushedAtMs: number;
}

export function buildGitHubReposUrl(username = 'DuduRPP'): string {
  return `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=10&type=owner`;
}

export function buildGitHubContributionsUrl(username = 'DuduRPP'): string {
  return `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isSafeHttpUrl(value: unknown): value is string {
  if (typeof value !== 'string') {
    return false;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const CONTRIBUTION_LEVELS = [0, 1, 2, 3, 4] as const;

function parseUtcDateMs(raw: string): number | null {
  const match = ISO_DATE_RE.exec(raw);
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const ms = Date.UTC(year, month - 1, day);
  if (!Number.isFinite(ms)) {
    return null;
  }
  return new Date(ms).toISOString().slice(0, 10) === raw ? ms : null;
}

function formatUtcIsoDate(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function formatRepoDates(ms: number): { en: string; ja: string; 'pt-BR': string } {
  const date = new Date(ms);
  const year = date.getUTCFullYear();
  const monthIndex = date.getUTCMonth();
  const monthNum = String(monthIndex + 1).padStart(2, '0');
  return {
    en: `${EN_MONTHS[monthIndex]} ${year}`,
    ja: `${year}-${monthNum}`,
    'pt-BR': `${PT_MONTHS[monthIndex]} ${year}`,
  };
}

function formatRepoSummary(
  language: string | null,
  description: string | null,
  ms: number,
): { en: string; ja: string; 'pt-BR': string } {
  if (description) {
    const line = language ? `${language} · ${description}` : description;
    return { en: line, ja: line, 'pt-BR': line };
  }
  const date = new Date(ms);
  const year = date.getUTCFullYear();
  const monthIndex = date.getUTCMonth();
  const prefix = language ? `${language} · ` : '';
  return {
    en: `${prefix}${EN_MONTHS[monthIndex]} ${year}`,
    ja: `${prefix}${year}年${monthIndex + 1}月`,
    'pt-BR': `${prefix}${PT_MONTHS[monthIndex]} ${year}`,
  };
}

function parseRepoEntry(raw: unknown): ParsedRepoEntry | null {
  if (!isRecord(raw)) {
    return null;
  }
  if (typeof raw.name !== 'string') {
    return null;
  }
  const name = raw.name.trim();
  if (!name || !isSafeHttpUrl(raw.html_url)) {
    return null;
  }
  if (raw.language !== null && typeof raw.language !== 'string') {
    return null;
  }
  if (raw.description !== undefined && raw.description !== null && typeof raw.description !== 'string') {
    return null;
  }
  for (const flag of [raw.fork, raw.archived, raw.private]) {
    if (flag !== undefined && typeof flag !== 'boolean') {
      return null;
    }
  }

  const timestamp = raw.pushed_at ?? raw.updated_at;
  if (typeof timestamp !== 'string') {
    return null;
  }
  const pushedAtMs = Date.parse(timestamp);
  if (!Number.isFinite(pushedAtMs)) {
    return null;
  }

  const language = raw.language === null ? null : raw.language.trim() || null;
  const normalizedDescription =
    typeof raw.description === 'string' ? raw.description.replace(/\s+/g, ' ').trim() || null : null;

  const snapshot: PublicRepoSnapshot = {
    name,
    language,
    updated: formatRepoDates(pushedAtMs),
    summary: formatRepoSummary(language, normalizedDescription, pushedAtMs),
    url: raw.html_url.trim(),
  };
  if (isSafeHttpUrl(raw.homepage)) {
    snapshot.homepage = raw.homepage.trim();
  }

  return {
    snapshot,
    isFork: raw.fork === true,
    isArchived: raw.archived === true,
    isPrivate: raw.private === true,
    pushedAtMs,
  };
}

export function parseGitHubRepos(payload: unknown): GitHubReposResult | null {
  if (!Array.isArray(payload) || payload.length === 0) {
    return null;
  }

  const parsed: ParsedRepoEntry[] = [];
  for (const item of payload) {
    const entry = parseRepoEntry(item);
    if (!entry) {
      return null;
    }
    if (!entry.isPrivate && !entry.isArchived) {
      parsed.push(entry);
    }
  }

  if (parsed.length === 0) {
    return null;
  }

  const byRecentPush = [...parsed].sort((a, b) => b.pushedAtMs - a.pushedAtMs);
  const prioritized = [
    ...byRecentPush.filter((entry) => !entry.isFork),
    ...byRecentPush.filter((entry) => entry.isFork),
  ];

  const terminalRepos = prioritized.slice(0, 4).map((entry) => entry.snapshot);

  const recentPicked = prioritized
    .filter((entry) => !FEATURED_REPO_NAMES.has(entry.snapshot.name.toLowerCase()))
    .slice(0, 3);

  if (recentPicked.length < 3) {
    const seen = new Set(recentPicked.map((entry) => entry.snapshot.name.toLowerCase()));
    for (const entry of prioritized) {
      if (recentPicked.length >= 3) {
        break;
      }
      const key = entry.snapshot.name.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        recentPicked.push(entry);
      }
    }
  }

  return {
    terminalRepos,
    recentRepos: recentPicked.map((entry) => entry.snapshot),
  };
}

export function normalizeContributionLevel(value: unknown): ContributionLevel | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return null;
  }
  const clamped = Math.min(4, Math.max(0, Math.round(value)));
  return CONTRIBUTION_LEVELS[clamped] ?? null;
}

export function parseGitHubContributions(payload: unknown): GitHubContributionsResult | null {
  if (!isRecord(payload) || !Array.isArray(payload.contributions) || payload.contributions.length === 0) {
    return null;
  }

  const byDate = new Map<string, ContributionDay>();
  let maxDateMs = -Infinity;

  for (const rawDay of payload.contributions) {
    if (!isRecord(rawDay) || typeof rawDay.date !== 'string') {
      return null;
    }
    const dateMs = parseUtcDateMs(rawDay.date);
    if (dateMs === null) {
      return null;
    }
    if (typeof rawDay.count !== 'number' || !Number.isInteger(rawDay.count) || rawDay.count < 0) {
      return null;
    }
    const level = normalizeContributionLevel(rawDay.level);
    if (level === null) {
      return null;
    }

    byDate.set(rawDay.date, { date: rawDay.date, count: rawDay.count, level });
    if (dateMs > maxDateMs) {
      maxDateMs = dateMs;
    }
  }

  if (byDate.size === 0 || !Number.isFinite(maxDateMs)) {
    return null;
  }

  const endDow = new Date(maxDateMs).getUTCDay();
  const endSaturdayMs = maxDateMs + (6 - endDow) * DAY_MS;
  const startSundayMs = endSaturdayMs - (TOTAL_DAYS - 1) * DAY_MS;

  const weeks: ContributionWeek[] = [];
  let gridSum = 0;

  for (let weekIdx = 0; weekIdx < WEEKS_COUNT; weekIdx += 1) {
    const days: ContributionDay[] = [];
    for (let dayIdx = 0; dayIdx < DAYS_PER_WEEK; dayIdx += 1) {
      const date = formatUtcIsoDate(startSundayMs + (weekIdx * DAYS_PER_WEEK + dayIdx) * DAY_MS);
      const day = byDate.get(date) ?? { date, count: 0, level: 0 };
      gridSum += day.count;
      days.push(day);
    }
    weeks.push({ days });
  }

  let totalContributions = gridSum;
  if (payload.total !== undefined) {
    if (!isRecord(payload.total)) {
      return null;
    }
    if ('lastYear' in payload.total) {
      const lastYear = payload.total.lastYear;
      if (typeof lastYear !== 'number' || !Number.isInteger(lastYear) || lastYear < 0) {
        return null;
      }
      totalContributions = lastYear;
    }
  }

  return { totalContributions, weeks };
}

function isValidLocaleText(value: unknown): value is { en: string; ja: string; 'pt-BR': string } {
  return (
    isRecord(value) &&
    typeof value.en === 'string' &&
    typeof value.ja === 'string' &&
    typeof value['pt-BR'] === 'string'
  );
}

function isValidStoredRepo(value: unknown): value is PublicRepoSnapshot {
  if (!isRecord(value)) {
    return false;
  }
  if (typeof value.name !== 'string' || !value.name.trim()) {
    return false;
  }
  if (value.language !== null && typeof value.language !== 'string') {
    return false;
  }
  if (!isSafeHttpUrl(value.url)) {
    return false;
  }
  if (value.homepage !== undefined && !isSafeHttpUrl(value.homepage)) {
    return false;
  }
  return isValidLocaleText(value.updated) && isValidLocaleText(value.summary);
}

function isValidStoredDay(value: unknown): value is ContributionDay {
  if (!isRecord(value) || typeof value.date !== 'string') {
    return false;
  }
  return (
    parseUtcDateMs(value.date) !== null &&
    typeof value.count === 'number' &&
    Number.isInteger(value.count) &&
    value.count >= 0 &&
    (value.level === 0 || value.level === 1 || value.level === 2 || value.level === 3 || value.level === 4)
  );
}

function isValidGitHubActivityData(value: unknown): value is GitHubActivityData {
  if (!isRecord(value)) {
    return false;
  }
  if (
    typeof value.totalContributions !== 'number' ||
    !Number.isInteger(value.totalContributions) ||
    value.totalContributions < 0
  ) {
    return false;
  }
  if (!Array.isArray(value.weeks) || value.weeks.length !== WEEKS_COUNT) {
    return false;
  }
  for (const week of value.weeks) {
    if (!isRecord(week) || !Array.isArray(week.days) || week.days.length !== DAYS_PER_WEEK) {
      return false;
    }
    if (!week.days.every(isValidStoredDay)) {
      return false;
    }
  }
  if (
    !Array.isArray(value.terminalRepos) ||
    value.terminalRepos.length === 0 ||
    value.terminalRepos.length > 4 ||
    !value.terminalRepos.every(isValidStoredRepo)
  ) {
    return false;
  }
  if (
    !Array.isArray(value.recentRepos) ||
    value.recentRepos.length === 0 ||
    value.recentRepos.length > 3 ||
    !value.recentRepos.every(isValidStoredRepo)
  ) {
    return false;
  }
  return true;
}

function resolveStorage(explicit?: Storage | null): Storage | null {
  if (explicit !== undefined) {
    return explicit;
  }
  try {
    return typeof globalThis.localStorage === 'object' ? globalThis.localStorage : null;
  } catch {
    return null;
  }
}

export function readGitHubCache(options: CacheOptions = {}): ReadGitHubCacheResult | null {
  const storage = resolveStorage(options.storage);
  if (!storage) {
    return null;
  }

  let raw: string | null;
  try {
    raw = storage.getItem(GITHUB_CACHE_KEY);
  } catch {
    return null;
  }
  if (!raw) {
    return null;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }

  const now = options.now ?? Date.now();
  const ttlMs = options.ttlMs ?? GITHUB_CACHE_TTL_MS;
  if (!isRecord(parsed) || parsed.version !== 1) {
    return null;
  }
  if (typeof parsed.savedAt !== 'number' || !Number.isFinite(parsed.savedAt) || parsed.savedAt < 0 || parsed.savedAt > now) {
    return null;
  }
  if (!isValidGitHubActivityData(parsed.data)) {
    return null;
  }

  return {
    data: parsed.data,
    savedAt: parsed.savedAt,
    isFresh: now - parsed.savedAt <= ttlMs,
  };
}

export function writeGitHubCache(
  data: GitHubActivityData,
  options: Omit<CacheOptions, 'ttlMs'> = {},
): boolean {
  const storage = resolveStorage(options.storage);
  if (!storage) {
    return false;
  }

  try {
    storage.setItem(
      GITHUB_CACHE_KEY,
      JSON.stringify({
        version: 1,
        savedAt: options.now ?? Date.now(),
        data,
      }),
    );
    return true;
  } catch {
    return false;
  }
}

async function fetchJsonWithTimeout(url: string, options: FetchGitHubOptions = {}): Promise<unknown | null> {
  const trimmed = url.trim();
  if (!isSafeHttpUrl(trimmed)) {
    return null;
  }

  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  if (typeof fetchImpl !== 'function') {
    return null;
  }
  if (options.signal?.aborted) {
    return null;
  }

  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const controller = new AbortController();
  const onParentAbort = () => controller.abort();
  options.signal?.addEventListener('abort', onParentAbort, { once: true });
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(trimmed, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok) {
      return null;
    }
    const data: unknown = await response.json();
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener('abort', onParentAbort);
  }
}

export async function fetchGitHubRepos(
  url: string = buildGitHubReposUrl(),
  options: FetchGitHubOptions = {},
): Promise<GitHubReposResult | null> {
  const json = await fetchJsonWithTimeout(url, options);
  return json === null ? null : parseGitHubRepos(json);
}

export async function fetchGitHubContributions(
  url: string = buildGitHubContributionsUrl(),
  options: FetchGitHubOptions = {},
): Promise<GitHubContributionsResult | null> {
  const json = await fetchJsonWithTimeout(url, options);
  return json === null ? null : parseGitHubContributions(json);
}

export async function refreshGitHubActivity(
  options: RefreshGitHubActivityOptions,
): Promise<RefreshGitHubActivityResult | null> {
  const username = options.username ?? 'DuduRPP';
  const fetchOpts: FetchGitHubOptions = {
    fetchImpl: options.fetchImpl,
    timeoutMs: options.timeoutMs,
    signal: options.signal,
  };

  const [reposResult, contributionsResult] = await Promise.all([
    fetchGitHubRepos(buildGitHubReposUrl(username), fetchOpts),
    fetchGitHubContributions(buildGitHubContributionsUrl(username), fetchOpts),
  ]);

  if (!reposResult && !contributionsResult) {
    return null;
  }

  const data: GitHubActivityData = {
    totalContributions: contributionsResult?.totalContributions ?? options.fallback.totalContributions,
    weeks: contributionsResult?.weeks ?? options.fallback.weeks,
    terminalRepos: reposResult?.terminalRepos ?? options.fallback.terminalRepos,
    recentRepos: reposResult?.recentRepos ?? options.fallback.recentRepos,
  };

  if (reposResult && contributionsResult) {
    writeGitHubCache(data, {
      storage: options.storage,
      now: options.now,
    });
  }

  return {
    data,
    heatmapStatus: contributionsResult ? 'live' : options.fallbackStatus,
    reposStatus: reposResult ? 'live' : options.fallbackStatus,
  };
}
