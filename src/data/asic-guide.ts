/**
 * Texts of /asic-mining-calculator/. Income, break-even and payback are computed from asic-miners.ts and NETWORK_DATA, the
 * same data the calculator opens with. What the sentences CLAIM (who pays back first, who loses at $0.10) is checked by
 * src/test/asic-mining.test.ts: if that test fails after a refresh, rewrite the sentence.
 */
import { asicDay, NETWORK_DATA, NETWORK_SNAPSHOT_DATE } from '../components/AsicMiningCalculator';
import { ASIC_MINERS, ASIC_PRICES_DATE, asicOf } from './asic-miners';
import { POWER_PRICES } from './electricity-prices';
import { fmtDay, fmtFixed, fmtPeriod, fmtUsdFixed } from '../i18n/format';

type L = 'en' | 'ru';

/** The next Bitcoin halving, estimated, and the full months left to it from the snapshot date. */
export const NEXT_HALVING = '2028-04-15';
export const monthsToHalving = Math.floor((Date.parse(NEXT_HALVING) - Date.parse(NETWORK_SNAPSHOT_DATE)) / 86_400_000 / 30.44);

/** Russia: a citizen may mine without registering up to this many kWh a month (decree 1469, nalog.gov.ru/mining). */
export const RU_MINING_LIMIT_KWH = 6000;
/** kWh in an average month, rounded to 10. */
export const monthKwh = (name: string) => Math.round(((asicOf(name).power / 1000) * 24 * 30.44) / 10) * 10;
/** Checked by a test: 6,000 kWh is two S21 XP. */
export const RU_RULES_LIMIT_MINERS = 'два таких майнера';

export const netAt = (name: string, price: number) => asicDay(asicOf(name), { price }).net;
/** Years until the price of the machine is back at today's income, null if it never is. */
export const yearsAt = (name: string, price: number): number | null => {
  const m = asicOf(name);
  const net = netAt(name, price);
  return m.price !== null && net > 0 ? m.price / net / 365 : null;
};
/** Zcash in 2026, daily closes (public/data/price-history/ZEC.json). */
export const ZEC_2026 = { low: 197, lowDay: '2026-03-07', high: 1653, highDay: '2026-09-26' };
/** whattomine's difficulty24 of Zcash on 10 December 2026 and on the snapshot date. */
export const ZEC_DIFFICULTY_BEFORE = { day: '2026-12-10', value: 116.17e6 };

function build(l: L) {
  const ru = l === 'ru';
  const usd = (n: number, d = 2) => (ru ? `$${fmtFixed(Math.abs(n), d, l)}` : fmtUsdFixed(Math.abs(n), d, l));
  const num = (n: number, d = 0) => fmtFixed(n, d, l);
  const on = fmtDay(NETWORK_SNAPSHOT_DATE, l);
  const day = (t: string) => fmtDay(t, l);
  const net = (name: string, p: number) => usd(netAt(name, p));
  const be = (name: string) => usd(asicDay(asicOf(name)).breakEven, 3);
  const half = (name: string) => usd(asicDay(asicOf(name)).breakEven / 2, 3);
  const price = (name: string) => usd(asicOf(name).price!, 0);
  const years = (name: string, p: number) => num(yearsAt(name, p)!, 1);
  const months = (name: string, p: number) => fmtPeriod(Math.round(yearsAt(name, p)! * 12), 'mo', l);
  const jth = (name: string) => num(asicOf(name).power / asicOf(name).hashrate, 1);
  const kwh = (name: string) => num(monthKwh(name));
  const revenue = (name: string) => usd(asicDay(asicOf(name)).revenue);
  const btc = usd(NETWORK_DATA.BTC.price, 0);
  const zecUp = num((NETWORK_DATA.ZEC.difficulty / ZEC_DIFFICULTY_BEFORE.value - 1) * 100);
  const n = ASIC_MINERS.length;

  if (ru) return {
    quickAnswer: `На ${on}, при биткоине по ${btc}, Antminer S21 XP (270 TH/s, 3 645 Вт) приносит ${revenue('Antminer S21 XP')} в день. После электричества по $0,05 за кВт·ч и комиссии пула 1% остаётся ${net('Antminer S21 XP', 0.05)}, а по $0,10 майнер теряет ${net('Antminer S21 XP', 0.1)} в день. В ноль он выходит при ${be('Antminer S21 XP')} за кВт·ч. Новый стоит от ${price('Antminer S21 XP')} и при $0,05 окупается примерно за ${years('Antminer S21 XP', 0.05)} года.`,
    how: [
      `Выберите модель. Калькулятор подставит её хешрейт, потребление и самую низкую цену, по которой её продавали ${day(ASIC_PRICES_DATE)}. В списке ${n} моделей для биткоина, Litecoin с Dogecoin, Zcash, Dash, Kaspa, Ethereum Classic и Monero. Если вашей модели нет, выберите похожую и введите свои числа.`,
      'Доход в день = хешрейт майнера ÷ хешрейт сети × число блоков за сутки × награда за блок × цена монеты. Из него вычитаются комиссия пула и электричество. Litecoin и Dogecoin добываются одним и тем же хешрейтом, поэтому доход от них складывается.',
    ],
    inputs: [
      'Хешрейт и потребление — заводские. Производители указывают допуск около 5%, поэтому точнее измерить потребление ваттметром у розетки и ввести своё число.',
      'Цена майнера — самое низкое предложение в наличии среди магазинов, которые сравнивает asicminervalue.com, без доставки, пошлин и налогов. Введите цену, которую предлагают вам: от неё напрямую зависит срок окупаемости.',
      'Сложность сети, награда и цена монеты приходят из WhatToMine, копия на нашем сервере живёт до десяти минут. Если источник не отвечает, калькулятор берёт сохранённый снимок и показывает его дату.',
    ],
    interpret: [
      'Сначала смотрите на строку «Окупает электричество, если кВт·ч дешевле». Если ваш тариф выше, майнер убыточен при любой цене покупки. Если ниже, разница между ними — ваш запас на случай падения монеты.',
      `Срок окупаемости считается так, будто цена монеты и сложность останутся сегодняшними. Для биткоина так точно не будет: около апреля 2028 года награда за блок упадёт вдвое. При нынешних цене и сложности S21 XP после этого выходил бы в ноль при ${half('Antminer S21 XP')} за кВт·ч вместо ${be('Antminer S21 XP')}. Прибыль до и после сравнивает <a href="/halving-calculator/">калькулятор халвинга</a>.`,
    ],
    mistakes: [
      `Рассчитывать на окупаемость, которая наступит после халвинга. До апреля 2028 года осталось около ${monthsToHalving} месяцев, а биткоин-майнеры из таблицы окупаются при $0,05 за кВт·ч не раньше чем через ${num(bestBtcYears(0.05), 1)} года. Такая покупка оправдана, только если биткоин подорожает или кВт·ч стоит у вас меньше $0,03.`,
      `Выбирать майнер только по сегодняшней прибыли. Antminer Z15k для Zcash вернул бы свою цену за ${months('Antminer Z15k', 0.05)}, но в 2026 году Zcash стоил от ${usd(ZEC_2026.low, 0)} (${day(ZEC_2026.lowDay)}) до ${usd(ZEC_2026.high, 0)} (${day(ZEC_2026.highDay)}). Чем больше доход, тем быстрее приходят другие майнеры: с ${day(ZEC_DIFFICULTY_BEFORE.day)} по ${on} сложность Zcash выросла на ${zecUp}%. Monero в 2018–2019 годах четыре раза меняла алгоритм, чтобы отключить ASIC, и может сделать это снова.`,
      'Забыть про розетку и шум. Майнер на 3,5 кВт берёт около 16 А при 220 В, ему нужна отдельная линия. Шумит он на 75 дБ, примерно как пылесос. Моделям с буквами Hyd нужен ещё и контур водяного охлаждения.',
      'Не проверить, разрешён ли майнинг там, где вы живёте. В Казахстане дома майнить нельзя, в Москве и ещё ряде регионов России тоже. Лимиты, отчёты и штрафы — в <a href="/mining-calculator/#mining-rules">правилах на 2027 год</a>.',
    ],
    benchmarks: [
      `Расход энергии на терахеш, Дж/TH: S23 XP Hyd ${jth('Antminer S23 XP Hyd')}, S23 ${jth('Antminer S23')}, S21 XP ${jth('Antminer S21 XP')}, S21 ${jth('Antminer S21')}, S19 XP ${jth('Antminer S19 XP')}, S19j Pro ${jth('Antminer S19j Pro')}. Чем он меньше, тем дороже может быть электричество: S23 XP Hyd выходит в ноль при ${be('Antminer S23 XP Hyd')} за кВт·ч, S21 при ${be('Antminer S21')}, S19j Pro при ${be('Antminer S19j Pro')}.`,
      `Дешёвый старый майнер не всегда окупается быстрее. S19k Pro стоит ${price('Antminer S19k Pro')}, но при $0,04 за кВт·ч возвращает их за ${years('Antminer S19k Pro', 0.04)} года. S21 за ${price('Antminer S21')} при том же тарифе окупается за ${years('Antminer S21', 0.04)}.`,
    ],
    faq: [
      { q: 'Выгоден ли майнинг на ASIC в 2027 году?', a: `Зависит от тарифа. При $0,05 за кВт·ч Antminer S21 XP приносит ${net('Antminer S21 XP', 0.05)} в день, S23 ${net('Antminer S23', 0.05)}, S21 ${net('Antminer S21', 0.05)}. При $0,10 все биткоин-майнеры с воздушным охлаждением работают в минус. Сейчас больше всего приносят ASIC для Zcash и Monero, но цена и сложность этих монет меняются быстрее. Расчёт на ${on}, биткоин ${btc}.` },
      { q: 'За сколько окупится ASIC?', a: `При $0,05 за кВт·ч и сегодняшнем доходе: S21 Pro за ${years('Antminer S21 Pro', 0.05)} года, S23 за ${years('Antminer S23', 0.05)}, S21 XP за ${years('Antminer S21 XP', 0.05)}, S23 XP Hyd за ${years('Antminer S23 XP Hyd', 0.05)}. При $0,04 S21 Pro окупается за ${years('Antminer S21 Pro', 0.04)} года. На деле срок будет другим: около апреля 2028 года награда биткоина упадёт вдвое.` },
      { q: 'Какой ASIC самый прибыльный?', a: `Для биткоина Antminer S23 XP Hyd: ${net('Antminer S23 XP Hyd', 0.05)} в день при $0,05 за кВт·ч, но он стоит от ${price('Antminer S23 XP Hyd')} и требует водяного охлаждения. Среди моделей с воздушным охлаждением впереди S23, ${net('Antminer S23', 0.05)}. Из всех монет больше приносят Zcash (Z15 Pro, ${net('Antminer Z15 Pro', 0.05)}) и Monero (X9, ${net('Antminer X9', 0.05)}).` },
      { q: 'Сколько электричества потребляет ASIC?', a: `Antminer S21 XP берёт 3,65 кВт, это около ${kwh('Antminer S21 XP')} кВт·ч в месяц. S23 XP Hyd расходует около ${kwh('Antminer S23 XP Hyd')} кВт·ч, домашний Avalon Q около ${kwh('Avalon Q')}. Умножьте на свой тариф, и получится счёт за месяц.` },
      { q: 'Можно ли майнить биткоин дома?', a: `Технически да, но заработать трудно. Avalon Q сделан для дома: он шумит на 45 дБ, потребляет 1,7 кВт и включается в обычную розетку. Он приносит ${revenue('Avalon Q')} в день и выходит в ноль при ${be('Avalon Q')} за кВт·ч. Обычный ASIC вроде S21 XP шумит на 75 дБ и требует отдельной линии. В России гражданину можно майнить без регистрации, пока он тратит на это до ${num(RU_MINING_LIMIT_KWH)} кВт·ч в месяц, но не во всех регионах. В Казахстане домашний майнинг запрещён.` },
    ],
  };

  return {
    quickAnswer: `On ${on}, with Bitcoin at ${btc}, an Antminer S21 XP (270 TH/s, 3,645 W) earns ${revenue('Antminer S21 XP')} a day. After electricity at $0.05/kWh and a 1% pool fee it keeps ${net('Antminer S21 XP', 0.05)}; at $0.10/kWh it loses ${net('Antminer S21 XP', 0.1)} a day. It breaks even at ${be('Antminer S21 XP')} per kWh. A new one costs from ${price('Antminer S21 XP')} and pays for itself in about ${years('Antminer S21 XP', 0.05)} years at $0.05.`,
    how: [
      `Pick a model. The calculator fills in its hash rate, its power draw and the lowest price it was sold for on ${day(ASIC_PRICES_DATE)}. The list has ${n} models for Bitcoin, Litecoin with Dogecoin, Zcash, Dash, Kaspa, Ethereum Classic and Monero. If yours is missing, pick a similar one and type in your own numbers.`,
      'Daily revenue = hash rate of the miner ÷ hash rate of the network × blocks per day × block reward × coin price. The pool fee and the electricity are taken off that. Litecoin and Dogecoin are mined with the same hashes, so their income adds up.',
    ],
    inputs: [
      'Hash rate and power are the manufacturer\'s figures. Makers allow about 5% either way, so the most accurate way is to measure the draw at the wall and type that in.',
      'The price is the lowest offer in stock among the shops that asicminervalue.com compares, without delivery, duties and taxes. Enter the price you are offered: the payback time depends on it directly.',
      'Network difficulty, block reward and coin price come from WhatToMine through our server, which keeps a copy for up to ten minutes. If the source does not answer, the calculator uses a stored snapshot and shows its date.',
    ],
    interpret: [
      'Look first at the line “Covers its power if a kWh costs less than”. If you pay more than that, the miner loses money whatever it cost to buy. If you pay less, the difference is your margin when the coin falls.',
      `The payback time assumes that the coin price and the difficulty stay where they are today. For Bitcoin that will not hold: around April 2028 the block reward halves. At today's price and difficulty an S21 XP would then break even at ${half('Antminer S21 XP')} per kWh instead of ${be('Antminer S21 XP')}. The <a href="/halving-calculator/">halving calculator</a> compares the profit before and after.`,
    ],
    mistakes: [
      `Counting on a payback that lies beyond the halving. April 2028 is about ${monthsToHalving} months away, and at $0.05/kWh no Bitcoin miner in the table pays for itself in less than ${num(bestBtcYears(0.05), 1)} years. Such a purchase only works out if Bitcoin rises or you pay less than $0.03 per kWh.`,
      `Choosing a miner by today's profit alone. An Antminer Z15k would earn its price back in ${months('Antminer Z15k', 0.05)} on Zcash, but in 2026 Zcash traded between ${usd(ZEC_2026.low, 0)} (${day(ZEC_2026.lowDay)}) and ${usd(ZEC_2026.high, 0)} (${day(ZEC_2026.highDay)}). High income also brings more miners: between ${day(ZEC_DIFFICULTY_BEFORE.day)} and ${on} the difficulty of Zcash rose by ${zecUp}%. Monero changed its algorithm four times in 2018–2019 to shut ASICs out and may do it again.`,
      'Forgetting the socket and the noise. A 3.5 kW miner draws about 15 A at 240 V and needs its own circuit; a 120 V outlet is not enough. It makes 75 dB, about as loud as a vacuum cleaner. Models marked Hyd also need a water cooling loop.',
    ],
    benchmarks: [
      `Energy per terahash, J/TH: S23 XP Hyd ${jth('Antminer S23 XP Hyd')}, S23 ${jth('Antminer S23')}, S21 XP ${jth('Antminer S21 XP')}, S21 ${jth('Antminer S21')}, S19 XP ${jth('Antminer S19 XP')}, S19j Pro ${jth('Antminer S19j Pro')}. The lower it is, the more your electricity may cost: an S23 XP Hyd breaks even at ${be('Antminer S23 XP Hyd')} per kWh, an S21 at ${be('Antminer S21')} and an S19j Pro at ${be('Antminer S19j Pro')}.`,
      `A cheap old miner does not always pay back sooner. An S19k Pro costs ${price('Antminer S19k Pro')}, but at $0.04/kWh it takes ${years('Antminer S19k Pro', 0.04)} years to return it. An S21 for ${price('Antminer S21')} needs ${years('Antminer S21', 0.04)} years at the same rate.`,
    ],
    faq: [
      { q: 'Is ASIC mining profitable in 2027?', a: `It depends on your electricity price. At $0.05/kWh an Antminer S21 XP clears ${net('Antminer S21 XP', 0.05)} a day, an S23 ${net('Antminer S23', 0.05)} and an S21 ${net('Antminer S21', 0.05)}. At $0.10/kWh every air-cooled Bitcoin miner runs at a loss. ASICs for Zcash and Monero earn the most right now, but the price and difficulty of those coins move faster. Figures of ${on}, Bitcoin at ${btc}.` },
      { q: 'How long does an ASIC miner take to pay for itself?', a: `At $0.05/kWh and today's income: an S21 Pro ${years('Antminer S21 Pro', 0.05)} years, an S23 ${years('Antminer S23', 0.05)}, an S21 XP ${years('Antminer S21 XP', 0.05)} and an S23 XP Hyd ${years('Antminer S23 XP Hyd', 0.05)}. At $0.04 an S21 Pro needs ${years('Antminer S21 Pro', 0.04)} years. The real time will differ: around April 2028 the Bitcoin reward halves.` },
      { q: 'Which ASIC miner is the most profitable?', a: `For Bitcoin, the Antminer S23 XP Hyd: ${net('Antminer S23 XP Hyd', 0.05)} a day at $0.05/kWh, but it costs from ${price('Antminer S23 XP Hyd')} and needs water cooling. Among air-cooled models the S23 leads with ${net('Antminer S23', 0.05)}. Across all coins, Zcash (Z15 Pro, ${net('Antminer Z15 Pro', 0.05)}) and Monero (X9, ${net('Antminer X9', 0.05)}) bring more.` },
      { q: 'How much electricity does an ASIC miner use?', a: `An Antminer S21 XP draws 3.65 kW, about ${kwh('Antminer S21 XP')} kWh a month. An S23 XP Hyd uses about ${kwh('Antminer S23 XP Hyd')} kWh and the home miner Avalon Q about ${kwh('Avalon Q')}. Multiply by your rate to get the monthly bill.` },
      { q: 'Can I mine Bitcoin at home?', a: `Technically yes, but it is hard to earn anything. The Avalon Q is made for homes: 45 dB, 1.7 kW, works from an ordinary outlet. It brings in ${revenue('Avalon Q')} a day and breaks even at ${be('Avalon Q')} per kWh. A standard ASIC such as the S21 XP makes 75 dB and needs its own circuit.` },
    ],
  };
}

/** Shortest payback among the Bitcoin miners at this electricity price, years. */
export function bestBtcYears(price: number): number {
  const all = ASIC_MINERS.filter((m) => m.coin === 'BTC').map((m) => yearsAt(m.name, price)).filter((y): y is number => y !== null);
  return Math.min(...all);
}

const en = build('en');
const ru = build('ru');
const pick = <K extends keyof ReturnType<typeof build>>(...keys: K[]) => {
  const take = (g: ReturnType<typeof build>) => Object.fromEntries(keys.map((key) => [key, g[key]])) as Pick<ReturnType<typeof build>, K>;
  return { en: take(en), ru: take(ru) };
};
export const ASIC_CONTENT = pick('quickAnswer', 'how', 'inputs');
export const ASIC_EXT = pick('interpret', 'mistakes', 'benchmarks');
export const ASIC_FAQ = { en: en.faq, ru: ru.faq };

const priceOf = (en: string) => {
  const p = POWER_PRICES.find((x) => x.en === en);
  if (!p) throw new Error(`no electricity price ${en}`);
  return p.usd;
};
/** Electricity spent on one bitcoin, USD. */
export const powerPerBtc = (name: string, price: number): number => {
  const d = asicDay(asicOf(name), { price });
  return d.electricity / d.byCoin[0].coins;
};

/** Texts of /mining-calculator/ and its Russian version. Market tokens {{…}} are filled in by withMarket(). */
function buildBtc(l: L) {
  const ru = l === 'ru';
  const usd = (n: number, d = 2) => (ru ? `$${fmtFixed(Math.abs(n), d, l)}` : fmtUsdFixed(Math.abs(n), d, l));
  const num = (n: number, d = 0) => fmtFixed(n, d, l);
  const XP = 'Antminer S21 XP';
  const net = (name: string, p: number) => usd(netAt(name, p));
  const be = (name: string) => usd(asicDay(asicOf(name)).breakEven, 3);
  const price = (name: string) => usd(asicOf(name).price!, 0);
  const years = (name: string, p: number) => num(yearsAt(name, p)!, 1);
  const jth = (name: string) => num(asicOf(name).power / asicOf(name).hashrate, 1);
  const perBtc = (p: number) => usd(Math.round(powerPerBtc(XP, p) / 100) * 100, 0);
  const alone = num(1 / asicDay(asicOf(XP)).byCoin[0].coins / 365);
  const kwh = monthKwh(XP);
  const home = priceOf('USA, homes'), industry = priceOf('USA, industry');
  const cents = (p: number) => num(p * 100, 1);
  const income = usd(asicDay(asicOf(XP)).revenue * 30.44, 0);

  if (ru) return {
    quickAnswer: `При цене биткоина {{btc|rusd}} и сложности {{btcDifficultyT|rnum}}T ({{asof_ru}}) Antminer S21 XP (270 TH/s, 3 645 Вт) добывает на ${usd(asicDay(asicOf(XP)).revenue)} в день. После электричества по $0,05 за кВт·ч и комиссии пула 1% остаётся ${net(XP, 0.05)}, по $0,10 выходит убыток ${net(XP, 0.1)}. Если кВт·ч стоит дороже ${be(XP)}, этот майнер работает в минус.`,
    faq: [
      { q: 'Сколько стоит добыть 1 биткоин в 2027 году?', a: `Только на электричество Antminer S21 XP тратит около ${perBtc(0.05)} на один BTC при $0,05 за кВт·ч и ${perBtc(0.1)} при $0,10. Это при сложности {{btcDifficultyT|rnum}}T ({{asof_ru}}), биткоин при этом стоит {{btc|rusd}}. Одному такому майнеру понадобится ${alone} лет, чтобы добыть целый биткоин.` },
      { q: 'Какой майнер для биткоина лучше в 2027 году?', a: `Меньше всего энергии на терахеш тратят Antminer S23 XP Hyd (${jth('Antminer S23 XP Hyd')} Дж/TH, водяное охлаждение), S23 (${jth('Antminer S23')}) и S21 XP (${jth(XP)}). S23 стоит от ${price('Antminer S23')}, S21 XP от ${price(XP)}. При $0,05 за кВт·ч они окупаются за ${years('Antminer S23', 0.05)} и ${years(XP, 0.05)} года, если цена биткоина и сложность не изменятся.` },
      { q: 'Сложность майнинга биткоина продолжает расти?', a: 'Не всегда. Она пересчитывается каждые 2 016 блоков, примерно раз в две недели. В 2022–2025 годах сложность росла на 35–104% в год, а за 2026 год снизилась на 15%. В {{asof_ru_prep}} она равна {{btcDifficultyT|rnum:2}}T, это около {{networkEh|rnum}} EH/s. Чем выше сложность, тем меньше биткоинов приносит тот же майнер.' },
      { q: 'Можно ли прибыльно майнить биткоин дома?', a: `Только при дешёвом электричестве. Antminer S21 XP выходит в ноль при ${be(XP)} за кВт·ч, S21 при ${be('Antminer S21')}. Он шумит на 75 дБ и потребляет 3,6 кВт, поэтому нужны отдельная линия и нежилое помещение. Для квартиры сделан Avalon Q: 45 дБ и 1,7 кВт, но он окупает электричество только дешевле ${be('Avalon Q')}.` },
      { q: 'Как халвинг влияет на доход майнера?', a: `В апреле 2024 года награда за блок упала с 6,25 до 3,125 BTC, и доход майнеров в биткоинах сократился вдвое. Следующий халвинг ожидается около апреля 2028 года: останется 1,5625 BTC. При нынешних цене и сложности S21 XP после него выходил бы в ноль при ${usd(asicDay(asicOf(XP)).breakEven / 2, 3)} за кВт·ч.` },
    ],
  };

  return {
    quickAnswer: `With Bitcoin at {{btc|usd}} and difficulty at {{btcDifficultyT|num}}T ({{asof}}), an Antminer S21 XP (270 TH/s, 3,645 W) mines ${usd(asicDay(asicOf(XP)).revenue)} a day. After electricity at $0.05/kWh and a 1% pool fee it keeps ${net(XP, 0.05)}; at $0.10/kWh it loses ${net(XP, 0.1)}. Above ${be(XP)} per kWh this miner no longer covers its power.`,
    faq: [
      { q: 'Is Bitcoin mining still profitable?', a: `On cheap electricity, yes. With Bitcoin near {{btc|usd}} ({{asof}}) an Antminer S21 XP breaks even at ${be(XP)} per kWh and an S21 at ${be('Antminer S21')}. At $0.05/kWh they clear ${net(XP, 0.05)} and ${net('Antminer S21', 0.05)} a day. American homes paid ${cents(home)} cents per kWh on average in October 2026 (EIA), which no Bitcoin miner covers. Industry paid ${cents(industry)} cents, enough only for the water-cooled S23 models.` },
      { q: 'How much does it cost to mine 1 Bitcoin?', a: `In electricity alone an Antminer S21 XP spends about ${perBtc(0.05)} per BTC at $0.05/kWh and ${perBtc(0.1)} at $0.10/kWh. That is at a difficulty of {{btcDifficultyT|num}}T ({{asof}}), with Bitcoin at {{btc|usd}}. One such miner needs ${alone} years to mine a whole bitcoin.` },
      { q: 'What is the best ASIC miner to buy right now?', a: `The least energy per terahash is used by the Antminer S23 XP Hyd (${jth('Antminer S23 XP Hyd')} J/TH, water-cooled), the S23 (${jth('Antminer S23')}) and the S21 XP (${jth(XP)}). In January 2027 an S23 costs from ${price('Antminer S23')} and an S21 XP from ${price(XP)}. At $0.05/kWh they pay for themselves in ${years('Antminer S23', 0.05)} and ${years(XP, 0.05)} years if the Bitcoin price and the difficulty stay as they are.` },
      { q: 'How much electricity does a Bitcoin miner use per month?', a: `An Antminer S21 XP draws 3,645 W around the clock, about ${num(kwh)} kWh a month. At the average price for American homes (${cents(home)} cents, EIA, October 2026) that is ${usd(kwh * home, 0)}, at the industrial price of ${cents(industry)} cents ${usd(kwh * industry, 0)}. In the same month it mines about ${income} worth of bitcoin.` },
      { q: 'How long does it take to break even on a mining rig?', a: `Divide the price by the daily profit. At $0.05/kWh an Antminer S21 Pro for ${price('Antminer S21 Pro')} takes ${years('Antminer S21 Pro', 0.05)} years, at $0.04 ${years('Antminer S21 Pro', 0.04)} years, and at $0.10 it never pays back. The block reward halves around April 2028, which cuts the income in half, so a payback that lies beyond that date needs a higher Bitcoin price.` },
    ],
  };
}
export const BTC_GUIDE = { en: buildBtc('en'), ru: buildBtc('ru') };
