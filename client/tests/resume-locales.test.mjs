import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { load } from 'cheerio';

const base = (process.env.ASTRO_BASE_PATH ?? '').replace(/\/$/, '');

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
    introSubtitle: 'Software Engineer, based in Brazil 🇧🇷',
    introBody: 'I have over one year of software development experience. At SiDi, I develop Windows data synchronization features and investigate performance issues. I focus on backend engineering and high-performance distributed systems, and study AI engineering, including how to evaluate AI applications.',
    links: 'Links',
    experienceHeading: 'Professional Experience',
    experienceEntries: [
      {
        org: 'SiDi',
        role: 'Software Development Intern',
        details: [
          'For Samsung, I develop features that sync data across Windows PCs and mobile devices through Samsung’s cloud. The Chromium-based Windows app uses C++ and a C# plugin built with WinUI 3 and has over 100,000 monthly active users. I optimized SQL queries, wrote unit and integration tests, and investigated performance issues and crashes.',
          'For Samsung’s internal network device testing tool, I built Windows interfaces with C#, .NET, UWP and WinUI 2, wrote unit tests and fixed bugs. I also helped the team review potential issues flagged by AI-assisted code analysis.',
          'For Samsung notebook projects, I documented and provided technical support during early work on embedded controllers, Windows drivers in C++ and UEFI firmware.',
        ],
      },
    ],
    educationHeading: 'Education',
    educationEntries: [
      {
        org: 'University of Campinas (Unicamp)',
        role: 'Computer Engineering, Computer Systems track (in progress)',
        details: [
          'Expected graduation in August 2027. My coursework includes operating systems, distributed systems, parallel computing and machine learning.',
          'Earned the Certificate of Studies in Software Engineering from Unicamp’s Institute of Computing.',
        ],
      },
    ],
    projectsHeading: 'Projects',
    projectsBody: 'I’ve built backend APIs with Django and Spring Boot. I’m building Shamu, a GitHub template for planning features, approving designs and reviewing pull requests with Orca and coding agents.',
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
    introSubtitle: 'ブラジルを拠点とするソフトウェアエンジニア 🇧🇷',
    introBody: 'ソフトウェア開発の実務経験は1年を超えています。SiDiでは、Windows向けのデータ同期機能を開発し、パフォーマンス上の問題を調査しています。バックエンド開発と高性能な分散システムに関心があり、AIアプリケーションの評価を含むAIエンジニアリングも学んでいます。',
    links: 'リンク',
    experienceHeading: '職務経験',
    experienceEntries: [
      {
        org: 'SiDi',
        role: 'ソフトウェア開発インターン',
        details: [
          'Samsung向けに、同社のクラウドを介してWindows PCとモバイル端末の間でデータを同期する機能を開発しています。このChromiumベースのWindowsアプリはC++とWinUI 3を使ったC#プラグインで構成され、月間アクティブユーザー数は10万人を超えています。SQLクエリの最適化、単体テストと結合テストの作成、パフォーマンス上の問題やクラッシュの調査を行いました。',
          'Samsungの社内向けネットワーク機器テストツールで、C#、.NET、UWP、WinUI 2を使ってWindows向けの画面を実装し、単体テストの作成と不具合の修正を行いました。また、AIを用いたコード分析で見つかった潜在的な問題をチームで検討しました。',
          'SamsungのノートPC向けプロジェクトでは、組み込みコントローラー、C++で実装されたWindowsドライバー、UEFIファームウェアの開発初期に、技術資料の作成と技術支援を担当しました。',
        ],
      },
    ],
    educationHeading: '学歴',
    educationEntries: [
      {
        org: 'カンピーナス州立大学（Unicamp）',
        role: 'コンピュータ工学専攻（コンピュータシステムコース、在学中）',
        details: [
          '2027年8月卒業予定です。オペレーティングシステム、分散システム、並列計算、機械学習を学びました。',
          '同大学のコンピューティング研究所が発行するソフトウェア工学の履修証明書（Certificado de Estudos）を取得しました。',
        ],
      },
    ],
    projectsHeading: 'プロジェクト',
    projectsBody: 'DjangoとSpring BootでバックエンドAPIを開発しました。現在は、Orcaとコーディングエージェントを使って機能の計画、設計の承認、プルリクエストのレビューを進めるためのGitHubテンプレート「Shamu」を開発しています。',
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
    introSubtitle: 'Engenheiro de software, com base no Brasil 🇧🇷',
    introBody: 'Tenho mais de um ano de experiência em desenvolvimento de software. No SiDi, desenvolvo recursos de sincronização de dados para Windows e investigo problemas de desempenho. Meu foco é engenharia de back-end e sistemas distribuídos de alto desempenho. Também estudo engenharia de IA, incluindo a avaliação de aplicações.',
    links: 'Links',
    experienceHeading: 'Experiência profissional',
    experienceEntries: [
      {
        org: 'SiDi',
        role: 'Estagiário de desenvolvimento de software',
        details: [
          'Para a Samsung, desenvolvo recursos que sincronizam dados entre computadores com Windows e dispositivos móveis pela nuvem da Samsung. O aplicativo para Windows é baseado em Chromium, usa C++ e um plug-in em C# com WinUI 3 e tem mais de 100 mil usuários ativos por mês. Otimizei consultas SQL, escrevi testes unitários e de integração e investiguei problemas de desempenho e falhas que encerravam o aplicativo.',
          'Na ferramenta interna da Samsung para testes de dispositivos de rede, implementei interfaces para Windows com C#, .NET, UWP e WinUI 2, escrevi testes unitários e corrigi bugs. Também ajudei a equipe a avaliar possíveis problemas apontados por uma análise de código com auxílio de IA.',
          'Nos projetos de notebooks da Samsung, elaborei documentação e dei suporte técnico nas etapas iniciais do trabalho com controladores embarcados, drivers para Windows em C++ e firmware UEFI.',
        ],
      },
    ],
    educationHeading: 'Formação acadêmica',
    educationEntries: [
      {
        org: 'Universidade Estadual de Campinas (Unicamp)',
        role: 'Engenharia de Computação, modalidade Sistemas de Computação (em andamento)',
        details: [
          'Previsão de conclusão em agosto de 2027. Minha formação inclui sistemas operacionais, sistemas distribuídos, computação paralela e aprendizado de máquina.',
          'Obtive o Certificado de Estudos em Engenharia de Software pelo Instituto de Computação da Unicamp.',
        ],
      },
    ],
    projectsHeading: 'Projetos',
    projectsBody: 'Desenvolvi APIs de back-end com Django e Spring Boot. Desenvolvo o Shamu, um modelo de repositório no GitHub para planejar funcionalidades, aprovar projetos de arquitetura e revisar pull requests com o Orca e agentes de programação.',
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
    const introHeader = sections[0].children('.introduction-header');
    assert.equal(introHeader.length, 1);
    const titleBlock = introHeader.children('.introduction-title');
    assert.equal(titleBlock.length, 1);
    assert.deepEqual(
      titleBlock.children().toArray().map(el => el.tagName),
      ['h1', 'p'],
    );
    assert.equal(normalizeText(titleBlock.children('p').text()), page.introSubtitle);
    const aboutParagraphs = sections[0].children('p');
    assert.equal(aboutParagraphs.length, 1);
    assert.equal(normalizeText(aboutParagraphs.text()), page.introBody);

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
      assert.equal(link.attr('href'), base + path);
      assert.equal(link.attr('lang'), lang);
      assert.equal(link.attr('hreflang'), lang);
      assert.equal(link.attr('aria-current'), current ? 'page' : undefined);
      assert.equal(link.children(`span[lang="${lang}"]`).text(), name);
      assert.equal(normalizeText(link.text()), current ? `${name} ${page.current}` : name);
      if (current) assert.equal(link.children('span:not([lang])').text(), page.current);
    }
  });
}
