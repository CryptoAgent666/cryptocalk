/**
 * Reference tables under the calculators: ready answers for typical inputs. Every figure is computed at build time by the
 * same functions the calculators use, so a table cannot drift away from the calculator above it. Do not type numbers here.
 *
 * `both` tables are shown in both languages. `ruOnly` ones belong to calculators whose English page is written by hand and
 * already has such a table; the Russian page comes from the template and had none.
 */
import { MARKET_SNAPSHOT } from './market-snapshot';
import { fmtFixed, fmtPercent, fmtUsdFixed, fmtNumber } from '../i18n/format';
import { perpetual } from '../utils/perpetual';
import { valueAtRisk, normCdf } from '../utils/value-at-risk';
import { blackScholes } from '../utils/black-scholes';
import { gridBot } from '../utils/grid-bot';
import { growWithContributions } from '../utils/compound-growth';
import { rangeEfficiency, impermanentLoss } from '../utils/concentrated-liquidity';
import { breakEvenPrice } from '../utils/trade-levels';
import { MOVES_YEARS, reached, riskRows } from '../utils/position-risk';
import ruUi from '../i18n/ui-strings/ru';

type L = 'en' | 'ru';
type Text = Record<L, string>;
export interface ReferenceTable { title: string; intro: string; head: string[]; rows: string[][]; note: string }
interface Fmt {
  pct: (n: number, d?: number, signed?: boolean) => string;
  usd: (n: number, d?: number) => string;
  num: (n: number, d?: number) => string;
}
interface Def { title: Text; intro: Text; head: Text[]; rows: (f: Fmt, ru: boolean) => string[][]; note: Text }

const T = (en: string, ru: string): Text => ({ en, ru });
const { btc, eth } = MARKET_SNAPSHOT;
const usdText = (n: number): Text => T(fmtUsdFixed(n, 0, 'en'), `$${fmtFixed(n, 0, 'ru')}`);

/* ---------- formulas that are one line in the component ---------- */
/** Share of winning trades at which the average result is zero. */
export const breakEvenWinRate = (rewardToRisk: number): number => 1 / (1 + rewardToRisk);
/** Constant-product pool: how much less you receive than at the price before the trade. `share` = trade ÷ pool TVL. */
export const priceImpact = (share: number, feePct: number): number => {
  const net = share * (1 - feePct / 100);
  return net / (0.5 + net);
};
/** Exposure after n loops as a multiple of the deposit. */
export const loopLeverage = (ltv: number, loops: number): number => (1 - ltv ** (loops + 1)) / (1 - ltv);
/** Price gap that pays exactly for both trading fees and the withdrawal. */
export const breakEvenGap = (amount: number, feePct: number, withdrawal: number): number =>
  ((1 + feePct / 100) * amount + withdrawal) / (amount * (1 - feePct / 100)) - 1;
/** Price multiple of one asset, the rest unchanged, that moves its weight from w to w + shift. */
export const moveForShift = (w: number, shift: number): number =>
  ((w + shift) / (1 - w - shift)) / (w / (1 - w)) - 1;
/** Volatility of a half-and-half portfolio. */
export const pairVolatility = (a: number, b: number, r: number): number =>
  Math.sqrt(0.25 * a * a + 0.25 * b * b + 0.5 * r * a * b);
/** Losing trades in a row until half of the account is gone, risking a fixed share of what is left. */
export const lossesToHalf = (risk: number): number => Math.ceil(Math.log(0.5) / Math.log(1 - risk));

const perp = (leverage: number, maintenancePct: number) => perpetual({
  direction: 'long', entry: 100, exit: 100, size: 10_000, leverage, fundingPct: 0.01, hours: 24,
  entryFeePct: 0.05, exitFeePct: 0.05, maintenancePct,
})!;

/* Yearly volatility from daily closes on Kraken, read 2026-12-28 (same figures as on the Uniswap page). */
const VOL_BTC = 50;
const VOL_ETH = 62;

const both: Record<string, Def> = {
  'trade-expectancy-calculator': {
    title: T('How many trades do you need to win?', 'Какая доля прибыльных сделок нужна?'),
    intro: T(
      'The first column is the average win divided by the average loss. The result per trade is in R, the amount you risk on one trade. Fees are not included.',
      'В первом столбце средняя прибыль, делённая на средний убыток. Результат на сделку указан в R, то есть в суммах, которыми вы рискуете в одной сделке. Комиссии не учтены.',
    ),
    head: [T('Win ÷ loss', 'Прибыль ÷ убыток'), T('Wins needed to break even', 'Доля побед для выхода в ноль'), T('Result at 40% wins', 'Результат при 40% побед'), T('Result at 50% wins', 'Результат при 50% побед'), T('Result at 60% wins', 'Результат при 60% побед')],
    rows: (f) => [0.5, 1, 1.5, 2, 3, 5].map((r) => [
      f.num(r, 1), f.pct(breakEvenWinRate(r) * 100, 1),
      ...[0.4, 0.5, 0.6].map((p) => { const e = p * r - (1 - p); return `${e > 1e-9 ? '+' : ''}${f.num(Math.abs(e) < 1e-9 ? 0 : e, 2)}R`; }),
    ]),
    note: T(
      'With wins twice as large as losses, one winning trade in three is enough. With wins half as large as losses, you must win two out of three.',
      'Если прибыль вдвое больше убытка, хватает одной удачной сделки из трёх. Если вдвое меньше, удачными должны быть две из трёх.',
    ),
  },
  'perpetual-futures-calculator': {
    title: T('What does leverage change on a $10,000 position?', 'Что меняет плечо в позиции на $10 000?'),
    intro: T(
      'Isolated margin, 0.5% maintenance margin, 0.05% fee on each side and a funding rate of 0.01% every 8 hours.',
      'Изолированная маржа, поддерживающая маржа 0,5%, комиссия 0,05% при входе и выходе, ставка финансирования 0,01% каждые 8 часов.',
    ),
    head: [T('Leverage', 'Плечо'), T('Your margin', 'Ваша маржа'), T('Move against you to liquidation', 'Движение против вас до ликвидации'), T('Both fees, share of margin', 'Обе комиссии, доля маржи'), T('Funding per day, share of margin', 'Финансирование за сутки, доля маржи')],
    rows: (f) => [2, 3, 5, 10, 20, 50, 100].map((l) => {
      const r = perp(l, 0.5);
      return [`${l}x`, f.usd(r.margin), f.pct(100 - r.liquidation, 1), f.pct((r.fees / r.margin) * 100, 1), f.pct((r.fundingPaid / r.margin) * 100, 2)];
    }),
    note: T(
      'The position is the same in every row, so a 1% price move earns or costs $100 everywhere. Leverage only decides how large a share of your own money that is.',
      'Позиция во всех строках одинаковая, поэтому движение цены на 1% везде приносит или отнимает $100. От плеча зависит только то, какую долю ваших денег это составляет.',
    ),
  },
  'var-calculator': {
    title: T('How much can a portfolio lose at a given volatility?', 'Сколько может потерять портфель при разной волатильности?'),
    intro: T(
      'Loss as a share of the portfolio that should not be exceeded with the given confidence. The model assumes normally distributed returns.',
      'Потеря в доле портфеля, которую с указанной вероятностью вы не превысите. Модель исходит из нормального распределения доходности.',
    ),
    head: [T('Daily volatility', 'Дневная волатильность'), T('1 day, 95%', '1 день, 95%'), T('1 day, 99%', '1 день, 99%'), T('7 days, 95%', '7 дней, 95%'), T('30 days, 95%', '30 дней, 95%')],
    rows: (f) => [1, 2, 3, 4, 6].map((v) => [
      f.pct(v, 0), ...([[1, '95'], [1, '99'], [7, '95'], [30, '95']] as const).map(([d, c]) => f.pct(valueAtRisk(v / 100, d, c)!.varPct * 100, 1)),
    ]),
    note: T(
      'Four times the period means about twice the loss, because volatility grows with the square root of time. Real crypto returns have more extreme days than the model, so treat the 99% column as a lower estimate.',
      'Вчетверо больший срок даёт примерно вдвое большую потерю: волатильность растёт как корень из времени. У криптовалют резких дней больше, чем в модели, поэтому столбец 99% считайте оценкой снизу.',
    ),
  },
  'options-calculator': {
    title: T('What does a call option cost at 50% volatility?', 'Сколько стоит колл-опцион при волатильности 50%?'),
    intro: T(
      'Theoretical Black-Scholes price as a share of the coin price, with a zero interest rate. Delta shows how much the option gains when the coin rises by $1.',
      'Теоретическая цена по Блэку — Шоулзу в доле от цены монеты, процентная ставка нулевая. Дельта показывает, на сколько дорожает опцион, когда монета дорожает на $1.',
    ),
    head: [T('Strike vs current price', 'Страйк к текущей цене'), T('7 days', '7 дней'), T('30 days', '30 дней'), T('90 days', '90 дней'), T('Delta at 30 days', 'Дельта на 30 дней')],
    rows: (f, ru) => [-20, -10, 0, 10, 20].map((k) => {
      const c = (d: number) => blackScholes(100, 100 + k, d, VOL_BTC, true);
      return [k === 0 ? (ru ? 'равен цене' : 'same as price') : f.pct(k, 0, true), f.pct(c(7).price, 2), f.pct(c(30).price, 2), f.pct(c(90).price, 2), f.num(c(30).delta, 2)];
    }),
    note: T(
      'A strike 20% below the price already contains 20% of real value, the rest is paid for time. Doubling the volatility roughly doubles the price of an option whose strike equals the current price.',
      'Страйк на 20% ниже цены уже содержит 20% реальной стоимости, остальное вы платите за время. Если волатильность вдвое выше, опцион со страйком на уровне цены стоит примерно вдвое дороже.',
    ),
  },
  'slippage-calculator': {
    title: T('How much does a trade move the pool price?', 'Насколько сделка сдвигает цену в пуле?'),
    intro: T(
      'A constant-product pool (Uniswap V2 type) with $2 million in it and a 0.3% fee. The fee is paid on top of the loss shown here.',
      'Пул с постоянным произведением (как Uniswap V2), в нём $2 млн, комиссия 0,3%. Комиссия платится сверх указанной здесь потери.',
    ),
    head: [T('Trade as share of the pool', 'Сделка в доле пула'), T('Trade size', 'Размер сделки'), T('Price impact', 'Влияние на цену'), T('Lost to price impact', 'Потеря из-за влияния на цену')],
    rows: (f) => [0.1, 0.5, 1, 2, 5, 10].map((s) => {
      const size = (s / 100) * 2_000_000;
      const i = priceImpact(s / 100, 0.3);
      return [f.pct(s, 1), f.usd(size), f.pct(i * 100, 2), f.usd(size * 0.997 * i)];
    }),
    note: T(
      'For small trades the impact is about twice the share of the pool, because only half of the pool is the coin you pay with. A trade ten times larger loses almost a hundred times more dollars.',
      'Для небольших сделок влияние примерно вдвое больше доли пула: монета, которой вы платите, составляет только половину пула. Сделка в десять раз крупнее теряет почти в сто раз больше долларов.',
    ),
  },
  'crypto-loan-calculator': {
    title: T('How far can the collateral fall before liquidation?', 'Насколько может упасть залог до ликвидации?'),
    intro: T(
      'The fall in the price of the coin you pledged, counted from the day of the loan. Interest that is added to the debt shortens the distance.',
      'Падение цены заложенной монеты, считая от дня выдачи займа. Проценты, которые прибавляются к долгу, сокращают это расстояние.',
    ),
    head: [T('Loan ÷ collateral (LTV)', 'Заём ÷ залог (LTV)'), T('Liquidation at 80% (Ledn)', 'Ликвидация при 80% (Ledn)'), T('84% (ETH on Aave)', '84% (ETH на Aave)'), T('91% (Binance)', '91% (Binance)')],
    rows: (f) => [20, 25, 33, 50, 60, 67].map((l) => [f.pct(l, 0), ...[80, 84, 91].map((x) => f.pct((1 - l / x) * 100, 1))]),
    note: T(
      'At 50% LTV a fall of about 40% closes the loan. Bitcoin fell by more than half from its peak in 2018, 2022 and 2026, so a long loan needs a lower LTV or spare coins to add.',
      'При LTV 50% заём закрывает падение примерно на 40%. В 2018, 2022 и 2026 годах биткоин терял от пика больше половины, поэтому долгому займу нужен меньший LTV или запас монет, который можно добавить.',
    ),
  },
  'looping-yield-calculator': {
    title: T('How much leverage do the loops add?', 'Какое плечо дают циклы?'),
    intro: T(
      'Total position as a multiple of your own deposit when you borrow and deposit again the given number of times.',
      'Общая позиция относительно вашего депозита, если занять и снова внести средства указанное число раз.',
    ),
    head: [T('Loops', 'Циклы'), T('50% LTV', 'LTV 50%'), T('60% LTV', 'LTV 60%'), T('70% LTV', 'LTV 70%'), T('80% LTV', 'LTV 80%')],
    rows: (f, ru) => [
      ...[1, 2, 3, 5, 10].map((n) => [String(n), ...[0.5, 0.6, 0.7, 0.8].map((l) => `${f.num(loopLeverage(l, n), 2)}x`)]),
      [ru ? 'предел' : 'limit', ...[0.5, 0.6, 0.7, 0.8].map((l) => `${f.num(1 / (1 - l), 2)}x`)],
    ],
    note: T(
      'The first loops do most of the work: three loops at 60% LTV already give 87% of the limit. Each further loop costs the same gas and adds less.',
      'Больше всего дают первые циклы: три цикла при LTV 60% уже дают 87% от предела. Каждый следующий стоит столько же газа, а добавляет меньше.',
    ),
  },
  'polymarket-odds-calculator': {
    title: T('What does the share price say about the odds?', 'Что цена доли говорит о шансах?'),
    intro: T(
      'The price in cents is the chance the market gives the event. The last column is the chance you need for a market order in the categories with the highest fee rate (5%).',
      'Цена в центах — это шанс, который рынок даёт событию. В последнем столбце шанс, который нужен для рыночной заявки в категориях с самой высокой ставкой комиссии (5%).',
    ),
    head: [T('Price of one share', 'Цена одной доли'), T('Chance in the market', 'Шанс по мнению рынка'), T('Profit on $100 if you win', 'Прибыль на $100 при выигрыше'), T('Chance needed with the 5% rate', 'Нужный шанс при ставке 5%')],
    rows: (f) => [0.1, 0.25, 0.5, 0.75, 0.9].map((p) => [f.usd(p, 2), f.pct(p * 100, 0), f.usd(100 / p - 100), f.pct(p * (1 + 0.05 * (1 - p)) * 100, 1)]),
    note: T(
      'The fee matters most near 50 cents, where it raises the chance you need by more than one percentage point. Limit orders that wait in the book pay no fee.',
      'Сильнее всего комиссия сказывается около 50 центов: нужный шанс растёт больше чем на один процентный пункт. Лимитные заявки, которые ждут в стакане, комиссию не платят.',
    ),
  },
  'grid-trading-calculator': {
    title: T('How many grid lines are worth it?', 'Сколько линий сетки имеет смысл ставить?'),
    intro: T(
      '$10,000 in a range of 10% below and above the current price, 0.1% fee per trade, 60% yearly volatility.',
      '$10 000 в диапазоне 10% ниже и выше текущей цены, комиссия 0,1% за сделку, волатильность 60% в год.',
    ),
    head: [T('Grids', 'Сетки'), T('Step between lines', 'Шаг между линиями'), T('Net per completed cycle', 'Чистыми за полный цикл'), T('Fees, share of the gain', 'Комиссии, доля прибыли'), T('Cycles per day in the range', 'Циклов в день в диапазоне')],
    rows: (f) => [10, 20, 40, 80, 150].map((grids) => {
      const g = gridBot({ lower: btc * 0.9, upper: btc * 1.1, grids, invest: 10_000, fee: 0.001, type: 'arithmetic', vol: 0.6, spot: btc })!;
      return [String(grids), f.pct(g.stepPct * 100, 2), f.usd(g.netPerCycle, 2), f.pct((g.feePerCycle / g.grossPerCycle) * 100, 0), f.num(g.cyclesPerDay, 1)];
    }),
    note: T(
      'A dense grid trades more often, but the fee takes a growing part of each cycle. When the step comes close to two fees (0.2%), nothing is left.',
      'Густая сетка торгует чаще, но комиссия забирает всё большую часть каждого цикла. Когда шаг приближается к двум комиссиям (0,2%), не остаётся ничего.',
    ),
  },
  'compound-calculator': {
    title: T('What does $1,000 grow into?', 'Во что вырастет $1 000?'),
    intro: T(
      'One deposit, interest added every day, no further payments. The yearly rate stays the same for the whole term.',
      'Один взнос, проценты начисляются каждый день, пополнений нет. Годовая ставка не меняется весь срок.',
    ),
    head: [T('Yearly rate', 'Годовая ставка'), T('1 year', '1 год'), T('5 years', '5 лет'), T('10 years', '10 лет'), T('20 years', '20 лет')],
    rows: (f) => [3, 5, 8, 12, 20].map((r) => [f.pct(r, 0), ...[1, 5, 10, 20].map((y) => f.usd(growWithContributions(1000, 0, r / 100, 365, y).balance))]),
    note: T(
      'Interest on staking and lending is paid in coins. The table counts coins or a stable dollar value; if the coin loses half its price, the result in dollars halves as well.',
      'Доход от стейкинга и кредитования платят в монетах. Таблица считает монеты или неизменную долларовую стоимость: если монета подешевеет вдвое, итог в долларах тоже уменьшится вдвое.',
    ),
  },
  'flash-loan-calculator': {
    title: T('What price gap pays for a flash loan?', 'Какая разница цен окупает флеш-заём?'),
    intro: T(
      `Aave fee of 0.05%, a transaction of 750,000 gas on Ethereum, ETH at ${usdText(eth).en}. Exchange fees and slippage come on top.`,
      `Комиссия Aave 0,05%, транзакция на 750 000 газа в Ethereum, ETH по ${usdText(eth).ru}. Комиссии бирж и проскальзывание добавляются сверху.`,
    ),
    head: [T('Loan', 'Заём'), T('Loan fee', 'Комиссия за заём'), T('Gap needed at 0.15 gwei', 'Нужная разница при 0,15 gwei'), T('Gap needed at 100 gwei', 'Нужная разница при 100 gwei')],
    rows: (f) => [10_000, 100_000, 1_000_000, 10_000_000].map((loan) => {
      const need = (gwei: number) => ((loan * 0.0005 + (750_000 * gwei * eth) / 1e9) / loan) * 100;
      return [f.usd(loan), f.usd(loan * 0.0005), f.pct(need(0.15), 3), f.pct(need(100), 3)];
    }),
    note: T(
      'On a quiet day gas hardly matters and the loan fee sets the limit. During a rush (gas passed 100 gwei on 3 and 5 December 2026) small loans stop paying off.',
      'В спокойный день газ почти не важен, порог задаёт комиссия за заём. В часы ажиотажа (3 и 5 декабря 2026 года газ превышал 100 gwei) небольшие займы перестают окупаться.',
    ),
  },
  'arbitrage-calculator': {
    title: T('What price gap covers the costs?', 'Какая разница цен покрывает расходы?'),
    intro: T(
      'The gap between two exchanges at which you neither win nor lose: a taker fee on both sides and a $1 withdrawal.',
      'Разница цен между двумя биржами, при которой вы ничего не выигрываете и не теряете: комиссия тейкера с обеих сторон и вывод за $1.',
    ),
    head: [T('Fee on each side', 'Комиссия с каждой стороны'), T('$1,000 trade', 'Сделка на $1 000'), T('$10,000 trade', 'Сделка на $10 000'), T('$50,000 trade', 'Сделка на $50 000')],
    rows: (f) => [0.05, 0.1, 0.2, 0.4, 0.9].map((fee) => [f.pct(fee, 2), ...[1_000, 10_000, 50_000].map((a) => f.pct(breakEvenGap(a, fee, 1) * 100, 2))]),
    note: T(
      'The withdrawal is noticeable only on small trades; after that the fees decide everything. The gap must also survive the minutes your coins are on the way.',
      'Вывод заметен только в небольших сделках, дальше всё решают комиссии. Разница цен должна ещё и продержаться те минуты, пока монеты идут на другую биржу.',
    ),
  },
  'rebalancing-calculator': {
    title: T('What price move shifts the weights?', 'Какое движение цены сдвигает доли?'),
    intro: T(
      'How much one coin must rise or fall, while everything else stays put, for its share of the portfolio to change by 5 or 10 percentage points.',
      'Насколько должна вырасти или упасть одна монета при неизменной цене остальных, чтобы её доля в портфеле сдвинулась на 5 или 10 процентных пунктов.',
    ),
    head: [T('Target share', 'Целевая доля'), T('Rise to +5 points', 'Рост до +5 пунктов'), T('Rise to +10 points', 'Рост до +10 пунктов'), T('Fall to −5 points', 'Падение до −5 пунктов')],
    rows: (f) => [10, 25, 50, 60, 75].map((w) => [f.pct(w, 0), ...[5, 10, -5].map((d) => f.pct(moveForShift(w / 100, d / 100) * 100, 0, true))]),
    note: T(
      'A band of 5 points is wide for a small holding and narrow for a large one: a 10% position must gain more than half its price to leave it, a 50% position about a fifth.',
      'Порог в 5 пунктов широк для маленькой доли и узок для большой: позиция в 10% выйдет за него, подорожав больше чем в полтора раза, а позиция в 50% — примерно на пятую часть.',
    ),
  },
  'sharpe-calculator': {
    title: T('How often does a good Sharpe ratio still lose?', 'Как часто проигрывает стратегия с хорошим Шарпом?'),
    intro: T(
      'Chance of ending the period behind the risk-free rate if returns are normally distributed and the ratio stays the same.',
      'Вероятность закончить срок хуже безрисковой ставки, если доходность распределена нормально, а коэффициент не меняется.',
    ),
    head: [T('Sharpe ratio', 'Коэффициент Шарпа'), T('1 year', '1 год'), T('3 years', '3 года'), T('5 years', '5 лет'), T('10 years', '10 лет')],
    rows: (f) => [0.25, 0.5, 1, 1.5, 2].map((s) => [f.num(s, 2), ...[1, 3, 5, 10].map((y) => { const p = normCdf(-s * Math.sqrt(y)) * 100; return p < 0.05 ? `<${f.pct(0.1, 1)}` : f.pct(p, 1); })]),
    note: T(
      'Even a ratio of 1 loses to the safe rate in about one year out of six. A single good or bad year says little about a strategy.',
      'Даже при коэффициенте 1 примерно один год из шести проигрывает безрисковой ставке. По одному удачному или неудачному году о стратегии судить рано.',
    ),
  },
  'crypto-correlation-calculator': {
    title: T('How much risk does a second coin remove?', 'Сколько риска убирает вторая монета?'),
    intro: T(
      `Half of the money in each of two coins with yearly volatility of ${VOL_BTC}% and ${VOL_ETH}%, close to Bitcoin and Ether in 2026.`,
      `По половине денег в двух монетах с годовой волатильностью ${VOL_BTC}% и ${VOL_ETH}%, примерно как у биткоина и эфира в 2026 году.`,
    ),
    head: [T('Correlation', 'Корреляция'), T('Portfolio volatility', 'Волатильность портфеля'), T('Less than at correlation 1', 'Меньше, чем при корреляции 1')],
    rows: (f) => [1, 0.9, 0.8, 0.5, 0.2, 0, -0.5].map((r) => {
      const v = pairVolatility(VOL_BTC, VOL_ETH, r);
      const full = pairVolatility(VOL_BTC, VOL_ETH, 1);
      return [f.num(r, 1), f.pct(v, 1), r === 1 ? '—' : f.pct((1 - v / full) * 100, 0)];
    }),
    note: T(
      'Bitcoin and Ether moved with a correlation of 0.90 in the year to 27 December 2026, so the second coin removes only 2–3% of the risk. A noticeable effect starts below 0.5.',
      'За год до 27 декабря 2026 корреляция биткоина и эфира была 0,90, поэтому вторая монета убирает всего 2–3% риска. Заметный эффект начинается ниже 0,5.',
    ),
  },
  'uniswap-calculator': {
    title: T('What does a narrow range give, and what does it cost?', 'Что даёт узкий диапазон и чего он стоит?'),
    intro: T(
      'A Uniswap V3 position around the current price. The last two columns compare it with simply holding both coins, before fees.',
      'Позиция Uniswap V3 вокруг текущей цены. Два последних столбца сравнивают её с простым хранением обеих монет, без учёта комиссий.',
    ),
    head: [T('Range', 'Диапазон'), T('Liquidity per dollar vs full range', 'Ликвидность на доллар к полному диапазону'), T('Result if the price ends at the upper edge', 'Итог, если цена закончит у верхней границы'), T('Result at the lower edge', 'Итог у нижней границы')],
    rows: (f) => [2, 5, 10, 20, 50].map((w) => {
      const range = { p: 1, pa: 1 - w / 100, pb: 1 + w / 100 };
      return [`±${f.pct(w, 0)}`, `${f.num(rangeEfficiency(range), 1)}x`, f.pct(impermanentLoss(range, range.pb) * 100, 2), f.pct(impermanentLoss(range, range.pa) * 100, 2)];
    }),
    note: T(
      'A range of ±5% earns fees about forty times faster than the full range, but only while the price stays inside. Outside it the position holds one coin and earns nothing.',
      'Диапазон ±5% собирает комиссии примерно в сорок раз быстрее полного, но только пока цена внутри. Снаружи в позиции остаётся одна монета, и она ничего не зарабатывает.',
    ),
  },
};

const ruText = (ru: string): Text => ({ en: '', ru });
const ruOnly: Record<string, Def> = {
  'margin-calculator': {
    title: ruText('Как часто биткоин проходит расстояние до маржин-колла?'),
    intro: ruText(`Изолированная маржа, поддерживающая маржа 0,5%, лонг. Столбцы «За 7 дней» и «За 30 дней» — доля дней ${MOVES_YEARS} годов, после которых биткоин за такой срок упал не меньше.`),
    head: ['Плечо', 'До маржин-колла', 'За 7 дней', 'За 30 дней', 'Риск'].map(ruText),
    rows: (f) => riskRows().map((r) => {
      const share = (n: number) => f.pct(n, n > 0 && n < 1 ? 1 : 0);
      return [`${r.leverage}x`, f.pct(r.distance, 1), share(r.week), share(r.month), ruUi[r.risk].replace(' риск', '')];
    }),
    note: ruText(`Для шорта цифры близкие. Посчитано по дневным минимумам и максимумам на Binance. Эфир двигается сильнее: за месяц он терял 20% в ${Math.round(reached('ETH', 'long', 20, 'month'))}% случаев, биткоин — в ${Math.round(reached('BTC', 'long', 20, 'month'))}%.`),
  },
  'liquidation-calculator': {
    title: ruText('На каком расстоянии ликвидация при разном плече?'),
    intro: ruText(`Изолированная маржа, поддерживающая маржа 0,4%, позиция на $10 000, цена входа ${usdText(btc).ru}.`),
    head: ['Плечо', 'Ваша маржа', 'Движение до ликвидации', 'Ликвидация лонга', 'Ликвидация шорта'].map(ruText),
    rows: (f) => [3, 5, 10, 20, 50, 100].map((l) => {
      const at = (direction: 'long' | 'short') => perpetual({ direction, entry: btc, exit: btc, size: 10_000, leverage: l, fundingPct: 0, hours: 0, entryFeePct: 0, exitFeePct: 0, maintenancePct: 0.4 })!;
      return [`${l}x`, f.usd(at('long').margin), f.pct((1 - at('long').liquidation / btc) * 100, 1), f.usd(at('long').liquidation), f.usd(at('short').liquidation)];
    }),
    note: ruText('Биржа закрывает позицию чуть раньше, чем кончится вся маржа. На крупных позициях поддерживающая маржа выше, и ликвидация наступает ещё раньше.'),
  },
  'leverage-calculator': {
    title: ruText('Что плечо делает с прибылью и убытком?'),
    intro: ruText('Позиция на $10 000 и движение цены на 5%. Комиссии и ставка финансирования не учтены.'),
    head: ['Плечо', 'Ваша маржа', 'Цена +5%', 'Цена −5%', 'Падение, которое съедает всю маржу'].map(ruText),
    rows: (f) => [1, 2, 5, 10, 20, 50].map((l) => [
      `${l}x`, f.usd(10_000 / l), f.pct(5 * l, 0, true), l * 5 >= 100 ? 'вся маржа' : f.pct(-5 * l, 0), f.pct(100 / l, 0),
    ]),
    note: ruText('Рост на 5% везде приносит одни и те же $500. Плечо меняет только то, сколько своих денег вы поставили и какое падение их съест. На деле биржа закрывает позицию чуть раньше.'),
  },
  'position-size-calculator': {
    title: ruText('Сколько убытков подряд выдержит счёт?'),
    intro: ruText('Каждый раз вы рискуете одной и той же долей от того, что осталось на счёте.'),
    head: ['Риск на сделку', 'Осталось после 10 убытков подряд', 'Убытков подряд до потери половины'].map(ruText),
    rows: (f) => [1, 2, 3, 5, 10].map((r) => [f.pct(r, 0), f.pct((1 - r / 100) ** 10 * 100, 1), String(lossesToHalf(r / 100))]),
    note: ruText('После потери половины счёта нужно заработать 100%, чтобы вернуться к началу. Поэтому риск на сделку обычно держат в пределах 1–2%.'),
  },
  'tp-sl-calculator': {
    title: ruText('Сколько сделок должно закрыться в плюс?'),
    intro: ruText('Риск — расстояние до стоп-лосса, прибыль — до тейк-профита. В последних столбцах итог ста сделок с риском $100 в каждой, без комиссий.'),
    head: ['Риск : прибыль', 'Доля побед для выхода в ноль', '100 сделок, 40% побед', '100 сделок, 50% побед'].map(ruText),
    rows: (f) => [1, 1.5, 2, 3, 5].map((r) => [
      `1 : ${fmtNumber(r, 'ru')}`, f.pct(breakEvenWinRate(r) * 100, 1),
      ...[0.4, 0.5].map((p) => { const v = Math.round(100 * 100 * (p * r - (1 - p))); return `${v > 0 ? '+' : ''}${f.usd(v)}`; }),
    ]),
    note: ruText('Далёкий тейк-профит срабатывает реже, поэтому большое соотношение само по себе прибыли не даёт: важно, какую долю побед вы с ним получаете.'),
  },
  'funding-rate-calculator': {
    title: ruText('Во что обходится ставка финансирования?'),
    intro: ruText('Позиция на $10 000, выплата каждые 8 часов. При положительной ставке платят лонги, при отрицательной — шорты.'),
    head: ['Ставка за 8 часов', 'За сутки', 'За 30 дней', 'За год от позиции', 'За сутки от маржи при плече 10x'].map(ruText),
    rows: (f) => [0.005, 0.01, 0.03, 0.05, 0.1].map((r) => [f.pct(r, 3), f.usd(10_000 * (r / 100) * 3, 2), f.usd(10_000 * (r / 100) * 90), f.pct(r * 3 * 365, 1), f.pct(r * 3 * 10, 2)]),
    note: ruText('Обычная ставка 0,01% почти незаметна за день, но за год складывается примерно в 11% от позиции. Чем больше плечо, тем заметнее она для вашей маржи.'),
  },
  'profit-calculator': {
    title: ruText('Сколько прибыли забирают комиссии?'),
    intro: ruText('Покупка на $1 000 и продажа с той же ставкой комиссии. Рост цены в последних столбцах — 5%.'),
    head: ['Комиссия за сделку', 'Цена должна вырасти, чтобы выйти в ноль', 'Прибыль при росте на 5%', 'Без комиссий было бы'].map(ruText),
    rows: (f) => [0.1, 0.25, 0.5, 0.9].map((fee) => [
      f.pct(fee, 2), f.pct((breakEvenPrice(1, fee, fee, false) - 1) * 100, 2), f.usd(1000 * (1.05 * (1 - fee / 100) - (1 + fee / 100)), 2), f.usd(50, 2),
    ]),
    note: ruText('Комиссия берётся дважды: от суммы покупки и от суммы продажи. Чем меньше движение, на котором вы зарабатываете, тем большую его часть она съедает.'),
  },
  'satoshi-converter': {
    title: ruText('Сколько стоят сатоши?'),
    intro: ruText(`Один биткоин — это 100 миллионов сатоши. Доллары посчитаны при цене ${usdText(btc).ru} за биткоин, конвертер выше берёт текущую.`),
    head: ['Сатоши', 'BTC', 'В долларах'].map(ruText),
    rows: (f) => [1, 100, 1_000, 10_000, 100_000, 1_000_000, 100_000_000].map((s) => [f.num(s), f.num(s / 1e8, 8), f.usd((s / 1e8) * btc, (s / 1e8) * btc < 0.01 ? 4 : 2)]),
    note: ruText('Сколько сатоши вы получите за доллар, зависит только от цены: если биткоин подорожает вдвое, за тот же доллар дадут вдвое меньше.'),
  },
};

export const REFERENCE_TABLE_SLUGS = { both: Object.keys(both), ruOnly: Object.keys(ruOnly) };

export function referenceTable(slug: string, lang: string): ReferenceTable | null {
  const l: L = lang === 'ru' ? 'ru' : 'en';
  const def = both[slug] ?? (l === 'ru' ? ruOnly[slug] : undefined);
  if (!def) return null;
  // A minus sign in front of a figure, not a hyphen, and none in front of a rounded zero.
  const sign = (s: string) => s.replace(/^-/, '−').replace(/^−([\s0.,]*%?)$/, '$1');
  const fmt: Fmt = {
    pct: (n, d = 1, signed = false) => sign(fmtPercent(n, l, { decimals: d, signed })),
    usd: (n, d = 0) => sign(fmtUsdFixed(n, d, l)),
    num: (n, d = 0) => sign(fmtFixed(n, d, l)),
  };
  return { title: def.title[l], intro: def.intro[l], head: def.head.map((h) => h[l]), rows: def.rows(fmt, l === 'ru'), note: def.note[l] };
}
