import { describe, expect, it } from 'vitest';
import { fillMarket, market } from '../utils/market-template';
import { MARKET_SNAPSHOT } from '../data/market-snapshot';

const V = { btc: 50_000, eth: 1_500, sol: 61, btcDifficultyT: 145.09 };

describe('market template', () => {
  it('renders numbers in en and ru styles', () => {
    expect(fillMarket('BTC at ${{btc|num}}', V)).toBe('BTC at $50,000');
    expect(fillMarket('${{btc*0.5|num}} and ${{btc|rnum}}', V)).toBe('$25,000 and $50 000');
    expect(fillMarket('{{btc|rnumnb}} $', V)).toBe('50 000 $');
    expect(fillMarket('1 sat = ${{1/1e8*btc|num:4}} / {{1/1e8*btc|rnum:4}} $', V)).toBe('1 sat = $0.0005 / 0,0005 $');
    expect(fillMarket('{{btc/1000|num}}k, {{(btc-45000)/btc*100|num:1}}%', V)).toBe('50k, 10.0%');
    expect(fillMarket('{{btc*0.9007|num}}', V)).toBe('45,035');
    expect(fillMarket('{{-1*btc/100|num}}', V)).toBe('-500');
    expect(fillMarket('{{btc|usd}} / {{btc*0.5|rusd}} / {{1/1e8*btc|usd:4}}', V)).toBe('$50,000 / $25 000 / $0.0005');
  });

  it('prints signs and guards examples that need a positive value', () => {
    expect(fillMarket('{{0.807|susd:2}} / {{-0.257|susd:2}} / {{-0.0001|susd:2}} / {{1.65|rsusd:2}}', V)).toBe('+$0.81 / \u2212$0.26 / $0.00 / +$1,65');
    expect(fillMarket('{{4500/1.65|num!}} days', V)).toBe('2,727 days');
    expect(() => fillMarket('{{4500/(-1.65)|num!}} days', V)).toThrow(/no longer holds/);
    expect(() => fillMarket('{{0.001|usd!:2}}', V)).toThrow(/no longer holds/);
  });

  it('defaults to the snapshot and prints the as-of month', () => {
    expect(fillMarket('{{btc}}')).toBe(market('btc'));
    expect(fillMarket('{{asof}}')).toMatch(/^[A-Z][a-z]+ \d{4}$/);
    expect(fillMarket('{{asof_ru_gen}}')).toMatch(/^[а-я]+ \d{4}$/);
    expect(MARKET_SNAPSHOT.asOf).toMatch(/^\d{4}-\d{2}$/);
  });

  it('leaves token-free text alone and fails loudly on mistakes', () => {
    expect(fillMarket('no tokens, {single} braces stay', V)).toBe('no tokens, {single} braces stay');
    expect(() => fillMarket('{{bitcoin|num}}', V)).toThrow(/unknown market variable/);
    expect(() => fillMarket('{{btc|nmu}}', V)).toThrow(/unknown market format/);
    expect(() => fillMarket('{{btc*(2|num}}', V)).toThrow();
  });
});
