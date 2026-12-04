import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { load } from 'cheerio';

const languages = [
  ['en', '/', 'English'],
  ['ja', '/ja/', '日本語'],
  ['pt-BR', '/pt-br/', 'Português (Brasil)'],
];

const pages = [
  {
    lang: 'en',
    file: 'index.html',
    title: 'DuduRPP | Résumé',
    language: 'Language',
    current: 'Current language',
    intro: 'Introduction',
    socials: 'Socials',
    headings: ['Education', 'Professional Experience', 'Projects', 'Skills'],
    paragraphs: [
      'I study computer engineering and work as a software development intern. My interests include backend development, systems programming, and distributed systems.',
      'University of Campinas (Unicamp). Undergraduate studies in Computer Engineering, Computer Systems track. Certificate of Studies in Software Engineering. Coursework in algorithms and data structures, operating systems, computer networks, and distributed systems.',
      'Software Development Intern · SiDi. Contributed to data synchronization for Windows applications in C# and C++. Wrote unit and integration tests, optimized SQL queries, and investigated performance issues and crashes.',
      'Backend APIs and services. Built APIs and backend services with Django and Spring Boot.',
      'C#, C++, Python, Java, .NET, Django, Spring Boot, SQL and NoSQL databases, Docker, AWS, Git, unit and integration testing.',
    ],
  },
  {
    lang: 'ja',
    file: 'ja/index.html',
    title: 'DuduRPP | 経歴',
    language: '言語',
    current: '現在の言語',
    intro: '自己紹介',
    socials: 'SNS',
    headings: ['学歴', '職務経験', 'プロジェクト', 'スキル'],
    paragraphs: [
      '大学でコンピュータ工学を学びながら、ソフトウェア開発インターンとして働いています。バックエンド開発、システムプログラミング、分散システムに関心があります。',
      'カンピーナス州立大学（Unicamp）。コンピュータ工学専攻（コンピュータシステムコース）に在学中。ソフトウェア工学の履修証明書を取得。主な履修分野は、アルゴリズムとデータ構造、オペレーティングシステム、コンピュータネットワーク、分散システムです。',
      'ソフトウェア開発インターン（SiDi）。C#とC++を用いたWindowsアプリケーションのデータ同期機能の開発に携わりました。単体テストと結合テストの作成、SQLクエリの最適化、性能上の問題やクラッシュの調査を担当しました。',
      'バックエンドAPIとサービス。DjangoとSpring Bootを用いて、APIとバックエンドサービスを開発しました。',
      'C#、C++、Python、Java、.NET、Django、Spring Boot、SQL・NoSQLデータベース、Docker、AWS、Git、単体テスト・結合テスト。',
    ],
  },
  {
    lang: 'pt-BR',
    file: 'pt-br/index.html',
    title: 'DuduRPP | Currículo',
    language: 'Idioma',
    current: 'Idioma atual',
    intro: 'Apresentação',
    socials: 'Redes sociais',
    headings: ['Formação acadêmica', 'Experiência profissional', 'Projetos', 'Competências'],
    paragraphs: [
      'Estudo Engenharia de Computação e trabalho como estagiário de desenvolvimento de software. Tenho interesse em desenvolvimento back-end, programação de sistemas e sistemas distribuídos.',
      'Universidade Estadual de Campinas (Unicamp). Graduação em andamento em Engenharia de Computação, modalidade Sistemas de Computação. Certificado de Estudos em Engenharia de Software. Disciplinas cursadas em algoritmos e estruturas de dados, sistemas operacionais, redes de computadores e sistemas distribuídos.',
      'Estágio em desenvolvimento de software no SiDi. Contribuí para a sincronização de dados de aplicativos Windows em C# e C++. Escrevi testes unitários e de integração, otimizei consultas SQL e investiguei problemas de desempenho e encerramentos inesperados.',
      'APIs e serviços back-end. Desenvolvi APIs e serviços back-end com Django e Spring Boot.',
      'C#, C++, Python, Java, .NET, Django, Spring Boot, bancos de dados SQL e NoSQL, Docker, AWS, Git, testes unitários e de integração.',
    ],
  },
];

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

for (const page of pages) {
  test('renders the approved ' + page.lang + ' résumé copy', async () => {
    const html = await readFile(new URL('../dist/' + page.file, import.meta.url), 'utf8');
    assert.equal(html.match(/<html\b[^>]*\blang="([^"]+)"/)?.[1], page.lang);
    assert.equal(html.match(/<title>(.*?)<\/title>/s)?.[1], page.title);
    assert.equal(html.match(/<nav\b[^>]*\baria-label="([^"]+)"/)?.[1], page.language);

    const main = html.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1];
    assert.ok(main, 'Missing résumé main content');
    assert.deepEqual([...main.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)]
      .map(([, text]) => normalizeText(text)), ['DuduRPP']);

    const sections = [...main.matchAll(/<section\b([^>]*)>(.*?)<\/section>/gs)];
    assert.equal(sections.length, 6);
    assert.equal(sections[0][1].match(/\baria-label="([^"]+)"/)?.[1], page.intro);
    assert.deepEqual(sections.slice(1).map(([, , content]) =>
      normalizeText(content.match(/<h2\b[^>]*>(.*?)<\/h2>/s)?.[1] ?? '')),
    [page.socials, ...page.headings]);
    assert.deepEqual([sections[0], ...sections.slice(2)].map(([, , content]) =>
      normalizeText(content.match(/<p\b[^>]*>(.*?)<\/p>/s)?.[1] ?? '')),
    page.paragraphs);
  });

  test('renders the native language links on the ' + page.lang + ' résumé', async () => {
    const $ = load(await readFile(new URL('../dist/' + page.file, import.meta.url), 'utf8'));
    const disclosure = $('nav > details');
    assert.equal(disclosure.length, 1);
    assert.equal(disclosure.is('[open]'), false);
    const summary = disclosure.children('summary');
    const nativeName = languages.find(([lang]) => lang === page.lang)[2];
    assert.equal(normalizeText(summary.text()), `${page.language} ${nativeName}`);
    assert.equal(summary.find(`span[lang="${page.lang}"]`).text(), nativeName);

    const links = disclosure.find('ul > li > a').toArray().map(element => $(element));
    assert.equal(links.length, languages.length);
    for (const [index, [lang, path, name]] of languages.entries()) {
      const link = links[index];
      const current = lang === page.lang;
      assert.equal(link.attr('href'), path);
      assert.equal(link.attr('lang'), lang);
      assert.equal(link.attr('hreflang'), lang);
      assert.equal(link.attr('aria-current'), current ? 'page' : undefined);
      assert.equal(link.children(`span[lang="${lang}"]`).text(), name);
      assert.equal(normalizeText(link.text()), current ? `${name} ${page.current}` : name);
      if (current) assert.equal(link.children('span:not([lang])').text(), page.current);
    }
  });
}
