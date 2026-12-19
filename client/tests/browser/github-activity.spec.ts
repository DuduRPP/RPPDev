import { expect, test } from '@playwright/test';

const REPOS_API_GLOB = 'https://api.github.com/users/DuduRPP/repos**';
const CONTRIB_API_GLOB = 'https://github-contributions-api.jogruber.de/v4/DuduRPP**';
const CACHE_KEY = 'rppdev-github-activity-v1';

function buildLiveReposPayload() {
  return [
    {
      name: 'RPPDev',
      private: false,
      fork: false,
      archived: false,
      language: 'TypeScript',
      description: 'Cloud-native portfolio',
      pushed_at: '2026-12-06T17:28:14Z',
      html_url: 'https://github.com/DuduRPP/RPPDev',
      homepage: 'https://dudurpp.github.io/RPPDev/',
    },
    {
      name: 'shamu',
      private: false,
      fork: false,
      archived: false,
      language: null,
      description: 'Agentic development template',
      pushed_at: '2026-12-05T23:29:12Z',
      html_url: 'https://github.com/DuduRPP/shamu',
    },
    {
      name: 'LiveOrbit',
      private: false,
      fork: false,
      archived: false,
      language: 'Go',
      description: 'Live status telemetry CLI',
      pushed_at: '2026-12-05T12:00:00Z',
      html_url: 'https://github.com/DuduRPP/LiveOrbit',
    },
    {
      name: 'TokyoNotes',
      private: false,
      fork: false,
      archived: false,
      language: 'Rust',
      description: null,
      pushed_at: '2026-12-04T09:00:00Z',
      html_url: 'https://github.com/DuduRPP/TokyoNotes',
    },
    {
      name: 'KanjiDrill',
      private: false,
      fork: false,
      archived: false,
      language: 'Python',
      description: 'Spaced-repetition study deck',
      pushed_at: '2026-11-28T15:30:00Z',
      html_url: 'https://github.com/DuduRPP/KanjiDrill',
    },
  ];
}

function buildLiveContributionsPayload(totalLastYear = 412, highlightCount = 15) {
  const startMs = Date.UTC(2025, 11, 7);
  const contributions = [];
  for (let i = 0; i < 366; i += 1) {
    const date = new Date(startMs + i * 86_400_000).toISOString().slice(0, 10);
    if (i === 365) {
      contributions.push({ date, count: highlightCount, level: 4 });
    } else {
      contributions.push({ date, count: 0, level: 0 });
    }
  }
  return {
    total: { lastYear: totalLastYear },
    contributions,
  };
}

function buildCachedEntry(savedAt: number, totalContributions = 389) {
  const startMs = Date.UTC(2025, 10, 30);
  const weeks = [];
  for (let w = 0; w < 53; w += 1) {
    const days = [];
    for (let d = 0; d < 7; d += 1) {
      const date = new Date(startMs + (w * 7 + d) * 86_400_000).toISOString().slice(0, 10);
      days.push({ date, count: w === 52 && d === 6 ? 9 : 0, level: w === 52 && d === 6 ? 3 : 0 });
    }
    weeks.push({ days });
  }
  const makeRepo = (name: string, language: string | null) => ({
    name,
    language,
    updated: { en: 'Dec 2026', ja: '2026-12', 'pt-BR': 'Dez 2026' },
    summary: { en: `${language ?? 'Code'} · Cached`, ja: `${language ?? 'Code'} · キャッシュ`, 'pt-BR': `${language ?? 'Code'} · Cache` },
    url: `https://github.com/DuduRPP/${name}`,
  });

  return {
    version: 1,
    savedAt,
    data: {
      totalContributions,
      weeks,
      terminalRepos: [
        makeRepo('RPPDev', 'TypeScript'),
        makeRepo('shamu', null),
        makeRepo('CachedRepo', 'Rust'),
        makeRepo('CachedTool', 'Go'),
      ],
      recentRepos: [
        makeRepo('CachedRecentOne', 'Rust'),
        makeRepo('CachedRecentTwo', 'Go'),
        makeRepo('CachedRecentThree', 'Python'),
      ],
    },
  };
}

test.describe('GitHub activity live fetch and cached fallback (AC-G1..AC-G5)', () => {
  test('refreshes heatmap, terminal, and recent repos from live APIs and writes 30m cache', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.route(REPOS_API_GLOB, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(buildLiveReposPayload()),
      });
    });
    await page.route(CONTRIB_API_GLOB, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(buildLiveContributionsPayload(412, 15)),
      });
    });

    await page.goto('/');
    const github = page.locator('#github');
    await github.scrollIntoViewIfNeeded();

    await expect(github).toHaveAttribute('data-github-status', 'live');
    await expect(github).toHaveAttribute('data-heatmap-status', 'live');
    await expect(github).toHaveAttribute('data-repos-status', 'live');
    await expect(github).toContainText('412');
    await expect(github.locator('[data-github-note]')).toContainText('live via GitHub API');

    await expect(github.locator('svg[data-github-heatmap] rect[data-date]')).toHaveCount(371);
    const updatedCell = github.locator('svg[data-github-heatmap] rect[data-date="2026-12-07"]');
    await expect(updatedCell).toHaveAttribute('data-count', '15');
    await expect(updatedCell).toHaveAttribute('data-level', '4');

    await expect(github.locator('[data-terminal-repo]')).toHaveCount(4);
    await expect(github.locator('[data-terminal-repo="shamu"]')).toHaveAttribute('data-language', '-');
    await expect(github.locator('[data-terminal-repo="LiveOrbit"]')).toHaveAttribute('data-language', 'Go');
    await expect(github.locator('a[href="https://github.com/DuduRPP/LiveOrbit"]')).toHaveCount(2);
    await expect(github.locator('a[href="https://github.com/DuduRPP/KanjiDrill"]')).toHaveCount(1);

    const cachedRaw = await page.evaluate((key) => window.localStorage.getItem(key), CACHE_KEY);
    expect(cachedRaw).not.toBeNull();
    const cached = JSON.parse(cachedRaw!);
    expect(cached.version).toBe(1);
    expect(cached.data.totalContributions).toBe(412);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('applies fresh (<30 min) localStorage cache without calling network', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    let networkCalls = 0;
    await page.route(REPOS_API_GLOB, async (route) => {
      networkCalls += 1;
      await route.abort();
    });
    await page.route(CONTRIB_API_GLOB, async (route) => {
      networkCalls += 1;
      await route.abort();
    });

    await page.addInitScript(
      ({ key, entry }) => {
        window.localStorage.setItem(key, JSON.stringify(entry));
      },
      { key: CACHE_KEY, entry: buildCachedEntry(Date.now() - 5 * 60 * 1000, 389) },
    );

    await page.goto('/pt-br/');
    const github = page.locator('#github');
    await github.scrollIntoViewIfNeeded();

    await expect(github).toHaveAttribute('data-github-status', 'cached');
    await expect(github).toContainText('389');
    await expect(github.locator('[data-github-note]')).toContainText('em cache · <30m');
    await expect(github.locator('[data-github-note]')).toContainText('no SiDi/Samsung');
    await expect(github.locator('a[href="https://github.com/DuduRPP/CachedRecentOne"]')).toHaveCount(1);

    await page.waitForTimeout(150);
    expect(networkCalls).toBe(0);
    expect(pageErrors).toEqual([]);
  });

  test('refreshes expired (>30 min) localStorage cache via live APIs', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    let networkCalls = 0;
    await page.route(REPOS_API_GLOB, async (route) => {
      networkCalls += 1;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(buildLiveReposPayload()),
      });
    });
    await page.route(CONTRIB_API_GLOB, async (route) => {
      networkCalls += 1;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(buildLiveContributionsPayload(440, 21)),
      });
    });

    await page.addInitScript(
      ({ key, entry }) => {
        window.localStorage.setItem(key, JSON.stringify(entry));
      },
      { key: CACHE_KEY, entry: buildCachedEntry(Date.now() - 31 * 60 * 1000, 389) },
    );

    await page.goto('/');
    const github = page.locator('#github');
    await github.scrollIntoViewIfNeeded();

    await expect(github).toHaveAttribute('data-github-status', 'live');
    await expect(github).toContainText('440');
    expect(networkCalls).toBe(2);
    expect(pageErrors).toEqual([]);
  });

  test('preserves bundled snapshot silently on HTTP 403/429, network timeout, and QuotaExceededError', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    // 1. HTTP 403 / 429 on /ja/
    let reposHits = 0;
    let contribHits = 0;
    await page.route(REPOS_API_GLOB, async (route) => {
      reposHits += 1;
      await route.fulfill({ status: 403, body: 'rate limit exceeded' });
    });
    await page.route(CONTRIB_API_GLOB, async (route) => {
      contribHits += 1;
      await route.fulfill({ status: 429, body: 'too many requests' });
    });

    await page.goto('/ja/');
    const github = page.locator('#github');
    await github.scrollIntoViewIfNeeded();
    await expect.poll(() => reposHits).toBeGreaterThanOrEqual(1);
    await expect.poll(() => contribHits).toBeGreaterThanOrEqual(1);
    await page.waitForTimeout(100);

    await expect(github).toHaveAttribute('data-github-status', 'snapshot');
    await expect(github).toContainText('318');
    await expect(github.locator('[data-github-note]')).toContainText('2026年12月');
    await expect(github.locator('svg[data-github-heatmap] rect[data-date]')).toHaveCount(371);
    await expect(github.locator('[data-terminal-repo="shamu"]')).toHaveAttribute('data-language', '-');
    for (const repo of ['JapanTrip', 'StickerSmash', 'RustyDagger']) {
      await expect(github.locator(`a[href="https://github.com/DuduRPP/${repo}"]`).first()).toBeVisible();
    }

    // 2. Network timeout fallback
    await page.unroute(REPOS_API_GLOB);
    await page.unroute(CONTRIB_API_GLOB);
    let timedOutHits = 0;
    await page.route(REPOS_API_GLOB, async (route) => {
      timedOutHits += 1;
      await route.abort('timedout');
    });
    await page.route(CONTRIB_API_GLOB, async (route) => {
      timedOutHits += 1;
      await route.abort('timedout');
    });

    await page.goto('/');
    await github.scrollIntoViewIfNeeded();
    await expect.poll(() => timedOutHits).toBeGreaterThanOrEqual(2);
    await expect(github).toHaveAttribute('data-github-status', 'snapshot');
    await expect(github).toContainText('318');

    // 3. QuotaExceededError on setItem does not block live render
    await page.unroute(REPOS_API_GLOB);
    await page.unroute(CONTRIB_API_GLOB);
    await page.addInitScript(() => {
      Object.defineProperty(Storage.prototype, 'setItem', {
        configurable: true,
        value() {
          throw new DOMException('Quota exceeded', 'QuotaExceededError');
        },
      });
    });
    await page.route(REPOS_API_GLOB, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(buildLiveReposPayload()),
      });
    });
    await page.route(CONTRIB_API_GLOB, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(buildLiveContributionsPayload(412, 15)),
      });
    });

    await page.goto('/');
    await github.scrollIntoViewIfNeeded();
    await expect(github).toHaveAttribute('data-github-status', 'live');
    await expect(github).toContainText('412');
    expect(pageErrors).toEqual([]);
  });
});

test.describe('GitHub activity without JavaScript (AC-G1)', () => {
  test.use({ javaScriptEnabled: false });

  test('renders complete 53-week bundled snapshot with zero external requests', async ({ page }) => {
    const externalApiRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (url.includes('api.github.com') || url.includes('jogruber.de')) {
        externalApiRequests.push(url);
      }
    });

    await page.goto('/');
    const github = page.locator('#github');
    await expect(github).toBeVisible();
    await expect(github).toContainText('318');
    await expect(github.locator('svg[data-github-heatmap] rect[data-date]')).toHaveCount(371);
    await expect(github.locator('[data-terminal-repo]')).toHaveCount(4);
    await expect(github.locator('[data-terminal-repo="shamu"]')).toHaveAttribute('data-language', '-');
    for (const repo of ['JapanTrip', 'StickerSmash', 'RustyDagger']) {
      await expect(github.locator(`a[href="https://github.com/DuduRPP/${repo}"]`).first()).toBeVisible();
    }
    expect(externalApiRequests).toEqual([]);
  });
});
