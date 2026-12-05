import { expect, test } from '@playwright/test';

const locales = [
  { locale: 'en', path: '/', darkMode: 'Dark mode', pause: 'Pause avatar animation', play: 'Play avatar animation' },
  { locale: 'ja', path: '/ja/', darkMode: 'ダークモード', pause: 'アバターのアニメーションを一時停止', play: 'アバターのアニメーションを再生' },
  { locale: 'pt-BR', path: '/pt-br/', darkMode: 'Modo escuro', pause: 'Pausar animação do avatar', play: 'Reproduzir animação do avatar' },
] as const;

const viewports = [
  { name: 'narrow', width: 320, height: 800 },
  { name: 'wide', width: 1280, height: 800 },
] as const;

const themes = ['light', 'dark'] as const;

for (const { locale, path, darkMode, pause, play } of locales) {
  for (const viewport of viewports) {
    for (const theme of themes) {
      test(`${locale} introduction layout at ${viewport.width}px in ${theme} theme`, async ({ browser }) => {
        const context = await browser.newContext({
          viewport: { width: viewport.width, height: viewport.height },
          reducedMotion: 'no-preference',
        });
        const page = await context.newPage();

        await page.goto(path);
        const themeButton = page.getByRole('button', { name: darkMode });
        if (theme === 'dark') {
          await themeButton.click();
          await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
        } else {
          await expect(themeButton).toHaveAttribute('aria-pressed', 'false');
        }

        const toggle = page.locator('.avatar-toggle');
        await expect(toggle).toBeVisible();
        await expect(toggle).toHaveAccessibleName(pause);
        await expect(toggle).toHaveText('');
        const toggleBoxBefore = await toggle.boundingBox();
        expect(toggleBoxBefore).not.toBeNull();
        expect(Math.round(toggleBoxBefore!.width)).toBe(44);
        expect(Math.round(toggleBoxBefore!.height)).toBe(44);

        await toggle.focus();
        await page.keyboard.press('Enter');
        await expect(toggle).toHaveAccessibleName(play);
        await expect(toggle).toBeFocused();
        await page.keyboard.press('Space');
        await expect(toggle).toHaveAccessibleName(pause);
        await expect(toggle).toBeFocused();

        const metrics = await page.evaluate(() => {
          const intro = document.querySelector('section.introduction');
          const header = intro?.querySelector('.introduction-header');
          const avatar = header?.querySelector('.avatar-frame');
          const titleBlock = header?.querySelector('.introduction-title');
          const h1 = titleBlock?.querySelector('h1');
          const subtitle = titleBlock?.querySelector('.introduction-subtitle');
          const about = intro?.querySelector('.introduction-about');

          if (!intro || !header || !avatar || !titleBlock || !h1 || !subtitle || !about) {
            throw new Error('Missing expected introduction elements');
          }

          const introRect = intro.getBoundingClientRect();
          const headerRect = header.getBoundingClientRect();
          const avatarRect = avatar.getBoundingClientRect();
          const titleRect = titleBlock.getBoundingClientRect();
          const h1Rect = h1.getBoundingClientRect();
          const subtitleRect = subtitle.getBoundingClientRect();
          const aboutRect = about.getBoundingClientRect();

          return {
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            introRect: { left: introRect.left, right: introRect.right },
            headerRect: { bottom: headerRect.bottom },
            avatarRect: { bottom: avatarRect.bottom, right: avatarRect.right },
            titleRect: { top: titleRect.top, left: titleRect.left },
            h1Rect: { left: h1Rect.left, bottom: h1Rect.bottom },
            subtitleRect: { top: subtitleRect.top, left: subtitleRect.left },
            aboutRect: { top: aboutRect.top, left: aboutRect.left, right: aboutRect.right },
          };
        });

        expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);

        // Subtitle sits directly below and left-aligns with the name
        expect(metrics.subtitleRect.top).toBeGreaterThanOrEqual(metrics.h1Rect.bottom - 1);
        expect(Math.abs(metrics.subtitleRect.left - metrics.h1Rect.left)).toBeLessThanOrEqual(1);

        // About starts below the full header and matches résumé content area edges within 1 CSS px
        expect(metrics.aboutRect.top).toBeGreaterThanOrEqual(metrics.headerRect.bottom - 1);
        expect(Math.abs(metrics.aboutRect.left - metrics.introRect.left)).toBeLessThanOrEqual(1);
        expect(Math.abs(metrics.aboutRect.right - metrics.introRect.right)).toBeLessThanOrEqual(1);

        if (viewport.width === 320) {
          expect(metrics.avatarRect.bottom).toBeLessThanOrEqual(metrics.titleRect.top + 1);
        } else {
          expect(metrics.avatarRect.right).toBeLessThanOrEqual(metrics.titleRect.left + 1);
        }

        const alignment = await page.evaluate(() => {
          const about = getComputedStyle(document.querySelector('.introduction-about')!).textAlign;
          const prose = Array.from(document.querySelectorAll('.resume-row-content > p, .entry-details li')).map(
            el => getComputedStyle(el).textAlign,
          );
          const natural = Array.from(
            document.querySelectorAll('h1, .introduction-subtitle, h2, h3, .entry-role'),
          ).map(el => getComputedStyle(el).textAlign);
          return { about, prose, natural };
        });
        const expectedProseAlign = viewport.width < 480 && locale !== 'ja' ? 'start' : 'justify';
        expect(alignment.about).toBe(expectedProseAlign);
        expect(alignment.prose.every(a => a === expectedProseAlign)).toBe(true);
        expect(alignment.natural.every(a => a !== 'justify')).toBe(true);

        await context.close();
      });
    }
  }
}
