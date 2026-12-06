import type { Locale, OrganizationId } from './site-config';
import type { YearMonth } from '../lib/tenure';

export type InlineTone = 'plain' | 'strong' | 'accent';

export interface TextSpan {
  text: string;
  tone?: InlineTone;
}

export interface ExperienceSubProject {
  index: string;
  codeLabel: string;
  title: string;
  metric: string;
  metricAccent?: boolean;
  bullets: readonly string[];
  stackLine: string;
  barTone: 'accent' | 'strong' | 'default';
}

export interface SkillItem {
  label: string;
  icon?: string;
  darkIcon?: string;
  darkPlate?: boolean;
  lucideIcon?: 'network' | 'layers' | 'check-square';
}

export interface SkillGroup {
  id: string;
  heading: string;
  items: readonly SkillItem[];
}

export interface CertificationItem {
  id: string;
  name: string;
  code: string;
  url: string;
  image: string;
}

export type FlagId = 'br' | 'gb' | 'jp' | 'es' | 'kr';

export interface LanguageProficiency {
  flag: FlagId;
  name: string;
  level: string;
  accent?: boolean;
}

export interface ProjectGalleryItem {
  id: string;
  label: string;
  caption: string;
  kind: 'diagram' | 'screenshot';
  /** Provide a local image path under public/images/ when kind === 'screenshot'. */
  imageSrc?: string;
  imageAlt?: string;
  width?: number;
  height?: number;
  diagramKey?: 'shamu' | 'rppdev' | 'django-api' | 'spring-boot-api';
  themePreview?: 'light' | 'dark';
}

export interface ProjectLinks {
  repo?: string;
  website?: string;
  googlePlay?: string;
  appStore?: string;
  docs?: string;
}

export interface ProjectItem {
  id: 'shamu' | 'rppdev' | 'django-api' | 'spring-boot-api';
  figureLabel: string;
  badgeLabel: string;
  badgeVariant: 'accent' | 'dashed' | 'muted';
  title: string;
  summary: string;
  techLine: string;
  tags: readonly { label: string; dashed?: boolean }[];
  actionLabel: string;
  isPlaceholder?: boolean;
  placeholderIcon?: { light: string; dark?: string };
  diagramCaption: string;
  overview: string;
  problem: string;
  architecture: string;
  highlights: readonly string[];
  gallery: readonly ProjectGalleryItem[];
  links: ProjectLinks;
}

export interface MapLegendItem {
  id: 'campinas' | 'europe' | 'japan';
  label: string;
  detail: string;
  mapLabel: string;
  isBase?: boolean;
  lat: number;
  lng: number;
  labelPlacement: 'top' | 'bottom';
  labelWidth: number;
}

export interface PortfolioLocaleContent {
  meta: {
    homeTitle: string;
    homeDescription: string;
    resumeTitle: string;
    resumeDescription: string;
    blogTitle: string;
    blogDescription: string;
  };
  nav: {
    skipToContent: string;
    about: string;
    projects: string;
    contact: string;
    blog: string;
    blogSoon: string;
    languageLabel: string;
    currentLanguage: string;
    darkMode: string;
    lightMode: string;
    themeButtonLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  dock: {
    ariaLabel: string;
    github: string;
    linkedin: string;
    email: string;
    resume: string;
    resumeShort: string;
    blog: string;
  };
  hero: {
    greeting: string;
    showKatakana: boolean;
    visitsLabel: string;
    rolePairs: readonly { primary: string; secondary: string }[];
    taglineBefore: string;
    taglineHighlight: string;
    taglineMiddle: string;
    taglineBold: string;
    taglineAfter: string;
    credentials: readonly [
      { id: 'aws'; label: string },
      { id: 'jlpt'; label: string },
    ];
    regionsNote: string;
    resumeCta: string;
    githubCta: string;
    linkedinCta: string;
    emailAria: string;
    scrollCue: string;
    portrait: {
      photoBadge: string;
      avatarBadge: string;
      placeholderTitle: string;
      placeholderHint: string;
      photoAlt: string;
      avatarAlt: string;
      flipToAvatar: string;
      flipToAvatarMobile: string;
      flipToPhoto: string;
      flipBarHint: string;
      avatarFooterLabel: string;
      pauseLabel: string;
      playLabel: string;
      pauseShort: string;
      playShort: string;
    };
  };
  about: {
    heading: string;
    kanji: string;
    sectionNumber: string;
    paragraphs: readonly (readonly TextSpan[])[];
    tabsAriaLabel: string;
    experienceTab: string;
    educationTab: string;
    experience: {
      organizationId: OrganizationId;
      organizationName: string;
      role: string;
      internBadge: string;
      contextLine: string;
      startDate: YearMonth;
      dateRangePrefix: string;
      location: string;
      award: string;
      toolsChip: string;
      projects: readonly ExperienceSubProject[];
    };
    education: {
      organizationId: OrganizationId;
      institution: string;
      period: string;
      location: string;
      degreeLine: string;
      unitsLine: string;
      highlights: readonly string[];
      courseworkLabel: string;
      coursework: readonly string[];
    };
    skillsHeading: string;
    skillsSubtitle: string;
    skillGroups: readonly SkillGroup[];
    certificationsHeading: string;
    certificationVerifyPrefix: string;
    languagesHeading: string;
    languages: readonly LanguageProficiency[];
  };
  projects: {
    heading: string;
    kanji: string;
    sectionNumber: string;
    helperNote: string;
    liveSiteLabel: string;
    githubLabel: string;
    items: readonly ProjectItem[];
    modal: {
      eyebrow: string;
      placeholderEyebrow: string;
      escHint: string;
      closeLabel: string;
      architectureTab: string;
      screenshotsTabPrefix: string;
      overviewHeading: string;
      architectureHeading: string;
      highlightsHeading: string;
      liveWebsiteCta: string;
      githubRepoCta: string;
      googlePlayCta: string;
      appStoreCta: string;
      docsCta: string;
      placeholderNote: string;
      noScreenshotsHint: string;
    };
    github: {
      heading: string;
      kanji: string;
      contributionsSuffix: string;
      contributionsShortSuffix: string;
      viewAllCta: string;
      viewAllMobileCta: string;
      snapshotNote: string;
      legendLess: string;
      legendMore: string;
      heatmapAriaLabel: string;
      terminalTitle: string;
    };
  };
  contact: {
    heading: string;
    kanji: string;
    sectionNumber: string;
    lead: readonly TextSpan[];
    copyEmail: string;
    copiedEmail: string;
    copyFailedHint: string;
    sendEmail: string;
    map: {
      heading: string;
      eyebrow: string;
      targetDate: string;
      metaRight: string;
      ariaLabel: string;
      locations: readonly MapLegendItem[];
    };
  };
  footer: {
    location: string;
    resume: string;
    blogSoon: string;
    backToTop: string;
  };
  resumeModal: {
    eyebrow: string;
    closeLabel: string;
    downloadPdf: string;
    printSavePdf: string;
    fullPageLink: string;
    noPdfNote: string;
  };
  resumeSheet: {
    backToPortfolio: string;
    subtitle: string;
    locationHeader: string;
    passportHeader: string;
    summaryHeading: string;
    summary: string;
    experienceHeading: string;
    experienceRoleLine: string;
    experienceClientSuffix: string;
    experienceMetaLine: string;
    experienceBullets: readonly { lead: string; body: string }[];
    educationHeading: string;
    educationDegreeLine: string;
    educationBullets: readonly string[];
    projectsHeading: string;
    projectsRows: readonly {
      name: string;
      urls: readonly string[];
      description: string;
    }[];
    skillsHeading: string;
    skillsRows: readonly { label: string; value: string }[];
    certificationsLanguagesHeading: string;
    certificationsLabel: string;
    certificationsValue: string;
    languagesLabel: string;
    languagesValue: string;
  };
  blog: {
    eyebrow: string;
    kanji: string;
    heading: string;
    body: string;
    plannedLabel: string;
    plannedTopics: readonly string[];
    backToPortfolio: string;
    viewResume: string;
  };
}

export const certifications: readonly CertificationItem[] = [
  {
    id: 'clf-c02',
    name: 'AWS Certified Cloud Practitioner',
    code: 'CLF-C02',
    url: 'https://www.credly.com/org/amazon-web-services/badge/aws-certified-cloud-practitioner',
    image: '/images/aws-certified-cloud-practitioner.png',
  },
  {
    id: 'aif-c01',
    name: 'AWS Certified AI Practitioner',
    code: 'AIF-C01',
    url: 'https://www.credly.com/org/amazon-web-services/badge/aws-certified-ai-practitioner',
    image: '/images/aws-certified-ai-practitioner.png',
  },
] as const;

export const marqueeTechIcons: readonly {
  name: string;
  icon: string;
  darkIcon?: string;
  darkPlate?: boolean;
}[] = [
  { name: 'C#', icon: '/images/tech/csharp.svg' },
  { name: 'C++', icon: '/images/tech/cplusplus.svg' },
  { name: '.NET', icon: '/images/tech/dotnet.svg', darkPlate: true },
  { name: 'Python', icon: '/images/tech/python.svg' },
  { name: 'Java', icon: '/images/tech/java.svg', darkPlate: true },
  { name: 'Django', icon: '/images/tech/django.svg', darkIcon: '/images/tech/django-dark.svg' },
  { name: 'Spring Boot', icon: '/images/tech/spring.svg' },
  { name: 'PostgreSQL', icon: '/images/tech/postgresql.svg' },
  { name: 'MongoDB', icon: '/images/tech/mongodb.svg' },
  { name: 'AWS', icon: '/images/tech/aws.svg', darkIcon: '/images/tech/aws-dark.svg' },
  { name: 'Docker', icon: '/images/tech/docker.svg' },
  { name: 'Astro', icon: '/images/tech/astro.svg', darkIcon: '/images/tech/astro-dark.svg' },
  { name: 'React', icon: '/images/tech/react.svg' },
  { name: 'TypeScript', icon: '/images/tech/typescript.svg' },
  { name: 'Tailwind CSS', icon: '/images/tech/tailwindcss.svg' },
  { name: 'Playwright', icon: '/images/tech/playwright.svg' },
  { name: 'Git', icon: '/images/tech/git.svg' },
  { name: 'Claude', icon: '/images/tech/claude.svg', darkIcon: '/images/tech/claude-dark.svg' },
  { name: 'Gemini', icon: '/images/tech/googlegemini.svg' },
  { name: 'MCP', icon: '/images/tech/modelcontextprotocol.svg', darkIcon: '/images/tech/mcp-dark.svg' },
  { name: 'Rust', icon: '/images/tech/rust.svg' },
] as const;

const sharedSystemsSkills: readonly SkillItem[] = [
  { label: 'C#', icon: '/images/tech/csharp.svg' },
  { label: '.NET', icon: '/images/tech/dotnet.svg', darkPlate: true },
  { label: 'C++', icon: '/images/tech/cplusplus.svg' },
  { label: 'SQL / PostgreSQL', icon: '/images/tech/postgresql.svg' },
  { label: 'WinUI 3', icon: '/images/tech/windows.svg' },
  { label: 'Git', icon: '/images/tech/git.svg' },
  { label: 'Perforce', icon: '/images/tech/perforce.svg' },
  { label: 'Jenkins', icon: '/images/tech/jenkins.svg' },
  { label: 'GitHub Actions', icon: '/images/tech/githubactions.svg', darkPlate: true },
];

const sharedBackendSkills: readonly SkillItem[] = [
  { label: 'Python', icon: '/images/tech/python.svg' },
  { label: 'Java', icon: '/images/tech/java.svg', darkPlate: true },
  { label: 'Django', icon: '/images/tech/django.svg', darkIcon: '/images/tech/django-dark.svg' },
  { label: 'Spring Boot', icon: '/images/tech/spring.svg' },
  { label: 'MongoDB', icon: '/images/tech/mongodb.svg' },
  { label: 'AWS', icon: '/images/tech/aws.svg', darkIcon: '/images/tech/aws-dark.svg' },
  { label: 'Docker', icon: '/images/tech/docker.svg' },
  { label: 'TypeScript', icon: '/images/tech/typescript.svg' },
  { label: 'Astro', icon: '/images/tech/astro.svg', darkIcon: '/images/tech/astro-dark.svg' },
  { label: 'React', icon: '/images/tech/react.svg' },
  { label: 'Tailwind CSS', icon: '/images/tech/tailwindcss.svg' },
  { label: 'Playwright', icon: '/images/tech/playwright.svg' },
];

const enAiSkills: readonly SkillItem[] = [
  { label: 'Claude Code', icon: '/images/tech/claude.svg', darkIcon: '/images/tech/claude-dark.svg' },
  { label: 'Codex / LLM APIs', icon: '/images/tech/openai.svg', darkPlate: true },
  { label: 'Gemini', icon: '/images/tech/googlegemini.svg' },
  { label: 'MCP', icon: '/images/tech/modelcontextprotocol.svg', darkIcon: '/images/tech/mcp-dark.svg' },
  { label: 'Multi-Agent Orchestration', lucideIcon: 'network' },
  { label: 'RAG & Embeddings', lucideIcon: 'layers' },
  { label: 'Evals & MLOps', lucideIcon: 'check-square' },
];

const jaAiSkills: readonly SkillItem[] = [
  { label: 'Claude Code', icon: '/images/tech/claude.svg', darkIcon: '/images/tech/claude-dark.svg' },
  { label: 'Codex / LLM APIs', icon: '/images/tech/openai.svg', darkPlate: true },
  { label: 'Gemini', icon: '/images/tech/googlegemini.svg' },
  { label: 'MCP', icon: '/images/tech/modelcontextprotocol.svg', darkIcon: '/images/tech/mcp-dark.svg' },
  { label: 'マルチエージェント協調', lucideIcon: 'network' },
  { label: 'RAG・埋め込み', lucideIcon: 'layers' },
  { label: '評価（Evals）・MLOps', lucideIcon: 'check-square' },
];

const ptAiSkills: readonly SkillItem[] = [
  { label: 'Claude Code', icon: '/images/tech/claude.svg', darkIcon: '/images/tech/claude-dark.svg' },
  { label: 'Codex / APIs de LLM', icon: '/images/tech/openai.svg', darkPlate: true },
  { label: 'Gemini', icon: '/images/tech/googlegemini.svg' },
  { label: 'MCP', icon: '/images/tech/modelcontextprotocol.svg', darkIcon: '/images/tech/mcp-dark.svg' },
  { label: 'Orquestração Multiagentes', lucideIcon: 'network' },
  { label: 'RAG & Embeddings', lucideIcon: 'layers' },
  { label: 'Evals & MLOps', lucideIcon: 'check-square' },
];

export const portfolioContent: Record<Locale, PortfolioLocaleContent> = {
  en: {
    meta: {
      homeTitle: 'Eduardo Rambauske | Software & AI Engineer',
      homeDescription:
        'Eduardo Rambauske is a Software & AI Engineer based in Campinas, Brazil, with 1+ year of experience building Windows, backend, and AI-driven developer systems.',
      resumeTitle: 'Eduardo Rambauske | Resume',
      resumeDescription:
        'Printable one-page Resume for Eduardo Rambauske — Software & AI Engineer focused on backend, systems, and AI workflows.',
      blogTitle: 'Eduardo Rambauske | Blog',
      blogDescription:
        'Upcoming engineering notes on backend systems, Windows sync engineering, and multi-agent AI workflows.',
    },
    nav: {
      skipToContent: 'Skip to content',
      about: 'About',
      projects: 'Projects',
      contact: 'Contact',
      blog: 'Blog',
      blogSoon: 'Soon',
      languageLabel: 'Language',
      currentLanguage: 'Current',
      darkMode: 'Dark mode',
      lightMode: 'Light mode',
      themeButtonLabel: 'Theme',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    dock: {
      ariaLabel: 'Quick links',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'Email',
      resume: 'Resume',
      resumeShort: 'CV',
      blog: 'Blog (soon)',
    },
    hero: {
      greeting: "Hi, I'm",
      showKatakana: false,
      visitsLabel: 'Visits',
      rolePairs: [
        { primary: 'Software & AI Engineer', secondary: 'Backend & Systems' },
        { primary: 'Backend & Systems', secondary: 'C++ / C# & Distributed' },
        { primary: 'Multi-Agent Workflows', secondary: 'AI Engineering' },
      ],
      taglineBefore: 'Contributing to a production app for ',
      taglineHighlight: '>100,000 MAU',
      taglineMiddle: ', scalable backend systems, and ',
      taglineBold: 'AI-driven workflows',
      taglineAfter: '.',
      credentials: [
        { id: 'aws', label: '2x AWS Certified' },
        { id: 'jlpt', label: 'JLPT N1' },
      ],
      regionsNote: 'Brazil · Japan · Europe',
      resumeCta: 'Resume',
      githubCta: 'GitHub',
      linkedinCta: 'LinkedIn',
      emailAria: 'Email Eduardo Rambauske',
      scrollCue: 'Scroll to explore',
      portrait: {
        photoBadge: '4:5 · PHOTO',
        avatarBadge: 'AVATAR · GIF',
        placeholderTitle: 'Portrait photo',
        placeholderHint: 'Tap or swipe to flip',
        photoAlt: 'Portrait of Eduardo Rambauske',
        avatarAlt: 'Illustrated coding avatar of Eduardo Rambauske at a laptop',
        flipToAvatar: 'Avatar GIF',
        flipToAvatarMobile: 'Flip to Avatar GIF',
        flipToPhoto: 'Photo',
        flipBarHint: 'Click or swipe',
        avatarFooterLabel: 'Coding avatar',
        pauseLabel: 'Pause avatar animation',
        playLabel: 'Play avatar animation',
        pauseShort: 'Pause',
        playShort: 'Play',
      },
    },
    about: {
      heading: 'About',
      kanji: '経歴',
      sectionNumber: '01',
      paragraphs: [
        [
          { text: 'Passionate about technology, programming, and building reliable software that genuinely serves users. With ' },
          { text: '1+ year of engineering experience', tone: 'strong' },
          { text: ', I focus on ' },
          { text: 'backend & systems architecture', tone: 'strong' },
          { text: ', ' },
          { text: 'AI-driven development', tone: 'accent' },
          { text: ', and ' },
          { text: 'multi-agent orchestration', tone: 'strong' },
          { text: ' — turning complex requirements into well-tested products.' },
        ],
        [
          { text: 'Currently shipping features for a ' },
          { text: '>100,000 MAU', tone: 'accent' },
          { text: ' Windows app at ' },
          { text: 'SiDi', tone: 'strong' },
          { text: ' (Samsung client), completing Computer Engineering at ' },
          { text: 'Unicamp', tone: 'strong' },
          { text: ' (#3 Latin America), and building daily with ' },
          { text: 'Claude Code, Codex, and Gemini', tone: 'strong' },
          { text: '. Collaborating in English across South Korea, Vietnam, and India — open to roles starting ' },
          { text: 'Aug 2027', tone: 'strong' },
          { text: ' in Brazil, Japan, or Europe (European passport).' },
        ],
      ],
      tabsAriaLabel: 'Experience and education',
      experienceTab: 'Experience',
      educationTab: 'Education',
      experience: {
        organizationId: 'sidi',
        organizationName: 'SiDi',
        role: 'Software Engineer (C++ / C#)',
        internBadge: 'Intern',
        contextLine: 'SiDi · Samsung client · 10+ person agile Kanban teams',
        startDate: { year: 2025, month: 10 },
        dateRangePrefix: 'Oct 2025 - Present',
        location: 'Campinas, SP (on-site)',
        award: 'H1 2026 Manager-Selected Award · High Performance',
        toolsChip: 'Jira · Confluence · Claude Code & internal Samsung/SiDi AI tools',
        projects: [
          {
            index: '01',
            codeLabel: 'CORE APP',
            title: 'Windows Application & Cloud Data Synchronization',
            metric: '>100,000 MAU',
            metricAccent: true,
            barTone: 'accent',
            bullets: [
              'Contribute to a singular Chromium-based Windows application (C++) and C# / WinUI 3 plugin with Windows SDK integrations, syncing data across desktops and mobile devices via Samsung’s cloud.',
              'Deliver features, SQL query optimizations, unit/mock/integration tests, performance & crash investigations, VOC fixes, and documentation in a 30+ person Brazil team partnering with South Korea, Vietnam, and India.',
            ],
            stackLine: 'C++ · C# · WinUI 3 · Chromium · SQL · Cloud Sync · Tests · Git',
          },
          {
            index: '02',
            codeLabel: 'TOOLING',
            title: 'Internal Network Testing Tool',
            metric: '10+ potential issues',
            barTone: 'strong',
            bullets: [
              'Built interfaces to design specs, unit tests, bug fixes, and UML class & sequence diagrams for an internal Windows tool testing network devices on mobile Windows hardware (driver & 3rd-party app integrations).',
              'Participated in an AI-assisted code analysis initiative flagging 10+ potential security and best-practice issues, classified by severity into Jira tasks and analyzed alongside the engineering team.',
            ],
            stackLine: 'C# · .NET · UWP · WinUI 2 · UML · Perforce · Jenkins · Jira',
          },
          {
            index: '03',
            codeLabel: 'FIRMWARE & DRIVERS',
            title: 'Notebook EC, Drivers & UEFI Firmware',
            metric: 'Samsung Korea · English',
            barTone: 'default',
            bullets: [
              'Early-stage UML documentation and technical support across two notebook initiatives (Zephyr RTOS, I2C, UEFI, ACPI, EDK2, JTAG, PuTTY, WinDbg), plus a GitHub Actions build-script adjustment automating an EC software build.',
            ],
            stackLine: 'C++ · UEFI · Zephyr RTOS · Perforce · QuickBuild · GitHub Actions',
          },
        ],
      },
      education: {
        organizationId: 'unicamp',
        institution: 'University of Campinas (Unicamp)',
        period: '2021 - Expected Aug 2027',
        location: 'Campinas, SP',
        degreeLine: 'Computer Engineering · Computer Systems track (enrolled)',
        unitsLine: 'Institute of Computing (IC) & School of Electrical and Computer Engineering (FEEC)',
        highlights: [
          'Ranked #3 overall in QS World University Rankings: Latin America & The Caribbean 2027; established Brazil’s first bachelor’s program in Computer Science in 1969.',
          'Earned the Certificate of Studies in Software Engineering from Unicamp’s Institute of Computing.',
          'Active member of Bennkyoukai, the Japanese study group at CEL Unicamp — gave presentations in Japanese and joined cultural exchanges with Japanese exchange students.',
        ],
        courseworkLabel: 'Coursework',
        coursework: [
          'Algorithms & Data Structures',
          'Object-Oriented Programming',
          'Databases',
          'Operating Systems',
          'Distributed Systems',
          'Computer Networks',
          'Parallel & High-Performance Computing (HPC)',
          'Artificial Intelligence',
          'Machine Learning',
        ],
      },
      skillsHeading: 'Technical skills',
      skillsSubtitle: 'Systems, backend, cloud & AI',
      skillGroups: [
        { id: 'systems', heading: 'Systems & engineering', items: sharedSystemsSkills },
        { id: 'backend', heading: 'Backend, web & cloud', items: sharedBackendSkills },
        { id: 'ai', heading: 'AI Engineering', items: enAiSkills },
      ],
      certificationsHeading: 'Certifications',
      certificationVerifyPrefix: 'Verify credential on Credly:',
      languagesHeading: 'Languages',
      languages: [
        { flag: 'br', name: 'Portuguese', level: 'Primary' },
        { flag: 'gb', name: 'English', level: 'Proficient · Cambridge B2 First (CEFR B2)' },
        { flag: 'jp', name: 'Japanese', level: 'Proficient · JLPT N1', accent: true },
        { flag: 'es', name: 'Spanish', level: 'Intermediate' },
        { flag: 'kr', name: 'Korean', level: 'Beginner' },
      ],
    },
    projects: {
      heading: 'Projects',
      kanji: '制作',
      sectionNumber: '02',
      helperNote: 'Select any project for architecture & details',
      liveSiteLabel: 'Live Site',
      githubLabel: 'GitHub',
      items: [
        {
          id: 'shamu',
          figureLabel: 'FIG. 01 · ORCHESTRATION',
          badgeLabel: 'Featured',
          badgeVariant: 'accent',
          title: 'Shamu',
          summary:
            'Agentic development template turning feature requests into GitHub issues, approved specs, isolated worktree builds, and tested PRs.',
          techLine: 'GitHub Workflows · Orca Worktrees · Multi-Agent Skills · Markdown Specs',
          tags: [
            { label: 'AI-Driven Development' },
            { label: 'Multi-Agent Orchestration' },
            { label: 'Git Worktrees' },
          ],
          actionLabel: 'Details',
          diagramCaption: 'github.com/DuduRPP/shamu',
          overview:
            'A structured GitHub repository template for coordinating coding agents across requirements, architecture, test specs, isolated worktree implementation, and independent PR review.',
          problem:
            'Ad-hoc prompting often mixes unapproved scope, unverified assumptions, and noisy diffs in a single session without clear handoffs or review gates.',
          architecture:
            'Separates coordinator and worker roles inside dedicated Orca worktrees, pinning approved specification commits and requiring test-first evidence plus independent review before marking a PR ready.',
          highlights: [
            'Interactive requirements interview leading to pinned architecture and test plans.',
            'Isolated Git worktrees prevent overlapping edits across parallel agent slices.',
            'Built-in Conventional Commit, deslop, and focused-reporting skill checklists.',
          ],
          gallery: [
            {
              id: 'shamu-diagram',
              label: '01 Pipeline',
              caption: 'End-to-end feature orchestration flow from issue intake to verified pull request.',
              kind: 'diagram',
              diagramKey: 'shamu',
            },
          ],
          links: {
            repo: 'https://github.com/DuduRPP/shamu',
          },
        },
        {
          id: 'rppdev',
          figureLabel: 'FIG. 02 · CLOUD RESUME',
          badgeLabel: 'AWS planned',
          badgeVariant: 'dashed',
          title: 'RPPDev Cloud Resume',
          summary:
            'Multilingual EN/JA/PT-BR portfolio & CI deployed on GitHub Pages. AWS hosting, visitor counter API, and IaC pending.',
          techLine: 'Astro · React 19 · TypeScript · Tailwind CSS · Playwright · AWS (planned)',
          tags: [
            { label: 'Astro' },
            { label: 'React' },
            { label: 'TypeScript' },
            { label: 'AWS (planned)', dashed: true },
          ],
          actionLabel: 'Details',
          diagramCaption: 'dudurpp.github.io/RPPDev',
          overview:
            'Tri-locale static portfolio, printable one-page Resume, and blog scaffold deployed automatically to GitHub Pages as the frontend foundation for the AWS Cloud Resume Challenge.',
          problem:
            'Deliver one expressive EN/JA/PT-BR portfolio with interactive modals, theme persistence, and data-driven visualizations that still reads cleanly without JavaScript or external icon CDNs.',
          architecture:
            'Static Astro SSG core generating 9 localized routes with selective React 19 islands, zero-FOUC inline theme script, local official SVGs, and dual base-path builds (/ and /RPPDev/).',
          highlights: [
            'Automated Node + Cheerio HTML verification and Playwright browser E2E suite in CI.',
            'Offline inline SVG dotted-map relocation card and 53-week GitHub snapshot.',
            'Planned AWS backend: S3 + CloudFront, API Gateway, Lambda, DynamoDB counter, and IaC.',
          ],
          gallery: [
            {
              id: 'rppdev-diagram',
              label: '01 Topology',
              caption: 'Live GitHub Pages static pipeline alongside the planned AWS Cloud Resume stack.',
              kind: 'diagram',
              diagramKey: 'rppdev',
            },
          ],
          links: {
            website: 'https://dudurpp.github.io/RPPDev/',
            repo: 'https://github.com/DuduRPP/RPPDev',
          },
        },
        {
          id: 'django-api',
          figureLabel: 'FIG. 03 · RESERVED SLOT',
          badgeLabel: 'Placeholder',
          badgeVariant: 'dashed',
          title: 'Django Backend API',
          summary:
            'Planned slot for an upcoming Python / Django REST API. Repository, architecture notes, and API docs will be added when shipped.',
          techLine: 'Python · Django · PostgreSQL · Docker (upcoming)',
          tags: [{ label: 'Python' }, { label: 'Django' }, { label: 'PostgreSQL' }],
          actionLabel: 'Preview slot',
          isPlaceholder: true,
          placeholderIcon: { light: '/images/tech/django.svg', dark: '/images/tech/django-dark.svg' },
          diagramCaption: 'Slot ready · client/src/content/portfolio.ts',
          overview:
            'Reserved showcase entry prepared for a public Python / Django REST service once its repository and deployment are ready to share.',
          problem:
            'Maintains honest portfolio visibility without linking private or incomplete codebases.',
          architecture:
            'Configured directly through the typed ProjectItem schema in portfolio.ts — supports multiple screenshots, architecture diagrams, and Live / Repo / Store buttons.',
          highlights: [
            'Drop screenshots into public/images/projects/ to unlock the Screenshots gallery tab.',
            'Add verified repo, website, or OpenAPI docs URLs inside links.',
            'Zero broken links while awaiting public release.',
          ],
          gallery: [
            {
              id: 'django-slot',
              label: '01 Slot Blueprint',
              caption: 'Planned REST API slot — ready for repository and OpenAPI specification links.',
              kind: 'diagram',
              diagramKey: 'django-api',
            },
          ],
          links: {},
        },
        {
          id: 'spring-boot-api',
          figureLabel: 'FIG. 04 · RESERVED SLOT',
          badgeLabel: 'Placeholder',
          badgeVariant: 'dashed',
          title: 'Spring Boot Backend API',
          summary:
            'Planned slot for an upcoming Java / Spring Boot backend service. Repository, architecture notes, and API docs will be added when shipped.',
          techLine: 'Java · Spring Boot · SQL · Docker (upcoming)',
          tags: [{ label: 'Java' }, { label: 'Spring Boot' }, { label: 'SQL' }],
          actionLabel: 'Preview slot',
          isPlaceholder: true,
          placeholderIcon: { light: '/images/tech/spring.svg' },
          diagramCaption: 'Slot ready · client/src/content/portfolio.ts',
          overview:
            'Reserved showcase entry prepared for a public Java / Spring Boot microservice once its repository, tests, and deployment are published.',
          problem:
            'Highlights backend stack readiness transparently without inventing fake live deployments or metrics.',
          architecture:
            'Uses the same typed multi-media ProjectDetailModal contract — adding verified URLs and screenshot images immediately populates links and gallery tabs.',
          highlights: [
            'Designed for typed endpoint docs, container notes, and test coverage summaries.',
            'Optional website, Google Play, and App Store buttons appear only when configured.',
            'See client/README.md for the exact swap checklist.',
          ],
          gallery: [
            {
              id: 'spring-slot',
              label: '01 Slot Blueprint',
              caption: 'Planned Java / Spring Boot service slot — ready for public repository links.',
              kind: 'diagram',
              diagramKey: 'spring-boot-api',
            },
          ],
          links: {},
        },
      ],
      modal: {
        eyebrow: 'PROJECT DETAIL · ARCHITECTURE',
        placeholderEyebrow: 'RESERVED SLOT · PREVIEW',
        escHint: 'Esc to close',
        closeLabel: 'Close project details',
        architectureTab: 'Architecture',
        screenshotsTabPrefix: 'Screenshots',
        overviewHeading: 'OVERVIEW & PROBLEM',
        architectureHeading: 'ARCHITECTURE & TRADE-OFFS',
        highlightsHeading: 'KEY HIGHLIGHTS',
        liveWebsiteCta: 'Live Website',
        githubRepoCta: 'GitHub Repo',
        googlePlayCta: 'Google Play',
        appStoreCta: 'App Store',
        docsCta: 'Docs',
        placeholderNote:
          'Public repository and live links are omitted until released. Configure them in client/src/content/portfolio.ts.',
        noScreenshotsHint: 'Add local images to gallery[] in portfolio.ts to enable the Screenshots tab.',
      },
      github: {
        heading: 'More on GitHub',
        kanji: '活動',
        contributionsSuffix: 'contributions · last 12m',
        contributionsShortSuffix: 'contribs',
        viewAllCta: 'View all repos',
        viewAllMobileCta: 'View all repos on GitHub',
        snapshotNote: 'Public activity (snapshot: Dec 2026) · SiDi/Samsung work is private',
        legendLess: 'Less',
        legendMore: 'More',
        heatmapAriaLabel: '53-week GitHub public contribution heatmap for DuduRPP totaling 318 contributions as of December 2026',
        terminalTitle: 'zsh · DuduRPP',
      },
    },
    contact: {
      heading: 'Contact',
      kanji: '連絡',
      sectionNumber: '03',
      lead: [
        { text: 'Open to post-graduation ' },
        { text: 'Software & AI Engineer', tone: 'strong' },
        { text: ' roles starting ' },
        { text: 'Aug 2027', tone: 'accent' },
        { text: ' · Open to relocate to Brazil, Japan, or Europe (European passport).' },
      ],
      copyEmail: 'Copy email',
      copiedEmail: 'Copied!',
      copyFailedHint: 'Clipboard unavailable — select & copy the address above.',
      sendEmail: 'Send email',
      map: {
        heading: 'Availability & relocation map',
        eyebrow: 'GLOBAL AVAILABILITY',
        targetDate: 'AUG 2027',
        metaRight: 'Base: Campinas (UTC-3) · Europe · Japan (UTC+9)',
        ariaLabel:
          'Dotted world availability map highlighting Campinas, Brazil as current base with relocation arcs to Europe and Japan',
        locations: [
          {
            id: 'campinas',
            label: 'Campinas, BR',
            detail: 'Current base',
            mapLabel: 'Campinas, Brazil',
            isBase: true,
            lat: -22.9099,
            lng: -47.0626,
            labelPlacement: 'bottom',
            labelWidth: 112,
          },
          {
            id: 'europe',
            label: 'Europe',
            detail: 'European passport',
            mapLabel: 'Europe',
            lat: 49.5,
            lng: 10.5,
            labelPlacement: 'top',
            labelWidth: 74,
          },
          {
            id: 'japan',
            label: 'Japan',
            detail: 'JLPT N1',
            mapLabel: 'Japan',
            lat: 35.6762,
            lng: 139.6503,
            labelPlacement: 'bottom',
            labelWidth: 68,
          },
        ],
      },
    },
    footer: {
      location: '22.9°S · Campinas, Brazil',
      resume: 'Resume',
      blogSoon: 'Blog (soon)',
      backToTop: 'Top',
    },
    resumeModal: {
      eyebrow: 'RESUME · ONE-PAGE PREVIEW',
      closeLabel: 'Close Resume preview',
      downloadPdf: 'Download PDF',
      printSavePdf: 'Print / Save PDF',
      fullPageLink: 'Full page',
      noPdfNote: 'Use Print / Save PDF for a clean single-page export, or drop localized PDFs into public/resume/.',
    },
    resumeSheet: {
      backToPortfolio: 'Back to portfolio',
      subtitle: 'Software & AI Engineer · Backend & Systems',
      locationHeader: 'Campinas, SP, Brazil · Open to Brazil, Japan, Europe',
      passportHeader: 'European passport',
      summaryHeading: 'SUMMARY',
      summary:
        'Software & AI Engineer (1+ yr experience) contributing to a Windows app (>100,000 MAU), internal test tooling, and multi-agent developer workflows. Seeking backend, systems, or AI Engineering roles starting Aug 2027.',
      experienceHeading: 'EXPERIENCE',
      experienceRoleLine: 'Software Engineer (C++ / C#)',
      experienceClientSuffix: 'SiDi (Samsung client)',
      experienceMetaLine:
        'H1 2026 Manager-Selected Award · High Performance · Agile Kanban (10+ person teams, Jira, Confluence) · Claude Code & internal Samsung/SiDi AI tools',
      experienceBullets: [
        {
          lead: 'Windows App & Cloud Sync (>100,000 MAU):',
          body: 'C++ Chromium-based app & C#/WinUI 3 plugin syncing via Samsung’s cloud. Delivered features, SQL query optimization, unit/mock/integration tests, performance & crash investigations, and VOC fixes (30+ Brazil team; South Korea, Vietnam, India).',
        },
        {
          lead: 'Internal Network Testing Tool:',
          body: 'C#, .NET, UWP, WinUI 2 app testing mobile Windows network hardware (Perforce, Jenkins, UML diagrams). AI-assisted code analysis flagged 10+ potential security and best-practice issues tracked by severity in Jira.',
        },
        {
          lead: 'Notebook EC, Drivers & UEFI Firmware:',
          body: 'Supported early-stage documentation (UML) and technical ramp-up for two Samsung Korea initiatives in English (Zephyr RTOS, I2C, UEFI, ACPI, EDK2, JTAG, WinDbg) plus a GitHub Actions build-script adjustment.',
        },
      ],
      educationHeading: 'EDUCATION',
      educationDegreeLine: 'Computer Engineering · Computer Systems track (enrolled)',
      educationBullets: [
        'Ranked #3 in QS World University Rankings: Latin America & The Caribbean 2027; Brazil’s first CS bachelor’s program (1969). Certificate of Studies in Software Engineering (Institute of Computing). Bennkyoukai Japanese study group (CEL Unicamp).',
        'Coursework: Algorithms & Data Structures, OOP, Databases, Operating Systems, Distributed Systems, Computer Networks, Parallel/HPC, AI, Machine Learning.',
      ],
      projectsHeading: 'PROJECTS',
      projectsRows: [
        {
          name: 'Shamu',
          urls: ['github.com/DuduRPP/shamu'],
          description:
            'AI-Driven Development & Multi-Agent Orchestration template turning feature requests into GitHub issues, approved specs, isolated worktree builds, and independently reviewed PRs.',
        },
        {
          name: 'RPPDev Cloud Resume',
          urls: ['dudurpp.github.io/RPPDev', 'github.com/DuduRPP/RPPDev'],
          description:
            'Astro, React, TypeScript, Tailwind CSS multilingual portfolio & CI deployed on GitHub Pages. AWS hosting, visitor counter API, and IaC pending.',
        },
      ],
      skillsHeading: 'TECHNICAL SKILLS',
      skillsRows: [
        {
          label: 'Systems & engineering:',
          value: 'C#, .NET, C++, SQL / PostgreSQL, WinUI 3, Git, Perforce, Jenkins, GitHub Actions',
        },
        {
          label: 'Backend, web & cloud:',
          value: 'Python, Java, Django, Spring Boot, MongoDB, AWS, Docker, TypeScript, Astro, React, Tailwind CSS, Playwright',
        },
        {
          label: 'AI Engineering:',
          value: 'Claude Code, Codex / LLM APIs, Gemini, MCP, Multi-Agent Orchestration, RAG & Embeddings, Evals, MLOps',
        },
      ],
      certificationsLanguagesHeading: 'CERTIFICATIONS & LANGUAGES',
      certificationsLabel: 'Certifications:',
      certificationsValue:
        'AWS Certified Cloud Practitioner (CLF-C02) · AWS Certified AI Practitioner (AIF-C01)',
      languagesLabel: 'Languages:',
      languagesValue:
        'Portuguese (Primary) · English (Proficient, Cambridge B2 First / CEFR B2) · Japanese (Proficient, JLPT N1) · Spanish (Intermediate) · Korean (Beginner)',
    },
    blog: {
      eyebrow: 'WRITING · COMING SOON',
      kanji: '記事',
      heading: 'Engineering notes, coming soon',
      body: 'This section will host concise write-ups on backend architecture, debugging performance issues, deploying the AWS Cloud Resume Challenge, and coordinating multi-agent workflows.',
      plannedLabel: 'Planned topics',
      plannedTopics: [
        'Deploying the RPPDev visitor counter with API Gateway, Lambda, DynamoDB, and IaC',
        'Designing test-first feature workflows across isolated Git worktrees with Shamu',
        'Practical SQL query tuning and crash investigation lessons in Windows sync apps',
      ],
      backToPortfolio: 'Back to portfolio',
      viewResume: 'View Resume',
    },
  },

  ja: {
    meta: {
      homeTitle: 'Eduardo Rambauske | ソフトウェア・AIエンジニア',
      homeDescription:
        'ブラジル・カンピーナス拠点のソフトウェア・AIエンジニア。1年以上の開発経験があり、Windowsデータ同期、バックエンド、AI駆動開発に取り組んでいます。',
      resumeTitle: 'Eduardo Rambauske | 履歴書・職務経歴書',
      resumeDescription:
        'Eduardo Rambauske（エドアルド ハンバウスケ）の印刷対応1ページ職務経歴書。',
      blogTitle: 'Eduardo Rambauske | ブログ',
      blogDescription:
        'バックエンド設計、Windows開発、マルチエージェントワークフローに関する技術記事を準備中です。',
    },
    nav: {
      skipToContent: '本文へ移動',
      about: '経歴',
      projects: '制作',
      contact: '連絡',
      blog: '記事',
      blogSoon: '準備中',
      languageLabel: '言語',
      currentLanguage: '現在',
      darkMode: 'ダークモード',
      lightMode: 'ライトモード',
      themeButtonLabel: 'テーマ',
      menuOpen: 'メニューを開く',
      menuClose: 'メニューを閉じる',
    },
    dock: {
      ariaLabel: 'クイックリンク',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'メール',
      resume: '職務経歴書',
      resumeShort: 'CV',
      blog: '記事（準備中）',
    },
    hero: {
      greeting: 'こんにちは、',
      showKatakana: true,
      visitsLabel: '訪問数',
      rolePairs: [
        { primary: 'ソフトウェア・AIエンジニア', secondary: 'バックエンド・システム' },
        { primary: 'バックエンド・システム', secondary: 'C++ / C#・分散システム' },
        { primary: 'マルチエージェント開発', secondary: 'AI Engineering' },
      ],
      taglineBefore: 'SiDi（Samsung向けプロジェクト）にてMAU ',
      taglineHighlight: '10万人超',
      taglineMiddle: ' のWindowsアプリを保守・開発。スケーラブルな基盤と',
      taglineBold: 'AI駆動開発',
      taglineAfter: 'に取り組んでいます。',
      credentials: [
        { id: 'aws', label: 'AWS認定資格 ×2' },
        { id: 'jlpt', label: 'JLPT N1' },
      ],
      regionsNote: 'ブラジル · 日本 · 欧州',
      resumeCta: '職務経歴書',
      githubCta: 'GitHub',
      linkedinCta: 'LinkedIn',
      emailAria: 'Eduardo Rambauskeにメールを送る',
      scrollCue: 'スクロールして見る',
      portrait: {
        photoBadge: '4:5 · PHOTO',
        avatarBadge: 'AVATAR · GIF',
        placeholderTitle: 'ポートレート写真',
        placeholderHint: 'タップまたはスワイプで切替',
        photoAlt: 'Eduardo Rambauskeのポートレート写真',
        avatarAlt: 'ノートPCで開発するEduardo Rambauskeのイラストアバター',
        flipToAvatar: 'アバターGIF',
        flipToAvatarMobile: 'アバターGIFへ切替',
        flipToPhoto: '写真',
        flipBarHint: 'クリックまたはスワイプ',
        avatarFooterLabel: 'コーディングアバター',
        pauseLabel: 'アバターのアニメーションを一時停止',
        playLabel: 'アバターのアニメーションを再生',
        pauseShort: '一時停止',
        playShort: '再生',
      },
    },
    about: {
      heading: 'About',
      kanji: '経歴',
      sectionNumber: '01',
      paragraphs: [
        [
          { text: 'ユーザーに本当に役立つ、信頼性の高いソフトウェアづくりに情熱を注いでいます。' },
          { text: '1年以上の実務開発経験', tone: 'strong' },
          { text: 'をもとに、' },
          { text: 'バックエンド・システム設計', tone: 'strong' },
          { text: '、' },
          { text: 'AI駆動開発', tone: 'accent' },
          { text: '、' },
          { text: 'マルチエージェント協調', tone: 'strong' },
          { text: 'に注力し、複雑な要件をテストされた品質の高い製品へ落とし込みます。' },
        ],
        [
          { text: '現在は ' },
          { text: 'SiDi', tone: 'strong' },
          { text: '（Samsung向けプロジェクト）で月間アクティブユーザー ' },
          { text: '10万人超', tone: 'accent' },
          { text: ' のWindowsアプリを保守・開発しつつ、' },
          { text: 'カンピーナス州立大学（Unicamp）', tone: 'strong' },
          { text: '（ラテンアメリカ3位）でコンピュータ工学を専攻しています。日常的に ' },
          { text: 'Claude Code、Codex、Gemini', tone: 'strong' },
          { text: ' を活用し、韓国・ベトナム・インドのチームと英語で連携。' },
          { text: '2027年8月', tone: 'strong' },
          { text: '卒業後のブラジル・日本・欧州でのポジションを探しています（欧州のパスポート保有）。' },
        ],
      ],
      tabsAriaLabel: '職務経験と学歴',
      experienceTab: '職務経験',
      educationTab: '学歴',
      experience: {
        organizationId: 'sidi',
        organizationName: 'SiDi',
        role: 'ソフトウェアエンジニア (C++ / C#)',
        internBadge: 'インターン',
        contextLine: 'SiDi · Samsung向けプロジェクト · 10名以上のアジャイル（Kanban）チーム',
        startDate: { year: 2025, month: 10 },
        dateRangePrefix: '2025年10月 - 現在',
        location: 'カンピーナス（出社）',
        award: '2026年上半期 上司選考表彰 · 高いパフォーマンス（High Performance）',
        toolsChip: 'Jira · Confluence · Claude Code・Samsung/SiDi社内AIツール',
        projects: [
          {
            index: '01',
            codeLabel: 'CORE APP',
            title: 'Windowsアプリ・クラウドデータ同期',
            metric: 'MAU 10万人超',
            metricAccent: true,
            barTone: 'accent',
            bullets: [
              'Samsungのクラウド経由でPCとモバイル端末間のデータを同期する、単一のChromiumベースWindowsアプリ（C++）およびC# / WinUI 3プラグイン（Windows SDK連携）を保守・開発。',
              'ブラジル30名以上のチームに所属し、韓国・ベトナム・インドと英語で協業。新機能実装、SQLクエリ最適化、単体・モック・結合テスト、性能・クラッシュ調査、VOC対応、ドキュメント整備を担当。',
            ],
            stackLine: 'C++ · C# · WinUI 3 · Chromium · SQL · クラウド同期 · テスト · Git',
          },
          {
            index: '02',
            codeLabel: 'TOOLING',
            title: '社内ネットワーク機器テストツール',
            metric: '潜在的課題 10件以上',
            barTone: 'strong',
            bullets: [
              'モバイルWindows端末上のネットワーク機器を検証する社内ツールにて、仕様に沿ったUI実装（C# / .NET / UWP / WinUI 2）、単体テスト作成、不具合修正、UMLクラス図・シーケンス図の作成とレビューを担当。',
              'AI支援コード解析によりセキュリティおよび設計上の潜在的な課題を10件以上抽出し、重要度別にJiraタスク化して開発チームと分析。',
            ],
            stackLine: 'C# · .NET · UWP · WinUI 2 · UML · Perforce · Jenkins · Jira',
          },
          {
            index: '03',
            codeLabel: 'FIRMWARE & DRIVERS',
            title: 'ノートPC EC・ドライバー・UEFIファームウェア',
            metric: 'Samsung Korea · 英語',
            barTone: 'default',
            bullets: [
              'ノートPC向け2案件の立ち上げ期に、UML技術資料の作成と技術支援を担当（Zephyr RTOS、I2C、UEFI、ACPI、EDK2、JTAG、PuTTY、WinDbg）。ECソフトウェアのビルド自動化に向けたGitHub Actionsスクリプト調整を1件実施。',
            ],
            stackLine: 'C++ · UEFI · Zephyr RTOS · Perforce · QuickBuild · GitHub Actions',
          },
        ],
      },
      education: {
        organizationId: 'unicamp',
        institution: 'カンピーナス州立大学（Unicamp）',
        period: '2021年 - 2027年8月卒業予定',
        location: 'サンパウロ州カンピーナス',
        degreeLine: 'コンピュータ工学課程 · コンピュータシステムコース（在学中）',
        unitsLine: 'コンピューティング研究所（IC）・電気コンピュータ工学部（FEEC）共同課程',
        highlights: [
          'QS World University Rankings: Latin America & The Caribbean 2027 で総合3位。1969年にブラジル初のコンピュータサイエンス学士課程を開設。',
          '同大学コンピューティング研究所のソフトウェア工学履修証明書（Certificado de Estudos）を取得。',
          'CEL Unicampの日本語学習グループ「Bennkyoukai」に参加し、日本語でのプレゼンテーションや日本人留学生との文化交流を実施。',
        ],
        courseworkLabel: '主要履修科目',
        coursework: [
          'アルゴリズムとデータ構造',
          'オブジェクト指向プログラミング',
          'データベース',
          'オペレーティングシステム',
          '分散システム',
          'コンピュータネットワーク',
          '並列計算・HPC',
          '人工知能',
          '機械学習',
        ],
      },
      skillsHeading: '技術スキル',
      skillsSubtitle: 'システム・バックエンド・クラウド・AI',
      skillGroups: [
        { id: 'systems', heading: 'システム・開発基盤', items: sharedSystemsSkills },
        { id: 'backend', heading: 'バックエンド・Web・クラウド', items: sharedBackendSkills },
        { id: 'ai', heading: 'AI Engineering', items: jaAiSkills },
      ],
      certificationsHeading: '認定資格',
      certificationVerifyPrefix: 'Credlyで資格情報を確認:',
      languagesHeading: '言語',
      languages: [
        { flag: 'br', name: 'ポルトガル語', level: '主要言語' },
        { flag: 'gb', name: '英語', level: '堪能 · Cambridge B2 First (CEFR B2)' },
        { flag: 'jp', name: '日本語', level: '堪能 · JLPT N1', accent: true },
        { flag: 'es', name: 'スペイン語', level: '中級' },
        { flag: 'kr', name: '韓国語', level: '初級（学習中）' },
      ],
    },
    projects: {
      heading: 'Projects',
      kanji: '制作',
      sectionNumber: '02',
      helperNote: 'カードを選択して設計と詳細を表示',
      liveSiteLabel: '公開サイト',
      githubLabel: 'GitHub',
      items: [
        {
          id: 'shamu',
          figureLabel: 'FIG. 01 · ORCHESTRATION',
          badgeLabel: '注目',
          badgeVariant: 'accent',
          title: 'Shamu',
          summary:
            '機能要望からGitHub Issue作成、設計承認、独立Worktree実装、テスト済みPRまでを協調エージェントで進める開発テンプレート。',
          techLine: 'GitHub Workflows · Orca Worktrees · マルチエージェント · 仕様駆動',
          tags: [
            { label: 'AI駆動開発' },
            { label: 'マルチエージェント協調' },
            { label: 'Git Worktrees' },
          ],
          actionLabel: '詳細',
          diagramCaption: 'github.com/DuduRPP/shamu',
          overview:
            '要件定義、アーキテクチャ設計、テスト仕様、独立Worktreeでの実装、独立PRレビューまでを一貫管理するGitHubリポジトリテンプレート。',
          problem:
            '単発のプロンプト運用では、未承認のスコープ変更や検証不足の差分が混在しやすく、レビュー負荷が高まります。',
          architecture:
            'コーディネーターと実装ワーカーを専用のOrca Worktreeで分離し、承認済み仕様コミット・テスト先行の証跡・独立レビューをゲートとして組み込みました。',
          highlights: [
            '対話型の要件ヒアリングから承認済み設計・テスト計画を作成。',
            '独立したGit Worktreeにより並列タスク間の競合を防止。',
            'Conventional Commits、deslop、簡潔なレポート規約を標準装備。',
          ],
          gallery: [
            {
              id: 'shamu-diagram',
              label: '01 パイプライン',
              caption: 'Issue起票から承認・Worktree実装・独立レビューPRまでの流れ。',
              kind: 'diagram',
              diagramKey: 'shamu',
            },
          ],
          links: {
            repo: 'https://github.com/DuduRPP/shamu',
          },
        },
        {
          id: 'rppdev',
          figureLabel: 'FIG. 02 · CLOUD RESUME',
          badgeLabel: 'AWS予定',
          badgeVariant: 'dashed',
          title: 'RPPDev Cloud Resume',
          summary:
            'GitHub PagesへCI配信している日・英・葡の3言語ポートフォリオ。AWSホスティング・訪問数API・IaCは今後実装予定。',
          techLine: 'Astro · React 19 · TypeScript · Tailwind CSS · Playwright · AWS（予定）',
          tags: [
            { label: 'Astro' },
            { label: 'React' },
            { label: 'TypeScript' },
            { label: 'AWS（予定）', dashed: true },
          ],
          actionLabel: '詳細',
          diagramCaption: 'dudurpp.github.io/RPPDev',
          overview:
            'AWS Cloud Resume Challengeのフロントエンド基盤として、日英葡3言語ポートフォリオと印刷対応1ページ経歴書をGitHub Pagesで公開。',
          problem:
            'モーダル・テーマ保持・データ可視化を備えつつ、JavaScript無効環境や外部アイコンCDNなしでも崩れず読める構成を実現すること。',
          architecture:
            'Astro SSGで9ルートを静的生成し、必要な箇所のみReact 19アイランドをハイドレート。FOUC防止テーマスクリプト、ローカル公式SVG、/ と /RPPDev/ の両ベースパスに対応。',
          highlights: [
            'Node + CheerioによるHTML検証とPlaywright E2EテストをCIで自動実行。',
            '外部タイル不要のSVGドットマップと検証済み53週GitHubヒートマップを搭載。',
            'AWS予定構成: S3 + CloudFront、API Gateway、Lambda、DynamoDB、IaC。',
          ],
          gallery: [
            {
              id: 'rppdev-diagram',
              label: '01 構成図',
              caption: '稼働中のGitHub Pages配信パイプラインと今後のAWS拡張計画。',
              kind: 'diagram',
              diagramKey: 'rppdev',
            },
          ],
          links: {
            website: 'https://dudurpp.github.io/RPPDev/',
            repo: 'https://github.com/DuduRPP/RPPDev',
          },
        },
        {
          id: 'django-api',
          figureLabel: 'FIG. 03 · RESERVED SLOT',
          badgeLabel: '予定枠',
          badgeVariant: 'dashed',
          title: 'Django Backend API',
          summary:
            '公開準備中のPython / Django REST API用スロット。公開後にリポジトリ・設計メモ・API仕様リンクを追加します。',
          techLine: 'Python · Django · PostgreSQL · Docker（準備中）',
          tags: [{ label: 'Python' }, { label: 'Django' }, { label: 'PostgreSQL' }],
          actionLabel: '枠を見る',
          isPlaceholder: true,
          placeholderIcon: { light: '/images/tech/django.svg', dark: '/images/tech/django-dark.svg' },
          diagramCaption: '公開準備枠 · client/src/content/portfolio.ts',
          overview:
            'Python / DjangoによるREST APIプロジェクトの公開後に差し替えるための予約スロットです。',
          problem:
            '非公開または開発途中のコードベースへ壊れたリンクを張らず、誠実にポートフォリオ構成を示します。',
          architecture:
            'portfolio.tsの型付きスキーマにURLとスクリーンショットを追加するだけで、ギャラリータブと外部リンクボタンが自動で表示されます。',
          highlights: [
            'public/images/projects/ に画像を追加するとスクリーンショットタブを有効化。',
            '検証済みのリポジトリ・公開URL・API仕様URLのみ表示。',
            '公開前はリンク切れゼロを維持。',
          ],
          gallery: [
            {
              id: 'django-slot',
              label: '01 予定枠',
              caption: 'Django REST API用の予約スロット。',
              kind: 'diagram',
              diagramKey: 'django-api',
            },
          ],
          links: {},
        },
        {
          id: 'spring-boot-api',
          figureLabel: 'FIG. 04 · RESERVED SLOT',
          badgeLabel: '予定枠',
          badgeVariant: 'dashed',
          title: 'Spring Boot Backend API',
          summary:
            '公開準備中のJava / Spring Bootバックエンド用スロット。公開後にリポジトリ・設計メモ・API仕様リンクを追加します。',
          techLine: 'Java · Spring Boot · SQL · Docker（準備中）',
          tags: [{ label: 'Java' }, { label: 'Spring Boot' }, { label: 'SQL' }],
          actionLabel: '枠を見る',
          isPlaceholder: true,
          placeholderIcon: { light: '/images/tech/spring.svg' },
          diagramCaption: '公開準備枠 · client/src/content/portfolio.ts',
          overview:
            'Java / Spring Bootサービスの公開に合わせて差し替えるための予約スロットです。',
          problem:
            '架空のデプロイや数値を掲げず、バックエンド技術領域を透明性高く提示します。',
          architecture:
            '共通のマルチメディアモーダル契約を利用し、URL・ストアリンク・画像を後から追加できます。',
          highlights: [
            'OpenAPI仕様・Docker構成・テスト観点をまとめる前提の設計。',
            '公開サイトやストアリンクは設定時のみ自動表示。',
            '差し替え手順は client/README.md に記載。',
          ],
          gallery: [
            {
              id: 'spring-slot',
              label: '01 予定枠',
              caption: 'Spring Bootサービス用の予約スロット。',
              kind: 'diagram',
              diagramKey: 'spring-boot-api',
            },
          ],
          links: {},
        },
      ],
      modal: {
        eyebrow: 'PROJECT DETAIL · 構成・詳細',
        placeholderEyebrow: 'RESERVED SLOT · 公開予定枠',
        escHint: 'Escで閉じる',
        closeLabel: 'プロジェクト詳細を閉じる',
        architectureTab: '構成図',
        screenshotsTabPrefix: '画面',
        overviewHeading: '概要と課題',
        architectureHeading: '構成と判断',
        highlightsHeading: '主なポイント',
        liveWebsiteCta: '公開サイト',
        githubRepoCta: 'GitHub',
        googlePlayCta: 'Google Play',
        appStoreCta: 'App Store',
        docsCta: 'ドキュメント',
        placeholderNote:
          '公開前のため外部リンクは未設定です。client/src/content/portfolio.ts から追加できます。',
        noScreenshotsHint: 'portfolio.ts の gallery[] に画像を追加すると画面タブが表示されます。',
      },
      github: {
        heading: 'GitHub アクティビティ',
        kanji: '活動',
        contributionsSuffix: 'コントリビューション · 過去12か月',
        contributionsShortSuffix: '件',
        viewAllCta: '全リポジトリを見る',
        viewAllMobileCta: 'GitHubで全リポジトリを見る',
        snapshotNote: '公開アクティビティ（取得日: 2026年12月）· SiDi/Samsungの業務は非公開',
        legendLess: '少',
        legendMore: '多',
        heatmapAriaLabel: 'DuduRPPの53週間GitHub公開コントリビューション（2026年12月時点・合計318件）',
        terminalTitle: 'zsh · DuduRPP',
      },
    },
    contact: {
      heading: 'Contact',
      kanji: '連絡',
      sectionNumber: '03',
      lead: [
        { text: '2027年8月卒業後の ' },
        { text: 'ソフトウェア・AIエンジニア', tone: 'strong' },
        { text: ' ポジションを探しています（' },
        { text: '2027年8月〜', tone: 'accent' },
        { text: '）· ブラジル・日本・欧州への転居に対応可能です（欧州のパスポート保有）。' },
      ],
      copyEmail: 'メールをコピー',
      copiedEmail: 'コピーしました',
      copyFailedHint: 'コピーできない場合は、上のアドレスを選択してコピーしてください。',
      sendEmail: 'メールを送る',
      map: {
        heading: '勤務可能エリア・転居マップ',
        eyebrow: 'GLOBAL AVAILABILITY',
        targetDate: '2027年8月',
        metaRight: '拠点: カンピーナス (UTC-3) · 欧州 · 日本 (UTC+9)',
        ariaLabel: 'カンピーナス（ブラジル）を拠点とし、欧州と日本への転居可能を示すドット世界地図',
        locations: [
          {
            id: 'campinas',
            label: 'カンピーナス（BR）',
            detail: '現在の拠点',
            mapLabel: 'Campinas, BR',
            isBase: true,
            lat: -22.9099,
            lng: -47.0626,
            labelPlacement: 'bottom',
            labelWidth: 100,
          },
          {
            id: 'europe',
            label: '欧州',
            detail: '欧州パスポート保有',
            mapLabel: '欧州 · Europe',
            lat: 49.5,
            lng: 10.5,
            labelPlacement: 'top',
            labelWidth: 96,
          },
          {
            id: 'japan',
            label: '日本',
            detail: 'JLPT N1',
            mapLabel: '日本 · Japan',
            lat: 35.6762,
            lng: 139.6503,
            labelPlacement: 'bottom',
            labelWidth: 92,
          },
        ],
      },
    },
    footer: {
      location: '22.9°S · ブラジル・カンピーナス',
      resume: '職務経歴書',
      blogSoon: '記事（準備中）',
      backToTop: '上へ',
    },
    resumeModal: {
      eyebrow: 'RESUME · 1ページプレビュー',
      closeLabel: '職務経歴書プレビューを閉じる',
      downloadPdf: 'PDFをダウンロード',
      printSavePdf: '印刷 / PDF保存',
      fullPageLink: '全画面で開く',
      noPdfNote: '「印刷 / PDF保存」から1ページPDFとして保存できます。',
    },
    resumeSheet: {
      backToPortfolio: 'ポートフォリオへ戻る',
      subtitle: 'ソフトウェア・AIエンジニア（バックエンド・システム）',
      locationHeader: 'ブラジル・カンピーナス · ブラジル / 日本 / 欧州で転居可',
      passportHeader: '欧州のパスポート保有',
      summaryHeading: 'SUMMARY / 概要',
      summary:
        '実務1年以上のソフトウェア・AIエンジニア。MAU10万人超のWindowsアプリ保守・開発、社内テストツール、マルチエージェント開発フローを担当。2027年8月開始のポジションを志望。',
      experienceHeading: 'EXPERIENCE / 職務経験',
      experienceRoleLine: 'ソフトウェアエンジニア (C++ / C#)',
      experienceClientSuffix: 'SiDi（Samsung向けプロジェクト）',
      experienceMetaLine:
        '2026年上半期 上司選考表彰（High Performance）· Kanban（10名以上のチーム、Jira・Confluence）· Claude Code・Samsung/SiDi社内AIツール',
      experienceBullets: [
        {
          lead: 'Windowsアプリ・クラウド同期（MAU 10万人超）:',
          body: 'Samsungクラウド連携のChromiumベースC++アプリおよびC# / WinUI 3プラグインを保守・開発。機能実装、SQL最適化、単体/モック/結合テスト、性能・クラッシュ調査、VOC対応（ブラジル30名超、韓国・ベトナム・インドと英語協業）。',
        },
        {
          lead: '社内ネットワーク機器テストツール:',
          body: 'C#、.NET、UWP、WinUI 2によるUI実装、テスト、不具合修正、UML図作成（Perforce、Jenkins）。AI支援コード解析で潜在的課題10件以上を抽出しJiraで管理・分析。',
        },
        {
          lead: 'ノートPC EC・ドライバー・UEFIファームウェア:',
          body: 'Samsung Korea向け2案件の初期UML資料作成と技術支援（Zephyr RTOS、I2C、UEFI、ACPI、EDK2、JTAG、WinDbg）。ECビルド自動化向けGitHub Actions調整を実施。',
        },
      ],
      educationHeading: 'EDUCATION / 学歴',
      educationDegreeLine: 'コンピュータ工学課程 · コンピュータシステムコース（在学中）',
      educationBullets: [
        'QS World University Rankings: Latin America & The Caribbean 2027 総合3位。1969年ブラジル初のCS学士課程を開設。ソフトウェア工学履修証明書（Certificado de Estudos・コンピューティング研究所）。CEL Unicamp 日本語学習会 Bennkyoukai 参加。',
        '履修科目: アルゴリズム・データ構造、OOP、データベース、OS、分散システム、ネットワーク、並列計算/HPC、人工知能、機械学習。',
      ],
      projectsHeading: 'PROJECTS / プロジェクト',
      projectsRows: [
        {
          name: 'Shamu',
          urls: ['github.com/DuduRPP/shamu'],
          description:
            '機能要望をIssue、承認済み仕様、独立Worktree実装、独立レビュー済みPRへ変換するマルチエージェント開発テンプレート。',
        },
        {
          name: 'RPPDev Cloud Resume',
          urls: ['dudurpp.github.io/RPPDev', 'github.com/DuduRPP/RPPDev'],
          description:
            'Astro・React・TypeScript・Tailwind CSSによる3言語ポートフォリオ（GitHub Pages公開・CI検証済み）。AWS基盤・訪問数API・IaCは今後実装予定。',
        },
      ],
      skillsHeading: 'TECHNICAL SKILLS / 技術スキル',
      skillsRows: [
        {
          label: 'システム・開発基盤:',
          value: 'C#, .NET, C++, SQL / PostgreSQL, WinUI 3, Git, Perforce, Jenkins, GitHub Actions',
        },
        {
          label: 'バックエンド・Web・クラウド:',
          value: 'Python, Java, Django, Spring Boot, MongoDB, AWS, Docker, TypeScript, Astro, React, Tailwind CSS, Playwright',
        },
        {
          label: 'AI Engineering:',
          value: 'Claude Code, Codex / LLM APIs, Gemini, MCP, マルチエージェント協調, RAG・埋め込み, Evals, MLOps',
        },
      ],
      certificationsLanguagesHeading: 'CERTIFICATIONS & LANGUAGES / 資格・言語',
      certificationsLabel: '資格:',
      certificationsValue:
        'AWS Certified Cloud Practitioner (CLF-C02) · AWS Certified AI Practitioner (AIF-C01)',
      languagesLabel: '言語:',
      languagesValue:
        'ポルトガル語（主要）· 英語（堪能 / Cambridge B2 First, CEFR B2）· 日本語（堪能 / JLPT N1）· スペイン語（中級）· 韓国語（初級）',
    },
    blog: {
      eyebrow: 'WRITING · 準備中',
      kanji: '記事',
      heading: '技術記事を準備中です',
      body: 'バックエンド設計、パフォーマンス調査、AWS Cloud Resume Challengeの構築記録、マルチエージェント開発ワークフローについての記事を順次公開予定です。',
      plannedLabel: '公開予定のテーマ',
      plannedTopics: [
        'API Gateway・Lambda・DynamoDB・IaCによる訪問数カウンター構築',
        'ShamuとGit Worktreeを使ったテスト先行のマルチエージェント開発',
        'Windowsデータ同期アプリでのSQL最適化とクラッシュ調査メモ',
      ],
      backToPortfolio: 'ポートフォリオへ戻る',
      viewResume: '職務経歴書を見る',
    },
  },

  'pt-BR': {
    meta: {
      homeTitle: 'Eduardo Rambauske | Engenheiro de Software e IA',
      homeDescription:
        'Eduardo Rambauske é Engenheiro de Software e IA em Campinas, Brasil, com mais de 1 ano de experiência em sistemas Windows, backend e fluxos com IA.',
      resumeTitle: 'Eduardo Rambauske | Currículo',
      resumeDescription:
        'Currículo imprimível de uma página de Eduardo Rambauske — Engenheiro de Software e IA focado em backend, sistemas e fluxos multiagentes.',
      blogTitle: 'Eduardo Rambauske | Blog',
      blogDescription:
        'Artigos técnicos em preparação sobre sistemas backend, sincronização Windows e orquestração multiagentes.',
    },
    nav: {
      skipToContent: 'Pular para o conteúdo',
      about: 'Sobre',
      projects: 'Projetos',
      contact: 'Contato',
      blog: 'Blog',
      blogSoon: 'Em breve',
      languageLabel: 'Idioma',
      currentLanguage: 'Atual',
      darkMode: 'Modo escuro',
      lightMode: 'Modo claro',
      themeButtonLabel: 'Tema',
      menuOpen: 'Abrir menu',
      menuClose: 'Fechar menu',
    },
    dock: {
      ariaLabel: 'Atalhos',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'E-mail',
      resume: 'Currículo',
      resumeShort: 'CV',
      blog: 'Blog (em breve)',
    },
    hero: {
      greeting: 'Olá, eu sou',
      showKatakana: false,
      visitsLabel: 'Visitas',
      rolePairs: [
        { primary: 'Engenheiro de Software e IA', secondary: 'Backend e Sistemas' },
        { primary: 'Backend e Sistemas', secondary: 'C++ / C# e Distribuídos' },
        { primary: 'Fluxos Multiagentes', secondary: 'Engenharia de IA' },
      ],
      taglineBefore: 'Mantendo no SiDi um aplicativo Windows com ',
      taglineHighlight: '>100.000 MAU',
      taglineMiddle: ', sistemas backend escaláveis e ',
      taglineBold: 'fluxos com Engenharia de IA',
      taglineAfter: '.',
      credentials: [
        { id: 'aws', label: '2x AWS Certified' },
        { id: 'jlpt', label: 'JLPT N1' },
      ],
      regionsNote: 'Brasil · Japão · Europa',
      resumeCta: 'Currículo',
      githubCta: 'GitHub',
      linkedinCta: 'LinkedIn',
      emailAria: 'Enviar e-mail para Eduardo Rambauske',
      scrollCue: 'Role para explorar',
      portrait: {
        photoBadge: '4:5 · FOTO',
        avatarBadge: 'AVATAR · GIF',
        placeholderTitle: 'Foto de perfil',
        placeholderHint: 'Toque ou deslize para virar',
        photoAlt: 'Retrato de Eduardo Rambauske',
        avatarAlt: 'Avatar ilustrado de Eduardo Rambauske programando no notebook',
        flipToAvatar: 'Avatar GIF',
        flipToAvatarMobile: 'Virar para Avatar GIF',
        flipToPhoto: 'Foto',
        flipBarHint: 'Clique ou deslize',
        avatarFooterLabel: 'Avatar de código',
        pauseLabel: 'Pausar animação do avatar',
        playLabel: 'Reproduzir animação do avatar',
        pauseShort: 'Pausar',
        playShort: 'Play',
      },
    },
    about: {
      heading: 'Sobre',
      kanji: '経歴',
      sectionNumber: '01',
      paragraphs: [
        [
          { text: 'Apaixonado por tecnologia, programação e por construir software confiável que realmente atende aos usuários. Com ' },
          { text: 'mais de 1 ano de experiência em engenharia', tone: 'strong' },
          { text: ', foco em ' },
          { text: 'arquitetura backend e sistemas', tone: 'strong' },
          { text: ', ' },
          { text: 'desenvolvimento orientado a IA', tone: 'accent' },
          { text: ' e ' },
          { text: 'orquestração multiagentes', tone: 'strong' },
          { text: ' — transformando requisitos complexos em produtos bem testados.' },
        ],
        [
          { text: 'Atualmente entrego recursos para um aplicativo Windows com ' },
          { text: '>100.000 MAU', tone: 'accent' },
          { text: ' ' },
          { text: 'no SiDi', tone: 'strong' },
          { text: ' (cliente Samsung), curso Engenharia de Computação na ' },
          { text: 'Unicamp', tone: 'strong' },
          { text: ' (3º lugar na América Latina) e trabalho diariamente com ' },
          { text: 'Claude Code, Codex e Gemini', tone: 'strong' },
          { text: '. Colaboro em inglês com equipes da Coreia do Sul, Vietnã e Índia — aberto a vagas a partir de ' },
          { text: 'ago 2027', tone: 'strong' },
          { text: ' no Brasil, Japão ou Europa (passaporte europeu).' },
        ],
      ],
      tabsAriaLabel: 'Experiência e formação',
      experienceTab: 'Experiência',
      educationTab: 'Formação',
      experience: {
        organizationId: 'sidi',
        organizationName: 'SiDi',
        role: 'Engenheiro de Software (C++ / C#)',
        internBadge: 'Estagiário',
        contextLine: 'Atuação no SiDi · cliente Samsung · equipes ágeis Kanban de 10+ pessoas',
        startDate: { year: 2025, month: 10 },
        dateRangePrefix: 'Out 2025 - Atual',
        location: 'Campinas, SP (presencial)',
        award: 'Prêmio a Critério do Gestor (1º sem. 2026) · Alto Desempenho',
        toolsChip: 'Jira · Confluence · Claude Code e ferramentas internas de IA da Samsung/SiDi',
        projects: [
          {
            index: '01',
            codeLabel: 'APP PRINCIPAL',
            title: 'Aplicativo Windows e Sincronização em Nuvem',
            metric: '>100.000 MAU',
            metricAccent: true,
            barTone: 'accent',
            bullets: [
              'Contribuo no SiDi para um aplicativo Windows baseado em Chromium (C++) e plug-in C# / WinUI 3 integrado a SDKs do Windows, sincronizando dados entre computadores e dispositivos móveis pela nuvem da Samsung.',
              'Entrego novos recursos, otimização de consultas SQL, testes unitários/mocks/integração, investigações de desempenho e falhas, correções de VOCs e documentação em equipe de 30+ pessoas no Brasil com parceiros na Coreia do Sul, Vietnã e Índia.',
            ],
            stackLine: 'C++ · C# · WinUI 3 · Chromium · SQL · Sync em Nuvem · Testes · Git',
          },
          {
            index: '02',
            codeLabel: 'FERRAMENTA INTERNA',
            title: 'Ferramenta Interna de Testes de Rede',
            metric: '10+ pontos potenciais',
            barTone: 'strong',
            bullets: [
              'Desenvolvi interfaces conforme especificações de design, testes unitários, correções de bugs e diagramas UML de classe e sequência para ferramenta Windows interna de testes de dispositivos de rede (integração com drivers e apps de terceiros).',
              'Participei de iniciativa de análise de código com auxílio de IA que apontou 10+ problemas potenciais de segurança e boas práticas, classificados por severidade em tarefas no Jira e avaliados com a equipe.',
            ],
            stackLine: 'C# · .NET · UWP · WinUI 2 · UML · Perforce · Jenkins · Jira',
          },
          {
            index: '03',
            codeLabel: 'FIRMWARE & DRIVERS',
            title: 'EC de Notebooks, Drivers e Firmware UEFI',
            metric: 'Samsung Coreia · Inglês',
            barTone: 'default',
            bullets: [
              'Documentação UML inicial e suporte técnico em duas frentes de notebooks (Zephyr RTOS, I2C, UEFI, ACPI, EDK2, JTAG, PuTTY, WinDbg), além de um ajuste de script no GitHub Actions para automatizar o build de software EC.',
            ],
            stackLine: 'C++ · UEFI · Zephyr RTOS · Perforce · QuickBuild · GitHub Actions',
          },
        ],
      },
      education: {
        organizationId: 'unicamp',
        institution: 'Universidade Estadual de Campinas (Unicamp)',
        period: '2021 - Previsão ago 2027',
        location: 'Campinas, SP',
        degreeLine: 'Engenharia de Computação · modalidade Sistemas de Computação (em andamento)',
        unitsLine: 'Instituto de Computação (IC) e Faculdade de Engenharia Elétrica e de Computação (FEEC)',
        highlights: [
          '3º lugar geral no QS World University Rankings: Latin America & The Caribbean 2027; criou em 1969 o primeiro bacharelado em Ciência da Computação do Brasil.',
          'Obteve o Certificado de Estudos em Engenharia de Software pelo Instituto de Computação da Unicamp.',
          'Participação no Bennkyoukai, grupo de estudos de japonês no CEL Unicamp, com apresentações em japonês e intercâmbio cultural com estudantes japoneses.',
        ],
        courseworkLabel: 'Disciplinas cursadas',
        coursework: [
          'Algoritmos e Estruturas de Dados',
          'Programação Orientada a Objetos',
          'Bancos de Dados',
          'Sistemas Operacionais',
          'Sistemas Distribuídos',
          'Redes de Computadores',
          'Computação Paralela e HPC',
          'Inteligência Artificial',
          'Aprendizado de Máquina',
        ],
      },
      skillsHeading: 'Competências técnicas',
      skillsSubtitle: 'Sistemas, backend, nuvem e IA',
      skillGroups: [
        { id: 'systems', heading: 'Sistemas e engenharia', items: sharedSystemsSkills },
        { id: 'backend', heading: 'Backend, web e nuvem', items: sharedBackendSkills },
        { id: 'ai', heading: 'Engenharia de IA', items: ptAiSkills },
      ],
      certificationsHeading: 'Certificações',
      certificationVerifyPrefix: 'Verificar credencial na Credly:',
      languagesHeading: 'Idiomas',
      languages: [
        { flag: 'br', name: 'Português', level: 'Idioma principal' },
        { flag: 'gb', name: 'Inglês', level: 'Proficiente · Cambridge B2 First (CEFR B2)' },
        { flag: 'jp', name: 'Japonês', level: 'Proficiente · JLPT N1', accent: true },
        { flag: 'es', name: 'Espanhol', level: 'Intermediário' },
        { flag: 'kr', name: 'Coreano', level: 'Básico (em aprendizado)' },
      ],
    },
    projects: {
      heading: 'Projetos',
      kanji: '制作',
      sectionNumber: '02',
      helperNote: 'Selecione um projeto para ver arquitetura e detalhes',
      liveSiteLabel: 'Site no ar',
      githubLabel: 'GitHub',
      items: [
        {
          id: 'shamu',
          figureLabel: 'FIG. 01 · ORQUESTRAÇÃO',
          badgeLabel: 'Destaque',
          badgeVariant: 'accent',
          title: 'Shamu',
          summary:
            'Modelo de desenvolvimento agêntico que transforma pedidos em issues no GitHub, especificações aprovadas, builds em worktrees isolados e PRs testados.',
          techLine: 'GitHub Workflows · Orca Worktrees · Skills Multiagentes · Specs',
          tags: [
            { label: 'Dev orientado a IA' },
            { label: 'Orquestração Multiagentes' },
            { label: 'Git Worktrees' },
          ],
          actionLabel: 'Detalhes',
          diagramCaption: 'github.com/DuduRPP/shamu',
          overview:
            'Template GitHub estruturado para coordenar agentes de código entre levantamento de requisitos, arquitetura, especificação de testes, implementação em worktrees isolados e revisão independente.',
          problem:
            'Prompts avulsos costumam misturar escopo não aprovado, suposições sem evidência e diffs difíceis de revisar em uma única sessão.',
          architecture:
            'Separa coordenação e execução em worktrees dedicados do Orca, fixando commits de especificação aprovados e exigindo evidências test-first mais revisão independente antes do PR final.',
          highlights: [
            'Entrevista de requisitos que gera planos de arquitetura e testes versionados.',
            'Worktrees isolados evitam conflitos em entregas paralelas.',
            'Checklists integrados de Conventional Commits, deslop e relatórios objetivos.',
          ],
          gallery: [
            {
              id: 'shamu-diagram',
              label: '01 Pipeline',
              caption: 'Fluxo completo de orquestração da issue até o pull request revisado.',
              kind: 'diagram',
              diagramKey: 'shamu',
            },
          ],
          links: {
            repo: 'https://github.com/DuduRPP/shamu',
          },
        },
        {
          id: 'rppdev',
          figureLabel: 'FIG. 02 · CLOUD RESUME',
          badgeLabel: 'AWS planejado',
          badgeVariant: 'dashed',
          title: 'RPPDev Cloud Resume',
          summary:
            'Portfólio trilíngue EN/JA/PT-BR com CI publicado no GitHub Pages. Hospedagem AWS, API de contador de visitas e IaC pendentes.',
          techLine: 'Astro · React 19 · TypeScript · Tailwind CSS · Playwright · AWS (planejado)',
          tags: [
            { label: 'Astro' },
            { label: 'React' },
            { label: 'TypeScript' },
            { label: 'AWS (planejado)', dashed: true },
          ],
          actionLabel: 'Detalhes',
          diagramCaption: 'dudurpp.github.io/RPPDev',
          overview:
            'Portfólio estático trilíngue, currículo imprimível de uma página e base de blog publicados automaticamente no GitHub Pages como fundação frontend do AWS Cloud Resume Challenge.',
          problem:
            'Entregar uma interface expressiva em EN/JA/PT-BR com modais, tema persistente e visualizações de dados que continue legível sem JavaScript nem CDNs externos de ícones.',
          architecture:
            'Núcleo estático em Astro SSG gerando 9 rotas localizadas com ilhas React 19 seletivas, script inline anti-FOUC, SVGs oficiais locais e builds duplos (/ e /RPPDev/).',
          highlights: [
            'Verificação HTML automatizada com Node + Cheerio e testes E2E Playwright no CI.',
            'Mapa mundial dotted-map offline em SVG e snapshot real de 53 semanas do GitHub.',
            'Backend AWS planejado: S3 + CloudFront, API Gateway, Lambda, DynamoDB e IaC.',
          ],
          gallery: [
            {
              id: 'rppdev-diagram',
              label: '01 Topologia',
              caption: 'Pipeline ativo no GitHub Pages junto à arquitetura AWS planejada.',
              kind: 'diagram',
              diagramKey: 'rppdev',
            },
          ],
          links: {
            website: 'https://dudurpp.github.io/RPPDev/',
            repo: 'https://github.com/DuduRPP/RPPDev',
          },
        },
        {
          id: 'django-api',
          figureLabel: 'FIG. 03 · ESPAÇO RESERVADO',
          badgeLabel: 'Em breve',
          badgeVariant: 'dashed',
          title: 'Django Backend API',
          summary:
            'Espaço planejado para futura API REST em Python / Django. Repositório, notas de arquitetura e docs serão adicionados após a publicação.',
          techLine: 'Python · Django · PostgreSQL · Docker (em breve)',
          tags: [{ label: 'Python' }, { label: 'Django' }, { label: 'PostgreSQL' }],
          actionLabel: 'Ver espaço',
          isPlaceholder: true,
          placeholderIcon: { light: '/images/tech/django.svg', dark: '/images/tech/django-dark.svg' },
          diagramCaption: 'Pronto para troca · client/src/content/portfolio.ts',
          overview:
            'Espaço reservado para um serviço REST público em Python / Django assim que o repositório e o deploy estiverem prontos.',
          problem:
            'Mantém o portfólio transparente sem expor links quebrados ou projetos incompletos.',
          architecture:
            'Configurado via esquema tipado ProjectItem em portfolio.ts — suporta galeria de capturas, diagramas e links verificados.',
          highlights: [
            'Adicione capturas em public/images/projects/ para ativar a aba de imagens.',
            'Insira URLs verificadas em links para exibir botões de repositório e site.',
            'Zero links quebrados antes do lançamento.',
          ],
          gallery: [
            {
              id: 'django-slot',
              label: '01 Espaço',
              caption: 'Espaço reservado para futura API REST em Django.',
              kind: 'diagram',
              diagramKey: 'django-api',
            },
          ],
          links: {},
        },
        {
          id: 'spring-boot-api',
          figureLabel: 'FIG. 04 · ESPAÇO RESERVADO',
          badgeLabel: 'Em breve',
          badgeVariant: 'dashed',
          title: 'Spring Boot Backend API',
          summary:
            'Espaço planejado para futuro serviço backend em Java / Spring Boot. Repositório, notas de arquitetura e docs serão adicionados após a publicação.',
          techLine: 'Java · Spring Boot · SQL · Docker (em breve)',
          tags: [{ label: 'Java' }, { label: 'Spring Boot' }, { label: 'SQL' }],
          actionLabel: 'Ver espaço',
          isPlaceholder: true,
          placeholderIcon: { light: '/images/tech/spring.svg' },
          diagramCaption: 'Pronto para troca · client/src/content/portfolio.ts',
          overview:
            'Espaço reservado para um serviço público em Java / Spring Boot assim que testes e deploy forem publicados.',
          problem:
            'Comunica foco em backend sem fabricar deploys ou métricas fictícias.',
          architecture:
            'Usa o mesmo contrato multimídia do ProjectDetailModal para adicionar capturas e links sem alterar componentes.',
          highlights: [
            'Preparado para documentação OpenAPI, notas de container e testes.',
            'Botões opcionais de Google Play e App Store aparecem apenas quando configurados.',
            'Consulte o guia de troca em client/README.md.',
          ],
          gallery: [
            {
              id: 'spring-slot',
              label: '01 Espaço',
              caption: 'Espaço reservado para futuro serviço em Java / Spring Boot.',
              kind: 'diagram',
              diagramKey: 'spring-boot-api',
            },
          ],
          links: {},
        },
      ],
      modal: {
        eyebrow: 'DETALHES DO PROJETO · ARQUITETURA',
        placeholderEyebrow: 'ESPAÇO RESERVADO · PRÉVIA',
        escHint: 'Esc para fechar',
        closeLabel: 'Fechar detalhes do projeto',
        architectureTab: 'Arquitetura',
        screenshotsTabPrefix: 'Capturas',
        overviewHeading: 'VISÃO GERAL E PROBLEMA',
        architectureHeading: 'ARQUITETURA E DECISÕES',
        highlightsHeading: 'DESTAQUES',
        liveWebsiteCta: 'Site no ar',
        githubRepoCta: 'Repositório GitHub',
        googlePlayCta: 'Google Play',
        appStoreCta: 'App Store',
        docsCta: 'Documentação',
        placeholderNote:
          'Links públicos ficam ocultos até a publicação. Configure-os em client/src/content/portfolio.ts.',
        noScreenshotsHint: 'Adicione imagens locais em gallery[] no portfolio.ts para ativar a aba de capturas.',
      },
      github: {
        heading: 'Mais no GitHub',
        kanji: '活動',
        contributionsSuffix: 'contribuições · últimos 12m',
        contributionsShortSuffix: 'contrib.',
        viewAllCta: 'Ver repositórios',
        viewAllMobileCta: 'Ver todos os repositórios no GitHub',
        snapshotNote: 'Atividade pública (snapshot: dez 2026) · Trabalho no SiDi/Samsung é privado',
        legendLess: 'Menos',
        legendMore: 'Mais',
        heatmapAriaLabel:
          'Mapa de contribuições públicas de 53 semanas no GitHub para DuduRPP somando 318 contribuições em dezembro de 2026',
        terminalTitle: 'zsh · DuduRPP',
      },
    },
    contact: {
      heading: 'Contato',
      kanji: '連絡',
      sectionNumber: '03',
      lead: [
        { text: 'Aberto a vagas pós-graduação de ' },
        { text: 'Engenheiro de Software e IA', tone: 'strong' },
        { text: ' a partir de ' },
        { text: 'agosto de 2027', tone: 'accent' },
        { text: ' · Disponível para relocação no Brasil, Japão ou Europa (passaporte europeu).' },
      ],
      copyEmail: 'Copiar e-mail',
      copiedEmail: 'Copiado!',
      copyFailedHint: 'Área de transferência indisponível — selecione e copie o endereço acima.',
      sendEmail: 'Enviar e-mail',
      map: {
        heading: 'Disponibilidade e mapa de relocação',
        eyebrow: 'DISPONIBILIDADE GLOBAL',
        targetDate: 'AGO 2027',
        metaRight: 'Base: Campinas (UTC-3) · Europa · Japão (UTC+9)',
        ariaLabel:
          'Mapa mundi pontilhado destacando Campinas, Brasil como base atual com arcos de relocação para Europa e Japão',
        locations: [
          {
            id: 'campinas',
            label: 'Campinas, BR',
            detail: 'Base atual',
            mapLabel: 'Campinas, Brasil',
            isBase: true,
            lat: -22.9099,
            lng: -47.0626,
            labelPlacement: 'bottom',
            labelWidth: 112,
          },
          {
            id: 'europe',
            label: 'Europa',
            detail: 'Passaporte europeu',
            mapLabel: 'Europa',
            lat: 49.5,
            lng: 10.5,
            labelPlacement: 'top',
            labelWidth: 74,
          },
          {
            id: 'japan',
            label: 'Japão',
            detail: 'JLPT N1',
            mapLabel: 'Japão',
            lat: 35.6762,
            lng: 139.6503,
            labelPlacement: 'bottom',
            labelWidth: 68,
          },
        ],
      },
    },
    footer: {
      location: '22.9°S · Campinas, Brasil',
      resume: 'Currículo',
      blogSoon: 'Blog (em breve)',
      backToTop: 'Topo',
    },
    resumeModal: {
      eyebrow: 'CURRÍCULO · PRÉVIA DE 1 PÁGINA',
      closeLabel: 'Fechar prévia do currículo',
      downloadPdf: 'Baixar PDF',
      printSavePdf: 'Imprimir / Salvar PDF',
      fullPageLink: 'Página inteira',
      noPdfNote: 'Use Imprimir / Salvar PDF para gerar uma página limpa ou adicione PDFs em public/resume/.',
    },
    resumeSheet: {
      backToPortfolio: 'Voltar ao portfólio',
      subtitle: 'Engenheiro de Software e IA · Backend e Sistemas',
      locationHeader: 'Campinas, SP, Brasil · Aberto a Brasil, Japão e Europa',
      passportHeader: 'Passaporte europeu',
      summaryHeading: 'RESUMO',
      summary:
        'Engenheiro de Software e IA (1+ ano de experiência) atuando no SiDi em app Windows (>100.000 MAU), ferramentas de teste e fluxos multiagentes. Buscando vagas em backend, sistemas ou IA a partir de ago 2027.',
      experienceHeading: 'EXPERIÊNCIA',
      experienceRoleLine: 'Engenheiro de Software (C++ / C#)',
      experienceClientSuffix: 'no SiDi (cliente Samsung)',
      experienceMetaLine:
        'Prêmio a Critério do Gestor (1º sem. 2026) · Alto Desempenho · Kanban (equipes de 10+ pessoas, Jira, Confluence) · Claude Code e ferramentas internas de IA da Samsung/SiDi',
      experienceBullets: [
        {
          lead: 'App Windows e Sync em Nuvem (>100.000 MAU):',
          body: 'App Windows baseado em Chromium (C++) e plug-in C# / WinUI 3 via nuvem da Samsung. Recursos, otimização SQL, testes unitários/mocks/integração, investigação de desempenho/falhas e VOCs (30+ pessoas no Brasil; Coreia do Sul, Vietnã e Índia).',
        },
        {
          lead: 'Ferramenta Interna de Testes de Rede:',
          body: 'App C#, .NET, UWP e WinUI 2 para testar dispositivos de rede Windows (Perforce, Jenkins, diagramas UML). Análise com auxílio de IA apontou 10+ problemas potenciais rastreados por severidade no Jira.',
        },
        {
          lead: 'EC de Notebooks, Drivers e Firmware UEFI:',
          body: 'Documentação UML inicial e suporte técnico em inglês para duas iniciativas da Samsung Coreia (Zephyr RTOS, I2C, UEFI, ACPI, EDK2, JTAG, WinDbg) e ajuste de build no GitHub Actions.',
        },
      ],
      educationHeading: 'FORMAÇÃO ACADÊMICA',
      educationDegreeLine: 'Engenharia de Computação · modalidade Sistemas de Computação (em andamento)',
      educationBullets: [
        '3º lugar no QS World University Rankings: Latin America & The Caribbean 2027; primeiro bacharelado em Ciência da Computação do Brasil (1969). Certificado de Estudos em Engenharia de Software (Instituto de Computação). Grupo Bennkyoukai (CEL Unicamp).',
        'Disciplinas: Algoritmos e Estruturas de Dados, POO, Bancos de Dados, Sistemas Operacionais, Sistemas Distribuídos, Redes, Computação Paralela/HPC, IA e Aprendizado de Máquina.',
      ],
      projectsHeading: 'PROJETOS',
      projectsRows: [
        {
          name: 'Shamu',
          urls: ['github.com/DuduRPP/shamu'],
          description:
            'Template de desenvolvimento orientado a IA e orquestração multiagentes: issues, especificações aprovadas, worktrees isolados e PRs revisados independentemente.',
        },
        {
          name: 'RPPDev Cloud Resume',
          urls: ['dudurpp.github.io/RPPDev', 'github.com/DuduRPP/RPPDev'],
          description:
            'Portfólio trilíngue em Astro, React, TypeScript e Tailwind CSS com CI no GitHub Pages. Hospedagem AWS, API de visitas e IaC pendentes.',
        },
      ],
      skillsHeading: 'COMPETÊNCIAS TÉCNICAS',
      skillsRows: [
        {
          label: 'Sistemas e engenharia:',
          value: 'C#, .NET, C++, SQL / PostgreSQL, WinUI 3, Git, Perforce, Jenkins, GitHub Actions',
        },
        {
          label: 'Backend, web e nuvem:',
          value: 'Python, Java, Django, Spring Boot, MongoDB, AWS, Docker, TypeScript, Astro, React, Tailwind CSS, Playwright',
        },
        {
          label: 'Engenharia de IA:',
          value: 'Claude Code, Codex / APIs de LLM, Gemini, MCP, Orquestração Multiagentes, RAG & Embeddings, Evals, MLOps',
        },
      ],
      certificationsLanguagesHeading: 'CERTIFICAÇÕES E IDIOMAS',
      certificationsLabel: 'Certificações:',
      certificationsValue:
        'AWS Certified Cloud Practitioner (CLF-C02) · AWS Certified AI Practitioner (AIF-C01)',
      languagesLabel: 'Idiomas:',
      languagesValue:
        'Português (Principal) · Inglês (Proficiente, Cambridge B2 First / CEFR B2) · Japonês (Proficiente, JLPT N1) · Espanhol (Intermediário) · Coreano (Básico)',
    },
    blog: {
      eyebrow: 'ARTIGOS · EM BREVE',
      kanji: '記事',
      heading: 'Notas de engenharia, em breve',
      body: 'Este espaço reunirá textos curtos sobre arquitetura backend, investigação de desempenho, infraestrutura do AWS Cloud Resume Challenge e fluxos multiagentes.',
      plannedLabel: 'Temas planejados',
      plannedTopics: [
        'Publicando o contador de visitas com API Gateway, Lambda, DynamoDB e IaC',
        'Fluxos de entrega test-first em Git worktrees isolados com Shamu',
        'Otimização prática de SQL e análise de falhas em apps de sincronização Windows',
      ],
      backToPortfolio: 'Voltar ao portfólio',
      viewResume: 'Ver currículo',
    },
  },
};
