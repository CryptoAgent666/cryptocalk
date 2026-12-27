import type { SpecCalculatorSlug } from '../i18n/utils';

/**
 * Four next steps for each calculator, shown by RelatedCalculators.astro at the end of the page in both languages.
 * Pick what the same person needs next, not a synonym. A test keeps every calculator linked from at least two others:
 * in December 2026 pages with one incoming link (flash loan, correlation, NFT rarity) were the ones Google left out.
 */
export const RELATED_CALCULATORS: Record<SpecCalculatorSlug, SpecCalculatorSlug[]> = {
  // Profit and loss
  'profit-calculator': ['break-even-calculator', 'tax-calculator', 'exchange-fees', 'what-if'],
  'break-even-calculator': ['profit-calculator', 'exchange-fees', 'tp-sl-calculator', 'tax-loss-harvesting-calculator'],
  'what-if': ['dca-calculator', 'profit-calculator', 'market-cap-calculator', 'stock-to-flow-calculator'],
  'nft-profit-calculator': ['nft-rarity-calculator', 'gas-calculator', 'tax-calculator', 'break-even-calculator'],
  'nft-rarity-calculator': ['nft-profit-calculator', 'gas-calculator', 'airdrop-calculator', 'converter'],
  // Converters
  'converter': ['satoshi-converter', 'gwei-converter', 'profit-calculator', 'market-cap-calculator'],
  'satoshi-converter': ['converter', 'lightning-network-fee-calculator', 'gwei-converter', 'pip-calculator'],
  'gwei-converter': ['gas-calculator', 'satoshi-converter', 'converter', 'bridge-comparator'],
  'hashrate-converter': ['mining-calculator', 'asic-mining-calculator', 'gpu-mining-calculator', 'difficulty-calculator'],
  // Mining
  'mining-calculator': ['asic-mining-calculator', 'gpu-mining-calculator', 'difficulty-calculator', 'halving-calculator'],
  'asic-mining-calculator': ['mining-calculator', 'gpu-mining-calculator', 'difficulty-calculator', 'hashrate-converter'],
  'gpu-mining-calculator': ['asic-mining-calculator', 'mining-calculator', 'hashrate-converter', 'converter'],
  'difficulty-calculator': ['mining-calculator', 'halving-calculator', 'asic-mining-calculator', 'hashrate-converter'],
  'halving-calculator': ['stock-to-flow-calculator', 'mining-calculator', 'difficulty-calculator', 'what-if'],
  // DeFi and yield
  'staking-calculator': ['apy-apr-calculator', 'validator-calculator', 'compound-calculator', 'looping-yield-calculator'],
  'validator-calculator': ['staking-calculator', 'apy-apr-calculator', 'compound-calculator', 'gas-calculator'],
  'apy-apr-calculator': ['compound-calculator', 'staking-calculator', 'yield-farming-calculator', 'crypto-loan-calculator'],
  'compound-calculator': ['apy-apr-calculator', 'staking-calculator', 'dca-calculator', 'validator-calculator'],
  'yield-farming-calculator': ['impermanent-loss-calculator', 'uniswap-calculator', 'apy-apr-calculator', 'looping-yield-calculator'],
  'impermanent-loss-calculator': ['uniswap-calculator', 'yield-farming-calculator', 'crypto-correlation-calculator', 'slippage-calculator'],
  'uniswap-calculator': ['impermanent-loss-calculator', 'yield-farming-calculator', 'slippage-calculator', 'crypto-correlation-calculator'],
  'crypto-loan-calculator': ['looping-yield-calculator', 'liquidation-calculator', 'flash-loan-calculator', 'apy-apr-calculator'],
  'looping-yield-calculator': ['crypto-loan-calculator', 'flash-loan-calculator', 'staking-calculator', 'apy-apr-calculator'],
  'flash-loan-calculator': ['arbitrage-calculator', 'slippage-calculator', 'gas-calculator', 'looping-yield-calculator'],
  // Tax
  'tax-calculator': ['tax-loss-harvesting-calculator', 'airdrop-calculator', 'inheritance-tax-calculator', 'profit-calculator'],
  'tax-loss-harvesting-calculator': ['tax-calculator', 'rebalancing-calculator', 'break-even-calculator', 'inheritance-tax-calculator'],
  'airdrop-calculator': ['tax-calculator', 'vesting-calculator', 'market-cap-calculator', 'nft-rarity-calculator'],
  'vesting-calculator': ['market-cap-calculator', 'airdrop-calculator', 'tax-calculator', 'what-if'],
  'inheritance-tax-calculator': ['tax-calculator', 'tax-loss-harvesting-calculator', 'vesting-calculator', 'portfolio-calculator'],
  // Investment
  'dca-calculator': ['what-if', 'portfolio-calculator', 'compound-calculator', 'grid-trading-calculator'],
  'portfolio-calculator': ['rebalancing-calculator', 'crypto-correlation-calculator', 'var-calculator', 'dca-calculator'],
  'rebalancing-calculator': ['portfolio-calculator', 'crypto-correlation-calculator', 'dca-calculator', 'tax-loss-harvesting-calculator'],
  'crypto-correlation-calculator': ['portfolio-calculator', 'rebalancing-calculator', 'var-calculator', 'sharpe-calculator'],
  'market-cap-calculator': ['what-if', 'vesting-calculator', 'stock-to-flow-calculator', 'profit-calculator'],
  'stock-to-flow-calculator': ['halving-calculator', 'market-cap-calculator', 'what-if', 'mining-calculator'],
  // Trading
  'position-size-calculator': ['tp-sl-calculator', 'leverage-calculator', 'liquidation-calculator', 'pip-calculator'],
  'tp-sl-calculator': ['position-size-calculator', 'trade-expectancy-calculator', 'options-calculator', 'pip-calculator'],
  'leverage-calculator': ['liquidation-calculator', 'margin-calculator', 'position-size-calculator', 'perpetual-futures-calculator'],
  'margin-calculator': ['liquidation-calculator', 'leverage-calculator', 'perpetual-futures-calculator', 'crypto-loan-calculator'],
  'liquidation-calculator': ['margin-calculator', 'leverage-calculator', 'position-size-calculator', 'funding-rate-calculator'],
  'funding-rate-calculator': ['perpetual-futures-calculator', 'liquidation-calculator', 'margin-calculator', 'arbitrage-calculator'],
  'perpetual-futures-calculator': ['funding-rate-calculator', 'liquidation-calculator', 'grid-trading-calculator', 'options-calculator'],
  'pip-calculator': ['position-size-calculator', 'tp-sl-calculator', 'grid-trading-calculator', 'margin-calculator'],
  'grid-trading-calculator': ['exchange-fees', 'trade-expectancy-calculator', 'dca-calculator', 'perpetual-futures-calculator'],
  'arbitrage-calculator': ['exchange-fees', 'slippage-calculator', 'flash-loan-calculator', 'funding-rate-calculator'],
  'options-calculator': ['var-calculator', 'tp-sl-calculator', 'perpetual-futures-calculator', 'polymarket-odds-calculator'],
  'trade-expectancy-calculator': ['position-size-calculator', 'tp-sl-calculator', 'sharpe-calculator', 'polymarket-odds-calculator'],
  'sharpe-calculator': ['var-calculator', 'crypto-correlation-calculator', 'trade-expectancy-calculator', 'portfolio-calculator'],
  'var-calculator': ['sharpe-calculator', 'crypto-correlation-calculator', 'position-size-calculator', 'options-calculator'],
  'polymarket-odds-calculator': ['trade-expectancy-calculator', 'arbitrage-calculator', 'options-calculator', 'position-size-calculator'],
  // Gas and fees
  'gas-calculator': ['gwei-converter', 'slippage-calculator', 'bridge-comparator', 'nft-profit-calculator'],
  'exchange-fees': ['arbitrage-calculator', 'break-even-calculator', 'slippage-calculator', 'grid-trading-calculator'],
  'slippage-calculator': ['uniswap-calculator', 'gas-calculator', 'flash-loan-calculator', 'arbitrage-calculator'],
  'bridge-comparator': ['gas-calculator', 'exchange-fees', 'slippage-calculator', 'lightning-network-fee-calculator'],
  'lightning-network-fee-calculator': ['satoshi-converter', 'gas-calculator', 'bridge-comparator', 'exchange-fees'],
};
