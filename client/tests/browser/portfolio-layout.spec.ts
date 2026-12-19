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

        // Verify visible sticky header controls stay unclipped inside the viewport (B4)
        const clipped = await page.evaluate(() => {
          const vw = window.innerWidth;
          return Array.from(document.querySelectorAll('header[data-site-nav] a, header[data-site-nav] button, header[data-site-nav] summary'))
            .filter((el) => {
              const style = getComputedStyle(el);
              if (style.display === 'none' || style.visibility === 'hidden') return false;
              const rect = el.getBoundingClientRect();
              return rect.width > 0 && rect.height > 0;
            })
            .filter((el) => {
              const rect = el.getBoundingClientRect();
              return rect.left < -0.5 || rect.right > vw + 0.5;
            })
            .map((el) => ({ text: el.textContent?.trim(), rect: el.getBoundingClientRect().toJSON() }));
        });
        expect(clipped, `Clipped header controls at ${vp.width}px on ${path}`).toEqual([]);
      });
    }
  }

  test('frames Hero, ScrollCue, and opening About inside 1280x800 and scrolls on cue click', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    await expect(page.locator('#hero [data-hero-credential]')).toHaveCount(2);
    await expect(page.locator('#hero h1')).toHaveText('Eduardo Rambauske');
    await expect(page.locator('#hero [data-hero-subtitle]')).toHaveText(
      'Software & AI Engineer - Backend & Systems',
    );
    await expect(page.locator('#hero')).toContainText('>100,000 MAU');
    await expect(page.locator('[data-resume-trigger]')).toHaveText('Resume');

    const desktopSurface = await page.locator('[data-portrait-flip-card] [data-portrait-surface]').boundingBox();
    expect(desktopSurface).not.toBeNull();
    expect(desktopSurface!.width).toBeGreaterThanOrEqual(270);
    expect(desktopSurface!.height).toBeGreaterThanOrEqual(330);

    const heroText = await page.locator('#hero').innerText();
    for (const cluttered of ['AVATAR · GIF', '4:5 · PHOTO', 'Click or swipe', 'Coding avatar']) {
      expect(heroText).not.toContain(cluttered);
    }
    await expect(page.locator('[data-portrait-hint-bar]')).toHaveCount(0);

    const aboutHeading = page.locator('#about h2');
    const headingBox = await aboutHeading.boundingBox();
    expect(headingBox).not.toBeNull();
    expect(headingBox!.y).toBeLessThan(800);

    await expect(page.locator('[data-motif="seigaiha"]')).toHaveCount(1);
    expect(await page.locator('[data-motif="sakura"]').count()).toBeGreaterThanOrEqual(2);
    expect(await page.locator('[data-motif="asanoha"]').count()).toBeGreaterThanOrEqual(2);
    const motifAriaOk = await page
      .locator('[data-motif]')
      .evaluateAll((els) => els.every((el) => el.closest('[aria-hidden="true"]') !== null));
    expect(motifAriaOk).toBe(true);

    const cue = page.locator('[data-scroll-cue]');
    await expect(cue).toBeVisible();
    await expect(cue.locator('xpath=..').locator('span.h-px')).toHaveCount(0);
    await cue.click();

    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(200);
  });

  test('renders katakana companion and localized static subtitles on /ja/ and /pt-br/ hero', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/ja/');
    await expect(page.locator('#hero')).toContainText('エドアルド ハンバウスケ');
    await expect(page.locator('#hero [data-hero-subtitle]')).toHaveText(
      'ソフトウェア・AIエンジニア - バックエンド・システム',
    );

    await page.goto('/pt-br/');
    await expect(page.locator('#hero [data-hero-subtitle]')).toHaveText(
      'Engenheiro de Software e IA - Backend e Sistemas',
    );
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

    // Enlarged mobile portrait deck with cluttered desktop/mobile chrome removed
    const mobileSurface = await page.locator('[data-portrait-flip-card] [data-portrait-surface]').boundingBox();
    expect(mobileSurface).not.toBeNull();
    expect(mobileSurface!.width).toBeGreaterThanOrEqual(216);
    expect(mobileSurface!.height).toBeGreaterThanOrEqual(268);
    await expect(page.locator('[data-portrait-hint-bar]')).toHaveCount(0);
    await expect(page.locator('[data-portrait-flip-btn]')).toHaveCount(0);
  });

  test('positions SocialDock cleanly across desktop, tablet, and mobile viewports (B2, B3, V1)', async ({ page }) => {
    // Desktop >= 1080px: right outer rail without overlapping 840px main lane
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const desktopDock = page.locator('[data-social-dock="desktop"]');
    const tabletDock = page.locator('[data-social-dock="tablet"]');
    const mainFrame = page.locator('.shoji-frame');
    await expect(desktopDock).toBeVisible();
    await expect(tabletDock).toBeHidden();

    const dockBox = await desktopDock.boundingBox();
    const frameBox = await mainFrame.boundingBox();
    expect(dockBox).not.toBeNull();
    expect(frameBox).not.toBeNull();
    expect(dockBox!.x).toBeGreaterThanOrEqual(frameBox!.x + frameBox!.width - 1);

    // Scrolled desktop must NEVER render duplicate horizontal tablet dock (V1)
    await page.evaluate(() => window.scrollTo(0, 600));
    await expect(desktopDock).toBeVisible();
    await expect(tabletDock).toBeHidden();

    // Radix tooltip opens with plain "Resume" on both hover and keyboard focus (B2)
    const dockResume = desktopDock.locator('[data-dock-resume]');
    await expect(dockResume).toHaveAttribute('aria-label', 'Resume');
    await dockResume.hover();
    await expect(page.getByRole('tooltip', { name: 'Resume' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('tooltip', { name: 'Resume' })).toBeHidden();
    await page.mouse.move(10, 10);
    await dockResume.focus();
    await expect(page.getByRole('tooltip', { name: 'Resume' })).toBeVisible();

    await dockResume.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // Tablet 900x800: hidden at y = 0, revealed & centered past Hero CTAs (B3)
    await page.setViewportSize({ width: 900, height: 800 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(desktopDock).toBeHidden();
    await expect(tabletDock).toHaveAttribute('data-visible', 'false');
    await page.evaluate(() => window.scrollTo(0, 600));
    await expect(tabletDock).toHaveAttribute('data-visible', 'true');
    const tabletBox = await tabletDock.boundingBox();
    expect(tabletBox).not.toBeNull();
    const boxCenterX = tabletBox!.x + tabletBox!.width / 2;
    expect(Math.abs(boxCenterX - 450)).toBeLessThanOrEqual(2);

    // Mobile 390x844: both docks hidden
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(desktopDock).toBeHidden();
    await expect(tabletDock).toBeHidden();
  });

  test('resolves Footer Top (#top) anchor on portfolio and /blog/ routes (B6)', async ({ page }) => {
    for (const route of ['/', '/blog/', '/ja/blog/', '/pt-br/blog/']) {
      await page.goto(route);
      await expect(page.locator('#top')).toHaveCount(1);
      await expect(page.locator('footer [data-footer-top]')).toHaveAttribute('href', '#top');
    }
  });
});
