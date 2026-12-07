import { expect, test, type Locator, type Page } from '@playwright/test';

async function expectHorizontallyCentered(locator: Locator, viewportWidth: number) {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();
  const centerX = box!.x + box!.width / 2;
  expect(Math.abs(centerX - viewportWidth / 2)).toBeLessThanOrEqual(2);
}

async function expectMinHitTarget(locator: Locator, minPx = 44) {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThanOrEqual(minPx - 0.5);
  expect(box!.height).toBeGreaterThanOrEqual(minPx - 0.5);
}

async function expectRppStampsFit(page: Page) {
  const seals = page.locator('.hanko-seal');
  const count = await seals.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const seal = seals.nth(i);
    await expect(seal).toHaveText('RPP');
    const fits = await seal.evaluate((el) => {
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') return true;
      return el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1;
    });
    expect(fits, `Expected .hanko-seal[${i}] to fit without clipping`).toBe(true);
  }
}

test.describe('Issue #33: toggleable centered bottom dock, RPP stamp, public email, and subtle Intern', () => {
  test('renders collapsed centered bottom dock by default, toggles cleanly, persists in sessionStorage, and hides on mobile/print (AC-D1)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    // No lateral vertical desktop rail dock
    await expect(page.locator('[data-social-dock="desktop"]')).toHaveCount(0);
    await expect(page.locator('[data-social-dock="tablet"]')).toHaveCount(0);

    const dock = page.locator('[data-social-dock]');
    await expect(dock).toBeVisible();
    await expect(dock).toHaveAttribute('data-expanded', 'false');

    const expandToggle = dock.locator('[data-dock-toggle][data-dock-expand]');
    await expect(expandToggle).toBeVisible();
    await expect(expandToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(expandToggle).toHaveAttribute('aria-label', 'Open quick links');
    await expectMinHitTarget(expandToggle);
    await expectHorizontallyCentered(dock, 1280);

    // Click toggle -> expands centered horizontal dock
    await expandToggle.click();
    await expect(dock).toHaveAttribute('data-expanded', 'true');
    await expectHorizontallyCentered(dock, 1280);

    await expect(dock.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/DuduRPP');
    await expect(dock.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/eduardorambauske/',
    );
    await expect(dock.getByRole('link', { name: 'Email' })).toHaveAttribute('href', 'mailto:dudurpp1@gmail.com');
    await expect(dock.locator('[data-dock-resume]')).toHaveAttribute('aria-label', 'Resume');
    await expect(dock.getByRole('link', { name: 'Blog (soon)' })).toHaveAttribute('href', '/blog/');

    const collapseBtn = dock.locator('[data-dock-toggle][data-dock-collapse]');
    await expect(collapseBtn).toBeVisible();
    await expect(collapseBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(collapseBtn).toHaveAttribute('aria-label', 'Close quick links');
    await expectMinHitTarget(collapseBtn);

    // Tooltips on hover and keyboard focus + Escape dismiss
    const dockResume = dock.locator('[data-dock-resume]');
    await dockResume.hover();
    await expect(page.getByRole('tooltip', { name: 'Resume' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('tooltip', { name: 'Resume' })).toBeHidden();
    await page.mouse.move(10, 10);
    await dockResume.focus();
    await expect(page.getByRole('tooltip', { name: 'Resume' })).toBeVisible();

    // Clicking Resume/CV opens ResumeModal
    await dockResume.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // Session persistence across reload
    await page.reload();
    await expect(dock).toHaveAttribute('data-expanded', 'true');
    await expectHorizontallyCentered(dock, 1280);

    // Tablet 900x800 remains visible & centered
    await page.setViewportSize({ width: 900, height: 800 });
    await expect(dock).toBeVisible();
    await expectHorizontallyCentered(dock, 900);

    // Collapse persists across reload
    await dock.locator('[data-dock-toggle][data-dock-collapse]').click();
    await expect(dock).toHaveAttribute('data-expanded', 'false');
    await page.reload();
    await expect(dock).toHaveAttribute('data-expanded', 'false');

    // Hidden <768px (390x844 & 320x800)
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(dock).toBeHidden();
    await page.setViewportSize({ width: 320, height: 800 });
    await expect(dock).toBeHidden();

    // Hidden in print even at desktop width
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.emulateMedia({ media: 'print' });
    await expect(dock).toBeHidden();
  });

  test('localizes toggle labels, catches sessionStorage errors, and honors reduced motion (AC-D1)', async ({
    browser,
  }) => {
    // Localized labels on /ja/ and /pt-br/
    const jaCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const jaPage = await jaCtx.newPage();
    await jaPage.goto('/ja/');
    await expect(jaPage.locator('[data-dock-expand]')).toHaveAttribute('aria-label', 'クイックリンクを開く');
    await jaPage.locator('[data-dock-expand]').click();
    await expect(jaPage.locator('[data-dock-collapse]')).toHaveAttribute('aria-label', 'クイックリンクを閉じる');
    await jaCtx.close();

    const ptCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const ptPage = await ptCtx.newPage();
    await ptPage.goto('/pt-br/');
    await expect(ptPage.locator('[data-dock-expand]')).toHaveAttribute('aria-label', 'Abrir atalhos');
    await ptPage.locator('[data-dock-expand]').click();
    await expect(ptPage.locator('[data-dock-collapse]')).toHaveAttribute('aria-label', 'Fechar atalhos');
    await ptCtx.close();

    // SecurityError from sessionStorage + reducedMotion: 'reduce'
    const safeCtx = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: 'reduce',
    });
    const safePage = await safeCtx.newPage();
    const pageErrors: Error[] = [];
    safePage.on('pageerror', (err) => pageErrors.push(err));
    await safePage.addInitScript(() => {
      Object.defineProperty(Storage.prototype, 'getItem', {
        configurable: true,
        value() {
          throw new DOMException('Blocked by sandbox', 'SecurityError');
        },
      });
      Object.defineProperty(Storage.prototype, 'setItem', {
        configurable: true,
        value() {
          throw new DOMException('Blocked by sandbox', 'SecurityError');
        },
      });
    });

    await safePage.goto('/');
    const dock = safePage.locator('[data-social-dock]');
    await expect(dock).toHaveAttribute('data-expanded', 'false');
    await dock.locator('[data-dock-expand]').click();
    await expect(dock).toHaveAttribute('data-expanded', 'true');
    await dock.locator('[data-dock-collapse]').click();
    await expect(dock).toHaveAttribute('data-expanded', 'false');
    expect(pageErrors).toEqual([]);
    await safeCtx.close();
  });

  test('renders RPP hanko stamps without clipping across viewports and updates favicon.svg (AC-D2)', async ({
    page,
    request,
  }) => {
    const faviconRes = await request.get('/favicon.svg');
    expect(faviconRes.status()).toBe(200);
    const faviconSvg = await faviconRes.text();
    expect(faviconSvg).toContain('>RPP</text>');
    expect(faviconSvg).not.toContain('>ER</text>');

    for (const vp of [
      { width: 1280, height: 800 },
      { width: 390, height: 844 },
      { width: 320, height: 800 },
    ]) {
      await page.setViewportSize(vp);
      for (const route of ['/', '/ja/', '/pt-br/', '/resume/']) {
        await page.goto(route);
        await expectRppStampsFit(page);
        await expect(page.locator('body')).not.toContainText(/\bER\b/);
      }
    }

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/resume/');
    await page.emulateMedia({ media: 'print' });
    await expectRppStampsFit(page);
  });

  test('propagates dudurpp1@gmail.com to Hero, Contact, SocialDock, and ResumeSheet (AC-D3)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    await expect(page.locator('#hero a[href^="mailto:"]')).toHaveAttribute('href', 'mailto:dudurpp1@gmail.com');
    await expect(page.locator('[data-contact-email]')).toHaveText('dudurpp1@gmail.com');
    await expect(page.locator('#contact a[href^="mailto:"]')).toHaveAttribute('href', 'mailto:dudurpp1@gmail.com');

    await page.locator('[data-dock-expand]').click();
    await expect(page.locator('[data-social-dock] a[href^="mailto:"]')).toHaveAttribute(
      'href',
      'mailto:dudurpp1@gmail.com',
    );
    await expect(page.locator('a[href*="eduardo@example.com"]')).toHaveCount(0);

    await page.goto('/resume/');
    await expect(page.locator('[data-resume-sheet] a[href^="mailto:"]')).toHaveAttribute(
      'href',
      'mailto:dudurpp1@gmail.com',
    );
    await expect(page.locator('[data-resume-sheet]')).toContainText('dudurpp1@gmail.com');
    await expect(page.locator('[data-resume-sheet]')).not.toContainText('eduardo@example.com');
  });

  test('places subtle plain-text Intern below date, tenure, and location in Experience and ResumeSheet (AC-D4)', async ({
    page,
  }) => {
    const localizedInterns = [
      { route: '/', text: 'Intern' },
      { route: '/ja/', text: 'インターン' },
      { route: '/pt-br/', text: 'Estagiário' },
    ];

    for (const { route, text } of localizedInterns) {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(route);

      const panel = page.locator('[data-tab-panel="experience"]');
      const roleHeading = panel.locator('h3').last();
      const tenurePill = panel.locator('[data-tenure-pill]');
      const location = panel.locator('[data-experience-location]');
      const intern = panel.locator('[data-intern-badge]');

      await expect(intern).toHaveText(text);
      const styles = await intern.evaluate((el) => {
        const s = getComputedStyle(el);
        return { bg: s.backgroundColor, borderTop: s.borderTopWidth };
      });
      expect(styles.bg).toBe('rgba(0, 0, 0, 0)');
      expect(styles.borderTop).toBe('0px');

      const roleBox = await roleHeading.boundingBox();
      const tenureBox = await tenurePill.boundingBox();
      const locBox = await location.boundingBox();
      const internBox = await intern.boundingBox();
      expect(roleBox).not.toBeNull();
      expect(tenureBox).not.toBeNull();
      expect(locBox).not.toBeNull();
      expect(internBox).not.toBeNull();

      expect(internBox!.y).toBeGreaterThan(roleBox!.y);
      expect(internBox!.y).toBeGreaterThan(tenureBox!.y + tenureBox!.height - 2);
      expect(internBox!.y).toBeGreaterThan(locBox!.y + locBox!.height - 2);
    }

    await page.goto('/resume/');
    const resumeTenure = page.locator('[data-tenure-display]');
    const resumeIntern = page.locator('[data-resume-intern]');
    await expect(resumeIntern).toHaveText('Intern');

    const resumeStyles = await resumeIntern.evaluate((el) => {
      const s = getComputedStyle(el);
      return { bg: s.backgroundColor, borderTop: s.borderTopWidth };
    });
    expect(resumeStyles.bg).toBe('rgba(0, 0, 0, 0)');
    expect(resumeStyles.borderTop).toBe('0px');

    const resumeTenureBox = await resumeTenure.boundingBox();
    const resumeInternBox = await resumeIntern.boundingBox();
    expect(resumeTenureBox).not.toBeNull();
    expect(resumeInternBox).not.toBeNull();
    expect(resumeInternBox!.y).toBeGreaterThan(resumeTenureBox!.y + resumeTenureBox!.height - 2);
  });
});
