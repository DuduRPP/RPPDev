import { expect, test } from '@playwright/test';

test('switches résumé languages using the keyboard', async ({ page }) => {
  await page.goto('/');
  const language = page.getByRole('navigation', { name: 'Language' });
  const summary = language.locator('summary');
  const japanese = language.getByRole('link', { name: '日本語' });

  await summary.press('Enter');
  await expect(japanese).toBeVisible();
  await japanese.focus();
  await page.keyboard.press('Escape');
  await expect(japanese).toBeHidden();
  await expect(summary).toBeFocused();

  await page.keyboard.press('Enter');
  await japanese.press('Enter');
  await expect(page).toHaveURL('/ja/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');

  const japaneseLanguage = page.getByRole('navigation', { name: '言語' });
  await japaneseLanguage.locator('summary').press('Enter');
  await expect(japaneseLanguage.getByRole('link', { name: /日本語/ })).toHaveAttribute('aria-current', 'page');
  await japaneseLanguage.getByRole('link', { name: 'English' }).press('Enter');
  await expect(page).toHaveURL('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('keeps the chosen theme across locale navigation and reloads', async ({ page }) => {
  await page.goto('/');
  const root = page.locator('html');
  const darkMode = page.getByRole('button', { name: 'Dark mode' });
  await expect(root).toHaveCSS('color-scheme', 'light');
  await expect(darkMode).toHaveAttribute('aria-pressed', 'false');

  await darkMode.click();
  await expect(root).toHaveCSS('color-scheme', 'dark');
  await expect(darkMode).toHaveAttribute('aria-pressed', 'true');

  const language = page.getByRole('navigation', { name: 'Language' });
  await language.locator('summary').click();
  await language.getByRole('link', { name: 'Português (Brasil)' }).click();
  await expect(page).toHaveURL('/pt-br/');
  await expect(root).toHaveAttribute('lang', 'pt-BR');
  const localizedDarkMode = page.getByRole('button', { name: 'Modo escuro' });
  await expect(root).toHaveCSS('color-scheme', 'dark');
  await expect(localizedDarkMode).toHaveAttribute('aria-pressed', 'true');

  await page.reload();
  await expect(root).toHaveCSS('color-scheme', 'dark');
  await expect(localizedDarkMode).toHaveAttribute('aria-pressed', 'true');

  await localizedDarkMode.click();
  await expect(root).toHaveCSS('color-scheme', 'light');
  await expect(localizedDarkMode).toHaveAttribute('aria-pressed', 'false');

  await page.reload();
  await expect(root).toHaveCSS('color-scheme', 'light');
  await expect(localizedDarkMode).toHaveAttribute('aria-pressed', 'false');
});

test.describe('with JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });

  test('keeps language navigation available and hides the theme toggle', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Dark mode' })).toHaveCount(0);

    const language = page.getByRole('navigation', { name: 'Language' });
    await language.locator('summary').click();
    await language.getByRole('link', { name: 'Português (Brasil)' }).click();
    await expect(page).toHaveURL('/pt-br/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  });
});
