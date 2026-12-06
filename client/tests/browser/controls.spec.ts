import { expect, test } from '@playwright/test';

test.describe('theme and navigation controls (AC-2, AC-5)', () => {
  test('starts in light mode even when OS prefers dark color scheme', async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: 'dark' });
    const page = await context.newPage();
    await page.goto('/');

    const root = page.locator('html');
    await expect(root).toHaveCSS('color-scheme', 'light');
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(247, 245, 240)');
    await expect(page.getByRole('button', { name: 'Dark mode' })).toHaveAttribute('aria-pressed', 'false');

    await context.close();
  });

  test('persists dark theme across locales, /resume/, /blog/, reloads, and swaps dark SVGs', async ({ page }) => {
    await page.goto('/');
    const root = page.locator('html');
    const toggle = page.getByRole('button', { name: 'Dark mode' });

    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();

    await expect(root).toHaveAttribute('data-theme', 'dark');
    await expect(root).toHaveCSS('color-scheme', 'dark');
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(14, 21, 32)');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');

    // Verify dark-variant social & tech SVGs become visible while light variants hide
    await expect(page.locator('#hero img[src$="linkedin-dark.svg"]').first()).toBeVisible();
    await expect(page.locator('#hero img[src$="linkedin.svg"]').first()).toBeHidden();
    await expect(page.locator('#hero img[src$="github-dark.svg"]').first()).toBeVisible();
    await expect(page.locator('#hero img[src$="mail-dark.svg"]').first()).toBeVisible();
    await expect(page.locator('#hero img[src$="aws-dark.svg"]').first()).toBeVisible();
    await expect(page.locator('#about img[src$="django-dark.svg"]').first()).toBeVisible();
    await expect(page.locator('#about img[src$="astro-dark.svg"]').first()).toBeVisible();
    await expect(page.locator('#about img[src$="claude-dark.svg"]').first()).toBeVisible();
    await expect(page.locator('#about img[src$="mcp-dark.svg"]').first()).toBeVisible();

    // Navigate to /pt-br/ via language switcher
    const language = page.getByRole('navigation', { name: 'Language' });
    await language.locator('summary').click();
    await language.getByRole('link', { name: 'Português (Brasil)' }).click();
    await expect(page).toHaveURL('/pt-br/');
    await expect(root).toHaveAttribute('lang', 'pt-BR');
    await expect(root).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('button', { name: 'Modo escuro' })).toHaveAttribute('aria-pressed', 'true');

    // Persist across /pt-br/resume/ and /pt-br/blog/ and reloads
    await page.goto('/pt-br/resume/');
    await expect(root).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(root).toHaveAttribute('data-theme', 'dark');

    await page.goto('/pt-br/blog/');
    await expect(root).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(root).toHaveAttribute('data-theme', 'dark');
  });

  test('switches theme cleanly when localStorage.setItem throws SecurityError', async ({ page }) => {
    const errors: Error[] = [];
    page.on('pageerror', (err) => errors.push(err));

    await page.addInitScript(() => {
      Object.defineProperty(Storage.prototype, 'setItem', {
        configurable: true,
        value() {
          throw new DOMException('Blocked by sandbox', 'SecurityError');
        },
      });
    });

    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Dark mode' });
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(errors).toHaveLength(0);
  });

  test('switches languages using keyboard and restores focus on Escape', async ({ page }) => {
    await page.goto('/');
    const language = page.getByRole('navigation', { name: 'Language' });
    const summary = language.locator('summary');
    const japanese = language.getByRole('link', { name: '日本語' });

    await summary.press('Enter');
    await expect(japanese).toBeVisible();
    await japanese.focus();
    await page.keyboard.press('Escape');
    await expect(japanese).toBeHidden();
    await expect(summary).toBeFocused();

    await page.keyboard.press('Enter');
    await japanese.press('Enter');
    await expect(page).toHaveURL('/ja/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  });

  test('renders sticky nav, Blog pill returning HTTP 200, and ScrollProgress starting at 0%', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const progress = page.locator('[data-scroll-progress]');
    const initialScaleLight = await progress.evaluate((el) => {
      const box = el.getBoundingClientRect();
      return box.width;
    });
    expect(initialScaleLight).toBeLessThan(1);

    // Toggle dark mode at y = 0 and verify progress is still 0%
    await page.getByRole('button', { name: 'Dark mode' }).click();
    const initialScaleDark = await progress.evaluate((el) => el.getBoundingClientRect().width);
    expect(initialScaleDark).toBeLessThan(1);

    // Scroll down and verify progress bar grows
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.5));
    await expect
      .poll(() => progress.evaluate((el) => el.getBoundingClientRect().width))
      .toBeGreaterThan(200);

    // Navigate via Blog pill
    const response = await Promise.all([
      page.waitForResponse((res) => res.url().endsWith('/blog/') && res.status() === 200),
      page.locator('[data-blog-pill]').click(),
    ]);
    expect(response[0].status()).toBe(200);
    await expect(page).toHaveURL('/blog/');
    await expect(page.getByRole('link', { name: /Back to portfolio/i })).toBeVisible();
  });
});

test.describe('with JavaScript disabled (AC-11)', () => {
  test.use({ javaScriptEnabled: false });

  test('hides theme toggle while keeping language disclosure functional', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-theme-toggle]')).toBeHidden();

    const language = page.getByRole('navigation', { name: 'Language' });
    await language.locator('summary').click();
    await language.getByRole('link', { name: 'Português (Brasil)' }).click();
    await expect(page).toHaveURL('/pt-br/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  });
});
