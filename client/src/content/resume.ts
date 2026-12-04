type Section = { heading: string; body: string };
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
  introduction: Section;
  socials: string;
  sections: [Section, Section, Section, Section];
};

export const alias = 'DuduRPP';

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

export const resumeContent: Record<Locale, Resume> = {
  en: {
    title: 'DuduRPP | Résumé',
    description: 'DuduRPP’s résumé, with education in computer engineering, software development experience, backend projects, skills, and AWS certifications.',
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
      body: 'I study computer engineering and work as a software development intern. My interests include backend development, systems programming, and distributed systems.',
    },
    socials: 'Socials',
    sections: [
      {
        heading: 'Education',
        body: 'University of Campinas (Unicamp). Undergraduate studies in Computer Engineering, Computer Systems track. Certificate of Studies in Software Engineering. Coursework in algorithms and data structures, operating systems, computer networks, and distributed systems.',
      },
      {
        heading: 'Professional Experience',
        body: 'Software Development Intern · SiDi. Contributed to data synchronization for Windows applications in C# and C++. Wrote unit and integration tests, optimized SQL queries, and investigated performance issues and crashes.',
      },
      {
        heading: 'Projects',
        body: 'Backend APIs and services. Built APIs and backend services with Django and Spring Boot.',
      },
      {
        heading: 'Skills',
        body: 'C#, C++, Python, Java, .NET, Django, Spring Boot, SQL and NoSQL databases, Docker, AWS, Git, unit and integration testing.',
      },
    ],
  },
  ja: {
    title: 'DuduRPP | 経歴',
    description: 'DuduRPPの経歴。コンピュータ工学の学歴、ソフトウェア開発の経験、バックエンドのプロジェクト、スキル、AWS認定資格を掲載しています。',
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
      body: '大学でコンピュータ工学を学びながら、ソフトウェア開発インターンとして働いています。バックエンド開発、システムプログラミング、分散システムに関心があります。',
    },
    socials: 'SNS',
    sections: [
      {
        heading: '学歴',
        body: 'カンピーナス州立大学（Unicamp）。コンピュータ工学専攻（コンピュータシステムコース）に在学中。ソフトウェア工学の履修証明書を取得。主な履修分野は、アルゴリズムとデータ構造、オペレーティングシステム、コンピュータネットワーク、分散システムです。',
      },
      {
        heading: '職務経験',
        body: 'ソフトウェア開発インターン（SiDi）。C#とC++を用いたWindowsアプリケーションのデータ同期機能の開発に携わりました。単体テストと結合テストの作成、SQLクエリの最適化、性能上の問題やクラッシュの調査を担当しました。',
      },
      {
        heading: 'プロジェクト',
        body: 'バックエンドAPIとサービス。DjangoとSpring Bootを用いて、APIとバックエンドサービスを開発しました。',
      },
      {
        heading: 'スキル',
        body: 'C#、C++、Python、Java、.NET、Django、Spring Boot、SQL・NoSQLデータベース、Docker、AWS、Git、単体テスト・結合テスト。',
      },
    ],
  },
  'pt-BR': {
    title: 'DuduRPP | Currículo',
    description: 'Currículo de DuduRPP com formação em engenharia de computação, experiência em desenvolvimento de software, projetos back-end, competências e certificações AWS.',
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
      body: 'Estudo Engenharia de Computação e trabalho como estagiário de desenvolvimento de software. Tenho interesse em desenvolvimento back-end, programação de sistemas e sistemas distribuídos.',
    },
    socials: 'Redes sociais',
    sections: [
      {
        heading: 'Formação acadêmica',
        body: 'Universidade Estadual de Campinas (Unicamp). Graduação em andamento em Engenharia de Computação, modalidade Sistemas de Computação. Certificado de Estudos em Engenharia de Software. Disciplinas cursadas em algoritmos e estruturas de dados, sistemas operacionais, redes de computadores e sistemas distribuídos.',
      },
      {
        heading: 'Experiência profissional',
        body: 'Estágio em desenvolvimento de software no SiDi. Contribuí para a sincronização de dados de aplicativos Windows em C# e C++. Escrevi testes unitários e de integração, otimizei consultas SQL e investiguei problemas de desempenho e encerramentos inesperados.',
      },
      {
        heading: 'Projetos',
        body: 'APIs e serviços back-end. Desenvolvi APIs e serviços back-end com Django e Spring Boot.',
      },
      {
        heading: 'Competências',
        body: 'C#, C++, Python, Java, .NET, Django, Spring Boot, bancos de dados SQL e NoSQL, Docker, AWS, Git, testes unitários e de integração.',
      },
    ],
  },
};
