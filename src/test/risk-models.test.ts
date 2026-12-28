import { describe, expect, it } from 'vitest';
import { s2fModelPrice } from '../utils/stock-to-flow';
import { normCdf, valueAtRisk } from '../utils/value-at-risk';
import { riskOfRuin, ruinRoot } from '../utils/risk-of-ruin';

function rng(seed: number) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}

describe('value at risk', () => {
  it('knows the normal distribution', () => {
    expect(normCdf(0)).toBeCloseTo(0.5, 7);
    expect(normCdf(-1.6449)).toBeCloseTo(0.05, 5);
    expect(normCdf(2.3263)).toBeCloseTo(0.99, 5);
  });

  it('agrees with the linear formula for small moves', () => {
    const r = valueAtRisk(0.01, 1, '95')!;
    expect(r.varPct).toBeCloseTo(0.016449, 3);
    expect(r.esPct).toBeCloseTo(0.0206, 3);
  });

  it('never loses more than the portfolio', () => {
    // The old "Stress Test" preset: 8% a day, 30 days, 99% used to show a loss of 102%.
    const r = valueAtRisk(0.08, 30, '99')!;
    expect(r.varPct).toBeCloseTo(0.639, 3);
    expect(r.esPct).toBeGreaterThan(r.varPct);
    for (const d of [90, 3650, 1e6]) {
      const x = valueAtRisk(0.5, d, '99')!;
      expect(x.varPct).toBeLessThanOrEqual(1);
      expect(x.esPct).toBeLessThanOrEqual(1);
      expect(x.esPct).toBeGreaterThanOrEqual(x.varPct);
    }
  });

  it('matches a simulated tail', () => {
    const rnd = rng(7);
    const s = 0.04 * Math.sqrt(7);
    const losses: number[] = [];
    for (let i = 0; i < 200_000; i++) {
      const z = Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
      losses.push(1 - Math.exp(s * z));
    }
    losses.sort((a, b) => b - a);
    const tail = losses.slice(0, 10_000);
    const r = valueAtRisk(0.04, 7, '95')!;
    expect(tail[tail.length - 1]).toBeCloseTo(r.varPct, 2);
    expect(tail.reduce((a, b) => a + b, 0) / tail.length).toBeCloseTo(r.esPct, 2);
  });
});

describe('risk of ruin', () => {
  it('equals the textbook formula for even bets', () => {
    expect(ruinRoot(0.55, 1)).toBeCloseTo(0.45 / 0.55, 12);
    expect(riskOfRuin(0.55, 1, 2, 20)).toBeCloseTo((0.45 / 0.55) ** 10, 12);
  });

  it('is certain without an edge', () => {
    expect(riskOfRuin(0.4, 1.2, 5, 40)).toBe(1);
    expect(riskOfRuin(0.5, 1, 1, 10)).toBe(1);
  });

  it('solves the equation for other payoffs', () => {
    for (const [p, rr] of [[0.45, 1.8], [0.5, 1.5], [0.3, 3], [0.7, 0.6], [0.34, 2]] as const) {
      const x = ruinRoot(p, rr);
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(1);
      expect(p * x ** (rr + 1) - x + (1 - p)).toBeCloseTo(0, 10);
    }
    expect(riskOfRuin(0.45, 1.8, 2, 30)).toBeCloseTo(0.0146, 3);
  });

  it('matches a simulated account', () => {
    const rnd = rng(42);
    const [p, rr, units] = [0.45, 2, 6] as const;
    let ruined = 0;
    const paths = 20_000;
    for (let i = 0; i < paths; i++) {
      let s = 0;
      while (s > -units && s < 90) s += rnd() < p ? rr : -1;
      if (s <= -units) ruined++;
    }
    expect(ruined / paths).toBeCloseTo(ruinRoot(p, rr) ** units, 2);
  });
});

describe('stock-to-flow', () => {
  it('reproduces the published worked example (S2F 25.8 gives about $8,800)', () => {
    expect(s2fModelPrice(25.8)).toBeGreaterThan(8_700);
    expect(s2fModelPrice(25.8)).toBeLessThan(8_900);
  });
  it('one halving multiplies the model price about tenfold', () => {
    expect(s2fModelPrice(120) / s2fModelPrice(60)).toBeCloseTo(10.27, 2);
  });
});
