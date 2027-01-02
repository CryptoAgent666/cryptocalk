import { describe, expect, it } from 'vitest';
import { blackScholes, chanceAboveStrike, impliedCallVol } from '../utils/black-scholes';

describe('implied volatility of a call premium', () => {
  it('returns the volatility the premium was priced with', () => {
    for (const [strike, days, iv] of [[105, 30, 60], [100, 14, 41], [91, 30, 90], [123, 60, 55]]) {
      const { price } = blackScholes(100, strike, days, iv, true);
      expect(impliedCallVol(100, strike, days, price)).toBeCloseTo(iv, 3);
    }
  });
  it('has no answer for a premium below the intrinsic value or above the price itself', () => {
    expect(impliedCallVol(100, 90, 30, 9)).toBeNull();
    expect(impliedCallVol(100, 90, 30, 100)).toBeNull();
  });
});

describe('chance that the price ends above the strike', () => {
  it('equals N(d2) worked out by hand', () => {
    const { price } = blackScholes(100, 105, 30, 60, true);
    // N(d2): d1 = (ln(100/105) + 0.18 * 30/365) / (0.6 * sqrt(30/365)) = -0.1976, d2 = -0.3696
    expect(chanceAboveStrike(100, 105, 30, price)).toBeCloseTo(0.3558, 3);
  });
  it('grows with the premium for a strike above the price and is near certain deep in the money', () => {
    expect(chanceAboveStrike(100, 120, 30, 4)!).toBeGreaterThan(chanceAboveStrike(100, 120, 30, 1)!);
    expect(chanceAboveStrike(100, 50, 10, 50.0001)!).toBeGreaterThan(0.99);
  });
});
