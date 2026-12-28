import { describe, expect, it } from 'vitest';
import {
  REFERENCE_TABLE_SLUGS, breakEvenGap, breakEvenWinRate, lossesToHalf, loopLeverage, moveForShift, pairVolatility,
  priceImpact, referenceTable,
} from '../data/reference-tables';
import { CALCULATOR_CATEGORY } from '../data/calculator-category-map';

const cell = (slug: string, lang: string, row: string, col: number) =>
  referenceTable(slug, lang)!.rows.find((r) => r[0] === row)![col];

describe('reference tables', () => {
  it('belong to calculators that exist and are complete in the languages they are shown in', () => {
    const known = Object.keys(CALCULATOR_CATEGORY);
    for (const slug of [...REFERENCE_TABLE_SLUGS.both, ...REFERENCE_TABLE_SLUGS.ruOnly]) {
      expect(known, slug).toContain(slug);
      for (const lang of REFERENCE_TABLE_SLUGS.both.includes(slug) ? ['en', 'ru'] : ['ru']) {
        const t = referenceTable(slug, lang)!;
        for (const text of [t.title, t.intro, t.note, ...t.head]) expect(text, `${slug} ${lang}`).toBeTruthy();
        for (const row of t.rows) {
          expect(row.length, `${slug} ${lang}`).toBe(t.head.length);
          for (const c of row) expect(c, `${slug} ${lang}`).not.toMatch(/NaN|undefined|∞|Infinity|^$/);
        }
        if (lang === 'ru') expect([t.title, t.intro, t.note, ...t.head].join(' '), slug).toMatch(/[а-я]/);
      }
    }
    for (const slug of REFERENCE_TABLE_SLUGS.ruOnly) expect(referenceTable(slug, 'en')).toBeNull();
    expect(referenceTable('gwei-converter', 'en')).toBeNull();
  });

  it('formulas agree with simulated trades', () => {
    // Pool: swap step by step against x·y = k and compare with the price before the trade.
    const x = 1_000_000, y = 1_000_000, net = 100_000 * 0.997;
    const out = y - (x * y) / (x + net);
    expect(priceImpact(0.05, 0.3)).toBeCloseTo(1 - out / net, 12);

    // Loops: deposit, borrow, deposit again.
    let total = 1, last = 1;
    for (let i = 0; i < 3; i++) { last *= 0.6; total += last; }
    expect(loopLeverage(0.6, 3)).toBeCloseTo(total, 12);

    // Arbitrage at the break-even gap leaves exactly nothing.
    const gap = breakEvenGap(1000, 0.4, 1);
    expect(1000 * (1 + gap) * 0.996 - 1000 * 1.004 - 1).toBeCloseTo(0, 9);

    // Rebalancing: after the move the weight is the target plus the shift.
    const m = 1 + moveForShift(0.25, 0.1);
    expect((0.25 * m) / (0.25 * m + 0.75)).toBeCloseTo(0.35, 12);

    // The last loss is the one that takes the account below half.
    for (const r of [0.01, 0.02, 0.03, 0.05, 0.1]) {
      const n = lossesToHalf(r);
      expect((1 - r) ** n).toBeLessThanOrEqual(0.5);
      expect((1 - r) ** (n - 1)).toBeGreaterThan(0.5);
    }
    expect(breakEvenWinRate(2) * 2 - (1 - breakEvenWinRate(2))).toBeCloseTo(0, 12);
    expect(pairVolatility(50, 62, 1)).toBeCloseTo(56, 12);
    expect(pairVolatility(50, 50, -1)).toBeCloseTo(0, 6);
  });

  it('say what the notes under them claim', () => {
    expect(cell('trade-expectancy-calculator', 'en', '2.0', 1)).toBe('33.3%');
    expect(cell('perpetual-futures-calculator', 'en', '10x', 2)).toBe('9.5%');
    expect(cell('looping-yield-calculator', 'en', '3', 2)).toBe('2.18x');
    expect(loopLeverage(0.6, 3) / 2.5).toBeCloseTo(0.87, 2);
    expect(cell('sharpe-calculator', 'en', '1.00', 1)).toBe('15.9%');
    expect(cell('sharpe-calculator', 'ru', '2,00', 4)).toBe('<0,1%');
    expect(cell('crypto-loan-calculator', 'ru', '50%', 2)).toBe('39,8%');
    expect(cell('crypto-correlation-calculator', 'en', '0.9', 2)).toMatch(/^[23]%$/);
    expect(cell('uniswap-calculator', 'en', '±5%', 1)).toBe('40.5x');
    expect(cell('grid-trading-calculator', 'en', '150', 2)).toMatch(/^−\$/);
    expect(cell('position-size-calculator', 'ru', '2%', 2)).toBe('35');
  });
});
