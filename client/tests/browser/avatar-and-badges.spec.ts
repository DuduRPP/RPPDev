import { expect, test } from '@playwright/test';

test.describe('coding avatar and motion controls', () => {
  test('loads the local GIF when motion is allowed and supports keyboard pause/resume', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');

    const avatar = page.locator('.avatar');
    const toggle = page.locator('.avatar-toggle');

    await expect(avatar).toHaveAttribute('src', /\/images\/coding-avatar\.gif$/);
    await expect(async () => {
      const dims = await avatar.evaluate((img: HTMLImageElement) => ({
        w: img.naturalWidth,
        h: img.naturalHeight,
      }));
      expect(dims).toEqual({ w: 410, h: 338 });
    }).toPass();

    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAccessibleName('Pause avatar animation');
    await expect(toggle).not.toHaveAttribute('aria-pressed', /.*/);

    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(avatar).toHaveAttribute('src', /\/images\/coding-avatar\.png$/);
    await expect(toggle).toHaveAccessibleName('Play avatar animation');
    await expect(toggle).not.toHaveAttribute('aria-pressed', /.*/);

    await page.keyboard.press('Space');
    await expect(avatar).toHaveAttribute('src', /\/images\/coding-avatar\.gif$/);
    await expect(toggle).toHaveAccessibleName('Pause avatar animation');
    await expect(toggle).not.toHaveAttribute('aria-pressed', /.*/);
  });

  test('renders the poster without requesting the GIF when reduced motion is active', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    const gifRequests: string[] = [];
    page.on('request', req => {
      if (req.url().includes('coding-avatar.gif')) {
        gifRequests.push(req.url());
      }
    });

    await page.goto('/');
    await expect(page.locator('.avatar')).toHaveAttribute('src', /\/images\/coding-avatar\.png$/);
    expect(gifRequests).toEqual([]);
    await context.close();
  });

  test('switches to poster on live reduced-motion change and keeps poster if GIF fails', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await expect(page.locator('.avatar')).toHaveAttribute('src', /\/images\/coding-avatar\.gif$/);

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('.avatar')).toHaveAttribute('src', /\/images\/coding-avatar\.png$/);

    await page.route('**/images/coding-avatar.gif', route => route.abort());
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await expect(page.locator('.avatar')).toHaveAttribute('src', /\/images\/coding-avatar\.png$/);
  });

  test.describe('with JavaScript disabled', () => {
    test.use({ javaScriptEnabled: false });

    test('renders the poster and hides the animation toggle', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('.avatar')).toHaveAttribute('src', /\/images\/coding-avatar\.png$/);
      await expect(page.locator('.avatar-toggle')).toBeHidden();
    });
  });
});

test.describe('AWS certification badges', () => {
  test('render with transparent background at 600x600 natural size in light and dark themes', async ({ page }) => {
    for (const route of ['/', '/pt-br/', '/ja/']) {
      await page.goto(route);
      const badges = page.locator('.badge-image');
      await expect(badges).toHaveCount(2);

      for (let i = 0; i < 2; i++) {
        const badge = badges.nth(i);
        await badge.scrollIntoViewIfNeeded();
        await expect(async () => {
          const info = await badge.evaluate((img: HTMLImageElement) => ({
            complete: img.complete,
            w: img.naturalWidth,
            h: img.naturalHeight,
            bg: getComputedStyle(img).backgroundColor,
          }));
          expect(info.complete).toBe(true);
          expect(info.w).toBe(600);
          expect(info.h).toBe(600);
          expect(info.bg).toBe('rgba(0, 0, 0, 0)');
        }).toPass();
      }
    }
  });
});
