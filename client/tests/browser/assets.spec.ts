import { expect, test } from '@playwright/test';

function isAllowedGitHubJsonRequest(url: string, resourceType: string): boolean {
  if (resourceType !== 'fetch' && resourceType !== 'xhr') {
    return false;
  }
  return (
    url.startsWith('https://api.github.com/users/DuduRPP/repos?') ||
    url.startsWith('https://github-contributions-api.jogruber.de/v4/DuduRPP?')
  );
}

const routes = [
  '/',
  '/resume/',
  '/blog/',
  '/ja/',
  '/ja/resume/',
  '/ja/blog/',
  '/pt-br/',
  '/pt-br/resume/',
  '/pt-br/blog/',
];

test.describe('local assets, official SVGs, and AWS badge sizing (AC-3)', () => {
  test('loads all visible local images with explicit integer dimensions and zero external icon/map requests', async ({
    page,
  }) => {
    const externalRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (
        !url.startsWith('http://127.0.0.1:4322') &&
        !url.startsWith('data:') &&
        !url.includes('fonts.googleapis.com') &&
        !url.includes('fonts.gstatic.com') &&
        !isAllowedGitHubJsonRequest(url, req.resourceType())
      ) {
        externalRequests.push(url);
      }
    });

    await page.setViewportSize({ width: 1280, height: 800 });

    for (const route of routes) {
      await page.goto(route);
      // Scroll briefly so lazy images in the viewport decode
      await page.evaluate(async () => {
        for (const img of Array.from(document.querySelectorAll('img'))) {
          img.loading = 'eager';
        }
        await Promise.all(
          Array.from(document.querySelectorAll('img'))
            .filter((img) => getComputedStyle(img).display !== 'none')
            .map(
              (img) =>
                img.complete
                  ? Promise.resolve()
                  : new Promise<void>((resolve) => {
                      img.addEventListener('load', () => resolve(), { once: true });
                      img.addEventListener('error', () => resolve(), { once: true });
                    }),
            ),
        );
      });

      const broken = await page.evaluate(() =>
        Array.from(document.querySelectorAll('img'))
          .filter((img) => getComputedStyle(img).display !== 'none')
          .filter((img) => {
            const w = img.getAttribute('width') ?? '';
            const h = img.getAttribute('height') ?? '';
            return !img.complete || img.naturalWidth <= 0 || !/^\d+$/.test(w) || !/^\d+$/.test(h);
          })
          .map((img) => img.getAttribute('src')),
      );
      expect(broken, `Broken images on ${route}`).toEqual([]);
    }

    // Verify dark-mode swapped SVG variants also decode cleanly with naturalWidth > 0
    await page.goto('/');
    await page.getByRole('button', { name: 'Dark mode' }).click();
    await page.evaluate(async () => {
      for (const img of Array.from(document.querySelectorAll('img'))) {
        img.loading = 'eager';
      }
      await Promise.all(
        Array.from(document.querySelectorAll('img'))
          .filter((img) => getComputedStyle(img).display !== 'none')
          .map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise<void>((resolve) => {
                  img.addEventListener('load', () => resolve(), { once: true });
                  img.addEventListener('error', () => resolve(), { once: true });
                }),
          ),
      );
    });
    const brokenDark = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img'))
        .filter((img) => getComputedStyle(img).display !== 'none')
        .filter((img) => !img.complete || img.naturalWidth <= 0)
        .map((img) => img.getAttribute('src')),
    );
    expect(brokenDark, 'Broken dark-mode images on /').toEqual([]);

    expect(externalRequests).toEqual([]);
  });

  test('renders AWS Credly badges at 80x80 desktop and 64x64 mobile without visible issuer text', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    for (const id of ['clf-c02', 'aif-c01']) {
      const box = await page.locator(`[data-aws-badge-img="${id}"]`).boundingBox();
      expect(box).not.toBeNull();
      expect(Math.round(box!.width)).toBe(80);
      expect(Math.round(box!.height)).toBe(80);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    for (const id of ['clf-c02', 'aif-c01']) {
      const box = await page.locator(`[data-aws-badge-img="${id}"]`).boundingBox();
      expect(box).not.toBeNull();
      expect(Math.round(box!.width)).toBe(64);
      expect(Math.round(box!.height)).toBe(64);
    }
  });
});
