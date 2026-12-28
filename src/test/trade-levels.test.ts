import { describe, expect, it } from 'vitest';
import { TP_LEVEL_MULTIPLES, breakEvenPrice, levelsMakeSense } from '../utils/trade-levels';
import { compareAveraging } from '../utils/value-averaging';

describe('trade levels', () => {
  it('auto take-profit levels average to the requested ratio', () => {
    const splits: Record<number, number[]> = { 1: [1], 2: [0.5, 0.5], 3: [0.5, 0.3, 0.2] };
    for (const n of [1, 2, 3]) {
      expect(TP_LEVEL_MULTIPLES[n].reduce((s, m, i) => s + m * splits[n][i], 0)).toBeCloseTo(1, 12);
    }
  });

  it('spots a stop or a target on the wrong side', () => {
    expect(levelsMakeSense(100, 95, [110, 120], false)).toBe(true);
    expect(levelsMakeSense(100, 95, [110, 90], false)).toBe(false);
    expect(levelsMakeSense(100, 105, [90], true)).toBe(true);
    expect(levelsMakeSense(100, 95, [90], true)).toBe(false);
  });

  it('the break-even price returns exactly the money spent, fees included', () => {
    const long = breakEvenPrice(50_000, 0.9, 0.5, false);
    expect(long * (1 - 0.005)).toBeCloseTo(50_000 * 1.009, 6);
    const short = breakEvenPrice(50_000, 0.9, 0.5, true);
    expect(50_000 * (1 - 0.009)).toBeCloseTo(short * 1.005, 6);
  });
});

describe('value averaging', () => {
  const base = { budget: 12_000, months: 12, monthly: 1_000, startPrice: 50_000, backLoaded: false };

  it('gives both plans the same result when the price never moves', () => {
    const r = compareAveraging({ ...base, volatility: 0 });
    expect(r.medianGapPct).toBeCloseTo(0, 9);
    expect(r.dva.invested).toBeCloseTo(12_000, 6);
    expect(r.dca.averageCost).toBeCloseTo(50_000, 6);
  });

  it('is repeatable, never overspends and pays a lower average price on a choppy market', () => {
    const r = compareAveraging({ ...base, volatility: 0.25 });
    expect(r).toEqual(compareAveraging({ ...base, volatility: 0.25 }));
    expect(r.dva.invested).toBeLessThanOrEqual(12_000);
    expect(r.dva.averageCost).toBeLessThan(r.dca.averageCost);
    expect(r.dvaAhead).toBeGreaterThan(0);
    expect(r.dvaAhead).toBeLessThan(1);
  });
});
