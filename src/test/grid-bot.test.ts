import { describe, expect, it } from 'vitest';
import { gridBot, type GridInput } from '../utils/grid-bot';

const base: GridInput = { lower: 45_000, upper: 55_000, grids: 20, invest: 10_000, fee: 0.001, type: 'arithmetic', vol: 0.6 };

describe('grid bot', () => {
  it('splits the money so that every interval trades the same quantity', () => {
    const r = gridBot(base)!;
    // 10 buy lines below 50,000 (45,000…49,500) and 10 intervals bought at 50,000.
    expect(r.qty).toBeCloseTo(10_000 / (472_500 + 500_000), 10);
    expect(r.step).toBeCloseTo(500, 9);
    expect(r.perGrid).toBe(500);
  });

  it('charges the fee on turnover, not on the profit', () => {
    const r = gridBot(base)!;
    expect(r.grossPerCycle).toBeCloseTo(r.qty * 500, 9);
    // 0.1% of a buy and a sell around $50,000 is $100 of the $500 step.
    expect(r.feePerCycle).toBeCloseTo(r.qty * 100, 6);
    expect(r.netPerCycle).toBeCloseTo(4.113, 2);
  });

  it('loses money when the step is no wider than two fees', () => {
    const r = gridBot({ ...base, grids: 200 })!; // $50 step = 0.1%, fees 0.2%
    expect(r.netPerCycle).toBeLessThan(0);
    const g = gridBot({ ...base, type: 'geometric', grids: 40 })!;
    expect(g.netPctMin).toBeCloseTo(g.netPctMax, 10);
    const ratio = Math.pow(55 / 45, 1 / 40);
    expect(g.netPctMin).toBeCloseTo(ratio * 0.999 - 1.001, 10);
  });

  it('values both borders from the coins held there', () => {
    const r = gridBot({ ...base, fee: 0 })!;
    expect(r.atLower).toBeCloseTo(r.qty * 20 * 45_000 - 10_000, 6);
    expect(r.atUpper).toBeCloseTo(r.qty * 27_500, 6); // 500 + 1,000 + … + 5,000
  });

  it('has a zero expected result on a trendless price before fees', () => {
    // Fair random walk on the grid lines, exact expectations: from line 10 of 20 it takes 10·10 moves to leave.
    const r = gridBot({ ...base, fee: 0 })!;
    const cycles = (10 * 10) / 2;
    // The first sale of each upper interval is already inside atUpper, so count the cycles beyond it.
    const firstSales = 10 * r.qty * 500;
    const expected = cycles * r.grossPerCycle + 0.5 * r.atLower + 0.5 * (r.atUpper - firstSales);
    expect(expected).toBeCloseTo(0, 6);
  });

  it('matches a simulated walk for the pace and the time in range', () => {
    const r = gridBot({ ...base, fee: 0 })!;
    let seed = 12345;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
    const dt = 1 / 365 / 288; // five minutes
    const sd = 0.6 * Math.sqrt(dt);
    let days = 0; let sales = 0;
    const paths = 400;
    for (let p = 0; p < paths; p++) {
      let s = 50_000; let line = 10; let t = 0;
      while (s > 45_000 && s < 55_000) {
        const z = Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
        s *= 1 + sd * z; t++;
        while (s >= 45_000 + (line + 1) * 500 && line < 20) { line++; sales++; }
        while (s <= 45_000 + (line - 1) * 500 && line > 0) line--;
      }
      days += t / 288;
    }
    expect(days / paths / r.daysInRange).toBeGreaterThan(0.88);
    expect(days / paths / r.daysInRange).toBeLessThan(1.15);
    const perDay = sales / days;
    expect(perDay / r.cyclesPerDay).toBeGreaterThan(0.8);
    expect(perDay / r.cyclesPerDay).toBeLessThan(1.15);
  });

  it('gives no pace outside the range and rejects impossible input', () => {
    const r = gridBot({ ...base, spot: 60_000 })!;
    expect(r.inRange).toBe(false);
    expect(r.cyclesPerDay).toBe(0);
    expect(r.atUpper).toBe(0);
    expect(gridBot({ ...base, upper: 45_000 })).toBeNull();
    expect(gridBot({ ...base, grids: 1 })).toBeNull();
    expect(gridBot({ ...base, invest: 0 })).toBeNull();
  });
});
