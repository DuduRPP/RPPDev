import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { load } from 'cheerio';

const base = (process.env.ASTRO_BASE_PATH ?? '').replace(/\/$/, '');

const pages = [
  {
    file: 'index.html',
    description: 'Eduardo Rambauske is a software engineer based in Brazil with over one year of experience and works as a software development intern at SiDi.',
    theme: 'Dark mode',
    certifications: 'Certifications',
    issuer: 'Issuer information',
  },
  {
    file: 'ja/index.html',
    description: 'Eduardo Rambauskeはブラジルを拠点とするソフトウェアエンジニアです。1年を超える実務経験があり、SiDiでソフトウェア開発インターンとして働いています。',
    theme: 'ダークモード',
    certifications: '認定資格',
    issuer: '発行元の情報',
  },
  {
    file: 'pt-br/index.html',
    description: 'Eduardo Rambauske é engenheiro de software, mora no Brasil, tem mais de um ano de experiência e atua como estagiário de desenvolvimento de software no SiDi.',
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

function readPngDimensions(buffer) {
  assert.equal(buffer.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'Expected PNG signature');
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

test('ships the approved 410x338 coding-avatar.png poster and coding-avatar.gif in the build', async () => {
  const posterBuffer = await readFile(new URL('../dist/images/coding-avatar.png', import.meta.url));
  const dims = readPngDimensions(posterBuffer);
  assert.deepEqual(dims, { width: 410, height: 338 });

  const gifBuffer = await readFile(new URL('../dist/images/coding-avatar.gif', import.meta.url));
  assert.equal(gifBuffer.length, 4927518);
});

for (const page of pages) {
  const readPage = async () => load(await readFile(new URL(`../dist/${page.file}`, import.meta.url), 'utf8'));

  test(`publishes approved metadata in ${page.file}`, async () => {
    const $ = await readPage();
    assert.equal($('meta[charset]').attr('charset'), 'utf-8');
    assert.equal($('head meta[name="description"]').attr('content'), page.description);
    assert.equal($('link[rel="icon"]').attr('href'), `${base}/favicon.svg`);
    assert.equal($('link[rel="canonical"], link[rel="alternate"][hreflang]').length, 0);
  });

  test(`publishes the editorial content and approved links in ${page.file}`, async () => {
    const $ = await readPage();
    assert.equal($('main').length, 1);
    assert.deepEqual($('h1').map((_, heading) => $(heading).text()).get(), ['Eduardo Rambauske']);
    assert.equal($('main > section').length, 6);
    const skills = $('main > section').last();
    assert.equal(skills.find('h3').text(), page.certifications);
    assert.deepEqual($('main a').toArray().map(anchor => [
      normalizeText($(anchor).text()),
      $(anchor).attr('href'),
    ]), [
      ['GitHub', 'https://github.com/DuduRPP'],
      ['LinkedIn', 'https://www.linkedin.com/in/eduardorambauske/'],
      ['Shamu', 'https://github.com/DuduRPP/shamu'],
      ...badges.map(([name, slug]) => [
        `${name} ${page.issuer}`,
        `https://www.credly.com/org/amazon-web-services/badge/${slug}`,
      ]),
    ]);

    const avatar = $('main > section').first().find('img');
    assert.equal(avatar.attr('data-poster-src'), `${base}/images/coding-avatar.png`);
    assert.equal(avatar.attr('data-gif-src'), `${base}/images/coding-avatar.gif`);
    const badgeImages = skills.find('a img').toArray();
    assert.deepEqual([avatar.get(0), ...badgeImages].map(image => {
      assert.ok(image, 'Missing decorative image');
      return ['src', 'alt', 'width', 'height'].map(attribute => $(image).attr(attribute));
    }), [
      [`${base}/images/coding-avatar.png`, '', '410', '338'],
      ...badges.map(([, slug]) => [`${base}/images/${slug}.png`, '', '48', '48']),
    ]);
  });

  test(`ships an initially hidden theme button in ${page.file}`, async () => {
    const $ = await readPage();
    const button = $('header button[type="button"]');
    assert.equal(button.length, 1);
    assert.equal(normalizeText(button.text()), page.theme);
    const avatarButton = $('main .avatar-toggle[type="button"]');
    assert.equal(avatarButton.length, 1);
    assert.notEqual(avatarButton.attr('hidden'), undefined);
    assert.ok(button.is('[hidden][aria-pressed="false"]'));
  });
}
