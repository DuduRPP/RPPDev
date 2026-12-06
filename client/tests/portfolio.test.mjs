import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { load } from 'cheerio';
import { githubActivity } from '../src/content/github-activity.ts';

const base = (process.env.ASTRO_BASE_PATH ?? '').replace(/\/$/, '');
const distRoot = fileURLToPath(new URL('../dist', import.meta.url));

const allRoutes = [
  'index.html',
  'resume/index.html',
  'blog/index.html',
  'ja/index.html',
  'ja/resume/index.html',
  'ja/blog/index.html',
  'pt-br/index.html',
  'pt-br/resume/index.html',
  'pt-br/blog/index.html',
];

const homeRoutes = ['index.html', 'ja/index.html', 'pt-br/index.html'];

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function readPngDimensions(buffer) {
  assert.equal(buffer.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'Expected PNG signature');
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

function visibleText($) {
  const clone = load($.html());
  clone('script, style, template').remove();
  return normalizeText(clone('body').text());
}

test('registers @magicui registry in client/components.json (AC-13)', async () => {
  const raw = await readFile(new URL('../components.json', import.meta.url), 'utf8');
  const config = JSON.parse(raw);
  assert.equal(config.registries?.['@magicui'], 'https://magicui.design/r/{name}.json');
});

test('ships verified 53-week DuduRPP GitHub snapshot totaling 318 contributions (AC-8)', () => {
  assert.equal(githubActivity.username, 'DuduRPP');
  assert.equal(githubActivity.snapshotDate, '2026-12-05');
  assert.equal(githubActivity.weeks.length, 53);
  const allDays = githubActivity.weeks.flatMap((week) => week.days);
  assert.equal(allDays.length, 371);
  const total = allDays.reduce((sum, day) => sum + day.count, 0);
  assert.equal(total, 318);
  assert.equal(githubActivity.totalContributions, 318);

  const shamu = githubActivity.terminalRepos.find((repo) => repo.name === 'shamu');
  assert.ok(shamu, 'Expected shamu in terminalRepos');
  assert.equal(shamu.language, null);
});

test('preserves approved coding-avatar and 600x600 AWS Credly badge files in dist/ (AC-3)', async () => {
  const poster = await readFile(new URL('../dist/images/coding-avatar.png', import.meta.url));
  assert.deepEqual(readPngDimensions(poster), { width: 410, height: 338 });

  const gif = await readFile(new URL('../dist/images/coding-avatar.gif', import.meta.url));
  assert.equal(gif.length, 4927518);

  for (const slug of ['aws-certified-cloud-practitioner', 'aws-certified-ai-practitioner']) {
    const badge = await readFile(new URL(`../dist/images/${slug}.png`, import.meta.url));
    assert.deepEqual(readPngDimensions(badge), { width: 600, height: 600 });
  }
});

test('builds all 9 localized static routes with base-prefixed assets and zero external img CDNs (AC-3, AC-10, AC-11)', async () => {
  for (const route of allRoutes) {
    const fileUrl = new URL(`../dist/${route}`, import.meta.url);
    assert.ok(existsSync(fileUrl), `Expected built route dist/${route}`);
    const html = await readFile(fileUrl, 'utf8');
    const $ = load(html);

    assert.equal($('meta[charset]').attr('charset'), 'utf-8');
    assert.equal($('link[rel="icon"]').attr('href'), `${base}/favicon.svg`);
    assert.equal($('#top').length, 1, `Expected #top anchor target in ${route}`);
    const footerTop = $('footer [data-footer-top]');
    if (footerTop.length > 0) {
      assert.equal(footerTop.attr('href'), '#top', `Expected footer Top href="#top" in ${route}`);
    }

    // Zero PDF download links when public/resume/*.pdf files are absent
    const pdfLinks = $('a[href$=".pdf"]').toArray();
    assert.equal(pdfLinks.length, 0, `Unexpected .pdf link in ${route}`);

    // Every <img> uses local base-prefixed asset and explicit integer dimensions
    for (const element of $('img').toArray()) {
      const img = $(element);
      const src = img.attr('src') ?? '';
      assert.ok(
        !/^https?:\/\//i.test(src),
        `External image CDN forbidden in ${route}: ${src}`,
      );
      assert.ok(
        src.startsWith(`${base}/`),
        `Expected ${src} to start with "${base}/" in ${route}`,
      );
      const rel = src.slice(base.length);
      assert.ok(
        existsSync(`${distRoot}${rel}`),
        `Missing referenced asset in dist: ${rel} (from ${route})`,
      );
      assert.match(img.attr('width') ?? '', /^\d+$/, `Missing integer width on ${src} in ${route}`);
      assert.match(img.attr('height') ?? '', /^\d+$/, `Missing integer height on ${src} in ${route}`);
    }

    // Every internal <a href> prefixes base path cleanly
    for (const anchor of $('a[href]').toArray()) {
      const href = $(anchor).attr('href') ?? '';
      if (
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        /^https?:\/\//i.test(href)
      ) {
        continue;
      }
      assert.ok(
        href.startsWith(`${base}/`),
        `Internal href "${href}" missing base prefix "${base}/" in ${route}`,
      );
    }

    // Zero raw waving-hand or regional-indicator flag emoji codepoints in visible text
    const bodyText = visibleText($);
    assert.equal(/\u{1F44B}/u.test(bodyText), false, `Found raw waving-hand emoji in ${route}`);
    assert.equal(
      /[\u{1F1E6}-\u{1F1FF}]/u.test(bodyText),
      false,
      `Found raw regional-indicator flag emoji in ${route}`,
    );
  }
});

for (const route of homeRoutes) {
  test(`keeps 4 top-level sections, #github in #projects, and RelocationMap last in #contact on ${route} (AC-1, AC-8, AC-9)`, async () => {
    const $ = load(await readFile(new URL(`../dist/${route}`, import.meta.url), 'utf8'));

    assert.equal($('main').length, 1);
    const sections = $('main > section')
      .map((_, el) => $(el).attr('id'))
      .get();
    assert.deepEqual(sections, ['hero', 'about', 'projects', 'contact']);

    // Decorative Japanese backdrop carries aria-hidden="true"
    const backdrop = $('[data-japanese-backdrop]');
    assert.equal(backdrop.length, 1);
    assert.equal(backdrop.attr('aria-hidden'), 'true');

    // Hero has only 2 credential pills and ScrollCue targeting #about
    assert.equal($('#hero [data-hero-credential]').length, 2);
    assert.ok($('#hero a[href="#about"][data-scroll-cue]').length === 1);

    // 5 full-detail inline SVG language flags
    const flags = $('#about [data-languages] svg[data-flag]')
      .map((_, el) => $(el).attr('data-flag'))
      .get();
    assert.deepEqual(flags, ['br', 'gb', 'jp', 'es', 'kr']);

    // 4 project cards + #github inside #projects
    const cards = $('#projects [data-project-card]')
      .map((_, el) => $(el).attr('data-project-card'))
      .get();
    assert.deepEqual(cards, ['shamu', 'rppdev', 'django-api', 'spring-boot-api']);
    assert.equal($('#projects #github').length, 1);

    // Verified RPPDev links
    assert.ok($('#projects a[href="https://dudurpp.github.io/RPPDev/"]').length >= 1);
    assert.ok($('#projects a[href="https://github.com/DuduRPP/RPPDev"]').length >= 1);
    assert.ok($('#projects a[href="https://github.com/DuduRPP/shamu"]').length >= 1);

    // 53-week GitHub heatmap SVG (371 day rects) + semantic ul/li/a terminal rows + View all repos
    assert.equal($('#github svg[data-github-heatmap] rect[data-date]').length, 371);
    assert.equal($('#github ul li > a[data-terminal-repo]').length, 4);
    assert.equal($('#github a[role="listitem"]').length, 0);
    const shamuRow = $('#github [data-terminal-repo="shamu"]');
    assert.equal(shamuRow.attr('data-language'), '-');
    assert.ok($('#github a[href="https://github.com/DuduRPP?tab=repositories"]').length >= 1);

    // Rust marquee SVG carries dark-mode backplate class (V2)
    const rustImg = $('#about [data-skills-marquee] img[src$="/images/tech/rust.svg"]').first();
    assert.ok(rustImg.hasClass('icon-dark-plate'), `Expected icon-dark-plate on rust.svg in ${route}`);

    // Recent repo cards
    for (const repoName of ['JapanTrip', 'StickerSmash', 'RustyDagger']) {
      assert.ok(
        $(`#github a[href="https://github.com/DuduRPP/${repoName}"]`).length >= 1,
        `Missing recent repo link for ${repoName} in ${route}`,
      );
    }

    // RelocationMap is the last child block inside #contact
    const contactLastChild = $('#contact > *').last();
    assert.ok(
      contactLastChild.is('[data-relocation-map]'),
      `Expected RelocationMap to be last direct child of #contact in ${route}`,
    );
    assert.ok(contactLastChild.find('svg circle').length > 200);
    assert.equal(contactLastChild.find('svg [data-map-marker]').length, 3);
  });
}

test('keeps English printable Resume summary concise (<= 45 words) (AC-10)', async () => {
  const $ = load(await readFile(new URL('../dist/resume/index.html', import.meta.url), 'utf8'));
  const summary = normalizeText($('[data-resume-summary]').text());
  const wordCount = summary.split(/\s+/).filter(Boolean).length;
  assert.ok(wordCount > 10 && wordCount <= 45, `Expected <= 45 words, got ${wordCount}: "${summary}"`);
});
