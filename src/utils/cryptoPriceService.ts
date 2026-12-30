/**
 * Daily closing prices and the current price of a coin, in USD.
 *
 * History is put together from two parts:
 *   1. /data/price-history/<FILE>.json: closes stored on the site by scripts/bake-price-history.mjs.
 *      They reach back to the years before a coin was listed on Binance.
 *   2. The days after the last stored one, loaded on demand from Binance (data-api.binance.vision:
 *      public market data, no key) or, for a coin Binance does not list, from CoinGecko, whose free
 *      plan covers the last 365 days.
 *
 * Which file and which pair belong to a coin: src/data/price-history-coins.json (the bake script
 * reads the same list). Any other coin is tried on Binance by its ticker, and the pair is used only
 * if it trades now and its price agrees with CoinGecko: tickers repeat, and a pair that Binance has
 * closed keeps answering with its last price.
 */
import COINS from '../data/price-history-coins.json';

const COINGECKO_KEY = import.meta.env.PUBLIC_COINGECKO_API_KEY || '';
const COINGECKO = 'https://api.coingecko.com/api/v3';
const BINANCE = 'https://data-api.binance.vision/api/v3';

const DAY = 86_400_000;
/** A closed pair keeps its last price for ever. A live one traded within hours. */
const PAIR_FRESH_MS = 6 * 3_600_000;
/** History that ends earlier than this before the requested end is out of date. */
const MAX_LAG_DAYS = 3;
/** Longest hole between two neighbouring days. */
const MAX_HOLE_DAYS = 5;
/** Two sources may differ by this share and still mean the same coin. */
const SAME_COIN_TOLERANCE = 0.05;

/** [start of the UTC day in ms, closing price]. Today's "close" is the latest price. */
export type PricePoint = [number, number];

interface CoinSource {
    id: string;
    file: string;
    pair: string | null;
}

const SOURCES = new Map((COINS as CoinSource[]).map((coin) => [coin.id, coin]));

/** `before-history`: the date is earlier than the first price we can get, `firstDay` says when that is. */
export class PriceDataError extends Error {
    constructor(
        public readonly code: 'before-history' | 'unavailable',
        public readonly firstDay?: string,
    ) {
        super(code);
        this.name = 'PriceDataError';
    }
}

const startOfDay = (ms: number) => Math.floor(ms / DAY) * DAY;
const isoDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

async function getJson(url: string, timeoutMs = 10_000): Promise<any> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } finally {
        clearTimeout(timer);
    }
}

/** One point per UTC day, the last one of that day, in order. CoinGecko sends hours for short ranges. */
export function toDailyCloses(points: PricePoint[]): PricePoint[] {
    const byDay = new Map<number, number>();
    for (const [ms, price] of [...points].sort((a, b) => a[0] - b[0])) {
        if (price > 0) byDay.set(startOfDay(ms), price);
    }
    return [...byDay.entries()];
}

// ── Stored closes ───────────────────────────────

const storedCache = new Map<string, Promise<PricePoint[]>>();

function storedCloses(id: string): Promise<PricePoint[]> {
    const source = SOURCES.get(id);
    if (!source) return Promise.resolve([]);
    if (!storedCache.has(source.file)) {
        const loading = getJson(`/data/price-history/${source.file}.json`, 8_000)
            .then((data) => (data.prices as PricePoint[]).map(([sec, price]) => [sec * 1000, price] as PricePoint))
            .catch(() => {
                storedCache.delete(source.file); // the next attempt may succeed
                return [] as PricePoint[];
            });
        storedCache.set(source.file, loading);
    }
    return storedCache.get(source.file)!;
}

// ── Binance ─────────────────────────────────────

/** Last price of a pair, or null if Binance does not list it or has closed it. */
async function livePairPrice(pair: string): Promise<number | null> {
    try {
        const ticker = await getJson(`${BINANCE}/ticker/24hr?symbol=${pair}`);
        const price = parseFloat(ticker.lastPrice);
        return price > 0 && Date.now() - ticker.closeTime < PAIR_FRESH_MS ? price : null;
    } catch {
        return null;
    }
}

const pairCache = new Map<string, Promise<string | null>>();

function pairOf(id: string, symbol?: string): Promise<string | null> {
    const source = SOURCES.get(id);
    if (source) return Promise.resolve(source.pair);
    const ticker = (symbol || '').toUpperCase();
    if (!/^[A-Z0-9]{2,12}$/.test(ticker)) return Promise.resolve(null);
    if (!pairCache.has(id)) {
        pairCache.set(id, (async () => {
            const pair = `${ticker}USDT`;
            const [binance, gecko] = await Promise.all([livePairPrice(pair), coinGeckoPrice(id).catch(() => null)]);
            if (!binance || !gecko) return null;
            return Math.abs(binance / gecko - 1) <= SAME_COIN_TOLERANCE ? pair : null;
        })());
    }
    return pairCache.get(id)!;
}

async function binanceCloses(pair: string, fromMs: number, toMs: number): Promise<PricePoint[]> {
    const out: PricePoint[] = [];
    let cursor = startOfDay(fromMs);
    // 1,000 candles per request, so 20 pages are far more than any coin has
    for (let page = 0; page < 20 && cursor <= toMs; page++) {
        const candles = await getJson(`${BINANCE}/klines?symbol=${pair}&interval=1d&startTime=${cursor}&endTime=${toMs}&limit=1000`);
        for (const candle of candles) out.push([candle[0], parseFloat(candle[4])]);
        if (candles.length < 1000) break;
        cursor = candles[candles.length - 1][0] + DAY;
    }
    return toDailyCloses(out);
}

// ── CoinGecko ───────────────────────────────────

async function coinGeckoPrice(id: string): Promise<number> {
    const data = await getJson(`${COINGECKO}/simple/price?ids=${encodeURIComponent(id)}&vs_currencies=usd&x_cg_demo_api_key=${COINGECKO_KEY}`);
    const price = data[id]?.usd;
    if (!price) throw new Error('no price');
    return price;
}

/** The free plan refuses ranges older than 365 days, so an earlier start is moved up. */
async function coinGeckoCloses(id: string, fromMs: number, toMs: number): Promise<PricePoint[]> {
    const from = Math.max(fromMs, Date.now() - 364 * DAY);
    if (from >= toMs) return [];
    const data = await getJson(`${COINGECKO}/coins/${encodeURIComponent(id)}/market_chart/range?vs_currency=usd&from=${Math.floor(from / 1000)}&to=${Math.floor(toMs / 1000)}&x_cg_demo_api_key=${COINGECKO_KEY}`);
    return toDailyCloses(data.prices || []);
}

// ── Public functions ────────────────────────────

/** Closes from Binance if the coin has a pair there, otherwise (or if that fails) from CoinGecko. */
async function liveCloses(id: string, symbol: string | undefined, fromMs: number, toMs: number): Promise<PricePoint[]> {
    const pair = await pairOf(id, symbol);
    if (pair) {
        const points = await binanceCloses(pair, fromMs, toMs).catch(() => []);
        if (points.length > 0) return points;
    }
    return coinGeckoCloses(id, fromMs, toMs).catch(() => []);
}

/**
 * Daily closes between two moments. The first point can be later than `fromMs` if the coin has no
 * earlier price. An outdated or broken series is refused: a calculator must not value a portfolio
 * at a price from months ago.
 */
export async function getDailyCloses(id: string, fromMs: number, toMs: number, symbol?: string): Promise<PricePoint[]> {
    const from = startOfDay(fromMs);
    const stored = await storedCloses(id);
    const lastStored = stored.length > 0 ? stored[stored.length - 1][0] : null;

    let points = stored.filter(([ms]) => ms >= from && ms <= toMs);
    if (lastStored === null || startOfDay(toMs) > lastStored) {
        const tailFrom = lastStored === null ? from : Math.max(from, lastStored + DAY);
        points = points.concat(await liveCloses(id, symbol, tailFrom, toMs));
    }

    const outdated = points.length === 0 || toMs - points[points.length - 1][0] > (MAX_LAG_DAYS + 1) * DAY;
    const broken = points.some((point, i) => i > 0 && point[0] - points[i - 1][0] > MAX_HOLE_DAYS * DAY);
    if (outdated || broken) throw new PriceDataError('unavailable');
    return points;
}

/** The first day we have a price for, as YYYY-MM-DD, or null if nothing answers. */
export async function getFirstPriceDay(id: string, symbol?: string): Promise<string | null> {
    const stored = await storedCloses(id);
    if (stored.length > 0) return isoDay(stored[0][0]);
    const pair = await pairOf(id, symbol);
    if (pair) {
        const candles = await getJson(`${BINANCE}/klines?symbol=${pair}&interval=1d&startTime=0&limit=1`).catch(() => []);
        if (candles.length > 0) return isoDay(candles[0][0]);
    }
    const recent = await coinGeckoCloses(id, 0, Date.now()).catch(() => []);
    return recent.length > 0 ? isoDay(recent[0][0]) : null;
}

/** Closing price of one day (YYYY-MM-DD). A neighbouring day is taken only if it is within two days. */
export async function getHistoricalPrice(id: string, date: string, symbol?: string): Promise<number> {
    const target = Date.parse(`${date}T00:00:00Z`);
    const near = (points: PricePoint[]) => points
        .filter(([ms]) => Math.abs(ms - target) <= 2 * DAY)
        .sort((a, b) => Math.abs(a[0] - target) - Math.abs(b[0] - target))[0];

    const stored = near(await storedCloses(id));
    if (stored) return stored[1];
    const live = near(await liveCloses(id, symbol, target - 2 * DAY, Math.min(target + 3 * DAY, Date.now())));
    if (live) return live[1];

    const firstDay = await getFirstPriceDay(id, symbol);
    if (firstDay && firstDay > date) throw new PriceDataError('before-history', firstDay);
    throw new PriceDataError('unavailable');
}

/** The price now: CoinGecko, then the coin's Binance pair if it still trades. */
export async function getCurrentPrice(id: string, symbol?: string): Promise<number> {
    const gecko = await coinGeckoPrice(id).catch(() => null);
    if (gecko) return gecko;
    const pair = await pairOf(id, symbol);
    const binance = pair ? await livePairPrice(pair) : null;
    if (binance) return binance;
    throw new PriceDataError('unavailable');
}
