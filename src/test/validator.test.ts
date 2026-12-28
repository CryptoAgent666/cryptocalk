import { describe, expect, it } from 'vitest';
import { singleSlashFraction, validatorEconomics } from '../utils/validator';

const eth = { ownStake: 32, delegatedStake: 0, price: 1600, rate: 0.028, commission: 0, uptime: 0.995, monthlyCost: 50, networkFee: 0 };

describe('validator economics', () => {
  it('solo Ethereum validator', () => {
    const r = validatorEconomics(eth);
    expect(r.income).toBeCloseTo(0.89152, 5);
    expect(r.profitUsd).toBeCloseTo(0.89152 * 1600 - 600, 3);
    expect(r.breakEvenStake).toBeCloseTo(600 / 1600 / (0.028 * 0.995), 6);
    expect(validatorEconomics({ ...eth, ownStake: r.breakEvenStake }).profitUsd).toBeCloseTo(0, 6);
  });

  it('commission is income from delegated stake and does not touch the own rewards', () => {
    const own = { ownStake: 1000, delegatedStake: 0, price: 60, rate: 0.058, commission: 0.05, uptime: 1, monthlyCost: 300, networkFee: 290 };
    const both = validatorEconomics({ ...own, delegatedStake: 100_000 });
    expect(both.ownRewards).toBe(validatorEconomics(own).ownRewards);
    expect(both.commissionIncome).toBeCloseTo(290, 9);
    expect(both.costsUsd).toBe(3600 + 290 * 60);
  });

  it('one mistaken double signature costs a solo Ethereum staker about 0.2%, not the 1 ETH of 2021', () => {
    expect(singleSlashFraction('ethereum') * 32).toBeGreaterThan(0.05);
    expect(singleSlashFraction('ethereum') * 32).toBeLessThan(0.08);
    expect(singleSlashFraction('polkadot')).toBeCloseTo(0.0000879, 7);
    expect(singleSlashFraction('solana')).toBe(0);
  });
});
