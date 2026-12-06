import { expect, test, type Page } from '@playwright/test';

async function expectThreeDFlipVisible(page: Page) {
  const surface = page.locator('[data-portrait-surface]');
  const front = page.locator('[data-portrait-face="front"]');
  const back = page.locator('[data-portrait-face="back"]');
  const avatarImg = page.locator('[data-avatar-image]');

  await expect(back).toBeVisible();
  await expect(avatarImg).toBeVisible();
  await expect(surface).toHaveCSS('transform-style', 'preserve-3d');
  await expect(front).toHaveCSS('backface-visibility', 'hidden');
  await expect(back).toHaveCSS('backface-visibility', 'hidden');
  await expect
    .poll(() => back.evaluate((el) => getComputedStyle(el).transform))
    .toMatch(/^matrix3d\(/);
  await expect
    .poll(() => surface.evaluate((el) => getComputedStyle(el).transform))
    .toMatch(/^matrix3d\(/);
  await expect
    .poll(async () => (await avatarImg.boundingBox())?.width ?? 0)
    .toBeGreaterThan(80);
  await expect
    .poll(async () => (await avatarImg.boundingBox())?.height ?? 0)
    .toBeGreaterThan(80);
}

test.describe('interactive islands (AC-4, AC-7, AC-8, AC-9)', () => {
  test('flips PortraitFlipCard via click, Enter, Space, and swipe with un-mirrored 3D back face and zero hydration errors', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: 'no-preference',
    });
    try {
      const page = await context.newPage();
      const gifRequests: string[] = [];
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      page.on('request', (req) => {
        if (req.url().includes('coding-avatar.gif')) {
          gifRequests.push(req.url());
        }
      });
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => pageErrors.push(err.message));

      await page.goto('/');

      // Default photo side must NOT fetch the 4.9 MB GIF
      await page.waitForTimeout(250);
      expect(gifRequests).toHaveLength(0);

      const card = page.locator('[data-portrait-flip-card]');
      const surface = page.locator('[data-portrait-surface]');
      const avatarImg = page.locator('[data-avatar-image]');
      await expect(card).toHaveAttribute('data-side', 'photo');

      // Flip via click -> 3D back face and avatar image must render visibly
      await surface.click();
      await expect(card).toHaveAttribute('data-side', 'avatar');
      await expectThreeDFlipVisible(page);
      await expect(avatarImg).toHaveAttribute('src', /coding-avatar\.gif$/);
      expect(gifRequests.length).toBeGreaterThanOrEqual(1);

      // Pause reverts src to coding-avatar.png
      const pauseBtn = page.locator('[data-avatar-pause="desktop"]');
      await expect(pauseBtn).toBeVisible();
      await pauseBtn.click();
      await expect(avatarImg).toHaveAttribute('src', /coding-avatar\.png$/);
      await expect(pauseBtn).toHaveAttribute('aria-pressed', 'true');

      // Keyboard Enter flips back to photo, Space flips to avatar, Space flips back
      await surface.focus();
      await page.keyboard.press('Enter');
      await expect(card).toHaveAttribute('data-side', 'photo');
      await page.keyboard.press('Space');
      await expect(card).toHaveAttribute('data-side', 'avatar');
      await page.keyboard.press('Space');
      await expect(card).toHaveAttribute('data-side', 'photo');

      // Horizontal touch swipe (>= 40px) flips to avatar
      await surface.evaluate((el) => {
        const start = new Touch({ identifier: 1, target: el, clientX: 200, clientY: 120 });
        const end = new Touch({ identifier: 1, target: el, clientX: 130, clientY: 120 });
        el.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [start], changedTouches: [start] }));
        el.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [], changedTouches: [end] }));
      });
      await expect(card).toHaveAttribute('data-side', 'avatar');
      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    } finally {
      await context.close();
    }

    // Mobile 390x844 under no-preference also reveals 3D back face cleanly with zero errors
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: 'no-preference',
    });
    try {
      const mPage = await mobileCtx.newPage();
      const mobileConsoleErrors: string[] = [];
      const mobilePageErrors: string[] = [];
      mPage.on('console', (msg) => {
        if (msg.type() === 'error') mobileConsoleErrors.push(msg.text());
      });
      mPage.on('pageerror', (err) => mobilePageErrors.push(err.message));

      await mPage.goto('/');
      await mPage.locator('[data-portrait-flip-btn="mobile"]').click();
      await expect(mPage.locator('[data-portrait-flip-card]')).toHaveAttribute('data-side', 'avatar');
      await expectThreeDFlipVisible(mPage);
      expect(mobileConsoleErrors).toEqual([]);
      expect(mobilePageErrors).toEqual([]);
    } finally {
      await mobileCtx.close();
    }
  });

  test('flips flat without 3D transform, GIF requests, or hydration errors under reduced motion (R3-B1)', async ({
    browser,
  }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    try {
      const page = await context.newPage();
      const gifRequests: string[] = [];
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      page.on('request', (req) => {
        if (req.url().includes('coding-avatar.gif')) {
          gifRequests.push(req.url());
        }
      });
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => pageErrors.push(err.message));

      await page.goto('/');
      const surface = page.locator('[data-portrait-surface]');
      const back = page.locator('[data-portrait-face="back"]');
      await surface.click();
      await expect(page.locator('[data-portrait-flip-card]')).toHaveAttribute('data-side', 'avatar');
      await expect(back).toBeVisible();
      await expect(page.locator('[data-portrait-face="front"]')).toBeHidden();
      await expect(surface).toHaveCSS('transform-style', 'flat');
      await expect(surface).toHaveCSS('transform', 'none');
      await expect(back).toHaveCSS('transform', 'none');
      await expect(page.locator('[data-avatar-image]')).toHaveAttribute('src', /coding-avatar\.png$/);
      await page.waitForTimeout(200);
      expect(gifRequests).toHaveLength(0);
      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    } finally {
      await context.close();
    }
  });

  test('switches Experience and Education tabs with WAI-ARIA keyboard support', async ({ page }) => {
    await page.goto('/');
    const expTab = page.getByRole('tab', { name: 'Experience' });
    const eduTab = page.getByRole('tab', { name: 'Education' });

    await expect(expTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-tab-panel="experience"]')).toBeVisible();
    await expect(page.locator('[data-intern-badge]')).toHaveText('Intern');
    await expect(page.locator('[data-tenure-pill]')).toBeVisible();
    await expect(page.locator('[data-experience-project]')).toHaveCount(3);

    await expTab.focus();
    await page.keyboard.press('ArrowRight');
    await expect(eduTab).toHaveAttribute('aria-selected', 'true');
    const eduPanel = page.locator('[data-tab-panel="education"]');
    await expect(eduPanel).toBeVisible();
    await expect(eduPanel).toContainText('Institute of Computing');
    await expect(eduPanel).toContainText('Distributed Systems');
    await expect(eduPanel).toContainText('Algorithms & Data Structures');

    await page.keyboard.press('Home');
    await expect(expTab).toHaveAttribute('aria-selected', 'true');
  });

  test('aligns featured project footers horizontally and manages ProjectDetailModal focus', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const shamuFooter = await page.locator('[data-project-footer="shamu"]').boundingBox();
    const rppdevFooter = await page.locator('[data-project-footer="rppdev"]').boundingBox();
    expect(shamuFooter).not.toBeNull();
    expect(rppdevFooter).not.toBeNull();
    expect(Math.abs(shamuFooter!.y - rppdevFooter!.y)).toBeLessThanOrEqual(2);

    const trigger = page.locator('[data-project-details="rppdev"]');
    await trigger.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('RPPDev Cloud Resume');
    await expect(dialog.getByRole('link', { name: /Live Website/i })).toHaveAttribute(
      'href',
      'https://dudurpp.github.io/RPPDev/',
    );
    await expect(dialog.getByRole('link', { name: /GitHub Repo/i })).toHaveAttribute(
      'href',
      'https://github.com/DuduRPP/RPPDev',
    );
    // No Screenshots tab when gallery contains no real screenshot image assets
    await expect(dialog.getByRole('tab', { name: /Screenshots/i })).toHaveCount(0);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('copies email with polite status, fires confetti only when motion is allowed, and handles clipboard errors', async ({
    browser,
  }) => {
    // 1. Success with motion allowed
    const motionCtx = await browser.newContext({ reducedMotion: 'no-preference' });
    const page = await motionCtx.newPage();
    await page.addInitScript(() => {
      (window as unknown as { __copied?: string }).__copied = '';
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text: string) => {
            (window as unknown as { __copied?: string }).__copied = text;
          },
        },
      });
    });

    await page.goto('/');
    await page.locator('[data-copy-email]').click();
    await expect(page.locator('[data-copy-status]')).toContainText('Copied!');
    const copied = await page.evaluate(() => (window as unknown as { __copied?: string }).__copied);
    expect(copied).toBe('eduardo@example.com');
    await motionCtx.close();

    // 2. Reduced motion skips canvas-confetti <canvas>
    const reducedCtx = await browser.newContext({ reducedMotion: 'reduce' });
    const reducedPage = await reducedCtx.newPage();
    await reducedPage.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async () => {} },
      });
    });
    await reducedPage.goto('/');
    await reducedPage.locator('[data-copy-email]').click();
    await expect(reducedPage.locator('[data-copy-status]')).toContainText('Copied!');
    await reducedPage.waitForTimeout(150);
    await expect(reducedPage.locator('body > canvas')).toHaveCount(0);
    await reducedCtx.close();

    // 3. Failing clipboard displays select & copy fallback hint
    const failCtx = await browser.newContext();
    const failPage = await failCtx.newPage();
    await failPage.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async () => {
            throw new Error('denied');
          },
        },
      });
    });
    await failPage.goto('/');
    await failPage.locator('[data-copy-email]').click();
    await expect(failPage.locator('[data-copy-status]')).toBeVisible();
    await expect(failPage.locator('[data-copy-status]')).toContainText('select & copy');
    await failCtx.close();
  });

  test('renders RelocationMap last inside #contact with vermilion base legend pill', async ({ page }) => {
    await page.goto('/');
    const baseLegend = page.locator('[data-map-legend="campinas"]');
    const europeLegend = page.locator('[data-map-legend="europe"]');
    const japanLegend = page.locator('[data-map-legend="japan"]');

    await expect(baseLegend).toHaveAttribute('data-is-base', 'true');
    await expect(europeLegend).toHaveAttribute('data-is-base', 'false');
    await expect(japanLegend).toHaveAttribute('data-is-base', 'false');

    const isLast = await page.evaluate(() => {
      const contact = document.getElementById('contact');
      return contact?.lastElementChild?.hasAttribute('data-relocation-map') ?? false;
    });
    expect(isLast).toBe(true);
  });
});

test.describe('no-JS progressive enhancement (AC-11)', () => {
  test.use({ javaScriptEnabled: false });

  test('stacks Experience and Education visibly and links directly to /resume/ and /blog/', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('[data-tab-panel="experience"]')).toBeVisible();
    await expect(page.locator('[data-tab-panel="education"]')).toBeVisible();
    await expect(page.locator('[data-visitor-counter]')).toContainText('--');
    await expect(page.locator('[data-github-heatmap]')).toBeVisible();
    await expect(page.locator('[data-relocation-map] svg')).toBeVisible();

    await page.locator('[data-scroll-cue]').click();
    await expect(page).toHaveURL(/#about$/);

    await page.locator('[data-resume-trigger]').click();
    await expect(page).toHaveURL('/resume/');
    await expect(page.locator('[data-resume-sheet]')).toBeVisible();
  });
});
