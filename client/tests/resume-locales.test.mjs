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
    title: 'Eduardo Rambauske | Résumé',
    language: 'Language',
    current: 'Current language',
    intro: 'Introduction',
    introBody: 'I develop data synchronization features for Windows at SiDi, working on a Chromium-based application in C++ and a WinUI 3 plugin in C#.',
    links: 'Links',
    experienceHeading: 'Professional Experience',
    experienceEntries: [
      {
        org: 'SiDi',
        role: 'Software Development Intern',
        details: [
          'Built features that sync data between Windows applications and other desktop and mobile devices. Optimized SQL queries, wrote unit and integration tests, and investigated performance issues and crashes.',
          'Built interfaces and wrote unit tests for an internal Windows tool that tests network devices, using C#, .NET and WinUI 2.',
        ],
      },
    ],
    educationHeading: 'Education',
    educationEntries: [
      {
        org: 'University of Campinas (Unicamp)',
        role: 'Computer Engineering, Computer Systems track (in progress)',
        details: [
          'Earned the Certificate of Studies in Software Engineering from Unicamp’s Institute of Computing.',
        ],
      },
    ],
    projectsHeading: 'Projects',
    projectsBody: 'I’m building Shamu, a GitHub template for planning features, approving designs and reviewing pull requests with Orca and coding agents. I’ve also built backend APIs with Django and Spring Boot.',
    skillsHeading: 'Skills',
    skillsBody: 'C#, C++, WinUI, .NET, SQL, unit and integration testing. Python, Java, Django, Spring Boot, Docker and Git.',
  },
  {
    lang: 'ja',
    file: 'ja/index.html',
    title: 'Eduardo Rambauske | 経歴',
    language: '言語',
    current: '現在の言語',
    intro: '自己紹介',
    introBody: 'SiDiでWindows向けのデータ同期機能を開発しています。C++で実装されたChromiumベースのアプリと、C#とWinUI 3を使ったプラグインを担当しています。',
    links: 'リンク',
    experienceHeading: '職務経験',
    experienceEntries: [
      {
        org: 'SiDi',
        role: 'ソフトウェア開発インターン',
        details: [
          'Windowsアプリと他のPCやモバイル端末との間でデータを同期する機能を開発しました。SQLクエリの最適化、単体・結合テストの作成、性能上の問題やクラッシュの調査も行いました。',
          'ネットワーク機器をテストする社内向けWindowsツールで、C#、.NET、WinUI 2を使って画面を実装し、単体テストを作成しました。',
        ],
      },
    ],
    educationHeading: '学歴',
    educationEntries: [
      {
        org: 'カンピーナス州立大学（Unicamp）',
        role: 'コンピュータ工学専攻（コンピュータシステムコース、在学中）',
        details: [
          '同大学のコンピューティング研究所が発行するソフトウェア工学の履修証明書（Certificado de Estudos）を取得しました。',
        ],
      },
    ],
    projectsHeading: 'プロジェクト',
    projectsBody: 'Orcaとコーディングエージェントを使って機能の計画、設計の承認、プルリクエストのレビューを進めるためのGitHubテンプレート「Shamu」を開発しています。DjangoとSpring BootでバックエンドAPIも開発しました。',
    skillsHeading: 'スキル',
    skillsBody: 'C#、C++、WinUI、.NET、SQL、単体・結合テスト。Python、Java、Django、Spring Boot、Docker、Git。',
  },
  {
    lang: 'pt-BR',
    file: 'pt-br/index.html',
    title: 'Eduardo Rambauske | Currículo',
    language: 'Idioma',
    current: 'Idioma atual',
    intro: 'Apresentação',
    introBody: 'Desenvolvo recursos de sincronização de dados para Windows no SiDi. Trabalho com um aplicativo baseado em Chromium, em C++, e com um plug-in em C# que usa WinUI 3.',
    links: 'Links',
    experienceHeading: 'Experiência profissional',
    experienceEntries: [
      {
        org: 'SiDi',
        role: 'Estagiário de desenvolvimento de software',
        details: [
          'Desenvolvi recursos que sincronizam dados entre aplicativos Windows e outros computadores e dispositivos móveis. Otimizei consultas SQL, escrevi testes unitários e de integração e investiguei problemas de desempenho e falhas que encerravam o aplicativo.',
          'Desenvolvi interfaces e escrevi testes unitários para uma ferramenta interna de teste de dispositivos de rede no Windows, usando C#, .NET e WinUI 2.',
        ],
      },
    ],
    educationHeading: 'Formação acadêmica',
    educationEntries: [
      {
        org: 'Universidade Estadual de Campinas (Unicamp)',
        role: 'Engenharia de Computação, modalidade Sistemas de Computação (em andamento)',
        details: [
          'Obtive o Certificado de Estudos em Engenharia de Software pelo Instituto de Computação da Unicamp.',
        ],
      },
    ],
    projectsHeading: 'Projetos',
    projectsBody: 'Desenvolvo o Shamu, um template do GitHub para planejar funcionalidades, aprovar propostas de arquitetura e revisar pull requests com o Orca e agentes de programação. Também desenvolvi APIs back-end com Django e Spring Boot.',
    skillsHeading: 'Competências',
    skillsBody: 'C#, C++, WinUI, .NET, SQL, testes unitários e de integração. Python, Java, Django, Spring Boot, Docker e Git.',
  },
];

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

for (const page of pages) {
  test('renders the approved ' + page.lang + ' résumé copy and entry structure', async () => {
    const html = await readFile(new URL('../dist/' + page.file, import.meta.url), 'utf8');
    const $ = load(html);
    assert.equal($('html').attr('lang'), page.lang);
    assert.equal($('title').text(), page.title);
    assert.equal($('nav').attr('aria-label'), page.language);

    const main = $('main');
    assert.equal(main.length, 1, 'Missing résumé main content');
    assert.deepEqual(main.find('h1').toArray().map(el => normalizeText($(el).text())), ['Eduardo Rambauske']);

    const sections = main.children('section').toArray().map(el => $(el));
    assert.equal(sections.length, 6);
    assert.equal(sections[0].attr('aria-label'), page.intro);
    assert.equal(normalizeText(sections[0].find('p').text()), page.introBody);

    assert.deepEqual(sections.slice(1).map(sec => normalizeText(sec.children('h2').text())), [
      page.links,
      page.experienceHeading,
      page.educationHeading,
      page.projectsHeading,
      page.skillsHeading,
    ]);

    const checkEntrySection = (section, expectedEntries) => {
      const items = section.find('ul.entry-list > li').toArray().map(el => $(el));
      assert.equal(items.length, expectedEntries.length);
      items.forEach((item, idx) => {
        const expected = expectedEntries[idx];
        assert.equal(normalizeText(item.find('h3').text()), expected.org);
        assert.equal(normalizeText(item.find('.entry-role').text()), expected.role);
        assert.deepEqual(
          item.find('.entry-details > li').toArray().map(li => normalizeText($(li).text())),
          expected.details,
        );
      });
    };

    checkEntrySection(sections[2], page.experienceEntries);
    checkEntrySection(sections[3], page.educationEntries);

    assert.equal(normalizeText(sections[4].find('p').text()), page.projectsBody);
    assert.equal(normalizeText(sections[5].find('p').first().text()), page.skillsBody);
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
