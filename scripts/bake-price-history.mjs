#!/usr/bin/env node
/**
 * Stores daily closing prices in public/data/price-history/<FILE>.json for the DCA and What If
 * calculators, so that a date from years ago needs no request to a paid service.
 *
 * Which coins, and which Binance pair each of them has: src/data/price-history-coins.json (the site
 * reads the same list). `from` skips the first days of a coin when its price was still chaotic;
 * `before` is the pair of the same coin under its old ticker; `per` says how
 * many new coins one old coin became (1 MKR = 24,000 SKY), and old prices are divided by it.
 *
 * Sources, in order of priority for each day:
 *   1. Binance (data-api.binance.vision): no key, daily candles from the day of listing.
 *   2. Bitstamp, for Bitcoin from August 2011 to its listing on Binance.
 *   3. CryptoCompare: days before the listing, and coins that Binance does not list. One request per
 *      coin; the key allows 100 requests a month, so it is asked only for the files named in --cc.
 *   4. What the file already holds.
 *
 * Today's unfinished candle is not stored. The file: { symbol, updated, prices: [[unix_sec, close], …] }
 *
 *   node scripts/bake-price-history.mjs                       # Binance only, all coins
 *   node scripts/bake-price-history.mjs --only BTC,ETH
 *   node scripts/bake-price-history.mjs --cc XMR,KAS,STETH    # these three also from CryptoCompare
 *   node scripts/bake-price-history.mjs --cc XMR --cc-dir DIR # keep the raw answers in DIR, reuse them
 *
 * Run it with the market update. XMR, KAS and STETH have no Binance pair: name them in --cc at least
 * once a year, because CoinGecko fills only the last 365 days on the page.
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.join(process.cwd(), 'public', 'data', 'price-history');
const COINS = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/price-history-coins.json'), 'utf8'));
const BINANCE = 'https://data-api.binance.vision/api/v3';
const DAY = 86_400;
const TODAY = Math.floor(Date.now() / 1000 / DAY) * DAY;

const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : '';
};
const list = (name) => arg(name).split(',').map((s) => s.trim().toUpperCase()).filter(Boolean);
const only = list('--only');
const fromCc = list('--cc');
const ccDir = arg('--cc-dir');

const envFile = fs.existsSync('.env') ? fs.readFileSync('.env', 'utf8') : '';
const ccKey = process.env.CRYPTOCOMPARE_API_KEY
  || (envFile.match(/^(?:PUBLIC_)?CRYPTOCOMPARE_API_KEY=(.*)$/m)?.[1] || '').replace(/"/g, '').trim();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const round6 = (x) => parseFloat(Number(x).toPrecision(6));
const iso = (sec) => new Date(sec * 1000).toISOString().slice(0, 10);

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url.split('?')[0]}`);
  return res.json();
}

async function binanceCloses(pair, per = 1) {
  const out = [];
  let cursor = 0;
  for (;;) {
    const candles = await getJson(`${BINANCE}/klines?symbol=${pair}&interval=1d&startTime=${cursor}&limit=1000`);
    for (const c of candles) out.push([c[0] / 1000, parseFloat(c[4]) / per]);
    if (candles.length < 1000) return out;
    cursor = candles[candles.length - 1][0] + DAY * 1000;
  }
}

/** Bitcoin on Bitstamp since August 2011: averages of that time include Mt. Gox, where the price had come loose. */
async function bitstampCloses(pair, untilSec) {
  const out = [];
  for (let start = Date.parse('2011-08-18') / 1000; start < untilSec;) {
    const page = (await getJson(`https://www.bitstamp.net/api/v2/ohlc/${pair}/?step=86400&limit=1000&start=${start}`)).data.ohlc;
    if (page.length === 0) break;
    for (const c of page) out.push([Number(c.timestamp), parseFloat(c.close)]);
    start = Number(page[page.length - 1].timestamp) + DAY;
  }
  return out.filter(([t]) => t < untilSec);
}

let ccCalls = 0;
async function cryptoCompareCloses(symbol) {
  const cached = ccDir && path.join(ccDir, `${symbol}.json`);
  if (cached && fs.existsSync(cached)) return JSON.parse(fs.readFileSync(cached, 'utf8'));
  if (ccCalls > 0) await sleep(6_500); // ten requests a minute
  ccCalls += 1;
  const data = await getJson(`https://min-api.cryptocompare.com/data/v2/histoday?fsym=${symbol}&tsym=USD&allData=true&api_key=${ccKey}`);
  if (data.Response !== 'Success') throw new Error(`CryptoCompare: ${String(data.Message).slice(0, 90)}`);
  const out = data.Data.Data.filter((d) => d.close > 0).map((d) => [d.time, d.close]);
  if (cached) fs.writeFileSync(cached, JSON.stringify(out));
  return out;
}

/** Largest gap between two sources on the days both have, as a median share. */
function medianDifference(a, b) {
  const other = new Map(b);
  const diffs = a.filter(([t]) => other.has(t)).map(([t, p]) => Math.abs(p / other.get(t) - 1)).sort((x, y) => x - y);
  return diffs.length > 0 ? diffs[Math.floor(diffs.length / 2)] : null;
}

/**
 * Old CryptoCompare closes contain misprints: one day at half or double the price, back to normal the
 * next day. A day that is more than 35% away from the middle value of the week around it is left out;
 * a real rise or fall lasts longer than a day and stays.
 */
function withoutMisprints(prices) {
  return prices.filter(([, close], i) => {
    if (i < 3) return true; // the first days of trading have no week around them
    const week = prices.slice(Math.max(0, i - 3), i + 4).map(([, p]) => p).sort((a, b) => a - b);
    const middle = week[Math.floor(week.length / 2)];
    return close / middle < 1.35 && middle / close < 1.35;
  });
}

async function bake(coin) {
  const file = path.join(OUT_DIR, `${coin.file}.json`);
  const kept = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')).prices : [];
  const now = coin.pair ? await binanceCloses(coin.pair) : [];
  const before = coin.before ? await binanceCloses(coin.before.pair, coin.before.per) : [];
  const cc = fromCc.includes(coin.file) ? await cryptoCompareCloses(coin.file) : [];

  const diff = medianDifference(cc, now.concat(before));
  if (diff !== null && diff > 0.02) throw new Error(`CryptoCompare differs from Binance by ${(diff * 100).toFixed(1)}%: is it the same coin?`);

  const byDay = new Map();
  const from = coin.from ? Date.parse(coin.from) / 1000 : 0;
  const binanceFrom = (before[0] || now[0] || [Infinity])[0];
  const old = new Map([...kept, ...cc].filter(([t]) => t >= from && t < binanceFrom));
  let early = [...old.entries()].sort((a, b) => a[0] - b[0]);
  if (coin.bitstamp) {
    for (const [t, close] of await bitstampCloses(coin.bitstamp, binanceFrom)) old.set(t, close);
    early = [...old.entries()];
  } else {
    early = withoutMisprints(early);
  }
  const misprints = old.size - early.length;
  for (const source of [early, before, now]) {
    for (const [t, close] of source) if (close > 0 && t < TODAY) byDay.set(Math.floor(t / DAY) * DAY, round6(close));
  }
  const prices = [...byDay.entries()].sort((a, b) => a[0] - b[0]);
  // a coin counts from the day after which prices are continuous
  let start = 0;
  for (let i = 1; i < prices.length; i += 1) if (prices[i][0] - prices[i - 1][0] > 5 * DAY) start = i;
  const solid = prices.slice(start);
  fs.writeFileSync(file, JSON.stringify({ symbol: coin.file, updated: iso(TODAY), prices: solid }));
  return `${coin.file.padEnd(7)} ${iso(solid[0][0])} … ${iso(solid.at(-1)[0])}  ${solid.length} days`
    + `${misprints ? `, ${misprints} misprints left out` : ''}${start ? `, ${start} days before a hole dropped` : ''}${diff === null ? '' : `, sources differ by ${(diff * 100).toFixed(2)}%`}`;
}

fs.mkdirSync(OUT_DIR, { recursive: true });
const todo = COINS.filter((c) => only.length === 0 || only.includes(c.file));
let failed = 0;
// four coins at a time; the ones that need CryptoCompare go one by one
const work = async (queue) => {
  for (let coin = queue.shift(); coin; coin = queue.shift()) {
    try {
      console.log(await bake(coin));
    } catch (e) {
      failed += 1;
      console.log(`${coin.file.padEnd(7)} FAILED: ${e.message}`);
    }
  }
};
const slow = todo.filter((c) => fromCc.includes(c.file));
const fast = todo.filter((c) => !fromCc.includes(c.file));
await Promise.all([work(slow), work(fast), work(fast), work(fast)]);
console.log(`\n${todo.length - failed} of ${todo.length} files written, CryptoCompare requests: ${ccCalls}`);
process.exit(failed ? 1 : 0);
