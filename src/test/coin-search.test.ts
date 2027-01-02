import { describe, expect, it } from 'vitest';
import HISTORY from '../data/price-history-coins.json';
import SUPPLY from '../data/coin-supply.json';
import { KNOWN_COINS, coinById } from '../data/coins';
import { knownCoins, mergeCoins, popularCoins } from '../utils/coin-search';

const ids = (query: string) => knownCoins(query).map((coin) => coin.id);

describe('coins found without a request', () => {
  it('knows every coin whose prices are stored, and how many of them are in circulation', () => {
    for (const { id } of HISTORY) {
      expect(coinById(id), id).toBeDefined();
      expect(SUPPLY.coins[id as keyof typeof SUPPLY.coins]?.[0], id).toBeGreaterThan(0);
    }
    expect(new Set(KNOWN_COINS.map((coin) => coin.id)).size).toBe(KNOWN_COINS.length);
  });

  it.each([
    ['btc', 'bitcoin'], ['BITCOIN ', 'bitcoin'], ['биткоин', 'bitcoin'], ['битк', 'bitcoin'], ['эфир', 'ethereum'], ['eth', 'ethereum'],
    ['тон', 'the-open-network'], ['рипл', 'ripple'], ['солана', 'solana'], ['cash', 'bitcoin-cash'], ['usdt', 'tether'], ['догикоин', 'dogecoin'],
  ])('%s → %s first', (query, id) => expect(ids(query)[0]).toBe(id));

  it('puts an exact ticker before longer names', () => {
    expect(ids('eth').slice(0, 2)).toEqual(['ethereum', 'ethereum-classic']);
    expect(ids('dot')[0]).toBe('polkadot');
  });

  it('gives eight popular coins for an empty field and nothing for an unknown one', () => {
    expect(knownCoins('  ')).toEqual(popularCoins());
    expect(popularCoins()).toHaveLength(8);
    expect(knownCoins('zzzz')).toEqual([]);
  });

  it('keeps the known coins in place when the answer of CoinGecko comes', () => {
    const found = [{ id: 'wrapped', symbol: 'wbtc', name: 'Wrapped', thumb: 'w.png' }, { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', thumb: 'b.png' }];
    const merged = mergeCoins(knownCoins('btc'), found);
    expect(merged[0]).toEqual({ id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', thumb: 'b.png' });
    expect(merged.map((coin) => coin.id)).toContain('wrapped');
    expect(merged.filter((coin) => coin.id === 'bitcoin')).toHaveLength(1);
  });
});
