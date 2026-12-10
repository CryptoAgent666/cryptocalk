import type { SpecCalculatorSlug } from '../i18n/utils';

/**
 * Mapping of each calculator slug to 3-5 topically related calculators.
 * Used in the "Related Calculators" section at the bottom of each calculator page.
 */
export const RELATED_CALCULATORS: Record<SpecCalculatorSlug, SpecCalculatorSlug[]> = {
  'converter': ['profit-calculator', 'satoshi-converter', 'gwei-converter'],
  'profit-calculator': ['tax-calculator', 'break-even-calculator', 'position-size-calculator'],
  'mining-calculator': ['gpu-mining-calculator', 'asic-mining-calculator'],
  'dca-calculator': ['profit-calculator', 'what-if'],
  'tax-calculator': ['profit-calculator', 'airdrop-calculator', 'satoshi-converter'],
  'what-if': ['dca-calculator', 'profit-calculator'],
  'position-size-calculator': ['tp-sl-calculator', 'margin-calculator', 'liquidation-calculator'],
  'liquidation-calculator': ['margin-calculator', 'position-size-calculator', 'funding-rate-calculator', 'tp-sl-calculator'],
  'funding-rate-calculator': ['margin-calculator', 'liquidation-calculator', 'position-size-calculator', 'tp-sl-calculator'],
  'tp-sl-calculator': ['position-size-calculator', 'options-calculator'],
  'margin-calculator': ['liquidation-calculator', 'looping-yield-calculator', 'funding-rate-calculator', 'tp-sl-calculator'],
  'pip-calculator': ['position-size-calculator', 'tp-sl-calculator', 'margin-calculator', 'profit-calculator'],
  'break-even-calculator': ['profit-calculator', 'exchange-fees', 'tax-calculator'],
  'staking-calculator': ['apy-apr-calculator', 'yield-farming-calculator', 'compound-calculator', 'profit-calculator'],
  'impermanent-loss-calculator': ['yield-farming-calculator', 'uniswap-calculator'],
  'apy-apr-calculator': ['staking-calculator', 'yield-farming-calculator', 'compound-calculator', 'crypto-loan-calculator'],
  'yield-farming-calculator': ['impermanent-loss-calculator', 'apy-apr-calculator', 'staking-calculator', 'uniswap-calculator'],
  'gas-calculator': ['lightning-network-fee-calculator', 'gwei-converter', 'slippage-calculator', 'bridge-comparator'],
  'uniswap-calculator': ['impermanent-loss-calculator', 'yield-farming-calculator'],
  'bridge-comparator': ['gas-calculator', 'exchange-fees', 'gwei-converter', 'converter'],
  'gpu-mining-calculator': ['asic-mining-calculator', 'mining-calculator'],
  'asic-mining-calculator': ['gpu-mining-calculator', 'mining-calculator', 'hashrate-converter'],
  'difficulty-calculator': ['mining-calculator', 'halving-calculator', 'stock-to-flow-calculator', 'asic-mining-calculator'],
  'hashrate-converter': ['mining-calculator', 'gpu-mining-calculator', 'asic-mining-calculator', 'difficulty-calculator'],
  'market-cap-calculator': ['converter', 'profit-calculator', 'what-if'],
  'rebalancing-calculator': ['portfolio-calculator', 'dca-calculator', 'profit-calculator'],
  'compound-calculator': ['apy-apr-calculator', 'staking-calculator', 'dca-calculator'],
  'airdrop-calculator': ['tax-calculator', 'vesting-calculator', 'profit-calculator', 'nft-profit-calculator'],
  'satoshi-converter': ['converter', 'gwei-converter', 'market-cap-calculator'],
  'gwei-converter': ['gas-calculator', 'satoshi-converter', 'converter'],
  'exchange-fees': ['break-even-calculator', 'profit-calculator', 'bridge-comparator', 'gas-calculator'],
  'crypto-loan-calculator': ['liquidation-calculator', 'apy-apr-calculator', 'margin-calculator'],
  'vesting-calculator': ['what-if', 'airdrop-calculator', 'profit-calculator'],
  'nft-profit-calculator': ['profit-calculator', 'market-cap-calculator', 'gas-calculator', 'tax-calculator'],
  'halving-calculator': ['mining-calculator', 'asic-mining-calculator', 'difficulty-calculator', 'what-if'],
  // Risk/performance analytics cluster
  'sharpe-calculator': ['var-calculator'],
  'var-calculator': ['sharpe-calculator', 'trade-expectancy-calculator', 'position-size-calculator'],
  'slippage-calculator': ['uniswap-calculator', 'gas-calculator', 'market-cap-calculator'],
  'trade-expectancy-calculator': ['tp-sl-calculator', 'position-size-calculator'],
  // Additional calculators
  'leverage-calculator': ['margin-calculator', 'liquidation-calculator', 'position-size-calculator', 'funding-rate-calculator'],
  'portfolio-calculator': ['rebalancing-calculator', 'market-cap-calculator', 'dca-calculator'],
  // New calculator cluster
  'crypto-correlation-calculator': ['market-cap-calculator', 'portfolio-calculator', 'rebalancing-calculator', 'sharpe-calculator'],
  'flash-loan-calculator': ['gas-calculator', 'slippage-calculator', 'yield-farming-calculator'],
  'nft-rarity-calculator': ['nft-profit-calculator', 'gas-calculator', 'exchange-fees', 'profit-calculator'],
  // Batch 3 — advanced/fun calculators
  'arbitrage-calculator': ['polymarket-odds-calculator', 'exchange-fees', 'slippage-calculator', 'bridge-comparator'],
  'stock-to-flow-calculator': ['halving-calculator', 'mining-calculator', 'what-if'],
  'options-calculator': ['margin-calculator', 'leverage-calculator', 'tp-sl-calculator', 'position-size-calculator'],
  'tax-loss-harvesting-calculator': ['tax-calculator', 'profit-calculator', 'dca-calculator', 'break-even-calculator'],
  'perpetual-futures-calculator': ['funding-rate-calculator', 'liquidation-calculator', 'margin-calculator'],
  'grid-trading-calculator': ['dca-calculator', 'profit-calculator', 'exchange-fees'],
  'inheritance-tax-calculator': ['tax-calculator', 'vesting-calculator', 'profit-calculator'],
  'validator-calculator': ['staking-calculator'],
  // Batch 4 — May 2026 new calculators (update 100)
  'lightning-network-fee-calculator': ['gas-calculator', 'satoshi-converter', 'bridge-comparator'],
  'looping-yield-calculator': ['crypto-loan-calculator', 'uniswap-calculator', 'apy-apr-calculator'],
  // New calculators (May 2026 — wave 2)
  'polymarket-odds-calculator': ['arbitrage-calculator', 'trade-expectancy-calculator', 'tp-sl-calculator', 'funding-rate-calculator'],
};
