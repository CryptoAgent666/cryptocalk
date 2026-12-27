import { describe, expect, it } from 'vitest';
import { searchEntries } from '../data/tool-index';
import { searchTools } from '../utils/tool-search';

const en = searchEntries('en');
const ru = searchEntries('ru');
const slugOf = (href: string) => (href.includes('#') ? href.split('#')[1] : href);
const first = (list: typeof en, q: string) => slugOf(searchTools(list, q)[0]?.href ?? '—');
const top = (list: typeof en, q: string, n = 4) => searchTools(list, q).slice(0, n).map((e) => slugOf(e.href));

describe('home-page search', () => {
  // Each of these found nothing, or only a category card, before 2026-12-28.
  it.each([
    ['flash loan', '/flash-loan-calculator/'],
    ['correlation', '/crypto-correlation-calculator/'],
    ['nft rarity', '/nft-rarity-calculator/'],
    ['grid', '/grid-trading-calculator/'],
    ['options', '/options-calculator/'],
    ['pip', '/pip-calculator/'],
    ['sharpe', '/sharpe-calculator/'],
    ['arbitrage', '/arbitrage-calculator/'],
    ['covered call', 'covered-call-calculator'],
    ['kelly', 'kelly-calculator'],
    ['TP/SL', '/tp-sl-calculator/'],
    ['tp sl', '/tp-sl-calculator/'],
    ['stop loss', '/tp-sl-calculator/'],
    ['p&l', '/profit-calculator/'],
    ['taxes', '/tax-calculator/'],
    ['fees', '/gas-calculator/'],
    ['crypto profit calculator', '/profit-calculator/'],
    ['liqudation', '/liquidation-calculator/'],
  ])('en: %s', (q, expected) => expect(top(en, q)).toContain(expected));

  it.each([
    ['сетка', '/ru/setochnyy'],
    ['сетки', '/ru/setochnyy'],
    ['вестинг', '/ru/'],
    ['pip', '/ru/'],
    ['флеш', '/ru/'],
    ['корреляция', '/ru/'],
    ['редкость', '/ru/'],
    ['btc', '/ru/'],
    ['staking', '/ru/'],
    ['стоп-лосс', '/ru/'],
    ['своп', '/ru/'],
    ['налоги', '/ru/'],
    ['ещё', ''],
  ])('ru: %s finds something sensible', (q, start) => {
    const found = searchTools(ru, q);
    if (!start) return;
    expect(found.length, q).toBeGreaterThan(0);
    if (start !== '/ru/') expect(found[0].name).toBe('Грид-трейдинг');
  });

  it('russian endings lead to the same tool', () => {
    expect(first(ru, 'просадки')).toBe('drawdown-calculator');
    expect(searchTools(ru, 'налог')[0].name).toBe(searchTools(ru, 'налоги')[0].name);
    expect(searchTools(ru, 'майнинга')[0].name).toBe('Калькулятор майнинга');
    expect(searchTools(ru, 'ликвидации')[0].name).toBe('Калькулятор ликвидации');
  });

  it('says nothing rather than something random', () => {
    expect(searchTools(en, 'zzzz')).toEqual([]);
    expect(searchTools(en, '   ')).toEqual([]);
    expect(searchTools(ru, 'погода')).toEqual([]);
  });

  it('every tool is found by its own name, among the first three', () => {
    for (const [lang, list] of [['en', en], ['ru', ru]] as const) {
      const lost = list.filter((e) => !searchTools(list, e.name).slice(0, 3).includes(e)).map((e) => `${lang}: ${e.name}`);
      expect(lost).toEqual([]);
    }
  });
});
