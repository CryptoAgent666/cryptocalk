import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { useCoinPrice, useLivePrice } from '../utils/useCoinPrice';

type Quote = { price: number; stale: number | null };
const waiting = new Map<string, { give: (quote: Quote) => void; fail: () => void }>();
const get = (id: string) => new Promise<Quote>((give, reject) => { waiting.set(id, { give, fail: () => reject(new Error('down')) }); });
vi.mock('../utils/cryptoPriceService', () => ({ getLatestPrice: (id: string) => get(id) }));

const answer = (id: string, price: number, stale: number | null = null) => act(async () => { waiting.get(id)!.give({ price, stale }); });
const fail = (id: string) => act(async () => { waiting.get(id)!.fail(); });
const DAY = Date.UTC(2027, 0, 1);

beforeEach(() => waiting.clear());
afterEach(() => vi.restoreAllMocks());

describe('the price of a chosen coin', () => {
  const field = () => renderHook(() => { const [price, setPrice] = useState(''); return { price, setPrice, quote: useCoinPrice('en', get) }; }).result;
  const choose = (result: ReturnType<typeof field>, id: string) => act(async () => { void result.current.quote.load({ id, symbol: id }, result.current.setPrice); });

  it('ignores the slow answer for a coin that is no longer chosen', async () => {
    const result = field();
    await choose(result, 'bitcoin');
    await choose(result, 'solana');
    await answer('solana', 57);
    await answer('bitcoin', 47000);
    expect(result.current.price).toBe('57');
    expect(result.current.quote.live).toBe(true);
  });

  it('leaves a price typed while the answer was on its way', async () => {
    const result = field();
    await choose(result, 'bitcoin');
    act(() => { result.current.quote.cancel(); result.current.setPrice('50000'); });
    await answer('bitcoin', 47000);
    expect(result.current.price).toBe('50000');
    expect(result.current.quote.note).toBe('');
  });

  it('takes the old coin\'s price away when the new one has none', async () => {
    const result = field();
    await choose(result, 'bitcoin');
    await answer('bitcoin', 47000);
    await choose(result, 'solana');
    await fail('solana');
    expect(result.current.price).toBe('');
    expect(result.current.quote.note).toMatch(/enter manually/i);
  });

  it('says which day a stored price is from', async () => {
    const result = field();
    await choose(result, 'bitcoin');
    await answer('bitcoin', 48000, DAY);
    expect(result.current.price).toBe('48000');
    expect(result.current.quote.live).toBe(false);
    expect(result.current.quote.note).toContain('Jan 1, 2027');
  });
});

describe('a price field that fills itself', () => {
  const field = (start = '49000') => renderHook(() => useLivePrice('bitcoin', 'BTC', start, 'en')).result;

  it('replaces the starting price and comes back to the loaded one on reset', async () => {
    const result = field();
    expect(result.current.value).toBe('49000');
    await answer('bitcoin', 47000);
    expect(result.current).toMatchObject({ value: '47000', note: 'Auto-fetched' });
    act(() => result.current.set('1'));
    expect(result.current).toMatchObject({ value: '1', note: '' });
    act(() => result.current.reset());
    expect(result.current.value).toBe('47000');
  });

  it('never overwrites what the visitor entered', async () => {
    const result = field();
    act(() => result.current.set('100000'));
    await answer('bitcoin', 47000);
    expect(result.current).toMatchObject({ value: '100000', note: '' });
  });

  it('keeps the starting price without an answer, and asks for one if there is none', async () => {
    const filled = field();
    await fail('bitcoin');
    expect(filled.current).toMatchObject({ value: '49000', note: '' });
    const empty = field('');
    await fail('bitcoin');
    expect(empty.current.note).toMatch(/enter manually/i);
  });
});
