import { describe, expect, it } from 'vitest';
import { BRIDGES, NETWORKS, bridgeCosts } from '../data/bridges';
import MEASURED from '../data/bridge-quotes.json';

describe('bridge costs', () => {
  it('gives the measured prices back at $1,000 and $10,000', () => {
    for (const [key, row] of Object.entries(MEASURED.quotes)) {
      const [from, to] = key.split('>');
      for (const [i, amount] of [1000, 10000].entries()) {
        for (const cost of bridgeCosts(from, to, amount)) {
          const quote = (row as Record<string, { fee: number[]; message: number; gas: number }>)[cost.id];
          expect(cost.fee, `${key} ${cost.id}`).toBeCloseTo(quote.fee[i], 6);
          expect(cost.total).toBeCloseTo(quote.fee[i] + quote.message + quote.gas, 6);
        }
      }
    }
  });

  it('knows every bridge in the data and only networks from the list', () => {
    for (const [key, row] of Object.entries(MEASURED.quotes)) {
      for (const chain of key.split('>')) expect(NETWORKS).toContain(chain);
      for (const id of Object.keys(row)) expect(BRIDGES).toHaveProperty(id);
    }
  });

  it('never keeps more than the transfer or less than nothing', () => {
    for (const from of NETWORKS) for (const to of NETWORKS) for (const amount of [1, 100, 1e6]) {
      for (const cost of bridgeCosts(from, to, amount)) {
        expect(cost.fee).toBeGreaterThanOrEqual(0);
        expect(cost.received).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it('has nothing to say about the same network or an empty amount', () => {
    expect(bridgeCosts('Ethereum', 'Ethereum', 1000)).toEqual([]);
    expect(bridgeCosts('Ethereum', 'Arbitrum', Number(''))).toEqual([]);
  });
});
