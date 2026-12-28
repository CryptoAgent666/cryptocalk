/**
 * Yearly economics of a proof-of-stake validator.
 *
 * Rewards on your own stake are yours in full; from the stake delegated to you, you keep the commission. A flat
 * network charge (Solana's admission ticket) and the server are paid whatever the stake is.
 */
export interface ValidatorInput {
  ownStake: number;
  delegatedStake: number;
  /** Token price in dollars. */
  price: number;
  /** Yearly reward rate of the network before commission, as a fraction. */
  rate: number;
  /** Commission charged to delegators, as a fraction. */
  commission: number;
  /** Share of the year the validator is online, 0–1. */
  uptime: number;
  /** Server and other running costs, dollars a month. */
  monthlyCost: number;
  /** Flat network charge, tokens a year. */
  networkFee: number;
}

export function validatorEconomics(i: ValidatorInput) {
  const effective = i.rate * i.uptime;
  const ownRewards = i.ownStake * effective;
  const commissionIncome = i.delegatedStake * effective * i.commission;
  const income = ownRewards + commissionIncome;
  const costsUsd = i.monthlyCost * 12 + i.networkFee * i.price;
  const incomeUsd = income * i.price;
  const profitUsd = incomeUsd - costsUsd;
  const stakeUsd = i.ownStake * i.price;
  /** Own stake at which the rewards just pay for the costs, with the delegations as entered. */
  const breakEvenStake = effective > 0 && i.price > 0
    ? Math.max(0, (costsUsd / i.price - commissionIncome) / effective)
    : Infinity;
  return {
    ownRewards, commissionIncome, income, incomeUsd, costsUsd, profitUsd, stakeUsd, breakEvenStake,
    returnPct: stakeUsd > 0 ? (profitUsd / stakeUsd) * 100 : 0,
    costSharePct: incomeUsd > 0 ? (costsUsd / incomeUsd) * 100 : Infinity,
  };
}

/** Days a slashed Ethereum validator stays in the set earning nothing: 8,192 epochs of 6.4 minutes. */
const ETH_SLASHED_DAYS = (8192 * 6.4) / 1440;

/**
 * Share of the stake lost when ONE validator signs twice by mistake, with no other validator slashed at that time.
 *   Ethereum: 1/4096 at once (Electra spec, MIN_SLASHING_PENALTY_QUOTIENT_ELECTRA) plus missed-attestation penalties of
 *     40/64 of the reward rate for about 36 days. The correlation penalty rounds to zero for a single validator.
 *   Cosmos Hub: slash_fraction_double_sign = 5% (chain parameter, read 2026-12-28).
 *   Polkadot: min((3x/n)^2, 1) with x = 1 and n = 320 active validators (read from the relay chain 2026-12-28).
 *   Solana, Avalanche: the protocol does not take stake; only rewards are lost.
 */
export function singleSlashFraction(network: string, rate = 0.028): number {
  switch (network) {
    case 'ethereum': return 1 / 4096 + (40 / 64) * rate * (ETH_SLASHED_DAYS / 365);
    case 'cosmos': return 0.05;
    case 'polkadot': return (3 / 320) ** 2;
    default: return 0;
  }
}
