import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { load } from 'cheerio';
import { formatTenure } from '../src/lib/tenure.ts';

function visibleText($) {
  const clone = load($.html());
  clone('script, style, template').remove();
  return clone('body').text().replace(/\s+/g, ' ').trim();
}

async function readPage(route) {
  const html = await readFile(new URL(`../dist/${route}`, import.meta.url), 'utf8');
  return load(html);
}

test('enforces verified facts, active positioning, and plain "Resume" in English routes (AC-7)', async () => {
  const $home = await readPage('index.html');
  const homeText = visibleText($home);
  const $resume = await readPage('resume/index.html');
  const resumeText = visibleText($resume);
  const expectedTenure = formatTenure({ year: 2025, month: 10 }, 'en');

  assert.equal($home('html').attr('lang'), 'en');
  const accentedResume = /résum[eé]|resumé/i;
  assert.equal(accentedResume.test(homeText), false, 'Accented résumé forbidden in EN home');
  assert.equal(accentedResume.test(resumeText), false, 'Accented résumé forbidden in EN resume');
  assert.equal(accentedResume.test($home('title').text()), false, 'Accented résumé forbidden in EN title');
  assert.equal(accentedResume.test($resume('title').text()), false, 'Accented résumé forbidden in EN resume title');

  for (const required of [
    'Eduardo Rambauske',
    'Software & AI Engineer',
    'Backend & Systems',
    'Resume',
    '>100,000 MAU',
    '2x AWS Certified',
    'JLPT N1',
    'Software Engineer (C++ / C#)',
    'Intern',
    'SiDi',
    'Samsung',
    'Oct 2025',
    expectedTenure,
    '10+ person',
    'H1 2026 Manager-Selected Award',
    'High Performance',
    'a Chromium-based Windows application',
    '10+ potential',
    'Claude Code, Codex, and Gemini',
    'internal Samsung/SiDi AI tools',
    'University of Campinas (Unicamp)',
    'Expected Aug 2027',
    'QS World University Rankings: Latin America & The Caribbean 2027',
    '#3',
    '1969',
    'Certificate of Studies in Software Engineering',
    'Institute of Computing',
    'Bennkyoukai',
    'Distributed Systems',
    'Operating Systems',
    'Parallel',
    'Machine Learning',
    'AI Engineering',
    'MongoDB',
    'AWS Certified Cloud Practitioner',
    'AWS Certified AI Practitioner',
    'Cambridge B2 First (CEFR B2)',
    'Europe',
    'European passport',
    'AWS planned',
  ]) {
    assert.ok(homeText.includes(required), `Missing "${required}" in EN /`);
  }

  assert.equal($home('#about [data-experience-project]').length, 3);
  assert.equal(homeText.includes('Current studies'), false);
  assert.equal(homeText.includes('Issuer information'), false);
  assert.equal(homeText.includes('Credly issuer page'), false);
  assert.equal(/\bB\.S\.|\bB\.E\./.test(homeText), false);
  assert.equal(/\bEU\b/.test(homeText), false, 'Use "Europe", never "EU" in EN home');
  assert.equal(/\bEU\b/.test(resumeText), false, 'Use "Europe", never "EU" in EN resume');
  assert.equal(/migrated (from |the plugin from )?UWP/i.test(homeText), false);
  assert.equal(/migrated (from |the plugin from )?UWP/i.test(resumeText), false);

  // Resume route has both live and repo RPPDev URLs and full QS ranking
  assert.ok(resumeText.includes('dudurpp.github.io/RPPDev'));
  assert.ok(resumeText.includes('github.com/DuduRPP/RPPDev'));
  assert.ok(resumeText.includes('QS World University Rankings: Latin America & The Caribbean 2027'));
  assert.ok(resumeText.includes(expectedTenure));
  assert.ok(resumeText.includes('MongoDB'));
  assert.ok(resumeText.includes('10+ person'));

  // Exact verified Credly URLs
  assert.equal(
    $home('a[href="https://www.credly.com/org/amazon-web-services/badge/aws-certified-cloud-practitioner"]').length,
    1,
  );
  assert.equal(
    $home('a[href="https://www.credly.com/org/amazon-web-services/badge/aws-certified-ai-practitioner"]').length,
    1,
  );
});

test('enforces verified Japanese phrasing and facts on /ja/ and /ja/resume/ (AC-7)', async () => {
  const $home = await readPage('ja/index.html');
  const homeText = visibleText($home);
  const $resume = await readPage('ja/resume/index.html');
  const resumeText = visibleText($resume);
  const expectedTenure = formatTenure({ year: 2025, month: 10 }, 'ja');

  assert.equal($home('html').attr('lang'), 'ja');
  for (const required of [
    'Eduardo Rambauske',
    'エドアルド ハンバウスケ',
    'ソフトウェア・AIエンジニア',
    'Samsung向けプロジェクト',
    '保守・開発',
    'SiDi',
    'インターン',
    expectedTenure,
    '10万人',
    '潜在的',
    'QS World University Rankings: Latin America & The Caribbean 2027',
    '1969',
    'Certificado de Estudos',
    'Bennkyoukai',
    'MongoDB',
    'JLPT N1',
    'Cambridge B2 First (CEFR B2)',
    '欧州',
    'パスポート',
  ]) {
    assert.ok(homeText.includes(required), `Missing "${required}" in /ja/`);
  }

  assert.equal(/\bEU\b/.test(homeText), false, 'Never write EU in /ja/');
  assert.equal(/\bEU\b/.test(resumeText), false, 'Never write EU in /ja/resume/');
  assert.ok(resumeText.includes(expectedTenure));
  assert.ok(resumeText.includes('dudurpp.github.io/RPPDev'));
  assert.ok(resumeText.includes('github.com/DuduRPP/RPPDev'));
});

test('enforces verified pt-BR facts and masculine "no SiDi" on /pt-br/ and /pt-br/resume/ (AC-7)', async () => {
  const $home = await readPage('pt-br/index.html');
  const homeText = visibleText($home);
  const $resume = await readPage('pt-br/resume/index.html');
  const resumeText = visibleText($resume);
  const expectedTenure = formatTenure({ year: 2025, month: 10 }, 'pt-BR');

  assert.equal($home('html').attr('lang'), 'pt-BR');
  assert.equal(/\bna SiDi\b/i.test(homeText), false, 'Forbidden feminine "na SiDi" in /pt-br/');
  assert.equal(/\bna SiDi\b/i.test(resumeText), false, 'Forbidden feminine "na SiDi" in /pt-br/resume/');
  assert.ok(/\bno SiDi\b/i.test(homeText), 'Expected masculine "no SiDi" in /pt-br/');

  for (const required of [
    'Eduardo Rambauske',
    'Engenheiro de Software e IA',
    'Backend e Sistemas',
    'Contribuindo no SiDi',
    'vagas após a graduação',
    'Engenharia de IA',
    'Estagiário',
    'Samsung',
    expectedTenure,
    'potenciais',
    'QS World University Rankings: Latin America & The Caribbean 2027',
    '1969',
    'Certificado de Estudos em Engenharia de Software',
    'Instituto de Computação',
    'Bennkyoukai',
    'MongoDB',
    'JLPT N1',
    'Cambridge B2 First (CEFR B2)',
    'Europa',
    'passaporte europeu',
  ]) {
    assert.ok(homeText.includes(required), `Missing "${required}" in /pt-br/`);
  }

  assert.equal(/\b(EU|UE)\b/.test(homeText), false, 'Use "Europa", never EU/UE in /pt-br/');
  assert.equal(/\b(EU|UE)\b/.test(resumeText), false, 'Use "Europa", never EU/UE in /pt-br/resume/');
  assert.ok(resumeText.includes(expectedTenure));
  assert.ok(resumeText.includes('dudurpp.github.io/RPPDev'));
  assert.ok(resumeText.includes('github.com/DuduRPP/RPPDev'));
});

test('ships localized coming-soon /blog/ routes with return links', async () => {
  const base = (process.env.ASTRO_BASE_PATH ?? '').replace(/\/$/, '');
  const specs = [
    { file: 'blog/index.html', lang: 'en', homeHref: `${base}/` },
    { file: 'ja/blog/index.html', lang: 'ja', homeHref: `${base}/ja/` },
    { file: 'pt-br/blog/index.html', lang: 'pt-BR', homeHref: `${base}/pt-br/` },
  ];

  for (const spec of specs) {
    const $ = await readPage(spec.file);
    assert.equal($('html').attr('lang'), spec.lang);
    assert.ok($(`main a[href="${spec.homeHref}"]`).length >= 1, `Missing home return link in ${spec.file}`);
  }
});
