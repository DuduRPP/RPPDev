import assert from 'node:assert/strict';
import { test } from 'node:test';
import { githubActivity } from '../src/content/github-activity.ts';
import {
  GITHUB_CACHE_KEY,
  GITHUB_CACHE_TTL_MS,
  buildGitHubContributionsUrl,
  buildGitHubReposUrl,
  fetchGitHubContributions,
  fetchGitHubRepos,
  normalizeContributionLevel,
  parseGitHubContributions,
  parseGitHubRepos,
  readGitHubCache,
  refreshGitHubActivity,
  writeGitHubCache,
} from '../src/lib/github-api.ts';

function createMemoryStorage(initial = {}) {
  const store = new Map(Object.entries(initial));
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    key(index) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key) {
      store.delete(key);
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
  };
}

function makeSampleRepos() {
  return [
    {
      name: 'JapanTrip',
      private: false,
      fork: false,
      archived: false,
      language: 'JavaScript',
      description: null,
      pushed_at: '2026-11-21T10:34:59Z',
      html_url: 'https://github.com/DuduRPP/JapanTrip',
      homepage: null,
    },
    {
      name: 'RPPDev',
      private: false,
      fork: false,
      archived: false,
      language: 'TypeScript',
      description: 'Multilingual Astro portfolio',
      pushed_at: '2026-12-06T17:28:14Z',
      html_url: 'https://github.com/DuduRPP/RPPDev',
      homepage: 'https://dudurpp.github.io/RPPDev/',
    },
    {
      name: 'ArchivedExperiment',
      private: false,
      fork: false,
      archived: true,
      language: 'Python',
      description: 'Should be ignored',
      pushed_at: '2026-12-06T20:00:00Z',
      html_url: 'https://github.com/DuduRPP/ArchivedExperiment',
    },
    {
      name: 'PrivateSecret',
      private: true,
      fork: false,
      archived: false,
      language: 'Go',
      description: 'Should be ignored',
      pushed_at: '2026-12-06T21:00:00Z',
      html_url: 'https://github.com/DuduRPP/PrivateSecret',
    },
    {
      name: 'shamu',
      private: false,
      fork: false,
      archived: false,
      language: null,
      description: 'Agentic orchestration template',
      pushed_at: '2026-12-05T23:29:12Z',
      html_url: 'https://github.com/DuduRPP/shamu',
      homepage: '',
    },
    {
      name: 'DuduRPP',
      private: false,
      fork: false,
      archived: false,
      language: 'JavaScript',
      description: 'Profile README',
      pushed_at: '2026-12-05T14:07:33Z',
      html_url: 'https://github.com/DuduRPP/DuduRPP',
    },
    {
      name: 'StickerSmash',
      private: false,
      fork: false,
      archived: false,
      language: 'TypeScript',
      description: 'React Native sticker editor',
      pushed_at: '2026-09-25T19:10:48Z',
      html_url: 'https://github.com/DuduRPP/StickerSmash',
    },
    {
      name: 'ForkedTool',
      private: false,
      fork: true,
      archived: false,
      language: 'C++',
      description: 'Upstream fork',
      pushed_at: '2026-12-06T19:00:00Z',
      html_url: 'https://github.com/DuduRPP/ForkedTool',
    },
    {
      name: 'RustyDagger',
      private: false,
      fork: false,
      archived: false,
      language: 'Rust',
      description: '   ',
      pushed_at: '2026-07-11T21:59:56Z',
      html_url: 'https://github.com/DuduRPP/RustyDagger',
    },
  ];
}

function make366DayContributionPayload() {
  // 366 UTC days ending on Monday 2026-12-07 (2025-12-07 .. 2026-12-07)
  const startMs = Date.UTC(2025, 11, 7);
  const contributions = [];
  for (let i = 0; i < 366; i += 1) {
    const date = new Date(startMs + i * 86_400_000).toISOString().slice(0, 10);
    if (i === 0) {
      contributions.push({ date, count: 2, level: 1 });
    } else if (i === 365) {
      contributions.push({ date, count: 7, level: 3 });
    } else if (i === 100) {
      contributions.push({ date, count: 18, level: 9 }); // level > 4 clamps to 4
    } else {
      contributions.push({ date, count: 0, level: 0 });
    }
  }
  return {
    total: { lastYear: 324 },
    contributions,
  };
}

test('builds expected GitHub and contributions API URLs', () => {
  assert.equal(
    buildGitHubReposUrl('DuduRPP'),
    'https://api.github.com/users/DuduRPP/repos?sort=pushed&per_page=10&type=owner',
  );
  assert.equal(
    buildGitHubContributionsUrl('DuduRPP'),
    'https://github-contributions-api.jogruber.de/v4/DuduRPP?y=last',
  );
});

test('parseGitHubRepos orders by pushed_at desc, preserves null language, filters archived/private, and prefers non-forks', () => {
  const parsed = parseGitHubRepos(makeSampleRepos());
  assert.ok(parsed);

  assert.deepEqual(
    parsed.terminalRepos.map((r) => r.name),
    ['RPPDev', 'shamu', 'DuduRPP', 'JapanTrip'],
  );

  const shamu = parsed.terminalRepos[1];
  assert.equal(shamu.language, null);
  assert.deepEqual(shamu.updated, {
    en: 'Dec 2026',
    ja: '2026-12',
    'pt-BR': 'Dez 2026',
  });
  assert.deepEqual(shamu.summary, {
    en: 'Agentic orchestration template',
    ja: 'Agentic orchestration template',
    'pt-BR': 'Agentic orchestration template',
  });

  const rppdev = parsed.terminalRepos[0];
  assert.equal(rppdev.homepage, 'https://dudurpp.github.io/RPPDev/');
  assert.equal(rppdev.summary.en, 'TypeScript · Multilingual Astro portfolio');

  assert.deepEqual(
    parsed.recentRepos.map((r) => r.name),
    ['JapanTrip', 'StickerSmash', 'RustyDagger'],
  );
  assert.deepEqual(parsed.recentRepos[0].summary, {
    en: 'JavaScript · Nov 2026',
    ja: 'JavaScript · 2026年11月',
    'pt-BR': 'JavaScript · Nov 2026',
  });
  assert.deepEqual(parsed.recentRepos[2].summary, {
    en: 'Rust · Jul 2026',
    ja: 'Rust · 2026年7月',
    'pt-BR': 'Rust · Jul 2026',
  });
});

test('parseGitHubRepos backfills recentRepos cleanly without duplicates when <3 non-featured repos exist', () => {
  const sparse = [
    {
      name: 'RPPDev',
      private: false,
      fork: false,
      archived: false,
      language: 'TypeScript',
      description: 'Portfolio',
      pushed_at: '2026-12-06T12:00:00Z',
      html_url: 'https://github.com/DuduRPP/RPPDev',
    },
    {
      name: 'shamu',
      private: false,
      fork: false,
      archived: false,
      language: null,
      description: 'Template',
      pushed_at: '2026-12-05T12:00:00Z',
      html_url: 'https://github.com/DuduRPP/shamu',
    },
    {
      name: 'JapanTrip',
      private: false,
      fork: false,
      archived: false,
      language: 'JavaScript',
      description: null,
      pushed_at: '2026-11-21T12:00:00Z',
      html_url: 'https://github.com/DuduRPP/JapanTrip',
    },
  ];
  const parsed = parseGitHubRepos(sparse);
  assert.ok(parsed);
  assert.deepEqual(
    parsed.recentRepos.map((r) => r.name),
    ['JapanTrip', 'RPPDev', 'shamu'],
  );
});

test('parseGitHubRepos rejects non-arrays, empty payloads, unsafe URLs, missing names, invalid dates, and non-string languages', () => {
  for (const invalid of [
    null,
    undefined,
    { message: 'API rate limit exceeded' },
    [],
    [
      {
        name: 'BadUrl',
        language: 'TS',
        pushed_at: '2026-12-06T00:00:00Z',
        html_url: 'javascript:alert(1)',
      },
    ],
    [
      {
        name: '   ',
        language: 'TS',
        pushed_at: '2026-12-06T00:00:00Z',
        html_url: 'https://github.com/DuduRPP/x',
      },
    ],
    [
      {
        name: 'BadDate',
        language: 'TS',
        pushed_at: 'not-a-date',
        html_url: 'https://github.com/DuduRPP/x',
      },
    ],
    [
      {
        name: 'BadLang',
        language: 42,
        pushed_at: '2026-12-06T00:00:00Z',
        html_url: 'https://github.com/DuduRPP/x',
      },
    ],
  ]) {
    assert.equal(parseGitHubRepos(invalid), null);
  }
});

test('normalizeContributionLevel clamps numeric levels 0..4 and rejects non-numeric inputs', () => {
  assert.equal(normalizeContributionLevel(-2), 0);
  assert.equal(normalizeContributionLevel(0), 0);
  assert.equal(normalizeContributionLevel(3), 3);
  assert.equal(normalizeContributionLevel(7), 4);
  assert.equal(normalizeContributionLevel('high'), null);
  assert.equal(normalizeContributionLevel(Number.NaN), null);
});

test('parseGitHubContributions preserves bundled 53-week snapshot identically', () => {
  const flatDays = githubActivity.weeks.flatMap((week) => week.days);
  const parsed = parseGitHubContributions({
    total: { lastYear: githubActivity.totalContributions },
    contributions: flatDays,
  });
  assert.ok(parsed);
  assert.equal(parsed.totalContributions, 318);
  assert.deepEqual(parsed.weeks, githubActivity.weeks);
});

test('parseGitHubContributions normalizes a 366-day mid-week ?y=last payload into 53x7 UTC grid', () => {
  const parsed = parseGitHubContributions(make366DayContributionPayload());
  assert.ok(parsed);
  assert.equal(parsed.totalContributions, 324);
  assert.equal(parsed.weeks.length, 53);

  const days = parsed.weeks.flatMap((week) => week.days);
  assert.equal(days.length, 371);
  assert.equal(days[0].date, '2025-12-07');
  assert.equal(days[0].count, 2);
  assert.equal(days[0].level, 1);

  const clampedDay = days.find((d) => d.date === '2026-03-17');
  assert.ok(clampedDay);
  assert.equal(clampedDay.count, 18);
  assert.equal(clampedDay.level, 4);

  const mondayLast = days[365];
  assert.equal(mondayLast.date, '2026-12-07');
  assert.equal(mondayLast.count, 7);
  assert.equal(mondayLast.level, 3);

  // Remaining Tue..Sat cells in week 53 are padded with zero
  assert.deepEqual(days.slice(366), [
    { date: '2026-12-08', count: 0, level: 0 },
    { date: '2026-12-09', count: 0, level: 0 },
    { date: '2026-12-10', count: 0, level: 0 },
    { date: '2026-12-11', count: 0, level: 0 },
    { date: '2026-12-12', count: 0, level: 0 },
  ]);
});

test('parseGitHubContributions rejects malformed payloads, invalid calendar dates, negative/fractional counts, and bad levels', () => {
  for (const invalid of [
    null,
    {},
    { total: { lastYear: -1 }, contributions: [{ date: '2026-12-05', count: 0, level: 0 }] },
    { total: { lastYear: 10 }, contributions: [] },
    { total: { lastYear: 10 }, contributions: [{ date: '2026-02-30', count: 1, level: 1 }] },
    { total: { lastYear: 10 }, contributions: [{ date: '2026-12-05', count: -1, level: 1 }] },
    { total: { lastYear: 10 }, contributions: [{ date: '2026-12-05', count: 1.5, level: 1 }] },
    { total: { lastYear: 10 }, contributions: [{ date: '2026-12-05', count: 1, level: 'high' }] },
  ]) {
    assert.equal(parseGitHubContributions(invalid), null);
  }
});

test('readGitHubCache and writeGitHubCache enforce 30-min TTL and swallow storage/JSON errors', () => {
  const storage = createMemoryStorage();
  const baseData = {
    totalContributions: githubActivity.totalContributions,
    weeks: githubActivity.weeks,
    terminalRepos: githubActivity.terminalRepos,
    recentRepos: githubActivity.recentRepos,
  };

  const t0 = 1_796_000_000_000;
  assert.equal(writeGitHubCache(baseData, { storage, now: t0 }), true);

  const exactBoundary = readGitHubCache({
    storage,
    now: t0 + GITHUB_CACHE_TTL_MS,
  });
  assert.ok(exactBoundary);
  assert.equal(exactBoundary.isFresh, true);
  assert.equal(exactBoundary.data.totalContributions, 318);

  const expired = readGitHubCache({
    storage,
    now: t0 + GITHUB_CACHE_TTL_MS + 1,
  });
  assert.ok(expired);
  assert.equal(expired.isFresh, false);

  // Future savedAt is rejected
  assert.equal(readGitHubCache({ storage, now: t0 - 1 }), null);

  // Corrupt JSON
  storage.setItem(GITHUB_CACHE_KEY, '{corrupt json');
  assert.equal(readGitHubCache({ storage, now: t0 }), null);

  // Incomplete cached object shape
  storage.setItem(
    GITHUB_CACHE_KEY,
    JSON.stringify({ version: 1, savedAt: t0, data: { totalContributions: 10 } }),
  );
  assert.equal(readGitHubCache({ storage, now: t0 }), null);

  // SecurityError & QuotaExceededError must never throw
  const failingStorage = {
    getItem() {
      throw new DOMException('Blocked', 'SecurityError');
    },
    setItem() {
      throw new DOMException('Full', 'QuotaExceededError');
    },
  };
  assert.equal(readGitHubCache({ storage: failingStorage, now: t0 }), null);
  assert.equal(writeGitHubCache(baseData, { storage: failingStorage, now: t0 }), false);

  // Global localStorage getter throwing SecurityError must never throw
  const originalDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() {
      throw new DOMException('Denied', 'SecurityError');
    },
  });
  try {
    assert.equal(readGitHubCache({ now: t0 }), null);
    assert.equal(writeGitHubCache(baseData, { now: t0 }), false);
  } finally {
    if (originalDescriptor) {
      Object.defineProperty(globalThis, 'localStorage', originalDescriptor);
    } else {
      delete globalThis.localStorage;
    }
  }
});

test('fetch helpers abort on timeout and return null on HTTP 403/429/500 or network failures', async () => {
  let aborted = false;
  const timedOut = await fetchGitHubRepos(buildGitHubReposUrl(), {
    timeoutMs: 40,
    fetchImpl: (_url, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          aborted = true;
          reject(new DOMException('Aborted', 'AbortError'));
        });
      }),
  });
  assert.equal(aborted, true);
  assert.equal(timedOut, null);

  assert.equal(
    await fetchGitHubRepos(buildGitHubReposUrl(), {
      fetchImpl: async () => new Response('rate limited', { status: 403 }),
    }),
    null,
  );
  assert.equal(
    await fetchGitHubContributions(buildGitHubContributionsUrl(), {
      fetchImpl: async () => new Response('too many requests', { status: 429 }),
    }),
    null,
  );
  assert.equal(
    await fetchGitHubContributions(buildGitHubContributionsUrl(), {
      fetchImpl: async () => {
        throw new Error('offline');
      },
    }),
    null,
  );
});

test('refreshGitHubActivity fetches concurrently, caches full success, and merges partial success safely', async () => {
  const fallback = {
    totalContributions: githubActivity.totalContributions,
    weeks: githubActivity.weeks,
    terminalRepos: githubActivity.terminalRepos,
    recentRepos: githubActivity.recentRepos,
  };
  const storage = createMemoryStorage();
  const seenUrls = [];

  const liveResult = await refreshGitHubActivity({
    fallback,
    fallbackStatus: 'snapshot',
    storage,
    now: 1_796_000_000_000,
    fetchImpl: async (url) => {
      seenUrls.push(String(url));
      if (String(url).includes('api.github.com')) {
        return new Response(JSON.stringify(makeSampleRepos()), { status: 200 });
      }
      return new Response(JSON.stringify(make366DayContributionPayload()), { status: 200 });
    },
  });

  assert.equal(seenUrls.length, 2);
  assert.ok(liveResult);
  assert.equal(liveResult.heatmapStatus, 'live');
  assert.equal(liveResult.reposStatus, 'live');
  assert.equal(liveResult.data.totalContributions, 324);
  assert.equal(liveResult.data.terminalRepos[2].name, 'DuduRPP');
  assert.ok(readGitHubCache({ storage, now: 1_796_000_001_000 })?.isFresh);

  // Single endpoint failure updates only the healthy slice and avoids writing partial cache
  const partialStorage = createMemoryStorage();
  const partialResult = await refreshGitHubActivity({
    fallback,
    fallbackStatus: 'snapshot',
    storage: partialStorage,
    now: 1_796_000_000_000,
    fetchImpl: async (url) => {
      if (String(url).includes('api.github.com')) {
        return new Response('rate limit', { status: 403 });
      }
      return new Response(JSON.stringify(make366DayContributionPayload()), { status: 200 });
    },
  });

  assert.ok(partialResult);
  assert.equal(partialResult.heatmapStatus, 'live');
  assert.equal(partialResult.reposStatus, 'snapshot');
  assert.equal(partialResult.data.totalContributions, 324);
  assert.deepEqual(partialResult.data.terminalRepos, fallback.terminalRepos);
  assert.equal(readGitHubCache({ storage: partialStorage, now: 1_796_000_000_000 }), null);

  // Both endpoints failing with snapshot fallback returns null
  const failedResult = await refreshGitHubActivity({
    fallback,
    fallbackStatus: 'snapshot',
    storage: partialStorage,
    fetchImpl: async () => new Response('error', { status: 500 }),
  });
  assert.equal(failedResult, null);
});
