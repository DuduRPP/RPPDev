import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const pages = [
  { lang: 'en', file: 'index.html', title: 'DuduRPP | Résumé', intro: 'Introduction',
    headings: ['Socials', 'Education', 'Professional Experience', 'Projects', 'Skills'] },
  { lang: 'ja', file: 'ja/index.html', title: 'DuduRPP | 経歴', intro: '自己紹介',
    headings: ['SNS', '学歴', '職務経験', 'プロジェクト', 'スキル'] },
];

for (const page of pages) {
  test(`renders the ${page.lang} résumé as standalone HTML`, async () => {
    const html = await readFile(new URL(`../dist/${page.file}`, import.meta.url), 'utf8');
    assert.match(html, new RegExp(`<html lang="${page.lang}"`));
    assert.equal(html.match(/<title>(.*?)<\/title>/)?.[1], page.title);
    assert.deepEqual([...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map(match => match[1]), ['DuduRPP']);

    const sections = [...html.matchAll(/<section\b[^>]*>(.*?)<\/section>/gs)].map(match => match[0]);
    assert.equal(sections.length, 6);
    assert.ok(sections[0].includes(`aria-label="${page.intro}"`));
    assert.deepEqual(sections.slice(1).map(section => section.match(/<h2[^>]*>(.*?)<\/h2>/)?.[1]), page.headings);

    const links = [...html.matchAll(/<a\s+([^>]+)>([^<]+)<\/a>/g)];
    for (const [lang, path, label] of [['en', '/', 'English'], ['ja', '/ja/', '日本語']]) {
      const link = links.find(([, , text]) => text === label);
      assert.ok(link, `Missing language link ${label}`);
      assert.ok(link[1].includes(`href="${path}"`));
      assert.ok(link[1].includes(`hreflang="${lang}"`));
      assert.equal(link[1].includes('aria-current="page"'), page.lang === lang);
    }

    assert.deepEqual(
      links.filter(([, attributes]) => /href="(?:https?:)?\/\//.test(attributes))
        .map(([, attributes, label]) => [label, attributes.match(/href="([^"]+)"/)[1]]),
      [['GitHub', 'https://github.com/DuduRPP'], ['LinkedIn', 'https://www.linkedin.com/in/eduardorambauske/']],
    );
  });
}
