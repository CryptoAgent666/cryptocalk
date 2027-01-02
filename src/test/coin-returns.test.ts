import { describe, expect, it } from 'vitest';
import COINS from '../data/price-history-coins.json';
import { COIN_RETURNS, RETURNS_YEAR, YEAR_SUMMARY, coinReturn } from '../data/coin-returns';
import metaSource from '../i18n/calculator-meta.ts?raw';

describe('coin returns', () => {
  it('cover every stored coin except the two that copy another one', () => {
    expect(COIN_RETURNS.length).toBe(COINS.length - 2);
    expect(COIN_RETURNS.filter((r) => r.name === r.symbol).map((r) => r.symbol).sort()).toEqual(['BNB', 'XRP']);
  });

  it('match closes read from Coinbase for 31 December 2021, 2025 and CoinGecko for 2026', () => {
    // Coinbase daily candles and the CoinGecko history endpoint, read on 2 January 2027
    const btc = coinReturn('BTC');
    expect(RETURNS_YEAR).toBe(2026);
    expect(btc.price / 49330.5 - 1).toBeCloseTo(0, 2);
    expect(btc.y1).toBeCloseTo(49330.5 / 87497.94 - 1, 2);
    expect(btc.y5).toBeCloseTo(49330.5 / 46211.24 - 1, 2);
    expect(coinReturn('ZEC').y1).toBeCloseTo(1010.97 / 510.43 - 1, 1);
    expect(coinReturn('ADA').y5).toBeCloseTo(0.1247 / 1.3082 - 1, 2);
  });

  it('leave out what the history does not know', () => {
    expect(coinReturn('HYPE').y3).toBeNull();
    expect(coinReturn('GRAM').peak).toBeNull();
    expect(coinReturn('BTC').peak?.day).toBe('2025-10-06');
  });

  it('sum the year up', () => {
    const known = COIN_RETURNS.filter((r) => r.y1 !== null);
    expect(YEAR_SUMMARY.coins).toBe(known.length);
    expect(YEAR_SUMMARY.up).toBe(known.filter((r) => r.y1! > 0).length);
    expect(known.filter((r) => r.y1! <= YEAR_SUMMARY.median).length).toBe(Math.ceil(known.length / 2));
  });

  it('have the same year and number of coins in the Russian title and description', () => {
    expect(metaSource).toContain(`доходность криптовалют за ${RETURNS_YEAR} год`);
    expect(metaSource).toContain(`падение ${YEAR_SUMMARY.coins} криптовалют за ${RETURNS_YEAR} год`);
  });
});
