import fs from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import COINS from '../data/price-history-coins.json';
import { QUICK_SCENARIOS } from '../components/WhatIfCalculator';

const DAY = 86_400_000;
const NOW = Date.parse('2027-01-10T15:00:00Z');
const day = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const readFile = (file: string) =>
  JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/price-history', `${file}.json`), 'utf8')).prices as [number, number][];

describe('stored price files', () => {
  it('exist for every coin on the list, in order and without holes', () => {
    expect(new Set(COINS.map((c) => c.id)).size).toBe(COINS.length);
    for (const coin of COINS) {
      const prices = readFile(coin.file);
      expect(prices.length, coin.file).toBeGreaterThan(500);
      // one expect per file: an expect per row takes seconds and timed out on a busy machine
      const badDays = prices
        .filter(([sec], i) => i > 0 && !(sec > prices[i - 1][0] && sec - prices[i - 1][0] <= 5 * 86_400))
        .map(([sec]) => new Date(sec * 1000).toISOString());
      expect(badDays, coin.file).toEqual([]);
    }
  });

  it('are the only files in the folder', () => {
    const files = fs.readdirSync(path.join(process.cwd(), 'public/data/price-history')).sort();
    expect(files).toEqual(COINS.map((c) => `${c.file}.json`).sort());
  });

  it('cover the date of every quick scenario on the What If page', () => {
    for (const scenario of QUICK_SCENARIOS) {
      const coin = COINS.find((c) => c.id === scenario.coinId)!;
      const near = readFile(coin.file).some(([sec]) => Math.abs(sec * 1000 - day(scenario.date)) <= 2 * DAY);
      expect(near, scenario.label).toBe(true);
    }
  });

  it('do not repeat the Mt. Gox price of February 2014', () => {
    const price = new Map(readFile('BTC')).get(day('2014-02-20') / 1000)!;
    expect(price).toBeGreaterThan(500);
  });
});

describe('price service', () => {
  type Reply = unknown;
  let replies: (url: string) => Reply;
  let asked: string[];

  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers({ now: NOW, toFake: ['Date'] });
    asked = [];
    vi.stubGlobal('fetch', async (url: string) => {
      asked.push(url);
      const body = replies(url);
      return { ok: body !== undefined, status: body === undefined ? 404 : 200, json: async () => body };
    });
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  /** Daily candles the way Binance sends them, limited to the requested range. */
  const candles = (url: string, first: string, last: string, close: number) => {
    const q = new URL(url).searchParams;
    const out = [];
    for (let ms = Math.max(day(first), Number(q.get('startTime'))); ms <= Math.min(day(last), Number(q.get('endTime') ?? Infinity)); ms += DAY) {
      out.push([ms, '0', '0', '0', String(close)]);
      if (out.length >= Number(q.get('limit'))) break;
    }
    return out;
  };
  const stored = (first: string, last: string, price: number) => {
    const prices = [];
    for (let ms = day(first); ms <= day(last); ms += DAY) prices.push([ms / 1000, price]);
    return { prices };
  };

  it('adds the days after the last stored one from Binance', async () => {
    replies = (url) => {
      if (url.includes('/price-history/POL.json')) return stored('2024-01-01', '2026-12-27', 0.1);
      if (url.includes('klines?symbol=POLUSDT')) return candles(url, '2024-09-13', '2027-01-10', 0.2);
    };
    const { getDailyCloses } = await import('../utils/cryptoPriceService');
    const prices = await getDailyCloses('polygon-ecosystem-token', day('2026-12-25'), NOW);
    expect(prices[0]).toEqual([day('2026-12-25'), 0.1]);
    expect(prices.at(-1)).toEqual([day('2027-01-10'), 0.2]);
    expect(prices).toHaveLength(17);
  });

  it('takes a coin without a Binance pair from CoinGecko and turns hours into days', async () => {
    const hours = Array.from({ length: 14 * 24 }, (_, i) => [day('2026-12-28') + i * 3_600_000, 300 + i]);
    replies = (url) => {
      if (url.includes('/price-history/XMR.json')) return stored('2020-01-01', '2026-12-27', 118.7);
      if (url.includes('/coins/monero/market_chart/range')) return { prices: hours.filter(([ms]) => ms <= NOW) };
    };
    const { getDailyCloses } = await import('../utils/cryptoPriceService');
    const prices = await getDailyCloses('monero', day('2026-12-27'), NOW);
    expect(prices).toHaveLength(15);
    expect(prices.at(-1)![1]).toBeGreaterThan(600);
    expect(asked.some((url) => url.includes('XMRUSDT'))).toBe(false);
  });

  it('falls back on the stored closes and names their last day when no service answers', async () => {
    replies = (url) => (url.includes('/price-history/XMR.json') ? stored('2020-01-01', '2026-11-01', 118.7) : undefined);
    const { getDailyCloses, getLatestPrice, staleDay } = await import('../utils/cryptoPriceService');
    const prices = await getDailyCloses('monero', day('2024-01-01'), NOW);
    expect(staleDay(prices.at(-1)![0])).toBe(day('2026-11-01'));
    expect(await getLatestPrice('monero', 'XMR')).toEqual({ price: 118.7, change: null, stale: day('2026-11-01') });
  });

  it('gives the day of a stored price even if it was yesterday: it must not pass for the current one', async () => {
    replies = (url) => (url.includes('/price-history/XMR.json') ? stored('2020-01-01', '2027-01-09', 118.7) : undefined);
    const { getLatestPrice } = await import('../utils/cryptoPriceService');
    expect(await getLatestPrice('monero')).toEqual({ price: 118.7, change: null, stale: day('2027-01-09') });
  });

  it('refuses when a service answers with a series that ended weeks ago', async () => {
    replies = (url) => {
      if (url.includes('/price-history/POL.json')) return stored('2024-01-01', '2026-10-01', 0.1);
      if (url.includes('klines?symbol=POLUSDT')) return candles(url, '2024-09-13', '2026-11-20', 0.2);
    };
    const { getDailyCloses, PriceDataError } = await import('../utils/cryptoPriceService');
    await expect(getDailyCloses('polygon-ecosystem-token', day('2024-01-01'), NOW)).rejects.toBeInstanceOf(PriceDataError);
  });

  it('has nothing to fall back on for a coin without a stored file', async () => {
    replies = () => undefined;
    const { getDailyCloses, getLatestPrice, PriceDataError } = await import('../utils/cryptoPriceService');
    await expect(getLatestPrice('new-coin', 'NEW')).rejects.toBeInstanceOf(PriceDataError);
    await expect(getDailyCloses('new-coin', day('2026-01-01'), NOW, 'NEW')).rejects.toBeInstanceOf(PriceDataError);
  });

  const other = (binancePrice: string, closeTime: number) => (url: string) => {
    if (url.includes('ticker/24hr?symbol=NEWUSDT')) return { lastPrice: binancePrice, closeTime };
    if (url.includes('klines?symbol=NEWUSDT')) return candles(url, '2023-03-01', '2027-01-10', Number(binancePrice));
    if (url.includes('/simple/price')) return { 'new-coin': { usd: 2 } };
    if (url.includes('/market_chart/range')) {
      const from = Number(new URL(url).searchParams.get('from')) * 1000;
      return { prices: Array.from({ length: Math.ceil((NOW - from) / DAY) }, (_, i) => [from + i * DAY, 2]) };
    }
  };

  it('uses the Binance pair with the same ticker when its price agrees with CoinGecko', async () => {
    replies = other('2.02', NOW - 1000);
    const { getDailyCloses, getFirstPriceDay } = await import('../utils/cryptoPriceService');
    const prices = await getDailyCloses('new-coin', day('2023-01-01'), NOW, 'new');
    expect(prices[0]).toEqual([day('2023-03-01'), 2.02]);
    expect(await getFirstPriceDay('new-coin', 'new')).toBe('2023-03-01');
  });

  it.each([
    ['another coin has the same ticker', '9.5', NOW - 1000],
    ['the pair was closed', '2.02', NOW - 30 * DAY],
  ])('leaves the Binance pair alone when %s', async (_, price, closeTime) => {
    replies = other(price, closeTime);
    const { getDailyCloses } = await import('../utils/cryptoPriceService');
    const prices = await getDailyCloses('new-coin', day('2023-01-01'), NOW, 'NEW');
    expect(prices[0][0]).toBeGreaterThan(NOW - 366 * DAY);
    expect(new Set(prices.map(([, p]) => p))).toEqual(new Set([2]));
  });

  it('names the first day with a price when the chosen date is too early', async () => {
    replies = (url) => (url.includes('/price-history/SOL.json') ? stored('2020-04-10', '2027-01-09', 1) : url.includes('klines') ? [] : undefined);
    const { getHistoricalPrice } = await import('../utils/cryptoPriceService');
    await expect(getHistoricalPrice('solana', '2019-05-01')).rejects.toMatchObject({ code: 'before-history', firstDay: '2020-04-10' });
    expect(await getHistoricalPrice('solana', '2020-04-09')).toBe(1);
  });
});
