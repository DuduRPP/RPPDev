import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { load } from 'cheerio';

const pages = [
  {
    file: 'index.html',
    description: 'DuduRPP’s résumé, with education in computer engineering, software development experience, backend projects, skills, and AWS certifications.',
    theme: 'Dark mode',
    certifications: 'Certifications',
    issuer: 'Issuer information',
  },
  {
    file: 'ja/index.html',
    description: 'DuduRPPの経歴。コンピュータ工学の学歴、ソフトウェア開発の経験、バックエンドのプロジェクト、スキル、AWS認定資格を掲載しています。',
    theme: 'ダークモード',
    certifications: '認定資格',
    issuer: '発行元の情報',
  },
  {
    file: 'pt-br/index.html',
    description: 'Currículo de DuduRPP com formação em engenharia de computação, experiência em desenvolvimento de software, projetos back-end, competências e certificações AWS.',
    theme: 'Modo escuro',
    certifications: 'Certificações',
    issuer: 'Informações do emissor',
  },
];

const badges = [
  ['AWS Certified Cloud Practitioner', 'aws-certified-cloud-practitioner'],
  ['AWS Certified AI Practitioner', 'aws-certified-ai-practitioner'],
];

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

for (const page of pages) {
  const readPage = async () => load(await readFile(new URL(`../dist/${page.file}`, import.meta.url), 'utf8'));

  test(`publishes approved metadata in ${page.file}`, async () => {
    const $ = await readPage();
    assert.equal($('meta[charset]').attr('charset'), 'utf-8');
    assert.equal($('head meta[name="description"]').attr('content'), page.description);
    assert.equal($('link[rel="icon"]').attr('href'), '/favicon.svg');
    assert.equal($('link[rel="canonical"], link[rel="alternate"][hreflang]').length, 0);
  });

  test(`publishes the editorial content and approved links in ${page.file}`, async () => {
    const $ = await readPage();
    assert.equal($('main').length, 1);
    assert.deepEqual($('h1').map((_, heading) => $(heading).text()).get(), ['DuduRPP']);
    assert.equal($('main > section').length, 6);
    const skills = $('main > section').last();
    assert.equal(skills.find('h3').text(), page.certifications);
    assert.deepEqual($('main a').toArray().map(anchor => [
      normalizeText($(anchor).text()),
      $(anchor).attr('href'),
    ]), [
      ['GitHub', 'https://github.com/DuduRPP'],
      ['LinkedIn', 'https://www.linkedin.com/in/eduardorambauske/'],
      ...badges.map(([name, slug]) => [
        `${name} ${page.issuer}`,
        `https://www.credly.com/org/amazon-web-services/badge/${slug}`,
      ]),
    ]);

    const avatar = $('main > section').first().find('img');
    const badgeImages = skills.find('a img').toArray();
    assert.deepEqual([avatar.get(0), ...badgeImages].map(image => {
      assert.ok(image, 'Missing decorative image');
      return ['src', 'alt', 'width', 'height'].map(attribute => $(image).attr(attribute));
    }), [
      ['/images/coding-avatar.png', '', '64', '64'],
      ...badges.map(([, slug]) => [`/images/${slug}.png`, '', '48', '48']),
    ]);
  });

  test(`ships an initially hidden theme button in ${page.file}`, async () => {
    const $ = await readPage();
    const button = $('header button[type="button"]');
    assert.equal(button.length, 1);
    assert.equal(normalizeText(button.text()), page.theme);
    assert.ok(button.is('[hidden][aria-pressed="false"]'));
  });
}
