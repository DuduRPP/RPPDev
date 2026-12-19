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

    await expect(page.locator('#hero [data-hero-water-ripples]')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('#hero [data-hero-water-ripples]')).toHaveAttribute(
      'data-motion-active',
      'false',
    );
    await page.waitForTimeout(350);
    await expect(page.locator('#hero [data-water-ripple]')).toHaveCount(0);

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

  test('animates sparse diagonal sakura, random Hero water-drop ripples, and drifting Asanoha when motion is allowed (AC-M1, AC-M2)', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: 'no-preference',
    });
    try {
      const page = await context.newPage();
      await page.goto('/');

      await expect(page.locator('[data-japanese-backdrop] .motif-rail--left .sakura-petal')).toHaveCount(2);
      await expect(page.locator('[data-japanese-backdrop] .motif-rail--right .sakura-petal')).toHaveCount(2);
      const mobilePetals = await page.locator('#hero .sakura-petal').count();
      expect(mobilePetals).toBeGreaterThanOrEqual(1);
      expect(mobilePetals).toBeLessThanOrEqual(2);

      const trajectory = await page
        .locator('[data-japanese-backdrop] .sakura-petal')
        .first()
        .evaluate((el) => {
          const anim = el
            .getAnimations()
            .find((item) => item instanceof CSSAnimation && item.animationName === 'sakura-fall');
          if (!anim || !(anim.effect instanceof KeyframeEffect)) {
            throw new Error('Missing sakura-fall CSS animation');
          }
          const wasPaused = anim.playState === 'paused';
          const prevTime = anim.currentTime;
          const duration = Number(anim.effect.getTiming().duration);
          const offsets = Array.from(
            new Set([
              0,
              ...anim.effect
                .getKeyframes()
                .map((kf) => kf.computedOffset)
                .filter((offset): offset is number => typeof offset === 'number'),
            ]),
          ).sort((a, b) => a - b);
          try {
            anim.pause();
            const sampleAt = (offset: number) => {
              anim.currentTime = offset * duration;
              const transform = getComputedStyle(el).transform;
              const matrix = new DOMMatrixReadOnly(transform === 'none' ? undefined : transform);
              return { tx: matrix.m41, ty: matrix.m42 };
            };
            const start = sampleAt(0);
            let end = start;
            for (const offset of offsets) {
              const point = sampleAt(offset);
              if (point.ty - start.ty > end.ty - start.ty) {
                end = point;
              }
            }
            const dx = Math.abs(end.tx - start.tx);
            const dy = end.ty - start.ty;
            const angleDeg = (Math.atan2(dx, dy) * 180) / Math.PI;
            return { dx, dy, angleDeg };
          } finally {
            anim.currentTime = prevTime;
            if (!wasPaused) anim.play();
          }
        });
      expect(trajectory.dx).toBeGreaterThanOrEqual(90);
      expect(trajectory.dy).toBeGreaterThanOrEqual(140);
      expect(trajectory.angleDeg).toBeGreaterThanOrEqual(28);
      expect(trajectory.angleDeg).toBeLessThanOrEqual(44);

      const ripples = page.locator('#hero [data-hero-water-ripples]');
      await expect(ripples).toHaveAttribute('aria-hidden', 'true');
      await expect(ripples).toHaveAttribute('data-motion-active', 'true');
      await expect(ripples).toHaveCSS('pointer-events', 'none');

      await expect
        .poll(async () => page.locator('#hero [data-water-ripple]').count(), { timeout: 4000 })
        .toBeGreaterThanOrEqual(1);
      expect(await page.locator('#hero [data-water-ripple]').count()).toBeLessThanOrEqual(3);

      const ringStats = await page
        .locator('#hero [data-water-ripple]')
        .first()
        .evaluate((drop) => {
          const rings = Array.from(drop.querySelectorAll('.hero-ripple-ring'));
          return {
            count: rings.length,
            activeNames: rings.map((ring) => getComputedStyle(ring).animationName),
          };
        });
      expect(ringStats.count).toBeGreaterThanOrEqual(2);
      expect(ringStats.count).toBeLessThanOrEqual(3);
      for (const name of ringStats.activeNames) {
        expect(name).not.toBe('none');
      }

      const asanohaHasTransformDrift = await page.evaluate(() => {
        const anim = document.getAnimations().find((item) => {
          if (!(item.effect instanceof KeyframeEffect)) return false;
          const target = item.effect.target;
          return (
            item.effect.pseudoElement === '::after' &&
            target instanceof Element &&
            target.classList.contains('asanoha-panel')
          );
        });
        if (!anim || !(anim.effect instanceof KeyframeEffect)) return false;
        return anim.effect.getKeyframes().some((kf) => {
          const transform = typeof kf.transform === 'string' ? kf.transform : 'none';
          return transform !== 'none' && transform !== 'matrix(1, 0, 0, 1, 0, 0)';
        });
      });
      expect(asanohaHasTransformDrift).toBe(true);

      await page.getByRole('button', { name: 'Dark mode' }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      const darkAsanohaAnim = await page.evaluate(() => {
        const panel = document.querySelector('.asanoha-panel');
        return panel ? getComputedStyle(panel, '::after').animationName : 'missing';
      });
      expect(darkAsanohaAnim).not.toBe('none');
      expect(darkAsanohaAnim).not.toBe('missing');
    } finally {
      await context.close();
    }
  });
});
