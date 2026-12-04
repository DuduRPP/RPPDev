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
  introduction: { heading: string; body: string };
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
    description: `Résumé of ${displayName}, a software development intern at SiDi and a Computer Engineering undergraduate at Unicamp.`,
    currentLanguage: 'Current language',
    darkMode: 'Dark mode',
    certifications: 'Certifications',
    issuerInformation: 'Issuer information',
    language: 'Language',
    appearance: 'Appearance',
    light: 'Light',
    dark: 'Dark',
    introduction: {
      heading: 'Introduction',
      body: 'I develop data synchronization features for Windows at SiDi, working on a Chromium-based application in C++ and a WinUI 3 plugin in C#.',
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
            'Built features that sync data between Windows applications and other desktop and mobile devices. Optimized SQL queries, wrote unit and integration tests, and investigated performance issues and crashes.',
            'Built interfaces and wrote unit tests for an internal Windows tool that tests network devices, using C#, .NET and WinUI 2.',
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
            'Earned the Certificate of Studies in Software Engineering from Unicamp’s Institute of Computing.',
          ],
        },
      ],
    },
    projects: {
      heading: 'Projects',
      prefix: 'I’m building ',
      linkLabel: 'Shamu',
      linkUrl: 'https://github.com/DuduRPP/shamu',
      suffix: ', a GitHub template for planning features, approving designs and reviewing pull requests with Orca and coding agents. I’ve also built backend APIs with Django and Spring Boot.',
    },
    skills: {
      heading: 'Skills',
      body: 'C#, C++, WinUI, .NET, SQL, unit and integration testing. Python, Java, Django, Spring Boot, Docker and Git.',
    },
  },
  ja: {
    title: `${displayName} | 経歴`,
    description: `${displayName}の経歴。SiDiでソフトウェア開発インターンとして勤務し、カンピーナス州立大学でコンピュータ工学を専攻しています。`,
    currentLanguage: '現在の言語',
    darkMode: 'ダークモード',
    certifications: '認定資格',
    issuerInformation: '発行元の情報',
    language: '言語',
    appearance: '表示テーマ',
    light: 'ライト',
    dark: 'ダーク',
    introduction: {
      heading: '自己紹介',
      body: 'SiDiでWindows向けのデータ同期機能を開発しています。C++で実装されたChromiumベースのアプリと、C#とWinUI 3を使ったプラグインを担当しています。',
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
            'Windowsアプリと他のPCやモバイル端末との間でデータを同期する機能を開発しました。SQLクエリの最適化、単体・結合テストの作成、性能上の問題やクラッシュの調査も行いました。',
            'ネットワーク機器をテストする社内向けWindowsツールで、C#、.NET、WinUI 2を使って画面を実装し、単体テストを作成しました。',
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
            '同大学のコンピューティング研究所が発行するソフトウェア工学の履修証明書（Certificado de Estudos）を取得しました。',
          ],
        },
      ],
    },
    projects: {
      heading: 'プロジェクト',
      prefix: 'Orcaとコーディングエージェントを使って機能の計画、設計の承認、プルリクエストのレビューを進めるためのGitHubテンプレート「',
      linkLabel: 'Shamu',
      linkUrl: 'https://github.com/DuduRPP/shamu',
      suffix: '」を開発しています。DjangoとSpring BootでバックエンドAPIも開発しました。',
    },
    skills: {
      heading: 'スキル',
      body: 'C#、C++、WinUI、.NET、SQL、単体・結合テスト。Python、Java、Django、Spring Boot、Docker、Git。',
    },
  },
  'pt-BR': {
    title: `${displayName} | Currículo`,
    description: `Currículo de ${displayName}, estagiário de desenvolvimento de software no SiDi e graduando em Engenharia de Computação na Unicamp.`,
    currentLanguage: 'Idioma atual',
    darkMode: 'Modo escuro',
    certifications: 'Certificações',
    issuerInformation: 'Informações do emissor',
    language: 'Idioma',
    appearance: 'Aparência',
    light: 'Claro',
    dark: 'Escuro',
    introduction: {
      heading: 'Apresentação',
      body: 'Desenvolvo recursos de sincronização de dados para Windows no SiDi. Trabalho com um aplicativo baseado em Chromium, em C++, e com um plug-in em C# que usa WinUI 3.',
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
            'Desenvolvi recursos que sincronizam dados entre aplicativos Windows e outros computadores e dispositivos móveis. Otimizei consultas SQL, escrevi testes unitários e de integração e investiguei problemas de desempenho e falhas que encerravam o aplicativo.',
            'Desenvolvi interfaces e escrevi testes unitários para uma ferramenta interna de teste de dispositivos de rede no Windows, usando C#, .NET e WinUI 2.',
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
            'Obtive o Certificado de Estudos em Engenharia de Software pelo Instituto de Computação da Unicamp.',
          ],
        },
      ],
    },
    projects: {
      heading: 'Projetos',
      prefix: 'Desenvolvo o ',
      linkLabel: 'Shamu',
      linkUrl: 'https://github.com/DuduRPP/shamu',
      suffix: ', um template do GitHub para planejar funcionalidades, aprovar propostas de arquitetura e revisar pull requests com o Orca e agentes de programação. Também desenvolvi APIs back-end com Django e Spring Boot.',
    },
    skills: {
      heading: 'Competências',
      body: 'C#, C++, WinUI, .NET, SQL, testes unitários e de integração. Python, Java, Django, Spring Boot, Docker e Git.',
    },
  },
};
