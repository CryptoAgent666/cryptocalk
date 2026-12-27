/**
 * The part of each swap fee that Uniswap keeps instead of paying it to liquidity providers.
 *
 * On since December 2025 (UNIfication vote). Read on-chain on 2026-12-28: `slot0().feeProtocol` of the ETH/USDC pools
 * in all four tiers on Ethereum, Arbitrum, Base, Optimism and Polygon returns 4 for 0.01% and 0.05% and 6 for 0.3% and
 * 1%, and the V2 factory has a `feeTo` address (1/6 of its 0.3% fee). In V4 the fee is added on top and paid by the
 * trader. Source: https://docs.uniswap.org/concepts/protocol/fees. Governance can change it.
 */
export function uniswapProtocolShare(feeTierPct: number): { share: number; label: string } {
  return feeTierPct <= 0.05 ? { share: 1 / 4, label: '1/4' } : { share: 1 / 6, label: '1/6' };
}

/**
 * Your part of the liquidity that is active at the current price. `efficiency` is how many times more liquidity a dollar
 * gives in your range than over the whole price curve, `others` is the same figure for the rest of the pool.
 *
 * Until 2026-12-28 the calculator took the others as full-range (1), so a ±20% position with $10,000 "earned" $5,678 a
 * month. Measured that day from pool balances and `liquidity()`: 2.1 to 18.6 in six large ETH and BTC pools on Ethereum
 * (middle value about 5), about 3,300 in USDC/USDT 0.01%.
 */
export function activeShare(deposit: number, efficiency: number, tvl: number, others: number): number {
  const mine = deposit * efficiency;
  return mine > 0 ? mine / (mine + tvl * others) : 0;
}
