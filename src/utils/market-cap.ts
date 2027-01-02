/** Price, coins in circulation and market cap of a coin: from CoinGecko, or from the supply stored on the site. */
import SUPPLY from '../data/coin-supply.json';
import { COINGECKO_KEY, getJson, getLatestPrice, PriceDataError } from './cryptoPriceService';

const STORED = SUPPLY.coins as unknown as Record<string, [supply: number, price: number]>;
/** The day the stored figures were read, in ms. */
export const SUPPLY_DAY = Date.parse(`${SUPPLY.day}T00:00:00Z`);

/** Market cap from the stored figures, until the live one arrives. 0 for a coin that is not stored. */
export const storedCap = (id: string): number => (STORED[id] ? STORED[id][0] * STORED[id][1] : 0);

export interface CoinMarket {
  price: number;
  marketCap: number;
  supply: number;
  /** ms of the day the figures are from when they are not today's. */
  stale: number | null;
}

type Answer = Record<string, { usd?: number; usd_market_cap?: number }>;

const ask = (ids: string[], timeoutMs: number): Promise<Answer> => getJson(
  `https://api.coingecko.com/api/v3/simple/price?ids=${ids.map(encodeURIComponent).join(',')}&vs_currencies=usd&include_market_cap=true&x_cg_demo_api_key=${COINGECKO_KEY}`,
  timeoutMs,
);

/** The same as getCoinMarket, but at once and as of SUPPLY_DAY. */
export const storedMarket = (id: string): CoinMarket | null =>
  STORED[id] ? { price: STORED[id][1], marketCap: storedCap(id), supply: STORED[id][0], stale: SUPPLY_DAY } : null;

export async function getCoinMarket(id: string, symbol: string): Promise<CoinMarket> {
  const stored = STORED[id];
  // With stored figures at hand nobody has to wait long for the live ones
  const live = (await ask([id], stored ? 5_000 : 10_000).catch(() => null))?.[id];
  if (live?.usd && live.usd_market_cap) {
    return { price: live.usd, marketCap: live.usd_market_cap, supply: live.usd_market_cap / live.usd, stale: null };
  }
  if (!stored) throw new PriceDataError('unavailable');
  const { price, stale } = await getLatestPrice(id, symbol);
  return { price, marketCap: price * stored[0], supply: stored[0], stale };
}

/** Market caps of several coins at once. `stale` as above; coins nobody knows are left out. */
export async function getMarketCaps(ids: string[]): Promise<{ caps: Record<string, number>; stale: number | null }> {
  const live = await ask(ids, 5_000).catch(() => null);
  const from = (cap: (id: string) => number | undefined) =>
    Object.fromEntries(ids.map((id) => [id, cap(id) ?? 0]).filter(([, value]) => (value as number) > 0)) as Record<string, number>;
  const caps = from((id) => live?.[id]?.usd_market_cap);
  if (Object.keys(caps).length > 0) return { caps, stale: null };
  return { caps: from(storedCap), stale: SUPPLY_DAY };
}
