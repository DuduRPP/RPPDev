import { expect, test } from '@playwright/test';

const MOCK_COUNTER_URL = 'https://counter.example.test/visits';

test.describe('visitor counter (AC-6)', () => {
  test('renders "--" at reserved width with zero counter fetch when env is unset', async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const unexpectedRequests: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('request', (req) => {
      const url = req.url();
      if (!url.startsWith('http://127.0.0.1:4322') && !url.includes('fonts.g')) {
        unexpectedRequests.push(url);
      }
    });

    await page.goto('/');
    const counter = page.locator('[data-visitor-counter]');
    await expect(counter).toContainText('--');
    const box = await counter.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(96);

    expect(unexpectedRequests).toHaveLength(0);
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('renders immediate final count under reducedMotion without ticking and uses vermilion dot in dark mode', async ({
    browser,
  }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    try {
      const page = await context.newPage();
      const pageErrors: string[] = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));

      await page.addInitScript(() => {
        const samples: string[] = [];
        (window as unknown as { __counterSamples?: string[] }).__counterSamples = samples;
        const attach = () => {
          const el = document.querySelector('[data-visitor-counter]');
          if (!el) return;
          const record = () => {
            const value = el.querySelector('span:last-child')?.textContent?.trim() ?? '';
            if (value && samples[samples.length - 1] !== value) samples.push(value);
          };
          record();
          new MutationObserver(record).observe(el, {
            childList: true,
            subtree: true,
            characterData: true,
          });
        };
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', attach, { once: true });
        } else {
          attach();
        }
      });

      await page.route('http://127.0.0.1:4322/', async (route) => {
        const response = await route.fetch();
        const body = (await response.text()).replace(
          '</head>',
          `<meta name="visitor-counter-api" content="${MOCK_COUNTER_URL}"></head>`,
        );
        await route.fulfill({ response, body });
      });

      await page.route(MOCK_COUNTER_URL, async (route) => {
        await new Promise((r) => setTimeout(r, 60));
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ count: 1248 }),
        });
      });

      await page.goto('/');
      const counter = page.locator('[data-visitor-counter]');
      await expect(counter).toHaveAttribute('data-state', 'live');
      await expect(counter).toContainText('1,248');

      const samples = await page.evaluate(
        () => (window as unknown as { __counterSamples?: string[] }).__counterSamples ?? [],
      );
      expect(samples.filter((s) => s !== '--' && s !== '1,248')).toEqual([]);

      // Switch to dark mode: live indicator dot must be vermilion #F26449 (rgb(242, 100, 73)), never green
      await page.getByRole('button', { name: 'Dark mode' }).click();
      await expect(counter.locator('[data-counter-dot]')).toHaveCSS(
        'background-color',
        'rgb(242, 100, 73)',
      );
      expect(pageErrors).toEqual([]);
    } finally {
      await context.close();
    }
  });

  test('stays "--" silently when counter API returns HTTP 500', async ({ page }) => {
    await page.route('http://127.0.0.1:4322/', async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replace(
        '</head>',
        `<meta name="visitor-counter-api" content="${MOCK_COUNTER_URL}"></head>`,
      );
      await route.fulfill({ response, body });
    });

    await page.route(MOCK_COUNTER_URL, async (route) => {
      await route.fulfill({ status: 500, body: 'error' });
    });

    await page.goto('/');
    await page.waitForTimeout(200);
    await expect(page.locator('[data-visitor-counter]')).toContainText('--');
    await expect(page.locator('[data-visitor-counter]')).toHaveAttribute('data-state', 'placeholder');
  });

  test('ticks from 0 through intermediate values to localized pt-BR count (1.248) under no-preference (R3-B2)', async ({
    browser,
  }) => {
    const context = await browser.newContext({ reducedMotion: 'no-preference' });
    try {
      const page = await context.newPage();
      const pageErrors: string[] = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));

      await page.addInitScript(() => {
        const samples: string[] = [];
        (window as unknown as { __counterSamples?: string[] }).__counterSamples = samples;
        const attach = () => {
          const el = document.querySelector('[data-visitor-counter]');
          if (!el) return;
          const record = () => {
            const value = el.querySelector('span:last-child')?.textContent?.trim() ?? '';
            if (value && samples[samples.length - 1] !== value) samples.push(value);
          };
          record();
          new MutationObserver(record).observe(el, {
            childList: true,
            subtree: true,
            characterData: true,
          });
        };
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', attach, { once: true });
        } else {
          attach();
        }
      });

      await page.route('http://127.0.0.1:4322/pt-br/', async (route) => {
        const response = await route.fetch();
        const body = (await response.text()).replace(
          '</head>',
          `<meta name="visitor-counter-api" content="${MOCK_COUNTER_URL}"></head>`,
        );
        await route.fulfill({ response, body });
      });

      await page.route(MOCK_COUNTER_URL, async (route) => {
        await new Promise((r) => setTimeout(r, 60));
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ count: 1248 }),
        });
      });

      await page.goto('/pt-br/');
      const counter = page.locator('[data-visitor-counter]');
      await expect(counter).toHaveAttribute('data-state', 'live');
      await expect(counter).toContainText('1.248', { timeout: 5000 });

      const samples = await page.evaluate(
        () => (window as unknown as { __counterSamples?: string[] }).__counterSamples ?? [],
      );
      const intermediate = samples.filter((s) => s !== '--' && s !== '1.248');
      expect(intermediate.length, `Expected ticking samples before 1.248, got ${JSON.stringify(samples)}`).toBeGreaterThan(0);
      expect(pageErrors).toEqual([]);
    } finally {
      await context.close();
    }
  });
});
