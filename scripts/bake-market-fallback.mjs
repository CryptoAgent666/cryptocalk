#!/usr/bin/env node
/**
 * Writes what the calculators use when the live services do not answer:
 *   src/data/coin-supply.json  coins in circulation and the price that day, for the coins in price-history-coins.json
 *   src/data/fiat-rates.json   official currency rates (ECB, Bank of Russia), units for one US dollar
 *
 *   node scripts/bake-market-fallback.mjs
 *
 * Run it with the market update, together with scripts/bake-price-history.mjs.
 */
import fs from 'node:fs';
import { readRates } from '../functions/api/fx.js';

const ids = JSON.parse(fs.readFileSync('src/data/price-history-coins.json', 'utf8')).map((coin) => coin.id);
const env = fs.existsSync('.env') ? fs.readFileSync('.env', 'utf8') : '';
const key = (env.match(/^PUBLIC_COINGECKO_API_KEY=(.*)$/m)?.[1] ?? '').replace(/"/g, '').trim();

const res = await fetch(
  `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=250&ids=${ids.join(',')}&x_cg_demo_api_key=${key}`,
  { signal: AbortSignal.timeout(20_000) },
);
if (!res.ok) throw new Error(`CoinGecko answered ${res.status}`);
const rows = new Map((await res.json()).map((row) => [row.id, row]));
const coins = ids.map((id) => {
  const row = rows.get(id);
  if (!(row?.circulating_supply > 0 && row.current_price > 0)) throw new Error(`${id}: no supply or price`);
  return `    "${id}": [${Math.round(row.circulating_supply)}, ${row.current_price}]`;
});
const day = new Date().toISOString().slice(0, 10);

const rates = await readRates(20_000);
for (const code of ['EUR', 'RUB']) if (!rates[code]) throw new Error(`${code}: its central bank did not answer`);

fs.writeFileSync('src/data/coin-supply.json', `{\n  "day": "${day}",\n  "coins": {\n${coins.join(',\n')}\n  }\n}\n`);
fs.writeFileSync('src/data/fiat-rates.json', `{\n${Object.entries(rates).map(([code, rate]) => `  "${code}": ${JSON.stringify(rate)}`).join(',\n')}\n}\n`);
console.log(`${coins.length} coins (${day}), ${Object.keys(rates).length} currencies (${rates.EUR[1]})`);
