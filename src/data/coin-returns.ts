/**
 * What the coins did over the last full year, from the daily closes in public/data/price-history
 * (scripts/bake-price-history.mjs). Read at build time only, by CoinReturns.astro and the profit page:
 * do not import it into a calculator, it needs the file system.
 *
 * Every January: refresh the price files, then move RETURNS_YEAR.
 */
import fs from 'node:fs';
import path from 'node:path';
import COINS from './price-history-coins.json';

export const RETURNS_YEAR = 2026;

const NAMES: Record<string, string> = {
  BTC: 'Bitcoin', ETH: 'Ethereum', SOL: 'Solana', BNB: 'BNB', XRP: 'XRP', DOGE: 'Dogecoin', ADA: 'Cardano', TRX: 'TRON',
  LINK: 'Chainlink', LTC: 'Litecoin', BCH: 'Bitcoin Cash', XLM: 'Stellar', XMR: 'Monero', ZEC: 'Zcash', DASH: 'Dash',
  ETC: 'Ethereum Classic', DOT: 'Polkadot', AVAX: 'Avalanche', ATOM: 'Cosmos', UNI: 'Uniswap', AAVE: 'Aave', SHIB: 'Shiba Inu',
  PEPE: 'Pepe', NEAR: 'NEAR Protocol', APT: 'Aptos', SUI: 'Sui', ICP: 'Internet Computer', FIL: 'Filecoin', ARB: 'Arbitrum',
  OP: 'Optimism', INJ: 'Injective', GRT: 'The Graph', HBAR: 'Hedera', HYPE: 'Hyperliquid', KAS: 'Kaspa', POL: 'Polygon',
  RENDER: 'Render', GRAM: 'Gram (Toncoin)', SKY: 'Sky (Maker)', BONK: 'Bonk', CKB: 'Nervos', XTZ: 'Tezos', ZIL: 'Zilliqa',
  ANKR: 'Ankr', SC: 'Siacoin', ALGO: 'Algorand', VET: 'VeChain', TAO: 'Bittensor', WLD: 'Worldcoin', ENA: 'Ethena',
  ONDO: 'Ondo', JUP: 'Jupiter', QNT: 'Quant',
};
/** They follow the price of another coin in the table. */
const COPIES = ['WBTC', 'STETH'];
/** The price peaked before our history of the coin starts (Toncoin, June 2024). */
const PEAK_IS_EARLIER = ['GRAM'];

export interface CoinReturn {
  symbol: string;
  name: string;
  /** Close on 31 December of RETURNS_YEAR. */
  price: number;
  /** Price change over one, three and five years, as a share: 0.5 = +50%. null when the coin had no price then. */
  y1: number | null;
  y3: number | null;
  y5: number | null;
  /** Highest daily close up to that day. */
  peak: { price: number; day: string } | null;
}

const dec31 = (year: number) => Date.UTC(year, 11, 31) / 1000;

function returnOf(symbol: string): CoinReturn {
  const file = path.join(process.cwd(), 'public/data/price-history', `${symbol}.json`);
  const end = dec31(RETURNS_YEAR);
  const prices = (JSON.parse(fs.readFileSync(file, 'utf8')).prices as [number, number][]).filter(([t]) => t <= end);
  const close = new Map(prices);
  const price = close.get(end);
  if (price === undefined) throw new Error(`${symbol}: no close on 31 December ${RETURNS_YEAR}, run scripts/bake-price-history.mjs`);
  const since = (years: number) => {
    const then = close.get(dec31(RETURNS_YEAR - years));
    return then === undefined ? null : price / then - 1;
  };
  const top = prices.reduce((a, b) => (b[1] > a[1] ? b : a));
  return {
    symbol,
    name: NAMES[symbol] ?? symbol,
    price,
    y1: since(1),
    y3: since(3),
    y5: since(5),
    peak: PEAK_IS_EARLIER.includes(symbol) ? null : { price: top[1], day: new Date(top[0] * 1000).toISOString().slice(0, 10) },
  };
}

/** Best year first. */
export const COIN_RETURNS: CoinReturn[] = COINS.map((c) => c.file)
  .filter((s) => !COPIES.includes(s))
  .map(returnOf)
  .sort((a, b) => (b.y1 ?? -2) - (a.y1 ?? -2));

export const coinReturn = (symbol: string): CoinReturn => {
  const row = COIN_RETURNS.find((r) => r.symbol === symbol);
  if (!row) throw new Error(`coin-returns: no ${symbol}`);
  return row;
};

const year = COIN_RETURNS.map((r) => r.y1).filter((v): v is number => v !== null).sort((a, b) => a - b);
export const YEAR_SUMMARY = {
  coins: year.length,
  up: year.filter((v) => v > 0).length,
  median: (year[Math.floor((year.length - 1) / 2)] + year[Math.ceil((year.length - 1) / 2)]) / 2,
};
