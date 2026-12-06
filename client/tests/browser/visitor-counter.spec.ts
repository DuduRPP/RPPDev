import { expect, test } from '@playwright/test';

const MOCK_COUNTER_URL = 'https://counter.example.test/visits';

test.describe('visitor counter (AC-6)', () => {
  test('renders "--" at reserved width with zero counter fetch when env is unset', async ({ page }) => {
    const consoleErrors: string[] = [];
    const unexpectedRequests: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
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
    expect(consoleErrors).toHaveLength(0);
  });

  test('formats live count under reducedMotion and uses vermilion dot in dark mode', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();

    await page.route('http://127.0.0.1:4322/', async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replace(
        '</head>',
        `<meta name="visitor-counter-api" content="${MOCK_COUNTER_URL}"></head>`,
      );
      await route.fulfill({ response, body });
    });

    await page.route(MOCK_COUNTER_URL, async (route) => {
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

    // Switch to dark mode: live indicator dot must be vermilion #F26449 (rgb(242, 100, 73)), never green
    await page.getByRole('button', { name: 'Dark mode' }).click();
    await expect(counter.locator('[data-counter-dot]')).toHaveCSS(
      'background-color',
      'rgb(242, 100, 73)',
    );

    await context.close();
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

  test('animates and formats localized pt-BR count (1.248) when motion is allowed', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'no-preference' });
    const page = await context.newPage();

    await page.route('http://127.0.0.1:4322/pt-br/', async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replace(
        '</head>',
        `<meta name="visitor-counter-api" content="${MOCK_COUNTER_URL}"></head>`,
      );
      await route.fulfill({ response, body });
    });

    await page.route(MOCK_COUNTER_URL, async (route) => {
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
    await context.close();
  });
});
