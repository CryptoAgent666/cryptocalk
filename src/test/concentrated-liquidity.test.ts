import { describe, expect, it } from 'vitest';
import { impermanentLoss, rangeEfficiency, rangeForecast, unitValue } from '../utils/concentrated-liquidity';

const range = (width: number) => ({ p: 1600, pa: 1600 * (1 - width), pb: 1600 * (1 + width) });

describe('concentrated liquidity', () => {
  it('matches the known efficiency 1 / (1 − (pa/pb)^¼) for a range that is symmetric in ratio', () => {
    const k = 1.2;
    expect(rangeEfficiency({ p: 100, pa: 100 / k, pb: 100 * k })).toBeCloseTo(1 / (1 - (1 / (k * k)) ** 0.25), 8);
    expect(rangeEfficiency(range(0.2))).toBeCloseTo(10.378, 2);
  });

  it('tends to the V2 loss when the range covers almost every price', () => {
    expect(impermanentLoss({ p: 1, pa: 1e-9, pb: 1e9 }, 2)).toBeCloseTo((2 * Math.SQRT2) / 3 - 1, 3);
  });

  it('loses nothing at the starting price and more than V2 at the edges', () => {
    expect(impermanentLoss(range(0.2), 1600)).toBeCloseTo(0, 12);
    expect(impermanentLoss(range(0.2), 1280)).toBeCloseTo(-0.0637, 3);
    expect(impermanentLoss(range(0.2), 1920)).toBeCloseTo(-0.0435, 3);
  });

  it('is continuous at both ends of the range', () => {
    for (const s of [1280, 1920]) expect(unitValue(s * (1 + 1e-9), 1280, 1920)).toBeCloseTo(unitValue(s * (1 - 1e-9), 1280, 1920), 5);
  });

  it('agrees with a simulation of random prices', () => {
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const gauss = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
    const r = range(0.2); const runs = 4000; const steps = 300; const sd = 0.62 * Math.sqrt(30 / 365 / steps);
    let inside = 0; let value = 0;
    for (let n = 0; n < runs; n += 1) {
      let s = r.p;
      for (let i = 0; i < steps; i += 1) { s *= Math.exp(sd * gauss() - (sd * sd) / 2); if (s > r.pa && s < r.pb) inside += 1; }
      value += unitValue(s, r.pa, r.pb);
    }
    const f = rangeForecast(r, 62, 30);
    expect(Math.abs(f.timeInRange - inside / runs / steps)).toBeLessThan(0.015);
    expect(Math.abs(f.expectedLoss - (1 - value / runs / unitValue(r.p, r.pa, r.pb)))).toBeLessThan(0.006);
  });

  it('keeps a stable pair in range most of the time and handles the extremes', () => {
    expect(rangeForecast({ p: 1, pa: 0.999, pb: 1.001 }, 0.5, 30).timeInRange).toBeGreaterThan(0.6);
    expect(rangeForecast(range(0.2), 0, 30)).toEqual({ timeInRange: 1, expectedLoss: 0 });
    expect(rangeForecast({ p: 1000, pa: 1280, pb: 1920 }, 0, 30).timeInRange).toBe(0);
    for (const v of [1e-6, 1e4, 1e12]) {
      const f = rangeForecast(range(0.2), v, 365);
      expect(Number.isFinite(f.timeInRange) && Number.isFinite(f.expectedLoss)).toBe(true);
    }
    expect(rangeForecast({ p: 1600, pa: 0, pb: 1920 }, 62, 30).timeInRange).toBeGreaterThan(0.8);
    expect(impermanentLoss({ p: 1600, pa: 0, pb: 1920 }, 0)).toBe(-1);
  });
});
