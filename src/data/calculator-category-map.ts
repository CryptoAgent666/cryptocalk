import type { CategorySlug } from './category-hubs';
import type { Lang } from '../i18n/utils';

/** Maps every calculator slug to its category hub slug. */
export const CALCULATOR_CATEGORY: Record<string, CategorySlug> = {
  // Profit & Loss
  'profit-calculator': 'profit-loss',
  'nft-profit-calculator': 'profit-loss',
  'what-if': 'profit-loss',
  'break-even-calculator': 'profit-loss',
  // Converters
  'converter': 'converters',
  'satoshi-converter': 'converters',
  'gwei-converter': 'converters',
  'hashrate-converter': 'converters',
  // Mining
  'mining-calculator': 'mining',
  'gpu-mining-calculator': 'mining',
  'asic-mining-calculator': 'mining',
  'difficulty-calculator': 'mining',
  'halving-calculator': 'mining',
  // DeFi & Yield
  'staking-calculator': 'defi-yield',
  'impermanent-loss-calculator': 'defi-yield',
  'compound-calculator': 'defi-yield',
  'apy-apr-calculator': 'defi-yield',
  'yield-farming-calculator': 'defi-yield',
  'uniswap-calculator': 'defi-yield',
  'crypto-loan-calculator': 'defi-yield',
  // Tax & Reporting
  'tax-calculator': 'tax-reporting',
  'airdrop-calculator': 'tax-reporting',
  'vesting-calculator': 'tax-reporting',
  // Investment
  'dca-calculator': 'investment',
  'portfolio-calculator': 'investment',
  'rebalancing-calculator': 'investment',
  'market-cap-calculator': 'investment',
  // Trading Tools
  'position-size-calculator': 'trading-tools',
  'liquidation-calculator': 'trading-tools',
  'funding-rate-calculator': 'trading-tools',
  'tp-sl-calculator': 'trading-tools',
  'margin-calculator': 'trading-tools',
  'leverage-calculator': 'trading-tools',
  'pip-calculator': 'trading-tools',
  'var-calculator': 'trading-tools',
  'trade-expectancy-calculator': 'trading-tools',
  'sharpe-calculator': 'trading-tools',
  // Gas & Fees
  'gas-calculator': 'gas-fees',
  'exchange-fees': 'gas-fees',
  'bridge-comparator': 'gas-fees',
  'slippage-calculator': 'gas-fees',
  // Aliases (redirect pages that need 3-level breadcrumbs)
  // New calculators
  'crypto-correlation-calculator': 'investment',
  'flash-loan-calculator': 'defi-yield',
  'nft-rarity-calculator': 'profit-loss',
  // New calculators (April 2026)
  'arbitrage-calculator': 'trading-tools',
  'stock-to-flow-calculator': 'investment',
  'options-calculator': 'trading-tools',
  'tax-loss-harvesting-calculator': 'tax-reporting',
  'perpetual-futures-calculator': 'trading-tools',
  'grid-trading-calculator': 'trading-tools',
  'inheritance-tax-calculator': 'tax-reporting',
  'validator-calculator': 'defi-yield',
  // New calculators (April 2026 — batch 2)
  // New calculators (May 2026)
  'lightning-network-fee-calculator': 'gas-fees',
  'looping-yield-calculator': 'defi-yield',
  // New calculators (May 2026 — wave 2)
  'polymarket-odds-calculator': 'trading-tools',
};

/** Human-readable category names per language. */
export const CATEGORY_NAMES: Record<CategorySlug, Record<Lang, string>> = {
  'profit-loss':   { en: 'Profit & Loss', es: 'Ganancias y Pérdidas', pt: 'Lucro & Perda', tr: 'Kâr & Zarar', hi: 'लाभ और हानि', ru: 'Прибыль и убыток' },
  'converters':    { en: 'Converters',    es: 'Conversores',           pt: 'Conversores',   tr: 'Dönüştürücüler', hi: 'कनवर्टर्स',    ru: 'Конвертеры' },
  'mining':        { en: 'Mining',        es: 'Minería',               pt: 'Mineração',     tr: 'Madencilik',     hi: 'माइनिंग',      ru: 'Майнинг' },
  'defi-yield':    { en: 'DeFi & Yield',  es: 'DeFi y Rendimiento',    pt: 'DeFi & Yield',  tr: 'DeFi & Getiri',  hi: 'DeFi & यील्ड', ru: 'DeFi и доходность' },
  'tax-reporting': { en: 'Tax & Reporting', es: 'Impuestos', pt: 'Impostos', tr: 'Vergi & Raporlama', hi: 'टैक्स',        ru: 'Налоги и отчётность' },
  'investment':    { en: 'Investment',    es: 'Inversión',             pt: 'Investimento',  tr: 'Yatırım',        hi: 'निवेश',        ru: 'Инвестиции' },
  'trading-tools': { en: 'Trading Tools', es: 'Herramientas Trading',  pt: 'Ferramentas',   tr: 'Trading Araçları', hi: 'ट्रेडिंग टूल्स', ru: 'Торговые инструменты' },
  'gas-fees':      { en: 'Gas & Fees',    es: 'Gas y Comisiones',      pt: 'Gas & Taxas',   tr: 'Gas & Ücretler', hi: 'गैस और फीस',   ru: 'Газ и комиссии' },
};
