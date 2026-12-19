import { expect, test, type Page } from '@playwright/test';

async function expectDeckState(page: Page, activeSide: 'photo' | 'avatar') {
  const deck = page.locator('[data-portrait-flip-card]');
  const photoCard = page.locator('[data-portrait-card="photo"]');
  const avatarCard = page.locator('[data-portrait-card="avatar"]');

  await expect(deck).toHaveAttribute('data-side', activeSide);
  await expect(photoCard).toHaveAttribute('data-active', String(activeSide === 'photo'));
  await expect(avatarCard).toHaveAttribute('data-active', String(activeSide === 'avatar'));
  await expect(photoCard).toBeVisible();
  await expect(avatarCard).toBeVisible();
}

test.describe('interactive islands (AC-4, AC-7, AC-8, AC-9)', () => {
  test('shuffles 2-card PortraitDeck via click, Enter, Space, pointer drag, and swipe with lazy GIF loading and zero hydration errors', async ({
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

      const deck = page.locator('[data-portrait-flip-card]');
      const surface = page.locator('[data-portrait-surface]');
      const avatarImg = page.locator('[data-avatar-image]');
      await expectDeckState(page, 'photo');
      await expect(page.locator('[data-avatar-pause]')).toHaveCount(0);

      // Click shuffles photo card behind avatar card and fills the card with avatar imagery
      await surface.click();
      await expectDeckState(page, 'avatar');
      await expect(avatarImg).toHaveAttribute('src', /coding-avatar\.gif$/);
      expect(gifRequests.length).toBeGreaterThanOrEqual(1);

      await expect(avatarImg).toHaveCSS('object-fit', 'contain');
      const avatarStage = page.locator('[data-avatar-stage]');
      await expect(avatarStage).toBeVisible();
      const stageThemes = await avatarStage.evaluate((el) => {
        const root = document.documentElement;
        const prevTheme = root.getAttribute('data-theme');
        try {
          root.removeAttribute('data-theme');
          const lightStyle = getComputedStyle(el);
          const lightBgColor = lightStyle.backgroundColor;
          const lightBgImage = lightStyle.backgroundImage;
          root.setAttribute('data-theme', 'dark');
          const darkStyle = getComputedStyle(el);
          const darkBgColor = darkStyle.backgroundColor;
          const darkBgImage = darkStyle.backgroundImage;
          return { lightBgColor, lightBgImage, darkBgColor, darkBgImage };
        } finally {
          if (prevTheme === null) root.removeAttribute('data-theme');
          else root.setAttribute('data-theme', prevTheme);
        }
      });
      expect(stageThemes.lightBgColor).not.toContain('rgb(28, 36, 48)');
      expect(stageThemes.lightBgImage).not.toContain('rgb(28, 36, 48)');
      expect(stageThemes.lightBgImage).not.toBe('none');
      expect(stageThemes.darkBgImage).not.toBe('none');
      expect(stageThemes.darkBgImage).not.toBe(stageThemes.lightBgImage);

      const avatarBox = await avatarImg.boundingBox();
      expect(avatarBox).not.toBeNull();
      expect(avatarBox!.width).toBeGreaterThanOrEqual(250);
      expect(avatarBox!.height).toBeGreaterThanOrEqual(310);

      // Floating circular icon-only Pause/Play sibling control pauses GIF without text label
      const pauseBtn = page.locator('[data-avatar-pause]');
      await expect(pauseBtn).toBeVisible();
      const pauseText = await pauseBtn.evaluate((el) => el.textContent?.trim() ?? '');
      expect(pauseText).toBe('');
      await pauseBtn.click();
      await expect(avatarImg).toHaveAttribute('src', /coding-avatar\.png$/);
      await expect(pauseBtn).toHaveAttribute('aria-pressed', 'true');

      // Keyboard Enter and Space shuffle cleanly between photo and avatar
      await surface.focus();
      await page.keyboard.press('Enter');
      await expectDeckState(page, 'photo');
      await page.keyboard.press('Space');
      await expectDeckState(page, 'avatar');
      await page.keyboard.press('Space');
      await expectDeckState(page, 'photo');

      // Pointer drag (>= 40px) shuffles without double-toggling from synthetic click
      const surfaceBox = await surface.boundingBox();
      expect(surfaceBox).not.toBeNull();
      const startX = surfaceBox!.x + surfaceBox!.width * 0.7;
      const startY = surfaceBox!.y + surfaceBox!.height * 0.5;
      await page.mouse.move(startX, startY);
      await page.mouse.down();
      await page.mouse.move(startX - 90, startY, { steps: 6 });
      await page.mouse.up();
      await expectDeckState(page, 'avatar');

      // Horizontal touch swipe (>= 40px) shuffles back to photo
      await surface.evaluate((el) => {
        const start = new Touch({ identifier: 1, target: el, clientX: 200, clientY: 120 });
        const end = new Touch({ identifier: 1, target: el, clientX: 130, clientY: 120 });
        el.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [start], changedTouches: [start] }));
        el.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [], changedTouches: [end] }));
      });
      await expectDeckState(page, 'photo');
      await expect(deck).toHaveAttribute('data-side', 'photo');

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    } finally {
      await context.close();
    }

    // Mobile 390x844 under no-preference also shuffles cleanly with enlarged avatar image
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
      await mPage.locator('[data-portrait-surface]').click();
      await expectDeckState(mPage, 'avatar');
      const mAvatarBox = await mPage.locator('[data-avatar-image]').boundingBox();
      expect(mAvatarBox).not.toBeNull();
      expect(mAvatarBox!.width).toBeGreaterThanOrEqual(200);
      expect(mAvatarBox!.height).toBeGreaterThanOrEqual(250);
      await expect(mPage.locator('[data-avatar-pause]')).toBeVisible();
      expect(mobileConsoleErrors).toEqual([]);
      expect(mobilePageErrors).toEqual([]);
    } finally {
      await mobileCtx.close();
    }
  });

  test('swaps deck flat without shuffle transforms, GIF requests, or hydration errors under reduced motion', async ({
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
      const photoCard = page.locator('[data-portrait-card="photo"]');
      const avatarCard = page.locator('[data-portrait-card="avatar"]');

      await surface.click();
      await expect(page.locator('[data-portrait-flip-card]')).toHaveAttribute('data-side', 'avatar');
      await expect(avatarCard).toHaveAttribute('data-active', 'true');
      await expect(avatarCard).toBeVisible();
      await expect(photoCard).toBeHidden();
      await expect(avatarCard).toHaveCSS('transform', 'none');
      await expect(page.locator('[data-avatar-pause]')).toHaveCount(0);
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
    expect(copied).toBe('dudurpp1@gmail.com');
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
