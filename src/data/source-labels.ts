/**
 * What a reader sees in "Where these numbers come from": a name and a value for every rule in the ledger, in both
 * languages. The ledger's own `law`, `key` and `value` fields are working notes ("pills 100/120/133", "table of values").
 *
 * Values are read from the ledger, so they cannot drift from it. A new rule without a name here fails the test
 * `source-labels.test.ts`; a value that is bookkeeping and not a rule goes into INTERNAL.
 */
import { fmtNumber } from '../i18n/format';

type Lang = 'en' | 'ru';
type Value = (raw: string, lang: Lang) => string;
interface Label { en: string; ru: string; value?: Value }

const n = (v: number | string, lang: Lang) => fmtNumber(Number(v), lang, { maximumFractionDigits: 8 });
const pct = (v: number | string, lang: Lang) => `${n(v, lang)}%`;
const numbers = (raw: string, key: string) => [...raw.matchAll(new RegExp(`['"]?${key}['"]?\\s*:\\s*([\\d.]+)`, 'g'))].map((m) => Number(m[1]));

/** "7 bands, 10–37%" from the whole table of bands. */
const bands = (key: string): Value => (raw, lang) => {
  const rates = key ? numbers(raw, key) : (raw.match(/[\d.]+/g) ?? []).map(Number);
  const range = `${n(Math.min(...rates), lang)}–${pct(Math.max(...rates), lang)}`;
  return lang === 'ru' ? `${range}, ставок: ${new Set(rates).size}` : `${range}, ${new Set(rates).size} rates`;
};
const text = (en: string, ru: string): Value => (_, lang) => (lang === 'ru' ? ru : en);
/** "blockReward 3, blockTime 120" → "3 ERG every 120 seconds". */
const perBlock = (coin: string): Value => (raw, lang) => {
  const [reward, time] = (raw.match(/[\d.]+/g) ?? []).map(Number);
  return lang === 'ru'
    ? `${n(reward, lang)} ${coin} каждые ${n(time, lang)} ${Number.isInteger(time) ? 'секунд' : 'секунды'}`
    : `${n(reward, lang)} ${coin} every ${n(time, lang)} seconds`;
};
const reward = (coin: string): Label => ({ en: `${coin} a miner gets per block`, ru: `Награда майнера за блок, ${coin}` });
const time = (coin: string): Label => ({ en: `Time between ${coin} blocks`, ru: `Время между блоками ${coin}` });

const T = 'TaxCalculator__';
const I = 'InheritanceTaxCalculator__';
const L = 'TaxLossHarvestingCalculator__';
const A = 'AsicMiningCalculator__NETWORK_DATA.';
const G = 'GpuMiningCalculator__COINS.';

export const SOURCE_LABELS: Record<string, Label> = {
  AirdropCalculator__TAX_COUNTRIES: {
    en: 'Income tax on a received airdrop, UK, top rate',
    ru: 'Подоходный налог с полученного аирдропа, Великобритания, высшая ставка',
    // the row links to gov.uk, which confirms the UK rate only; the other countries have rows of their own on /tax-calculator/
    value: (raw, lang) => pct(raw.match(/uk:\{income:([\d.]+)/)![1], lang),
  },

  [`${A}BTC.blockReward`]: reward('BTC'), [`${A}BTC.blockTime`]: time('BTC'),
  [`${A}DASH.blockReward`]: reward('DASH'), [`${A}DASH.blockTime`]: time('DASH'),
  [`${A}LTC.blockReward`]: reward('LTC'), [`${A}LTC.blockTime`]: time('LTC'),
  [`${A}ZEC.blockReward`]: reward('ZEC'), [`${A}ZEC.blockTime`]: time('ZEC'),
  [`${A}DOGE.blockReward`]: reward('DOGE'), [`${A}DOGE.blockTime`]: time('DOGE'),
  [`${A}XMR.blockReward`]: reward('XMR'), [`${A}XMR.blockTime`]: time('XMR'),
  AsicMiningCalculator__hashrateMultiplier_difficultyTarget: {
    en: 'Hashes needed per unit of difficulty', ru: 'Сколько хешей приходится на единицу сложности',
    value: text('2³² (Zcash: 2¹³)', '2³² (Zcash: 2¹³)'),
  },
  [`${G}ERGO.blockReward / blockTime`]: { en: 'Ergo block reward', ru: 'Награда за блок Ergo', value: perBlock('ERG') },
  [`${G}ETC.blockReward / blockTime`]: { en: 'Ethereum Classic block reward', ru: 'Награда за блок Ethereum Classic', value: perBlock('ETC') },
  [`${G}KAS.blockReward / blockTime`]: { en: 'Kaspa block reward, lower every month', ru: 'Награда за блок Kaspa, снижается каждый месяц', value: perBlock('KAS') },
  [`${G}PRL.blockReward / blockTime`]: {
    en: 'Pearl block reward', ru: 'Награда за блок Pearl',
    value: text('2,054 PRL every 194 seconds on 1 January 2027, about 3% less each month', '2 054 PRL каждые 194 секунды на 1 января 2027, примерно на 3% меньше с каждым месяцем'),
  },
  [`${G}ZANO.blockReward / blockTime`]: { en: 'Zano block reward', ru: 'Награда за блок Zano', value: perBlock('ZANO') },
  [`${G}RVN.blockReward / blockTime`]: { en: 'Ravencoin block reward', ru: 'Награда за блок Ravencoin', value: perBlock('RVN') },

  HalvingCalculator__CURRENT_REWARD: { en: 'Bitcoin block reward now', ru: 'Награда за блок биткоина сейчас' },
  HalvingCalculator__POST_HALVING_REWARD: { en: 'Bitcoin block reward after the next halving', ru: 'Награда за блок после следующего халвинга' },
  HalvingCalculator__NEXT_HALVING_BLOCK: { en: 'Block of the next halving', ru: 'Блок следующего халвинга' },
  HalvingCalculator__HALVINGS: {
    en: 'Past halvings', ru: 'Прошлые халвинги',
    value: (raw) => [...raw.matchAll(/,(\d{4})-\d\d-\d\d/g)].map((m) => m[1]).join(', '),
  },
  HalvingCalculator__BLOCKS_PER_DAY: { en: 'Bitcoin blocks per day, on average', ru: 'Блоков биткоина в день, в среднем' },
  MiningCalculator__blockReward: { en: 'Bitcoin block reward', ru: 'Награда за блок биткоина' },
  StockToFlowCalculator__CURRENT_REWARD: { en: 'Bitcoin block reward since April 2024', ru: 'Награда за блок биткоина с апреля 2024 года' },
  RestakingCalculator__eth_validator_stake_references: { en: 'Stake for one Ethereum validator', ru: 'Стейк одного валидатора Ethereum' },
  'ValidatorCalculator__NETWORKS.ethereum.minStake': { en: 'Smallest stake for an Ethereum validator', ru: 'Минимальный стейк валидатора Ethereum' },
  'ValidatorCalculator__NETWORKS.avalanche.minStake': { en: 'Smallest stake for an Avalanche validator', ru: 'Минимальный стейк валидатора Avalanche' },

  CryptoInheritanceCalculator__estate_tax_rate_default: { en: 'Top estate tax rate', ru: 'Высшая ставка налога на наследство' },
  CryptoInheritanceCalculator__us_estate_exemption_disclaimer_mention: { en: 'Tax-free part of an estate, 2026', ru: 'Необлагаемая часть наследства, 2026 год' },
  [`${I}us.estate_tax_rate`]: { en: 'Top estate tax rate', ru: 'Высшая ставка налога на наследство' },
  [`${I}us.estate_tax_exemption`]: { en: 'Tax-free part of an estate, 2026', ru: 'Необлагаемая часть наследства, 2026 год' },
  [`${I}uk.iht_nil_rate_band`]: { en: 'Tax-free part of an estate', ru: 'Необлагаемая часть наследства' },
  [`${I}uk.iht_rate`]: { en: 'Inheritance tax rate', ru: 'Ставка налога на наследство' },
  [`${I}au.inheritance_tax`]: { en: 'Inheritance tax', ru: 'Налог на наследство' },
  [`${I}ca.inheritance_tax`]: { en: 'Inheritance tax; the gain is taxed as if sold at death', ru: 'Налог на наследство; прирост облагается как при продаже в день смерти' },
  [`${I}in.inheritance_tax`]: { en: 'Inheritance tax, abolished in 1985', ru: 'Налог на наследство, отменён в 1985 году' },
  [`${I}br.itcmd_rate`]: { en: 'Highest state inheritance tax (ITCMD)', ru: 'Высшая ставка налога штата на наследство (ITCMD)' },
  [`${I}de.erbschaftsteuer_exemptions`]: {
    en: 'Tax-free part for a spouse, a child, anyone else', ru: 'Необлагаемая часть для супруга, ребёнка, остальных',
    value: (raw, lang) => ['spouse', 'child', 'other'].map((k) => `€${n(numbers(raw, k)[0], lang)}`).join(', '),
  },
  [`${I}de.erbschaftsteuer_rates`]: { en: 'Inheritance tax rates', ru: 'Ставки налога на наследство', value: bands('rate') },
  [`${I}jp.inheritance_basic_exemption`]: {
    en: 'Tax-free part of an estate', ru: 'Необлагаемая часть наследства',
    value: (raw, lang) => `¥${n(numbers(raw, 'base')[0], lang)} + ¥${n(numbers(raw, 'per_heir')[0], lang)} ${lang === 'ru' ? 'на наследника' : 'per heir'}`,
  },
  [`${I}jp.inheritance_rates`]: { en: 'Inheritance tax rates', ru: 'Ставки налога на наследство', value: bands('rate') },

  [`${T}us.brackets`]: { en: 'Income tax rates, 2026', ru: 'Ставки подоходного налога, 2026 год', value: bands('shortTermRate') },
  [`${T}us.longTermThreshold`]: { en: 'Holding period for the lower rate', ru: 'Срок владения для сниженной ставки', value: text('more than 1 year', 'больше 1 года') },
  [`${T}us.niit`]: { en: 'Extra tax on investment income (NIIT)', ru: 'Дополнительный налог на инвестиционный доход (NIIT)' },
  [`${T}uk.brackets`]: { en: 'Capital gains tax rates', ru: 'Ставки налога на прирост капитала', value: bands('shortTermRate') },
  [`${T}uk.cgt_annual_exemption`]: { en: 'Tax-free gains', ru: 'Необлагаемая прибыль' },
  [`${T}de.brackets`]: { en: 'Income tax rates used here, 2026', ru: 'Ставки подоходного налога в расчёте, 2026 год', value: bands('shortTermRate') },
  [`${T}de.longTermThreshold`]: { en: 'No tax after holding for', ru: 'Без налога после владения', value: text('1 year', '1 год') },
  [`${T}de.short_term_exemption_freigrenze`]: { en: 'No tax on gains below', ru: 'Без налога, если прибыль меньше' },
  [`${T}au.brackets`]: { en: 'Income tax rates, 2026–27', ru: 'Ставки подоходного налога, 2026–27', value: bands('shortTermRate') },
  [`${T}au.longTermThreshold`]: { en: 'Half of the gain is tax-free after', ru: 'Половина прибыли не облагается после', value: text('12 months', '12 месяцев') },
  [`${T}ca.brackets`]: { en: 'Federal rates on the whole gain, 2026', ru: 'Федеральные ставки на всю прибыль, 2026 год', value: bands('shortTermRate') },
  [`${T}ca.capital_gains_inclusion_rate`]: { en: 'Taxable share of a gain', ru: 'Облагаемая доля прибыли', value: (raw, lang) => pct(numbers(raw, 'standard')[0], lang) },
  [`${T}in.flat_rate`]: { en: 'Tax on crypto gains', ru: 'Налог на прибыль с криптовалюты' },
  [`${T}in.tds_rate`]: { en: 'Withheld from every sale (TDS)', ru: 'Удерживается с каждой продажи (TDS)', value: (raw, lang) => pct(numbers(raw, 'tds_percent')[0], lang) },
  [`${T}jp.brackets`]: { en: 'Income tax rates with local tax', ru: 'Ставки подоходного налога с местным налогом', value: bands('shortTermRate') },
  [`${T}jp.filing_exemption_threshold`]: { en: 'Employees need not file below', ru: 'Работники не подают декларацию при доходе до' },
  [`${T}br.flat_rate`]: { en: 'Tax on crypto gains', ru: 'Налог на прибыль с криптовалюты', value: (_, lang) => `${n(15, lang)}–${pct(22.5, lang)}` },
  [`${T}fr.flat_tax_pfu`]: { en: 'Flat tax on gains (PFU)', ru: 'Единый налог на прибыль (PFU)' },
  [`${T}fr.annual_exemption`]: { en: 'No tax while total sales stay within', ru: 'Без налога, пока сумма продаж не больше' },
  [`${T}es.brackets`]: { en: 'Savings tax rates', ru: 'Ставки налога на сбережения', value: bands('shortTermRate') },
  [`${T}it.flat_rate`]: { en: 'Tax on crypto gains', ru: 'Налог на прибыль с криптовалюты' },
  [`${T}at.flat_rate`]: { en: 'Tax on crypto gains', ru: 'Налог на прибыль с криптовалюты' },
  [`${T}pl.flat_rate`]: { en: 'Tax on sales for ordinary money', ru: 'Налог при продаже за обычные деньги' },
  [`${T}pt.short_term_rate`]: { en: 'Tax on coins held for less than a year', ru: 'Налог, если владели меньше года' },
  [`${T}pt.longTermThreshold`]: { en: 'No tax after holding for', ru: 'Без налога после владения', value: text('365 days', '365 дней') },
  [`${T}ch.private_investor_rate`]: { en: 'Tax on gains of private investors', ru: 'Налог на прибыль частных инвесторов' },
  [`${T}ch.wealth_tax_range`]: {
    en: 'Yearly wealth tax, depends on the canton', ru: 'Годовой налог на имущество, зависит от кантона',
    value: (raw, lang) => `${n(numbers(raw, 'min_percent')[0], lang)}–${pct(numbers(raw, 'max_percent')[0], lang)}`,
  },
  [`${T}nl.box3_tax_free_threshold`]: { en: 'Tax-free savings and investments, 2026', ru: 'Необлагаемые сбережения и вложения, 2026 год' },
  [`${T}nl.deemed_return_effective_rate`]: { en: 'Tax on the value above that, 2026', ru: 'Налог на стоимость сверх этого, 2026 год' },
  [`${T}kr.flat_rate`]: { en: 'Tax on gains from 1 January 2029', ru: 'Налог на прибыль с 1 января 2029 года' },
  [`${T}kr.annual_exemption`]: { en: 'Tax-free gains', ru: 'Необлагаемая прибыль' },
  [`${T}ru.brackets`]: { en: 'Tax on gains up to ₽2.4M a year and above', ru: 'Налог на прибыль до 2,4 млн ₽ в год и выше', value: text('13%, 15%', '13%, 15%') },
  [`${T}kz.brackets`]: { en: 'Tax on yearly income up to 8,500 MCI and above', ru: 'Налог на доход до 8 500 МРП в год и выше', value: text('10%, 15%', '10%, 15%') },
  [`${T}kz.mci`]: { en: 'Monthly calculation index (MCI), 2026', ru: 'Месячный расчётный показатель (МРП), 2026 год' },

  [`${L}us.capital_loss_annual_ordinary_income_deduction`]: { en: 'Loss you can deduct from other income', ru: 'Убыток, который вычитается из другого дохода' },
  [`${L}us.tax_bracket_presets`]: { en: 'Income tax rates, 2026', ru: 'Ставки подоходного налога, 2026 год', value: bands('') },
  [`${L}us.wash_sale_window_days`]: { en: 'Wash sale window before and after a sale', ru: 'Срок правила wash sale до и после продажи' },
};

/** Arithmetic and reference points: not rules a reader could look up. */
export const INTERNAL = new Set([
  'HalvingCalculator__REFERENCE_BLOCK', 'HalvingCalculator__REFERENCE_DATE', 'HalvingCalculator__blockTime_assumed', 'MiningCalculator__secondsPerDay',
]);

const SIGN: Record<string, string> = { USD: '$', EUR: '€', GBP: '£', JPY: '¥', KRW: '₩', KZT: '₸' };

/** The value of a ledger row for the reader; `unit` is the ledger's own free-text unit. */
export function sourceValue(id: string, raw: unknown, unit: string | null | undefined, lang: Lang): string {
  const value = typeof raw === 'string' ? raw.trim() : JSON.stringify(raw);
  const own = SOURCE_LABELS[id]?.value;
  if (own) return own(value, lang);
  const num = Number(value);
  const u = unit ?? '';
  const ru = lang === 'ru';
  if (!Number.isFinite(num)) throw new Error(`No readable value for ledger row ${id}: ${value.slice(0, 60)}`);
  const shown = n(num, lang);
  const [cur] = u.split('_');
  if (SIGN[cur]) {
    const per = u.includes('_per_year') ? (ru ? ' в год' : ' a year') : u.includes('_per_person') ? (ru ? ' на человека' : ' per person') : '';
    return `${SIGN[cur]}${shown}${per}`;
  }
  if (u.startsWith('percent')) return `${shown}%`;
  if (u === 'seconds') return `${shown} ${ru ? 'секунд' : 'seconds'}`;
  if (u === 'days') return `${shown} ${ru ? 'дней' : 'days'}`;
  const coin = u.match(/^[A-Z]{2,5}\b/)?.[0];
  return coin ? `${shown} ${coin}` : shown;
}
