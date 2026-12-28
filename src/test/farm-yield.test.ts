import { describe, expect, it } from 'vitest';
import { bestInterval, daysToCoverGas, farmGrowth, farmResult, nominalRate } from '../utils/farm-yield';

const base = { deposit: 1000, nominal: nominalRate(0.5, 'APY'), days: 365, gasEntry: 0.1, gasExit: 0.1, gasHarvest: 0.1, il: 0.02 };

describe('farm yield', () => {
  it('daily harvests of an APY give exactly that APY', () => {
    expect(farmGrowth(1000, nominalRate(0.5, 'APY'), 365, 1)).toBeCloseTo(500, 6);
  });

  it('rarer harvests give less, never more than the nominal rate allows', () => {
    const g = [1, 7, 14, 30].map((e) => farmGrowth(1000, base.nominal, 365, e));
    for (let k = 1; k < g.length; k++) expect(g[k]).toBeLessThan(g[k - 1]);
    expect(g[3]).toBeGreaterThan(1000 * base.nominal);
  });

  it('best interval is the one with the highest net result', () => {
    const every = [1, 7, 14, 30];
    for (const gas of [0, 0.01, 0.1, 1, 10, 50]) for (const deposit of [100, 1000, 50_000]) {
      const i = { ...base, deposit, gasHarvest: gas };
      const best = bestInterval(i, every);
      for (const e of every) expect(farmResult(i, best).net).toBeGreaterThanOrEqual(farmResult(i, e).net - 1e-6);
    }
    expect(bestInterval({ ...base, gasHarvest: 0 }, every)).toBe(1);
    expect(bestInterval({ ...base, gasHarvest: 50 }, every)).toBe(30);
  });

  it('counts the gas already paid when it looks for the day the gas is covered', () => {
    expect(daysToCoverGas({ ...base, gasEntry: 10, gasExit: 10, gasHarvest: 0 }, 7)).toBe(18);
    expect(daysToCoverGas({ ...base, deposit: 10, gasHarvest: 50 }, 1, 500)).toBeNull();
  });
});
