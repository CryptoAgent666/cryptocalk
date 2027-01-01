/**
 * Texts of /gpu-mining-calculator/. Every income figure is computed from gpu-network.ts + gpu-cards.ts, the same data the
 * calculator opens with, so refreshing the snapshot rewrites the texts. What the sentences CLAIM (who is in profit, which
 * coin leads) is checked by src/test/gpu-mining.test.ts: if that test fails after a refresh, rewrite the sentence.
 */
import { GPU_CARDS } from './gpu-cards';
import { COINS, NETWORK_SNAPSHOT_DATE, type GpuCoin } from './gpu-network';
import { breakEvenPrice, coinDay, FILE_GIB, rankCoins, type CoinDay } from '../utils/gpu-mining';
import { fmtDay, fmtFixed, fmtUsdFixed } from '../i18n/format';

type L = 'en' | 'ru';

export const cardOf = (name: string) => GPU_CARDS.find((c) => c[0] === name)!;
/** Income of one card on its best coin (or the named one) at $0.10 per kWh and a 1% pool fee. */
export const day = (name: string, coin?: GpuCoin): CoinDay =>
  coin ? coinDay(coin, ...cardOf(name)[2][coin]!) : rankCoins(cardOf(name))[0];

/** Pearl on CoinGecko, read 1 January 2027: lowest and highest price so far. */
export const PEARL_RANGE = { low: 0.14, lowDay: '2026-07-23', high: 2.48, highDay: '2026-11-23' };

function build(l: L) {
  const usd = (n: number, d = 2) => (l === 'ru' ? `$${fmtFixed(Math.abs(n), d, l)}` : fmtUsdFixed(Math.abs(n), d, l));
  const num = (n: number, d = 0) => fmtFixed(n, d, l);
  const date = (t: string) => fmtDay(t, l);
  const on = date(NETWORK_SNAPSHOT_DATE);
  const r4090 = day('RTX 4090'), r3080 = day('RTX 3080'), r3060 = day('RTX 3060'), g1060 = day('GTX 1060'), g1660 = day('GTX 1660 Super');
  const name = (d: CoinDay) => COINS[d.coin].name;
  const be = (d: CoinDay, digits = 2) => usd(breakEvenPrice(d), digits);
  const back = (d: CoinDay) => num(Math.round(1000 / d.net / 10) * 10);
  const daily = (COINS.PRL.blockReward * 86_400 / COINS.PRL.blockTime) * COINS.PRL.price / 1e6;
  const gb = (c: GpuCoin) => num(FILE_GIB[c], 1);
  const k = (c: GpuCoin) => usd(day('RTX 4090', c).revenue);

  if (l === 'ru') return {
    quickAnswer: `По данным сетей на ${on}, видеокарта RTX 4090 приносит майнингом около ${usd(r4090.revenue)} в день на монете ${name(r4090)}. После электричества по $0,10 за кВт·ч (${usd(r4090.electricity)}) и комиссии пула 1% остаётся ${usd(r4090.net)}. RTX 3060 даёт ${usd(r3060.net)} чистыми. GTX 1060 при таком тарифе теряет ${usd(g1060.net)} в день и окупает электричество, только если кВт·ч дешевле ${be(g1060, 3)}.`,
    how: [
      'Выберите видеокарту. Калькулятор сам подставит её хешрейт и потребление и найдёт монету, на которой она сейчас зарабатывает больше всего. Сравниваются восемь монет: Pearl, Quantus, Conflux, Zano, Ergo, Ravencoin, Ethereum Classic и Kaspa.',
      'Затем укажите число карт и свой тариф на электричество. Доход в день = ваша доля в хешрейте сети × награда за блок × число блоков за сутки × цена монеты. Из него вычитаются комиссия пула и электричество.',
    ],
    inputs: [
      'Хешрейт у одной и той же карты на разных монетах разный: RTX 4090 считает 67 MH/s на Ravencoin, 260 MH/s на Ergo и 320 TH/s на Pearl. Сравнивать эти числа между собой нельзя. Если вы знаете хешрейт своей карты, введите его: он применится к выбранной монете, а остальные останутся с данными из таблицы.',
      'Потребление указано для самой карты. Процессор, вентиляторы и блок питания добавляют своё, поэтому точнее всего измерить ферму ваттметром у розетки и разделить на число карт.',
      'Награда, хешрейт сети и цена приходят из WhatToMine, копия на нашем сервере живёт до десяти минут. Если источник не отвечает, калькулятор берёт сохранённый снимок и показывает его дату.',
    ],
    interpret: [
      'Главное число — прибыль в день после электричества и комиссии пула. Строка «Окупает электричество, если кВт·ч дешевле» показывает запас: чем дальше она от вашего тарифа, тем дольше карта останется в плюсе, если монета подешевеет.',
      'Доход действует на сегодня. Когда монету начинают майнить больше карт, ваша доля в сети уменьшается, и доход падает, даже если цена стоит на месте.',
    ],
    mistakes: [
      `Считать, что сегодняшний доход продержится год. Почти весь заработок видеокарт сейчас даёт одна молодая монета, Pearl. Её цена менялась от ${usd(PEARL_RANGE.low)} (${date(PEARL_RANGE.lowDay)}) до ${usd(PEARL_RANGE.high)} (${date(PEARL_RANGE.highDay)}), награда за блок убывает примерно на 3% в месяц, а новых монет майнеры получают каждый день примерно на $${num(daily, 1)} млн.`,
      'Покупать видеокарту только ради майнинга. Если доход исчезнет раньше, чем вернётся её цена, останется продавать карту на рынке, где то же самое делают другие майнеры.',
      `Не проверить память. Рабочий файл Ravencoin уже занимает ${gb('RVN')} ГБ, Conflux ${gb('CFX')} ГБ, и он растёт. Карта, которой не хватает памяти, не начнёт майнить, какой бы быстрой она ни была.`,
    ],
    benchmarks: [
      `На других монетах RTX 4090 зарабатывает заметно меньше, чем на Pearl: ${k('QTC')} в день на Quantus, ${k('ZANO')} на Zano, ${k('CFX')} на Conflux, ${k('ERGO')} на Ergo и ${k('RVN')} на Ravencoin. На Ethereum Classic и Kaspa выходят центы и доли цента: там работают ASIC. Если Pearl подешевеет втрое, RTX 4090 будет приносить примерно столько же, сколько Zano и Quantus сейчас.`,
      'Суммы в $3–8 в день, которые встречаются в старых статьях, относятся к майнингу Ethereum. Он закончился в сентябре 2022 года, когда сеть отказалась от майнеров.',
    ],
    faq: [
      { q: 'Выгоден ли майнинг на видеокартах в 2027 году?', a: `На картах GeForce RTX да, на старых почти всегда нет. При $0,10 за кВт·ч и состоянии сетей на ${on} RTX 4090 приносит ${usd(r4090.net)} в день чистыми, RTX 3080 ${usd(r3080.net)}, RTX 3060 ${usd(r3060.net)}. GTX 1660 Super зарабатывает ${usd(g1660.net)}, GTX 1060 теряет ${usd(g1060.net)}. Radeon RX 9000 в плюсе, RX 6000 и 7000 выходят примерно в ноль. Почти весь доход даёт монета Pearl, поэтому он зависит от её цены.` },
      { q: 'Сколько можно заработать на одной видеокарте?', a: `От нескольких центов до ${usd(day('RTX 5090').net)} в день при $0,10 за кВт·ч. За месяц RTX 4090 приносит около ${usd(r4090.net * 30.44, 0)}, RTX 3080 ${usd(r3080.net * 30.44, 0)}, RTX 3060 ${usd(r3060.net * 30.44, 0)}, если цены и сложность не изменятся. Доход всех 70 карт есть в таблице выше.` },
      { q: 'Можно ли майнить на GTX 1050, GTX 750 Ti или GTX 550 Ti?', a: `Практически нет. У этих карт 1–2 ГБ памяти, а даже самой нетребовательной монете из таблицы с рабочим файлом, Zano, нужно больше ${num(Math.floor(FILE_GIB.ZANO))} ГБ. GTX 1050 Ti с 4 ГБ запустить можно, но она приносит ${usd(day('GTX 1050 Ti').revenue)} в день и при $0,10 за кВт·ч тратит на электричество ${usd(day('GTX 1050 Ti').electricity)}.` },
      { q: 'За сколько окупится видеокарта?', a: `При сегодняшнем доходе каждая тысяча долларов цены возвращается за ${back(r4090)} дней на RTX 4090, за ${back(r3080)} на RTX 3080 и за ${back(r3060)} на RTX 3060. Введите цену карты в калькулятор, и он посчитает ваш срок. На деле он может оказаться длиннее: доход меняется вместе с ценой монеты и числом майнеров.` },
      { q: 'Можно ли майнить на видеокартах дома?', a: `В России гражданину без ИП это разрешено без регистрации, пока на майнинг уходит до 6 000 кВт·ч в месяц. RTX 4090 расходует на ${name(r4090)} около ${num(Math.round(r4090.watts * 0.73056 / 10) * 10)} кВт·ч, так что обычная ферма в лимит укладывается. О полученных монетах нужно каждый месяц сообщать в ФНС. В Москве, Московской области и ещё ряде регионов майнинг запрещён, а в Казахстане он разрешён только ИП и компаниям с лицензией.` },
    ],
  };

  return {
    quickAnswer: `On ${on} network data, an RTX 4090 earns about ${usd(r4090.revenue)} a day mining ${name(r4090)}. After electricity at $0.10/kWh (${usd(r4090.electricity)}) and a 1% pool fee it keeps ${usd(r4090.net)}. An RTX 3060 clears ${usd(r3060.net)}. A GTX 1060 loses ${usd(g1060.net)} a day at that rate and covers its power only below ${be(g1060, 3)} per kWh.`,
    how: [
      'Pick a graphics card. The calculator fills in its hash rate and power draw and finds the coin that pays it best right now. It compares eight coins: Pearl, Quantus, Conflux, Zano, Ergo, Ravencoin, Ethereum Classic and Kaspa.',
      'Then set the number of cards and your electricity price. Daily revenue = your share of the network hash rate × block reward × blocks per day × coin price. The pool fee and the electricity are taken off that.',
    ],
    inputs: [
      'The same card has a different hash rate on every coin: an RTX 4090 does 67 MH/s on Ravencoin, 260 MH/s on Ergo and 320 TH/s on Pearl. Those numbers cannot be compared with each other. If you know the hash rate of your own card, type it in: it applies to the chosen coin, and the other coins keep the figures from the table.',
      'The power figure is for the card alone. The processor, the fans and the power supply add their own share, so the most accurate way is to measure the rig at the wall and divide by the number of cards.',
      'Block reward, network hash rate and price come from WhatToMine through our server, which keeps a copy for up to ten minutes. If the source does not answer, the calculator uses a stored snapshot and shows its date.',
    ],
    interpret: [
      'The figure to look at is the daily profit after power and pool fee. The line “Covers its power if a kWh costs less than” shows your margin: the further it is from your rate, the longer the card stays in profit when the coin falls.',
      'The result holds for today. When more cards start mining a coin, your share of the network shrinks and the income drops, even if the price stands still.',
    ],
    mistakes: [
      `Expecting today's income to last a year. Almost everything graphics cards earn now comes from one young coin, Pearl. Its price has ranged from ${usd(PEARL_RANGE.low)} (${date(PEARL_RANGE.lowDay)}) to ${usd(PEARL_RANGE.high)} (${date(PEARL_RANGE.highDay)}), its block reward shrinks by about 3% a month, and miners receive about $${num(daily, 1)} million of new coins every day.`,
      'Buying a card only to mine. If the income disappears before the price is back, you are left selling the card in a market where other miners are doing the same.',
      `Not checking the memory. The working file of Ravencoin already takes ${gb('RVN')} GB and that of Conflux ${gb('CFX')} GB, and both keep growing. A card without enough memory cannot mine the coin, however fast it is.`,
    ],
    benchmarks: [
      `On other coins an RTX 4090 earns much less than on Pearl: ${k('QTC')} a day on Quantus, ${k('ZANO')} on Zano, ${k('CFX')} on Conflux, ${k('ERGO')} on Ergo and ${k('RVN')} on Ravencoin. Ethereum Classic and Kaspa bring cents or fractions of a cent, because ASICs mine them. If Pearl fell to a third of its price, an RTX 4090 would earn about what Zano and Quantus pay now.`,
      'The $3–8 a day quoted in older articles comes from Ethereum mining, which ended in September 2022 when the network stopped using miners.',
    ],
    faq: [
      { q: 'Is GPU mining profitable in 2027?', a: `On GeForce RTX cards yes, on older ones almost never. At $0.10/kWh and ${on} network data an RTX 4090 clears ${usd(r4090.net)} a day, an RTX 3080 ${usd(r3080.net)} and an RTX 3060 ${usd(r3060.net)}. A GTX 1660 Super earns ${usd(g1660.net)} and a GTX 1060 loses ${usd(g1060.net)}. Radeon RX 9000 cards are in profit, the RX 6000 and 7000 series about break even. Nearly all of it comes from one coin, Pearl, so it depends on Pearl's price.` },
      { q: 'How much can one graphics card earn?', a: `From a few cents to ${usd(day('RTX 5090').net)} a day at $0.10/kWh. Over a month an RTX 4090 brings about ${usd(r4090.net * 30.44, 0)}, an RTX 3080 ${usd(r3080.net * 30.44, 0)} and an RTX 3060 ${usd(r3060.net * 30.44, 0)}, if prices and difficulty stay where they are. The table above lists all 70 cards.` },
      { q: 'Can I mine on a GTX 1050, GTX 750 Ti or another 2 GB card?', a: `Not in practice. Even Zano, the least demanding coin in the table that needs a working file, takes more than ${num(Math.floor(FILE_GIB.ZANO))} GB of memory. A GTX 1050 Ti with 4 GB will run, but it earns ${usd(day('GTX 1050 Ti').revenue)} a day and uses ${usd(day('GTX 1050 Ti').electricity)} of power at $0.10/kWh.` },
      { q: 'How long until a graphics card pays for itself?', a: `At today's income every $1,000 of the price comes back in ${back(r4090)} days on an RTX 4090, ${back(r3080)} on an RTX 3080 and ${back(r3060)} on an RTX 3060. Enter the price in the calculator to get your own figure. It may take longer in reality, because the income moves with the coin price and the number of miners.` },
      { q: 'RTX 4090 or RTX 3080 for mining?', a: `The RTX 4090 earns ${num(r4090.net / r3080.net, 1)} times as much: ${usd(r4090.net)} a day against ${usd(r3080.net)} at $0.10/kWh. It is also more efficient, ${num(320 / 340, 2)} TH/s per watt on Pearl against ${num(100 / 170, 2)}. If a used 3080 costs less than a quarter of a 4090, it pays back sooner.` },
    ],
  };
}

const en = build('en');
const ru = build('ru');
const pick = <K extends keyof ReturnType<typeof build>>(...keys: K[]) => {
  const take = (g: ReturnType<typeof build>) => Object.fromEntries(keys.map((key) => [key, g[key]])) as Pick<ReturnType<typeof build>, K>;
  return { en: take(en), ru: take(ru) };
};
export const GPU_CONTENT = pick('quickAnswer', 'how', 'inputs');
export const GPU_EXT = pick('interpret', 'mistakes', 'benchmarks');
export const GPU_FAQ = { en: en.faq, ru: ru.faq };
