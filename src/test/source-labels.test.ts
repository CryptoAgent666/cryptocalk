import { describe, expect, it } from 'vitest';
import ledger from '../data/regulatory-constants.canonical.json';
import { INTERNAL, SOURCE_LABELS, sourceValue } from '../data/source-labels';
import { LEDGER_COMPONENT_BY_SLUG, verificationFor } from '../data/source-ledger';

const rules = ledger.constants.filter((c) => c.status !== 'removed' && c.is_regulatory !== false && !INTERNAL.has(c.id));

describe('"Where these numbers come from"', () => {
  it('has a name in both languages for every rule, and none for a rule that is gone', () => {
    expect(rules.filter((c) => !SOURCE_LABELS[c.id]).map((c) => c.id)).toEqual([]);
    const ids = new Set(rules.map((c) => c.id));
    expect(Object.keys(SOURCE_LABELS).filter((id) => !ids.has(id))).toEqual([]);
  });

  it('prints values a reader can use', () => {
    const row = (id: string, lang: 'en' | 'ru') => { const c = rules.find((x) => x.id === id)!; return sourceValue(id, c.value, c.unit, lang); };
    expect(row('TaxCalculator__us.brackets', 'en')).toBe('10–37%, 7 rates');
    expect(row('TaxLossHarvestingCalculator__us.tax_bracket_presets', 'ru')).toBe('10–37%, ставок: 7');
    expect(row('TaxCalculator__at.flat_rate', 'ru')).toBe('27,5%');
    expect(row('TaxCalculator__uk.cgt_annual_exemption', 'en')).toBe('£3,000 a year');
    expect(row('TaxCalculator__nl.box3_tax_free_threshold', 'ru')).toBe('€59\u00a0357 на человека');
    expect(row('InheritanceTaxCalculator__de.erbschaftsteuer_exemptions', 'en')).toBe('€500,000, €400,000, €20,000');
    expect(row('HalvingCalculator__HALVINGS', 'en')).toBe('2012, 2016, 2020, 2024');
    expect(row('GpuMiningCalculator__COINS.ERGO.blockReward / blockTime', 'en')).toBe('3 ERG every 120 seconds');
  });

  it('shows no working notes, and no English on the Russian pages', () => {
    for (const comps of Object.values(LEDGER_COMPONENT_BY_SLUG)) {
      for (const lang of ['en', 'ru'] as const) {
        for (const r of verificationFor(comps, lang)?.rows ?? []) {
          expect(`${r.what} ${r.value}`).not.toMatch(/NaN|undefined|[{}[\]]|blockReward|\be\d/);
          if (lang === 'ru') expect(`${r.what} ${r.value}`).not.toMatch(/\b(rates?|days|years?|seconds|per|tax)\b|\d\.\d/);
        }
      }
    }
  });
});
