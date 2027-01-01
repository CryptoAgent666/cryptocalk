#!/usr/bin/env node
// How often a coin moved a given distance against a position within the next 7 and 30 days → src/data/price-moves.json.
// Every day of the period is a starting point: its close is the entry, the daily lows (long) and highs (short) that follow
// decide whether the distance was reached. Lows and highs, not closes: an exchange does not wait for the end of the day.
//   node scripts/measure-btc-moves.mjs [first year] [last year]
import fs from 'node:fs';

const [from = 2021, to = 2026] = process.argv.slice(2).map(Number);
const DAY = 86_400_000;
// Risk bands of the calculators (5, 10, 20%) and the distance to the margin call at 2x … 50x with 0.5% maintenance margin.
const DISTANCES = [1.5, 4.5, 5, 9.5, 10, 19.5, 20, 32.8, 49.5];
const WINDOWS = { week: 7, month: 30 };

async function candles(symbol) {
  const end = Date.UTC(to + 1, 0, 1), out = [];
  for (let t = Date.UTC(from, 0, 1); t < end;) {
    const r = await fetch(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=1d&limit=1000&startTime=${t}`);
    if (!r.ok) throw new Error(`Binance ${r.status}`);
    const part = await r.json();
    if (!part.length) break;
    out.push(...part.filter((k) => k[0] < end));
    t = part.at(-1)[0] + DAY;
  }
  const expected = (end - Date.UTC(from, 0, 1)) / DAY;
  if (out.length !== expected) throw new Error(`${symbol}: ${out.length} days instead of ${expected}`);
  return out.map((k) => ({ high: +k[2], low: +k[3], close: +k[4] }));
}

function shares(days) {
  const result = { long: {}, short: {} };
  for (const d of DISTANCES) {
    for (const side of ['long', 'short']) {
      result[side][d] = Object.fromEntries(Object.entries(WINDOWS).map(([name, n]) => {
        let hit = 0, all = 0;
        for (let i = 0; i + n < days.length; i++) {
          const next = days.slice(i + 1, i + 1 + n);
          const move = side === 'long'
            ? 1 - Math.min(...next.map((x) => x.low)) / days[i].close
            : Math.max(...next.map((x) => x.high)) / days[i].close - 1;
          all++;
          if (move >= d / 100) hit++;
        }
        return [name, Math.round((hit / all) * 1000) / 10];
      }));
    }
  }
  return result;
}

const out = { source: 'Binance, daily candles', from, to, BTC: shares(await candles('BTCUSDT')), ETH: shares(await candles('ETHUSDT')) };
fs.writeFileSync('src/data/price-moves.json', `${JSON.stringify(out, null, 1)}\n`);
for (const coin of ['BTC', 'ETH']) for (const d of [5, 10, 20]) console.log(coin, `${d}%`, 'long', out[coin].long[d], 'short', out[coin].short[d]);
