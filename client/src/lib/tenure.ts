export type TenureLocale = 'en' | 'ja' | 'pt-BR';

export interface YearMonth {
  year: number;
  month: number; // 1-12
}

export function computeElapsedMonths(start: YearMonth, now: Date = new Date()): number {
  const currentYear = now.getUTCFullYear();
  const currentMonth = now.getUTCMonth() + 1;
  const totalMonths = (currentYear - start.year) * 12 + (currentMonth - start.month);
  return Math.max(0, totalMonths);
}

export function formatTenure(
  start: YearMonth,
  locale: TenureLocale,
  now: Date = new Date(),
): string {
  const totalMonths = computeElapsedMonths(start, now);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (locale === 'ja') {
    if (years === 0) return `${months}か月`;
    if (months === 0) return `${years}年`;
    return `${years}年${months}か月`;
  }

  if (locale === 'pt-BR') {
    const yearLabel = years === 1 ? '1 ano' : `${years} anos`;
    const monthLabel = months === 1 ? '1 mês' : `${months} meses`;
    if (years === 0) return monthLabel;
    if (months === 0) return yearLabel;
    return `${yearLabel} e ${monthLabel}`;
  }

  const yearLabel = years === 1 ? '1 yr' : `${years} yrs`;
  const monthLabel = months === 1 ? '1 mo' : `${months} mos`;
  if (years === 0) return monthLabel;
  if (months === 0) return yearLabel;
  return `${yearLabel} ${monthLabel}`;
}
