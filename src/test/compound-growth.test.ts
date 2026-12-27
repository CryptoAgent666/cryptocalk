import { describe, expect, it } from 'vitest';
import { growWithContributions } from '../utils/compound-growth';
import { capInput } from '../utils/input-limits';

describe('growWithContributions', () => {
  it('matches the annuity formula over 40 years (the balance used to stop at year 30)', () => {
    const i = Math.pow(1 + 0.12 / 365, 365 / 12) - 1;
    const n = 480;
    const expected = 1000 * (1 + i) ** n + 100 * (((1 + i) ** n - 1) / i);
    const r = growWithContributions(1000, 100, 0.12, 365, 40);
    expect(r.balance / expected).toBeCloseTo(1, 9);
    expect(r.deposited).toBe(49_000);
    expect(r.rows).toHaveLength(40);
    expect(r.rows[39].balance).toBe(r.balance);
  });
  it('counts part of a year', () => {
    const r = growWithContributions(1000, 100, 0.12, 12, 2.5);
    const expected = 1000 * 1.01 ** 30 + 100 * ((1.01 ** 30 - 1) / 0.01);
    expect(r.balance).toBeCloseTo(expected, 6);
    expect(r.deposited).toBe(4000);
    expect(r.rows.map((x) => x.year)).toEqual([1, 2, 2.5]);
  });
  it('keeps contributions when the term is under a year', () => {
    expect(growWithContributions(0, 100, 0.12, 12, 0.5).balance).toBeCloseTo(615.2015, 3);
  });
});

it('capInput shows the limit in the field and leaves everything else alone', () => {
  expect(capInput('100000', 600)).toBe('600');
  expect(['24', '', '2.', '-'].map((v) => capInput(v, 600))).toEqual(['24', '', '2.', '-']);
});
