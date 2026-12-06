import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatTenure } from '../src/lib/tenure.ts';

const START = { year: 2025, month: 10 };

const cases = [
  {
    label: '1 year 2 months (Dec 2026)',
    now: new Date('2026-12-06T12:00:00Z'),
    expected: { en: '1 yr 2 mos', ja: '1年2か月', 'pt-BR': '1 ano e 2 meses' },
  },
  {
    label: 'exact 1 year (Oct 2026)',
    now: new Date('2026-10-01T12:00:00Z'),
    expected: { en: '1 yr', ja: '1年', 'pt-BR': '1 ano' },
  },
  {
    label: '1 year 1 month singular (Nov 2026)',
    now: new Date('2026-11-01T12:00:00Z'),
    expected: { en: '1 yr 1 mo', ja: '1年1か月', 'pt-BR': '1 ano e 1 mês' },
  },
  {
    label: 'exact 2 years plural (Oct 2027)',
    now: new Date('2027-10-01T12:00:00Z'),
    expected: { en: '2 yrs', ja: '2年', 'pt-BR': '2 anos' },
  },
  {
    label: '2 years 2 months plural (Dec 2027)',
    now: new Date('2027-12-01T12:00:00Z'),
    expected: { en: '2 yrs 2 mos', ja: '2年2か月', 'pt-BR': '2 anos e 2 meses' },
  },
  {
    label: '1 month singular (Nov 2025)',
    now: new Date('2025-11-01T12:00:00Z'),
    expected: { en: '1 mo', ja: '1か月', 'pt-BR': '1 mês' },
  },
  {
    label: 'zero-month start boundary (Oct 2025)',
    now: new Date('2025-10-01T12:00:00Z'),
    expected: { en: '0 mos', ja: '0か月', 'pt-BR': '0 meses' },
  },
  {
    label: 'pre-start date floors to zero months',
    now: new Date('2025-05-15T12:00:00Z'),
    expected: { en: '0 mos', ja: '0か月', 'pt-BR': '0 meses' },
  },
];

for (const scenario of cases) {
  test(`formats localized tenure for ${scenario.label}`, () => {
    assert.equal(formatTenure(START, 'en', scenario.now), scenario.expected.en);
    assert.equal(formatTenure(START, 'ja', scenario.now), scenario.expected.ja);
    assert.equal(formatTenure(START, 'pt-BR', scenario.now), scenario.expected['pt-BR']);
  });
}
