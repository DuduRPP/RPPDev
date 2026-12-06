import type { Locale } from './site-config';
import type { YearMonth } from '../lib/tenure';

export type InlineTone = 'plain' | 'strong' | 'accent';

export interface TextSpan {
  text: string;
  tone?: InlineTone;
}

export interface ExperienceSubProject {
  index: string;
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
    primaryAria: string;
    mobileAria: string;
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
    navAria: string;
  };
  resumeModal: {
    eyebrow: string;
    closeLabel: string;
    downloadPdf: string;
    printSavePdf: string;
    fullPageLink: string;
    previewDescription: string;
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
  { name: 'Rust', icon: '/images/tech/rust.svg', darkPlate: true },
] as const;

export const sharedSystemsSkills: readonly SkillItem[] = [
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

export const sharedBackendSkills: readonly SkillItem[] = [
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
