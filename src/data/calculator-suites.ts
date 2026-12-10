import type { Lang } from '../i18n/utils';

/**
 * Consolidation 2026-12-11 (CONSOLIDATION-PLAN.md, Phase 1): calculators that used to have their own page now live
 * as extra tabs on a sibling page. The key is the page that stays; the values are the tools it absorbed, in tab
 * order after the page's own calculator. The old URLs 301 to `/<key>/#<absorbed-slug>` (public/.htaccess), and
 * SuiteTabs opens the matching tab from the hash.
 */
export const CALCULATOR_SUITES: Record<string, string[]> = {
  'satoshi-converter': ['unit-converter'],
  'gas-calculator': ['gas-optimization-calculator'],
  'bridge-comparator': ['cross-chain-bridge-calculator'],
  'asic-mining-calculator': ['mining-roi-calculator'],
  'gpu-mining-calculator': ['mining-coin-switcher-calculator'],
  'profit-calculator': ['reverse-roi'],
  'tp-sl-calculator': ['risk-reward-calculator', 'trailing-stop-loss-calculator'],
  'funding-rate-calculator': ['perpetual-funding-arbitrage-calculator', 'futures-basis-calculator'],
  'options-calculator': ['covered-call-calculator', 'iron-condor-calculator'],
  'sharpe-calculator': ['sortino-calculator', 'calmar-calculator', 'treynor-calculator', 'information-ratio-calculator', 'drawdown-calculator'],
  'trade-expectancy-calculator': ['profit-factor-calculator', 'kelly-calculator', 'risk-of-ruin-calculator'],
  'dca-calculator': ['dva-calculator'],
  'market-cap-calculator': ['market-cap-comparator'],
  'stock-to-flow-calculator': ['mayer-multiple-calculator', 'rainbow-chart-calculator'],
  'staking-calculator': ['liquid-staking-calculator', 'restaking-calculator'],
  'impermanent-loss-calculator': ['lp-value-calculator'],
  'uniswap-calculator': ['concentrated-liquidity-calculator'],
  'crypto-loan-calculator': ['lending-calculator'],
  'inheritance-tax-calculator': ['crypto-inheritance-calculator'],
};

/** Tab labels, written by hand: a page title cut down by regex left Russian labels in the genitive
 * («Критерия Келли») and gave two tabs the same name («Market Cap | Market Cap»). Short on purpose:
 * the page heading already says what the page is. */
const TAB_LABELS: Record<string, Record<Lang, string>> = {
  'satoshi-converter': { en: 'Satoshi ↔ USD', ru: 'Сатоши ↔ USD' },
  'unit-converter': { en: 'Crypto units', ru: 'Единицы криптовалют' },
  'gas-calculator': { en: 'Gas fee', ru: 'Стоимость газа' },
  'gas-optimization-calculator': { en: 'Gas optimization', ru: 'Экономия на газе' },
  'bridge-comparator': { en: 'Compare bridges', ru: 'Сравнение мостов' },
  'cross-chain-bridge-calculator': { en: 'Route cost', ru: 'Стоимость маршрута' },
  'asic-mining-calculator': { en: 'ASIC profit', ru: 'Доход ASIC' },
  'mining-roi-calculator': { en: 'Mining ROI', ru: 'Окупаемость' },
  'gpu-mining-calculator': { en: 'GPU profit', ru: 'Доход GPU' },
  'mining-coin-switcher-calculator': { en: 'Best coin to mine', ru: 'Лучшая монета' },
  'profit-calculator': { en: 'Profit', ru: 'Прибыль' },
  'reverse-roi': { en: 'Reverse ROI', ru: 'Обратный ROI' },
  'tp-sl-calculator': { en: 'TP / SL', ru: 'TP / SL' },
  'risk-reward-calculator': { en: 'Risk / reward', ru: 'Риск / прибыль' },
  'trailing-stop-loss-calculator': { en: 'Trailing stop', ru: 'Трейлинг-стоп' },
  'funding-rate-calculator': { en: 'Funding rate', ru: 'Ставка финансирования' },
  'perpetual-funding-arbitrage-calculator': { en: 'Funding arbitrage', ru: 'Арбитраж фандинга' },
  'futures-basis-calculator': { en: 'Futures basis', ru: 'Базис фьючерсов' },
  'options-calculator': { en: 'Option P&L', ru: 'P&L опциона' },
  'covered-call-calculator': { en: 'Covered call', ru: 'Покрытый колл' },
  'iron-condor-calculator': { en: 'Iron condor', ru: 'Железный кондор' },
  'sharpe-calculator': { en: 'Sharpe', ru: 'Шарп' },
  'sortino-calculator': { en: 'Sortino', ru: 'Сортино' },
  'calmar-calculator': { en: 'Calmar', ru: 'Кальмар' },
  'treynor-calculator': { en: 'Treynor', ru: 'Трейнор' },
  'information-ratio-calculator': { en: 'Information ratio', ru: 'Информационный коэффициент' },
  'drawdown-calculator': { en: 'Drawdown recovery', ru: 'Выход из просадки' },
  'trade-expectancy-calculator': { en: 'Expectancy', ru: 'Матожидание' },
  'profit-factor-calculator': { en: 'Profit factor', ru: 'Фактор прибыли' },
  'kelly-calculator': { en: 'Kelly criterion', ru: 'Критерий Келли' },
  'risk-of-ruin-calculator': { en: 'Risk of ruin', ru: 'Риск разорения' },
  'dca-calculator': { en: 'DCA', ru: 'DCA' },
  'dva-calculator': { en: 'DVA', ru: 'DVA' },
  'market-cap-calculator': { en: 'Market cap', ru: 'Капитализация' },
  'market-cap-comparator': { en: 'Compare two coins', ru: 'Сравнить две монеты' },
  'stock-to-flow-calculator': { en: 'Stock-to-flow', ru: 'Stock-to-flow' },
  'mayer-multiple-calculator': { en: 'Mayer multiple', ru: 'Коэффициент Майера' },
  'rainbow-chart-calculator': { en: 'Rainbow chart', ru: 'Радужный график' },
  'staking-calculator': { en: 'Staking', ru: 'Стейкинг' },
  'liquid-staking-calculator': { en: 'Liquid staking', ru: 'Ликвидный стейкинг' },
  'restaking-calculator': { en: 'Restaking', ru: 'Рестейкинг' },
  'impermanent-loss-calculator': { en: 'Impermanent loss', ru: 'Непостоянные потери' },
  'lp-value-calculator': { en: 'LP position value', ru: 'Стоимость LP-позиции' },
  'uniswap-calculator': { en: 'Uniswap fees', ru: 'Комиссии Uniswap' },
  'concentrated-liquidity-calculator': { en: 'Concentrated liquidity', ru: 'Концентрированная ликвидность' },
  'crypto-loan-calculator': { en: 'Borrow', ru: 'Взять кредит' },
  'lending-calculator': { en: 'Lend', ru: 'Дать в долг' },
  'inheritance-tax-calculator': { en: 'Tax by country', ru: 'Налог по странам' },
  'crypto-inheritance-calculator': { en: 'Estate planning', ru: 'Планирование наследства' },
};

/** Short tab label for a calculator that takes part in a suite. */
export function suiteTabLabel(slug: string, lang: Lang): string {
  return TAB_LABELS[slug]?.[lang] ?? TAB_LABELS[slug]?.en ?? slug;
}

/** Every slug that has a tab label (the suite pages and the tools they absorbed). */
export const SUITE_TAB_SLUGS = Object.keys(TAB_LABELS);

export function suiteTabs(slug: string, lang: Lang): { id: string; label: string }[] | null {
  const extra = CALCULATOR_SUITES[slug];
  if (!extra) return null;
  return [slug, ...extra].map((id) => ({ id, label: suiteTabLabel(id, lang) }));
}
