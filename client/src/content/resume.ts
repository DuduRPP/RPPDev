export const displayName = 'Eduardo Rambauske';

export const languages = [
  { locale: 'en', path: '/', label: 'English' },
  { locale: 'ja', path: '/ja/', label: '日本語' },
  { locale: 'pt-BR', path: '/pt-br/', label: 'Português (Brasil)' },
] as const;

export type Locale = (typeof languages)[number]['locale'];

export const profiles = [
  { label: 'GitHub', url: 'https://github.com/DuduRPP' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/eduardorambauske/' },
] as const;

export type OrganizationId = 'sidi' | 'unicamp';

export type OrganizationLogo = {
  lightSrc: string;
  darkSrc?: string;
  width: number;
  height: number;
  provenance: string;
};

export const organizations: Record<OrganizationId, { id: OrganizationId; logo?: OrganizationLogo }> = {
  sidi: { id: 'sidi' },
  unicamp: { id: 'unicamp' },
};

export type ResumeEntryItem = {
  organization: OrganizationId;
  role: string;
  details: readonly [string, ...string[]];
};

type EntrySection = {
  heading: string;
  entries: readonly [ResumeEntryItem, ...ResumeEntryItem[]];
};

type ProjectsSection = {
  heading: string;
  prefix: string;
  linkLabel: string;
  linkUrl: string;
  suffix: string;
};

type Resume = {
  title: string;
  description: string;
  language: string;
  currentLanguage: string;
  darkMode: string;
  certifications: string;
  issuerInformation: string;
  appearance: string;
  light: string;
  dark: string;
  pauseAvatar: string;
  playAvatar: string;
  introduction: { heading: string; subtitle: string; body: string };
  links: string;
  organizations: Record<OrganizationId, string>;
  experience: EntrySection;
  education: EntrySection;
  projects: ProjectsSection;
  skills: { heading: string; body: string };
};

export const resumeContent: Record<Locale, Resume> = {
  en: {
    title: `${displayName} | Résumé`,
    description: `${displayName} is a software engineer based in Brazil with over one year of experience and works as a software development intern at SiDi.`,
    currentLanguage: 'Current language',
    darkMode: 'Dark mode',
    certifications: 'Certifications',
    issuerInformation: 'Issuer information',
    language: 'Language',
    appearance: 'Appearance',
    light: 'Light',
    dark: 'Dark',
    pauseAvatar: 'Pause avatar animation',
    playAvatar: 'Play avatar animation',
    introduction: {
      heading: 'Introduction',
      subtitle: 'Software Engineer, based in Brazil 🇧🇷',
      body: 'I have over one year of software development experience. At SiDi, I develop Windows data synchronization features and investigate performance issues. I focus on backend engineering and high-performance distributed systems, and study AI engineering, including how to evaluate AI applications.',
    },
    links: 'Links',
    organizations: {
      sidi: 'SiDi',
      unicamp: 'University of Campinas (Unicamp)',
    },
    experience: {
      heading: 'Professional Experience',
      entries: [
        {
          organization: 'sidi',
          role: 'Software Development Intern',
          details: [
            'For Samsung, I develop features that sync data across Windows PCs and mobile devices through Samsung’s cloud. The Chromium-based Windows app uses C++ and a C# plugin built with WinUI 3 and has over 100,000 monthly active users. I optimized SQL queries, wrote unit and integration tests, and investigated performance issues and crashes.',
            'For Samsung’s internal network device testing tool, I built Windows interfaces with C#, .NET, UWP and WinUI 2, wrote unit tests and fixed bugs. I also helped the team review potential issues flagged by AI-assisted code analysis.',
            'For Samsung notebook projects, I documented and provided technical support during early work on embedded controllers, Windows drivers in C++ and UEFI firmware.',
          ],
        },
      ],
    },
    education: {
      heading: 'Education',
      entries: [
        {
          organization: 'unicamp',
          role: 'Computer Engineering, Computer Systems track (in progress)',
          details: [
            'Expected graduation in August 2027. My coursework includes operating systems, distributed systems, parallel computing and machine learning.',
            'Earned the Certificate of Studies in Software Engineering from Unicamp’s Institute of Computing.',
          ],
        },
      ],
    },
    projects: {
      heading: 'Projects',
      prefix: 'I’ve built backend APIs with Django and Spring Boot. I’m building ',
      linkLabel: 'Shamu',
      linkUrl: 'https://github.com/DuduRPP/shamu',
      suffix: ', a GitHub template for planning features, approving designs and reviewing pull requests with Orca and coding agents.',
    },
    skills: {
      heading: 'Skills',
      body: 'C#, C++, WinUI, .NET, SQL, unit and integration testing. Python, Java, Django, Spring Boot, Docker and Git.',
    },
  },
  ja: {
    title: `${displayName} | 経歴`,
    description: `${displayName}はブラジルを拠点とするソフトウェアエンジニアです。1年を超える実務経験があり、SiDiでソフトウェア開発インターンとして働いています。`,
    currentLanguage: '現在の言語',
    darkMode: 'ダークモード',
    certifications: '認定資格',
    issuerInformation: '発行元の情報',
    language: '言語',
    appearance: '表示テーマ',
    light: 'ライト',
    dark: 'ダーク',
    pauseAvatar: 'アバターのアニメーションを一時停止',
    playAvatar: 'アバターのアニメーションを再生',
    introduction: {
      heading: '自己紹介',
      subtitle: 'ブラジルを拠点とするソフトウェアエンジニア 🇧🇷',
      body: 'ソフトウェア開発の実務経験は1年を超えています。SiDiでは、Windows向けのデータ同期機能を開発し、パフォーマンス上の問題を調査しています。バックエンド開発と高性能な分散システムに関心があり、AIアプリケーションの評価を含むAIエンジニアリングも学んでいます。',
    },
    links: 'リンク',
    organizations: {
      sidi: 'SiDi',
      unicamp: 'カンピーナス州立大学（Unicamp）',
    },
    experience: {
      heading: '職務経験',
      entries: [
        {
          organization: 'sidi',
          role: 'ソフトウェア開発インターン',
          details: [
            'Samsung向けに、同社のクラウドを介してWindows PCとモバイル端末の間でデータを同期する機能を開発しています。このChromiumベースのWindowsアプリはC++とWinUI 3を使ったC#プラグインで構成され、月間アクティブユーザー数は10万人を超えています。SQLクエリの最適化、単体テストと結合テストの作成、パフォーマンス上の問題やクラッシュの調査を行いました。',
            'Samsungの社内向けネットワーク機器テストツールで、C#、.NET、UWP、WinUI 2を使ってWindows向けの画面を実装し、単体テストの作成と不具合の修正を行いました。また、AIを用いたコード分析で見つかった潜在的な問題をチームで検討しました。',
            'SamsungのノートPC向けプロジェクトでは、組み込みコントローラー、C++で実装されたWindowsドライバー、UEFIファームウェアの開発初期に、技術資料の作成と技術支援を担当しました。',
          ],
        },
      ],
    },
    education: {
      heading: '学歴',
      entries: [
        {
          organization: 'unicamp',
          role: 'コンピュータ工学専攻（コンピュータシステムコース、在学中）',
          details: [
            '2027年8月卒業予定です。オペレーティングシステム、分散システム、並列計算、機械学習を学びました。',
            '同大学のコンピューティング研究所が発行するソフトウェア工学の履修証明書（Certificado de Estudos）を取得しました。',
          ],
        },
      ],
    },
    projects: {
      heading: 'プロジェクト',
      prefix: 'DjangoとSpring BootでバックエンドAPIを開発しました。現在は、Orcaとコーディングエージェントを使って機能の計画、設計の承認、プルリクエストのレビューを進めるためのGitHubテンプレート「',
      linkLabel: 'Shamu',
      linkUrl: 'https://github.com/DuduRPP/shamu',
      suffix: '」を開発しています。',
    },
    skills: {
      heading: 'スキル',
      body: 'C#、C++、WinUI、.NET、SQL、単体・結合テスト。Python、Java、Django、Spring Boot、Docker、Git。',
    },
  },
  'pt-BR': {
    title: `${displayName} | Currículo`,
    description: `${displayName} é engenheiro de software, mora no Brasil, tem mais de um ano de experiência e atua como estagiário de desenvolvimento de software no SiDi.`,
    currentLanguage: 'Idioma atual',
    darkMode: 'Modo escuro',
    certifications: 'Certificações',
    issuerInformation: 'Informações do emissor',
    language: 'Idioma',
    appearance: 'Aparência',
    light: 'Claro',
    dark: 'Escuro',
    pauseAvatar: 'Pausar animação do avatar',
    playAvatar: 'Reproduzir animação do avatar',
    introduction: {
      heading: 'Apresentação',
      subtitle: 'Engenheiro de software, com base no Brasil 🇧🇷',
      body: 'Tenho mais de um ano de experiência em desenvolvimento de software. No SiDi, desenvolvo recursos de sincronização de dados para Windows e investigo problemas de desempenho. Meu foco é engenharia de back-end e sistemas distribuídos de alto desempenho. Também estudo engenharia de IA, incluindo a avaliação de aplicações.',
    },
    links: 'Links',
    organizations: {
      sidi: 'SiDi',
      unicamp: 'Universidade Estadual de Campinas (Unicamp)',
    },
    experience: {
      heading: 'Experiência profissional',
      entries: [
        {
          organization: 'sidi',
          role: 'Estagiário de desenvolvimento de software',
          details: [
            'Para a Samsung, desenvolvo recursos que sincronizam dados entre computadores com Windows e dispositivos móveis pela nuvem da Samsung. O aplicativo para Windows é baseado em Chromium, usa C++ e um plug-in em C# com WinUI 3 e tem mais de 100 mil usuários ativos por mês. Otimizei consultas SQL, escrevi testes unitários e de integração e investiguei problemas de desempenho e falhas que encerravam o aplicativo.',
            'Na ferramenta interna da Samsung para testes de dispositivos de rede, implementei interfaces para Windows com C#, .NET, UWP e WinUI 2, escrevi testes unitários e corrigi bugs. Também ajudei a equipe a avaliar possíveis problemas apontados por uma análise de código com auxílio de IA.',
            'Nos projetos de notebooks da Samsung, elaborei documentação e dei suporte técnico nas etapas iniciais do trabalho com controladores embarcados, drivers para Windows em C++ e firmware UEFI.',
          ],
        },
      ],
    },
    education: {
      heading: 'Formação acadêmica',
      entries: [
        {
          organization: 'unicamp',
          role: 'Engenharia de Computação, modalidade Sistemas de Computação (em andamento)',
          details: [
            'Previsão de conclusão em agosto de 2027. Minha formação inclui sistemas operacionais, sistemas distribuídos, computação paralela e aprendizado de máquina.',
            'Obtive o Certificado de Estudos em Engenharia de Software pelo Instituto de Computação da Unicamp.',
          ],
        },
      ],
    },
    projects: {
      heading: 'Projetos',
      prefix: 'Desenvolvi APIs de back-end com Django e Spring Boot. Desenvolvo o ',
      linkLabel: 'Shamu',
      linkUrl: 'https://github.com/DuduRPP/shamu',
      suffix: ', um modelo de repositório no GitHub para planejar funcionalidades, aprovar projetos de arquitetura e revisar pull requests com o Orca e agentes de programação.',
    },
    skills: {
      heading: 'Competências',
      body: 'C#, C++, WinUI, .NET, SQL, testes unitários e de integração. Python, Java, Django, Spring Boot, Docker e Git.',
    },
  },
};
