import { describe, expect, it } from 'vitest';
import { perpetual, type PerpInput } from '../utils/perpetual';

const long: PerpInput = { direction: 'long', entry: 50_000, exit: 51_150, size: 10_000, leverage: 10, fundingPct: 0.01, hours: 24, entryFeePct: 0.05, exitFeePct: 0.05, maintenancePct: 0.5 };

describe('perpetual futures', () => {
  it('adds up a long', () => {
    const r = perpetual(long)!;
    expect(r.pricePnl).toBeCloseTo(230, 9);
    expect(r.fundingPaid).toBeCloseTo(3, 9);
    expect(r.fees).toBeCloseTo(5 + 5.115, 9);
    expect(r.net).toBeCloseTo(230 - 3 - 10.115, 9);
    expect(r.roe).toBeCloseTo(21.6885, 4);
  });

  it('pays funding to a short when the rate is positive', () => {
    const r = perpetual({ ...long, direction: 'short', exit: 49_000 })!;
    expect(r.fundingPaid).toBeCloseTo(-3, 9);
    expect(r.net).toBeCloseTo(200 + 3 - 5 - 4.9, 9);
    expect(perpetual({ ...long, direction: 'short', fundingPct: -0.01 })!.fundingPaid).toBeCloseTo(3, 9);
  });

  it('puts the liquidation price at the margin minus maintenance', () => {
    expect(perpetual(long)!.liquidation).toBeCloseTo(45_250, 6);
    expect(perpetual({ ...long, direction: 'short' })!.liquidation).toBeCloseTo(54_750, 6);
    expect(perpetual({ ...long, exit: 45_000 })!.liquidated).toBe(true);
    expect(perpetual({ ...long, exit: 45_300 })!.liquidated).toBe(false);
    expect(perpetual({ ...long, leverage: 1 })!.liquidation).toBeCloseTo(250, 6);
    expect(perpetual({ ...long, exit: 30_000 })!.leverageAtExit).toBeNull();
  });
});
