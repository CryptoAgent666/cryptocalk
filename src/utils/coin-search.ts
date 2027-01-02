/** Finds a coin by name, ticker or nickname: the stored ones at once, the rest through CoinGecko. */
import { KNOWN_COINS, type Coin } from '../data/coins';
import { COINGECKO_KEY, getJson } from './cryptoPriceService';

const MAX = 8;

const plain = ({ id, symbol, name }: Coin): Coin => ({ id, symbol, name });
const clean = (text: string) => text.toLowerCase().replaceAll('ё', 'е').trim().replace(/\s+/g, ' ');

export const popularCoins = (): Coin[] => KNOWN_COINS.slice(0, MAX).map(plain);

/** Exact ticker or name first, then a beginning, then a later word ("cash" finds Bitcoin Cash). */
export function knownCoins(query: string): Coin[] {
  const q = clean(query);
  if (!q) return popularCoins();
  const rank = (coin: (typeof KNOWN_COINS)[number]): number => {
    const names = [coin.symbol, coin.name, ...coin.say].map((n) => n.toLowerCase());
    if (names.includes(q)) return 0;
    if (names.some((n) => n.startsWith(q))) return 1;
    return q.length > 2 && names.some((n) => n.includes(` ${q}`) || n.includes(`(${q}`)) ? 2 : 9;
  };
  return KNOWN_COINS.map((coin, i) => ({ coin, r: rank(coin), i }))
    .filter(({ r }) => r < 9)
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .slice(0, MAX)
    .map(({ coin }) => plain(coin));
}

export async function searchCoinGecko(query: string): Promise<Coin[]> {
  const { coins } = (await getJson(
    `https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(query.trim())}&x_cg_demo_api_key=${COINGECKO_KEY}`,
  )) as { coins?: Coin[] };
  return (coins ?? []).slice(0, MAX).map(({ id, symbol, name, thumb }) => ({ id, symbol, name, thumb }));
}

/** The stored coins keep their places when the answer comes, they only get their pictures. */
export function mergeCoins(known: Coin[], found: Coin[]): Coin[] {
  const pictures = new Map(found.map((coin) => [coin.id, coin.thumb]));
  const here = new Set(known.map((coin) => coin.id));
  return [
    ...known.map((coin) => ({ ...coin, thumb: pictures.get(coin.id) })),
    ...found.filter((coin) => !here.has(coin.id)),
  ].slice(0, MAX);
}
