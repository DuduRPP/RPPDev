import { expect, test } from '@playwright/test';

test.describe('Resume modal, /resume/ route, and print view (AC-10)', () => {
  test('opens ResumeModal with full ResumeSheet, promotes Print / Save PDF, and restores focus', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const trigger = page.locator('[data-resume-trigger]');
    await expect(trigger).toHaveText('Resume');
    await trigger.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Software Engineer (C++ / C#)');
    await expect(dialog).toContainText('Intern');
    await expect(dialog).toContainText(
      'QS World University Rankings: Latin America & The Caribbean 2027',
    );
    await expect(dialog).toContainText('dudurpp.github.io/RPPDev');
    await expect(dialog).toContainText('github.com/DuduRPP/RPPDev');

    // No broken/disabled PDF link when public/resume/*.pdf does not exist
    await expect(dialog.locator('a[href$=".pdf"]')).toHaveCount(0);
    await expect(dialog.locator('[data-resume-print-primary]')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('renders open ResumeModal visibly when emulating print media (B1)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    await page.locator('[data-resume-trigger]').click();
    const dialog = page.locator('[data-resume-dialog-content]');
    await expect(dialog).toBeVisible();

    await page.emulateMedia({ media: 'print' });
    await expect(dialog).toBeVisible();
    await expect(page.locator('[data-resume-dialog-content] [data-resume-sheet]')).toBeVisible();

    const box = await dialog.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.width).toBeGreaterThan(200);
    expect(box!.height).toBeGreaterThan(200);

    // Background page shell stays hidden while printing the modal
    await expect(page.locator('header[data-site-nav]')).toBeHidden();
  });

  test('navigates to /resume/, toggles theme in toolbar, preserves /resume/ across locales, and hides chrome in print', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/resume/');

    const toolbar = page.locator('[data-resume-toolbar]');
    await expect(toolbar).toBeVisible();
    await expect(toolbar.getByRole('link', { name: /Back to portfolio/i })).toBeVisible();
    await expect(toolbar.locator('[data-print-button]')).toBeVisible();

    // Theme toggle works inside /resume/ toolbar
    const themeBtn = toolbar.locator('[data-theme-toggle]');
    await expect(themeBtn).toBeVisible();
    await themeBtn.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // Language control preserves /resume/ route suffix
    const lang = toolbar.getByRole('navigation', { name: 'Language' });
    await lang.locator('summary').click();
    await lang.getByRole('link', { name: '日本語' }).click();
    await expect(page).toHaveURL('/ja/resume/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // Emulate print media: toolbar is hidden cleanly and background switches to white
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('[data-resume-toolbar]')).toBeHidden();
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  });
});
