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
  'satoshi-converter': { en: 'Satoshi ↔ USD', es: 'Satoshi ↔ USD', pt: 'Satoshi ↔ USD', tr: 'Satoshi ↔ USD', hi: 'सातोशी ↔ USD', ru: 'Сатоши ↔ USD' },
  'unit-converter': { en: 'Crypto units', es: 'Unidades cripto', pt: 'Unidades cripto', tr: 'Kripto birimleri', hi: 'क्रिप्टो यूनिट', ru: 'Единицы криптовалют' },
  'gas-calculator': { en: 'Gas fee', es: 'Comisión de gas', pt: 'Taxa de gas', tr: 'Gas ücreti', hi: 'गैस फीस', ru: 'Стоимость газа' },
  'gas-optimization-calculator': { en: 'Gas optimization', es: 'Optimización de gas', pt: 'Otimização de gas', tr: 'Gas optimizasyonu', hi: 'गैस ऑप्टिमाइज़ेशन', ru: 'Экономия на газе' },
  'bridge-comparator': { en: 'Compare bridges', es: 'Comparar puentes', pt: 'Comparar pontes', tr: 'Köprüleri karşılaştır', hi: 'ब्रिज तुलना', ru: 'Сравнение мостов' },
  'cross-chain-bridge-calculator': { en: 'Route cost', es: 'Coste de la ruta', pt: 'Custo da rota', tr: 'Rota maliyeti', hi: 'रूट लागत', ru: 'Стоимость маршрута' },
  'asic-mining-calculator': { en: 'ASIC profit', es: 'Rentabilidad ASIC', pt: 'Lucro ASIC', tr: 'ASIC kârı', hi: 'ASIC मुनाफा', ru: 'Доход ASIC' },
  'mining-roi-calculator': { en: 'Mining ROI', es: 'ROI de minería', pt: 'ROI de mineração', tr: 'Madencilik ROI', hi: 'माइनिंग ROI', ru: 'Окупаемость' },
  'gpu-mining-calculator': { en: 'GPU profit', es: 'Rentabilidad GPU', pt: 'Lucro GPU', tr: 'GPU kârı', hi: 'GPU मुनाफा', ru: 'Доход GPU' },
  'mining-coin-switcher-calculator': { en: 'Best coin to mine', es: 'Mejor moneda', pt: 'Melhor moeda', tr: 'En kârlı coin', hi: 'सबसे अच्छा कॉइन', ru: 'Лучшая монета' },
  'profit-calculator': { en: 'Profit', es: 'Ganancia', pt: 'Lucro', tr: 'Kâr', hi: 'प्रॉफिट', ru: 'Прибыль' },
  'reverse-roi': { en: 'Reverse ROI', es: 'ROI inverso', pt: 'ROI reverso', tr: 'Ters ROI', hi: 'रिवर्स ROI', ru: 'Обратный ROI' },
  'tp-sl-calculator': { en: 'TP / SL', es: 'TP / SL', pt: 'TP / SL', tr: 'TP / SL', hi: 'TP / SL', ru: 'TP / SL' },
  'risk-reward-calculator': { en: 'Risk / reward', es: 'Riesgo / beneficio', pt: 'Risco / retorno', tr: 'Risk / ödül', hi: 'रिस्क / रिवॉर्ड', ru: 'Риск / прибыль' },
  'trailing-stop-loss-calculator': { en: 'Trailing stop', es: 'Trailing stop', pt: 'Trailing stop', tr: 'Takip eden stop', hi: 'ट्रेलिंग स्टॉप', ru: 'Трейлинг-стоп' },
  'funding-rate-calculator': { en: 'Funding rate', es: 'Tasa de financiación', pt: 'Taxa de financiamento', tr: 'Fonlama oranı', hi: 'फंडिंग रेट', ru: 'Ставка финансирования' },
  'perpetual-funding-arbitrage-calculator': { en: 'Funding arbitrage', es: 'Arbitraje de funding', pt: 'Arbitragem de funding', tr: 'Funding arbitrajı', hi: 'फंडिंग आर्बिट्राज', ru: 'Арбитраж фандинга' },
  'futures-basis-calculator': { en: 'Futures basis', es: 'Base de futuros', pt: 'Base de futuros', tr: 'Vadeli baz', hi: 'फ्यूचर्स बेसिस', ru: 'Базис фьючерсов' },
  'options-calculator': { en: 'Option P&L', es: 'P&L de la opción', pt: 'P&L da opção', tr: 'Opsiyon K/Z', hi: 'ऑप्शन P&L', ru: 'P&L опциона' },
  'covered-call-calculator': { en: 'Covered call', es: 'Call cubierta', pt: 'Call coberta', tr: 'Kapalı call', hi: 'कवर्ड कॉल', ru: 'Покрытый колл' },
  'iron-condor-calculator': { en: 'Iron condor', es: 'Iron condor', pt: 'Iron condor', tr: 'Iron condor', hi: 'आयरन कोंडोर', ru: 'Железный кондор' },
  'sharpe-calculator': { en: 'Sharpe', es: 'Sharpe', pt: 'Sharpe', tr: 'Sharpe', hi: 'शार्प', ru: 'Шарп' },
  'sortino-calculator': { en: 'Sortino', es: 'Sortino', pt: 'Sortino', tr: 'Sortino', hi: 'सॉर्टिनो', ru: 'Сортино' },
  'calmar-calculator': { en: 'Calmar', es: 'Calmar', pt: 'Calmar', tr: 'Calmar', hi: 'कैल्मर', ru: 'Кальмар' },
  'treynor-calculator': { en: 'Treynor', es: 'Treynor', pt: 'Treynor', tr: 'Treynor', hi: 'ट्रेनर', ru: 'Трейнор' },
  'information-ratio-calculator': { en: 'Information ratio', es: 'Ratio de información', pt: 'Índice de informação', tr: 'Bilgi oranı', hi: 'इंफॉर्मेशन रेशियो', ru: 'Информационный коэффициент' },
  'drawdown-calculator': { en: 'Drawdown recovery', es: 'Recuperación de drawdown', pt: 'Recuperação de drawdown', tr: 'Drawdown toparlanması', hi: 'ड्रॉडाउन रिकवरी', ru: 'Выход из просадки' },
  'trade-expectancy-calculator': { en: 'Expectancy', es: 'Esperanza', pt: 'Expectativa', tr: 'Beklenti', hi: 'एक्सपेक्टेंसी', ru: 'Матожидание' },
  'profit-factor-calculator': { en: 'Profit factor', es: 'Factor de beneficio', pt: 'Fator de lucro', tr: 'Kâr faktörü', hi: 'प्रॉफिट फैक्टर', ru: 'Фактор прибыли' },
  'kelly-calculator': { en: 'Kelly criterion', es: 'Criterio de Kelly', pt: 'Critério de Kelly', tr: 'Kelly kriteri', hi: 'केली क्राइटेरियन', ru: 'Критерий Келли' },
  'risk-of-ruin-calculator': { en: 'Risk of ruin', es: 'Riesgo de ruina', pt: 'Risco de ruína', tr: 'İflas riski', hi: 'रिस्क ऑफ रुइन', ru: 'Риск разорения' },
  'dca-calculator': { en: 'DCA', es: 'DCA', pt: 'DCA', tr: 'DCA', hi: 'DCA', ru: 'DCA' },
  'dva-calculator': { en: 'DVA', es: 'DVA', pt: 'DVA', tr: 'DVA', hi: 'DVA', ru: 'DVA' },
  'market-cap-calculator': { en: 'Market cap', es: 'Capitalización', pt: 'Capitalização', tr: 'Piyasa değeri', hi: 'मार्केट कैप', ru: 'Капитализация' },
  'market-cap-comparator': { en: 'Compare two coins', es: 'Comparar dos monedas', pt: 'Comparar duas moedas', tr: 'İki coini karşılaştır', hi: 'दो कॉइन की तुलना', ru: 'Сравнить две монеты' },
  'stock-to-flow-calculator': { en: 'Stock-to-flow', es: 'Stock-to-flow', pt: 'Stock-to-flow', tr: 'Stock-to-flow', hi: 'स्टॉक-टू-फ्लो', ru: 'Stock-to-flow' },
  'mayer-multiple-calculator': { en: 'Mayer multiple', es: 'Múltiplo de Mayer', pt: 'Múltiplo de Mayer', tr: 'Mayer çarpanı', hi: 'मेयर मल्टीपल', ru: 'Коэффициент Майера' },
  'rainbow-chart-calculator': { en: 'Rainbow chart', es: 'Gráfico arcoíris', pt: 'Gráfico arco-íris', tr: 'Gökkuşağı grafiği', hi: 'रेनबो चार्ट', ru: 'Радужный график' },
  'staking-calculator': { en: 'Staking', es: 'Staking', pt: 'Staking', tr: 'Staking', hi: 'स्टेकिंग', ru: 'Стейкинг' },
  'liquid-staking-calculator': { en: 'Liquid staking', es: 'Staking líquido', pt: 'Staking líquido', tr: 'Likit staking', hi: 'लिक्विड स्टेकिंग', ru: 'Ликвидный стейкинг' },
  'restaking-calculator': { en: 'Restaking', es: 'Restaking', pt: 'Restaking', tr: 'Restaking', hi: 'रीस्टेकिंग', ru: 'Рестейкинг' },
  'impermanent-loss-calculator': { en: 'Impermanent loss', es: 'Pérdida impermanente', pt: 'Perda impermanente', tr: 'Geçici kayıp', hi: 'इम्परमानेंट लॉस', ru: 'Непостоянные потери' },
  'lp-value-calculator': { en: 'LP position value', es: 'Valor de la posición LP', pt: 'Valor da posição LP', tr: 'LP pozisyon değeri', hi: 'LP पोज़िशन मूल्य', ru: 'Стоимость LP-позиции' },
  'uniswap-calculator': { en: 'Uniswap fees', es: 'Comisiones Uniswap', pt: 'Taxas Uniswap', tr: 'Uniswap ücretleri', hi: 'यूनिस्वैप फीस', ru: 'Комиссии Uniswap' },
  'concentrated-liquidity-calculator': { en: 'Concentrated liquidity', es: 'Liquidez concentrada', pt: 'Liquidez concentrada', tr: 'Yoğun likidite', hi: 'कॉन्सेंट्रेटेड लिक्विडिटी', ru: 'Концентрированная ликвидность' },
  'crypto-loan-calculator': { en: 'Borrow', es: 'Pedir prestado', pt: 'Tomar empréstimo', tr: 'Borç al', hi: 'लोन लें', ru: 'Взять кредит' },
  'lending-calculator': { en: 'Lend', es: 'Prestar', pt: 'Emprestar', tr: 'Borç ver', hi: 'उधार दें', ru: 'Дать в долг' },
  'inheritance-tax-calculator': { en: 'Tax by country', es: 'Impuesto por país', pt: 'Imposto por país', tr: 'Ülkeye göre vergi', hi: 'देश के अनुसार टैक्स', ru: 'Налог по странам' },
  'crypto-inheritance-calculator': { en: 'Estate planning', es: 'Planificación sucesoria', pt: 'Planejamento sucessório', tr: 'Miras planlaması', hi: 'विरासत योजना', ru: 'Планирование наследства' },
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
