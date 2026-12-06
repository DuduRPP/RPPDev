import type { Locale } from './site-config';
import type { PortfolioLocaleContent } from './portfolio-types';
import { enPortfolio } from './locales/en';
import { jaPortfolio } from './locales/ja';
import { ptBrPortfolio } from './locales/pt-br';

export * from './portfolio-types';

export const portfolioContent: Record<Locale, PortfolioLocaleContent> = {
  en: enPortfolio,
  ja: jaPortfolio,
  'pt-BR': ptBrPortfolio,
};
