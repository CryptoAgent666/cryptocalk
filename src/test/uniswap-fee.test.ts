import { describe, expect, it } from 'vitest';
import { activeShare, uniswapProtocolShare } from '../utils/uniswap-fee';

describe('uniswapProtocolShare', () => {
  it('matches the rates read from the pools', () => {
    expect([0.01, 0.05, 0.3, 1].map((tier) => uniswapProtocolShare(tier).label)).toEqual(['1/4', '1/4', '1/6', '1/6']);
  });

  it('leaves providers 0.25% of a 0.3% fee', () => {
    expect(0.3 * (1 - uniswapProtocolShare(0.3).share)).toBeCloseTo(0.25, 10);
  });
});

describe('activeShare', () => {
  it('is deposit over the new pool size when everyone uses the same range', () => {
    expect(activeShare(10_000, 9, 990_000, 9)).toBeCloseTo(0.01, 10);
  });

  it('falls when the others are more concentrated', () => {
    expect(activeShare(10_000, 9.5, 60e6, 5)).toBeCloseTo(0.000317, 6);
    expect(activeShare(10_000, 9.5, 60e6, 1)).toBeGreaterThan(4 * activeShare(10_000, 9.5, 60e6, 5));
  });

  it('is zero for an empty position', () => {
    expect(activeShare(0, 9, 1e6, 5)).toBe(0);
  });
});
