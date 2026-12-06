export type Locale = 'en' | 'ja' | 'pt-BR';

export interface LanguageOption {
  locale: Locale;
  prefix: '' | '/ja' | '/pt-br';
  shortLabel: string;
  label: string;
  flag: 'gb' | 'jp' | 'br';
}

export const displayName = 'Eduardo Rambauske';
export const displayNameKatakana = 'エドアルド ハンバウスケ';
export const shortFirstName = 'Eduardo';
export const monogram = 'ER';

export const languages: readonly LanguageOption[] = [
  { locale: 'en', prefix: '', shortLabel: 'EN', label: 'English', flag: 'gb' },
  { locale: 'ja', prefix: '/ja', shortLabel: 'JA', label: '日本語', flag: 'jp' },
  { locale: 'pt-BR', prefix: '/pt-br', shortLabel: 'PT', label: 'Português (Brasil)', flag: 'br' },
] as const;

export type PortraitMode = 'placeholder' | 'photo' | 'coding-avatar';

export type OrganizationId = 'sidi' | 'unicamp';

export interface OrganizationLogo {
  lightSrc: string;
  darkSrc?: string;
  width: number;
  height: number;
  provenance: string;
}

export const organizations: Record<
  OrganizationId,
  { id: OrganizationId; monogram: string; logo?: OrganizationLogo }
> = {
  sidi: { id: 'sidi', monogram: 'SiDi' },
  unicamp: { id: 'unicamp', monogram: 'IC' },
};

export const siteConfig = {
  /** Replace with your real public contact email before going live. */
  email: 'eduardo@example.com',
  coordinates: '22.9°S · 47.0°W',
  portraitCaption: 'エドアルド · 22.9°S · Campinas, BR',
  socials: {
    github: 'https://github.com/DuduRPP',
    githubRepos: 'https://github.com/DuduRPP?tab=repositories',
    githubHandle: 'github.com/DuduRPP',
    linkedin: 'https://www.linkedin.com/in/eduardorambauske/',
    linkedinHandle: 'linkedin.com/in/eduardorambauske',
  },
  portrait: {
    /** Set to 'photo' and drop your portrait file into public/images/portrait.jpg (or .webp). */
    defaultSide: 'placeholder' as PortraitMode,
    photoSrc: null as string | null,
    photoWidth: 488,
    photoHeight: 600,
    avatarPosterSrc: '/images/coding-avatar.png',
    avatarGifSrc: '/images/coding-avatar.gif',
    avatarWidth: 410,
    avatarHeight: 338,
  },
  interactionDefaults: {
    avatarSwitcher: 'flip-3d' as const,
    heroTreatment: 'open-shoji' as const,
    githubWidget: 'terminal' as const,
  },
  /** Place PDF files inside client/public/resume/ matching these names to enable Download PDF buttons. */
  resumePdfs: {
    en: 'resume-en.pdf',
    ja: 'resume-ja.pdf',
    'pt-BR': 'resume-pt-br.pdf',
  } as Record<Locale, string>,
  blog: {
    enabled: false,
    comingSoon: true,
  },
  visitorCounterApi: (import.meta.env?.PUBLIC_VISITOR_COUNTER_API ?? '').trim(),
} as const;
