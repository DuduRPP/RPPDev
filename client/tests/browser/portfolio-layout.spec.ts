import { expect, test } from '@playwright/test';

const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'tablet', width: 900, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'narrow', width: 320, height: 800 },
];

const locales = ['/', '/ja/', '/pt-br/'];

test.describe('responsive layout, fold framing, and dock (AC-1, AC-4, AC-5)', () => {
  for (const vp of viewports) {
    for (const path of locales) {
      test(`has zero horizontal overflow at ${vp.name} (${vp.width}x${vp.height}) on ${path}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(path);

        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);
      });
    }
  }

  test('frames Hero, ScrollCue, and opening About inside 1280x800 and scrolls on cue click', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    await expect(page.locator('#hero [data-hero-credential]')).toHaveCount(2);
    await expect(page.locator('#hero h1')).toHaveText('Eduardo Rambauske');
    await expect(page.locator('#hero')).toContainText('Software & AI Engineer');
    await expect(page.locator('#hero')).toContainText('>100,000 MAU');
    await expect(page.locator('[data-resume-trigger]')).toHaveText('Resume');

    const aboutHeading = page.locator('#about h2');
    const headingBox = await aboutHeading.boundingBox();
    expect(headingBox).not.toBeNull();
    expect(headingBox!.y).toBeLessThan(800);

    const cue = page.locator('[data-scroll-cue]');
    await expect(cue).toBeVisible();
    await cue.click();

    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(200);
  });

  test('renders katakana companion on /ja/ hero', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/ja/');
    await expect(page.locator('#hero')).toContainText('エドアルド ハンバウスケ');
  });

  test('maintains full section parity on 390x844 mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const sectionIds = await page
      .locator('main > section')
      .evaluateAll((els) => els.map((el) => el.id));
    expect(sectionIds).toEqual(['hero', 'about', 'projects', 'contact']);

    await expect(page.locator('[data-scroll-cue]')).toBeVisible();
    await expect(page.locator('#about [data-experience-project]')).toHaveCount(3);
    await expect(page.locator('#about')).toContainText('MongoDB');
    await expect(page.locator('#projects [data-project-card]')).toHaveCount(4);
    await expect(page.locator('#projects #github')).toBeVisible();
    await expect(page.locator('#contact [data-relocation-map]')).toBeVisible();
    await expect(page.locator('footer [data-footer-top]')).toBeVisible();

    // Floating in-map SVG callout labels stay hidden below 640px
    const visibleCallouts = await page
      .locator('[data-map-callout]')
      .evaluateAll((els) => els.filter((el) => getComputedStyle(el).display !== 'none').length);
    expect(visibleCallouts).toBe(0);
  });

  test('positions SocialDock cleanly across desktop, tablet, and mobile viewports', async ({ page }) => {
    // Desktop >= 1080px: right outer rail without overlapping 840px main lane
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const desktopDock = page.locator('[data-social-dock="desktop"]');
    const mainFrame = page.locator('.shoji-frame');
    await expect(desktopDock).toBeVisible();

    const dockBox = await desktopDock.boundingBox();
    const frameBox = await mainFrame.boundingBox();
    expect(dockBox).not.toBeNull();
    expect(frameBox).not.toBeNull();
    expect(dockBox!.x).toBeGreaterThanOrEqual(frameBox!.x + frameBox!.width - 1);

    const dockResume = desktopDock.locator('[data-dock-resume]');
    await expect(dockResume).toHaveAttribute('aria-label', 'Resume');
    await dockResume.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // Tablet 900x800: hidden at y = 0, revealed past Hero CTAs
    await page.setViewportSize({ width: 900, height: 800 });
    await page.evaluate(() => window.scrollTo(0, 0));
    const tabletDock = page.locator('[data-social-dock="tablet"]');
    await expect(tabletDock).toHaveAttribute('data-visible', 'false');
    await page.evaluate(() => window.scrollTo(0, 520));
    await expect(tabletDock).toHaveAttribute('data-visible', 'true');

    // Mobile 390x844: both docks hidden
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(desktopDock).toBeHidden();
    await expect(tabletDock).toBeHidden();
  });
});
