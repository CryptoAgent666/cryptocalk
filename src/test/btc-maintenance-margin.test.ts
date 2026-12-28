import { describe, expect, it } from 'vitest';
import { BTC_MAINTENANCE, maintenanceFor, type VenueId } from '../data/btc-maintenance-margin';

describe('BTC maintenance margin', () => {
  it('reproduces the published deductions', () => {
    // Binance publishes 300, 1,500, 12,000 and 132,000; Bybit 510 and 1,710; Gate 500, 1,250, 2,250, 3,500, 9,500.
    expect(maintenanceFor('binance', 500_000).amount).toBeCloseTo(500_000 * 0.005 - 300, 6);
    expect(maintenanceFor('binance', 2_000_000).amount).toBeCloseTo(2_000_000 * 0.0065 - 1_500, 6);
    expect(maintenanceFor('binance', 10_000_000).amount).toBeCloseTo(100_000 - 12_000, 6);
    expect(maintenanceFor('binance', 20_000_000).amount).toBeCloseTo(400_000 - 132_000, 6);
    expect(maintenanceFor('bybit', 1_000_000).amount).toBeCloseTo(5_000 - 510, 6);
    expect(maintenanceFor('bybit', 2_500_000).amount).toBeCloseTo(14_000 - 1_710, 6);
    expect(maintenanceFor('gate', 4_000_000).amount).toBeCloseTo(28_000 - 9_500, 6);
  });

  it('starts with the first tier and never gets easier for larger positions', () => {
    expect(maintenanceFor('binance', 10_000).rate).toBeCloseTo(0.004, 12);
    expect(maintenanceFor('bybit', 10_000).rate).toBeCloseTo(0.0033, 12);
    expect(maintenanceFor('okx', 10_000).rate).toBeCloseTo(0.004, 12);
    for (const id of Object.keys(BTC_MAINTENANCE) as VenueId[]) {
      let last = 0;
      for (let s = 1_000; s < 1e9; s *= 1.7) {
        const { rate } = maintenanceFor(id, s);
        expect(rate).toBeGreaterThanOrEqual(last - 1e-12);
        last = rate;
      }
    }
  });
});
