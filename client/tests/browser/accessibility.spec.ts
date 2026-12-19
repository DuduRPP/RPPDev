import { expect, test } from '@playwright/test';

function relativeLuminance(r: number, g: number, b: number): number {
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(fg: [number, number, number], bg: [number, number, number]): number {
  const l1 = relativeLuminance(...fg);
  const l2 = relativeLuminance(...bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function parseRgb(value: string): [number, number, number] {
  const match = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) throw new Error(`Cannot parse RGB color: ${value}`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

test.describe('accessibility, hit targets, reduced motion, and contrast (AC-12)', () => {
  test('pauses animations under reduced motion and maintains zero nested interactive controls', async ({
    browser,
  }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const animStates = await page.evaluate(() => {
      const selectors = [
        '.animate-wave-hand',
        '.animate-cue-bob',
        '.sakura-petal',
        '.sakura-tumble',
        '.seigaiha-rings',
        '.animate-marquee',
        '.animate-map-ping',
      ];
      const direct = selectors.map((sel) => {
        const el = document.querySelector(sel);
        return el ? getComputedStyle(el).animationName : 'missing';
      });
      const asanohaPanel = document.querySelector('.asanoha-panel');
      const aboutSection = document.querySelector('#about');
      return [
        ...direct,
        asanohaPanel ? getComputedStyle(asanohaPanel, '::after').animationName : 'missing',
        aboutSection ? getComputedStyle(aboutSection, '::before').animationName : 'missing',
      ];
    });
    for (const name of animStates) {
      expect(name).toBe('none');
    }

    // Verify no button/link is nested inside another button/link/[role="button"]
    const nested = await page.evaluate(() => {
      const interactive = Array.from(
        document.querySelectorAll('a[href], button, [role="button"]'),
      );
      return interactive
        .filter((el) => {
          const parent = el.parentElement?.closest('a[href], button, [role="button"]');
          return parent !== null && parent !== undefined;
        })
        .map((el) => el.outerHTML.slice(0, 80));
    });
    expect(nested).toEqual([]);

    // Visible focus-visible outline >= 2px on keyboard tab
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const outlineWidth = await page.evaluate(() => {
      const active = document.activeElement;
      return active ? parseFloat(getComputedStyle(active).outlineWidth || '0') : 0;
    });
    expect(outlineWidth).toBeGreaterThanOrEqual(2);

    await context.close();
  });

  test('enforces >= 44x44 CSS px hit areas on mobile nav, flip/pause, tabs, scroll cue, and CTAs', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    // Shuffle to avatar so pause button renders too
    await page.locator('[data-portrait-surface]').click();

    const selectors = [
      'header [data-language-disclosure] > summary',
      'header [data-theme-toggle]',
      'header [data-mobile-drawer] > summary',
      '[data-portrait-surface]',
      '[data-avatar-pause]',
      '[data-resume-trigger]',
      '[data-scroll-cue]',
      '[role="tab"]',
      '[data-copy-email]',
    ];

    for (const selector of selectors) {
      const elements = page.locator(selector);
      const count = await elements.count();
      expect(count, `Expected elements for ${selector}`).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        const box = await elements.nth(i).boundingBox();
        expect(box, `Missing boundingBox for ${selector}[${i}]`).not.toBeNull();
        expect(box!.height, `Height < 44px on ${selector}[${i}]`).toBeGreaterThanOrEqual(43.5);
        expect(box!.width, `Width < 44px on ${selector}[${i}]`).toBeGreaterThanOrEqual(43.5);
      }
    }
  });

  test('maintains >= 4.5:1 contrast on dark-mode Blog Soon pill and tinted tenure badge', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Dark mode' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('[data-blog-pill] > span')).toHaveCSS(
      'background-color',
      'rgb(43, 27, 29)',
    );

    const blogColors = await page.locator('[data-blog-pill] > span').evaluate((el) => {
      const style = getComputedStyle(el);
      return { fg: style.color, bg: style.backgroundColor };
    });
    expect(contrastRatio(parseRgb(blogColors.fg), parseRgb(blogColors.bg))).toBeGreaterThanOrEqual(4.5);

    const tenureColors = await page.locator('[data-tenure-pill]').evaluate((el) => {
      const style = getComputedStyle(el);
      return { fg: style.color, bg: style.backgroundColor };
    });
    expect(contrastRatio(parseRgb(tenureColors.fg), parseRgb(tenureColors.bg))).toBeGreaterThanOrEqual(4.5);
  });
});
