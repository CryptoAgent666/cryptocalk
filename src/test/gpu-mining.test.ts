import { describe, expect, it } from 'vitest';
import { GPU_CARDS } from '../data/gpu-cards';
import { COINS, COIN_KEYS, HEIGHTS, type GpuCoin } from '../data/gpu-network';
import { cardOf, day, GPU_CONTENT, GPU_EXT, GPU_FAQ } from '../data/gpu-guide';
import { breakEvenPrice, coinDay, coinsOf, fileGiB, FILE_GIB, fits, minCardGb, miningDay, rankCoins } from '../utils/gpu-mining';
import { mergeFeeds } from '../utils/use-mining-coins';
import { CALCULATOR_META } from '../i18n/calculator-meta';

describe('GPU mining', () => {
  it('computes a day from the share of the network', () => {
    // RTX 4090 on Ravencoin: 67 MH/s of 362.8 GH/s, 1,440 blocks of 1,250 RVN
    const d = coinDay('RVN', 67, 330);
    expect(d.coins).toBeCloseTo((67 / 362_800) * 1_800_000, 6);
    expect(d.electricity).toBeCloseTo(0.792, 6);
    expect(d.net).toBeCloseTo(d.revenue * 0.99 - 0.792, 9);
    expect(coinDay('RVN', 67, 330, { cards: 4 }).net).toBeCloseTo(4 * d.net, 9);
    // at the break-even price nothing is left
    expect(coinDay('PRL', 320, 340, { price: breakEvenPrice(coinDay('PRL', 320, 340)) }).net).toBeCloseTo(0, 9);
  });

  it('agrees with the income WhatToMine printed for the RTX 4090 on the same day', () => {
    // whattomine.com/gpus/79-nvidia-geforce-rtx-4090, read 1 January 2027: coins a day before the pool fee
    for (const [coin, printed] of [['PRL', 2.7167], ['QTC', 0.0975], ['ZANO', 0.387]] as [GpuCoin, number][]) {
      expect(Math.abs(day('RTX 4090', coin).coins / printed - 1), coin).toBeLessThan(0.07);
    }
  });

  it('knows the size of the working file from the block height', () => {
    expect(fileGiB.RVN(4_694_426)).toBeCloseTo(5.883, 3);
    expect(fileGiB.ETC(26_042_366)).toBeCloseTo(4.391, 3);
    expect(fileGiB.CFX(163_953_867)).toBeCloseTo(8.875, 3);
    expect(fileGiB.ERGO(614_399)).toBeCloseTo((2 ** 26 * 31) / 2 ** 30, 6);      // before the first step
    expect(fileGiB.ERGO(HEIGHTS.ERGO)).toBeCloseTo(7.233, 3);
    expect(minCardGb('RVN')).toBe(8);
    expect(minCardGb('ETC')).toBe(6);
    expect(minCardGb('CFX')).toBe(10);
    expect(fits('ZANO', 2)).toBe(false);
  });

  it('never offers a coin that does not fit into the card, and has a coin for every card', () => {
    for (const card of GPU_CARDS) {
      const can = coinsOf(card);
      expect(can.length, card[0]).toBeGreaterThan(0);
      for (const k of can) expect(card[1], `${card[0]} ${k}`).toBeGreaterThan(FILE_GIB[k]);
    }
    expect(new Set(GPU_CARDS.map((c) => c[0])).size).toBe(GPU_CARDS.length);
  });

  it('keeps hash rates in the unit of the coin: no card is 50 times faster than its neighbours on one coin', () => {
    for (const k of COIN_KEYS) {
      const perWatt = GPU_CARDS.flatMap((c) => (c[2][k] ? [c[2][k]![0] / c[2][k]![1]] : [])).sort((a, b) => a - b);
      const median = perWatt[perWatt.length >> 1];
      expect(perWatt.at(-1)! / median, k).toBeLessThan(8);
    }
  });

  it('puts coins that bring nothing last, however little power they use', () => {
    for (const card of GPU_CARDS) {
      const r = rankCoins(card).map((d) => d.revenue >= 0.01);
      expect(r, card[0]).toEqual([...r].sort((a, b) => Number(b) - Number(a)));
    }
  });
});

describe('texts of the GPU page still say what the data say', () => {
  it('Pearl leads on GeForce RTX; the cards named as profitable are, the old ones are not', () => {
    for (const c of ['RTX 5090', 'RTX 4090', 'RTX 3080', 'RTX 3060', 'RTX 2060']) expect(day(c).coin, c).toBe('PRL');
    for (const c of GPU_CARDS.filter((x) => x[0].startsWith('RTX'))) expect(rankCoins(c)[0].net, c[0]).toBeGreaterThan(0);
    for (const c of ['RX 9070 XT', 'RX 9070', 'RX 9060 XT 16 GB', 'GTX 1660 Super']) expect(day(c).net, c).toBeGreaterThan(0);
    for (const c of ['GTX 1060', 'GTX 1050 Ti', 'GTX 1080 Ti', 'RX 580']) expect(day(c).net, c).toBeLessThan(0);
    // "RX 6000 and 7000 about break even"
    for (const c of GPU_CARDS.filter((x) => /^RX [67]/.test(x[0]))) expect(Math.abs(rankCoins(c)[0].net), c[0]).toBeLessThan(0.12);
  });

  it('"if Pearl fell to a third, a 4090 would earn about what Zano and Quantus pay now"', () => {
    const third = day('RTX 4090', 'PRL').revenue / 3;
    expect(third).toBeGreaterThan(day('RTX 4090', 'ZANO').revenue);
    expect(third).toBeLessThan(day('RTX 4090', 'QTC').revenue);
  });

  it('an RTX 3080 cheaper than a quarter of a 4090 pays back sooner', () => {
    expect(day('RTX 4090').net / day('RTX 3080').net).toBeLessThan(4);
  });

  it('the number of cards in titles and texts is the number of cards in the table', () => {
    const meta = (['en', 'ru'] as const).map((l) => CALCULATOR_META[l]['gpu-mining-calculator']);
    const said = [...JSON.stringify([GPU_FAQ, meta]).matchAll(/(?<!RX )\b(\d+) (?:cards\b|GeForce and Radeon cards|карт(?![а-яё]))/gi)].map((m) => Number(m[1]));
    expect(said.length).toBeGreaterThanOrEqual(5);
    expect(new Set(said)).toEqual(new Set([GPU_CARDS.length]));
  });

  it('prints no NaN and no raw numbers', () => {
    const all = JSON.stringify([GPU_CONTENT, GPU_EXT, GPU_FAQ]);
    expect(all).not.toMatch(/NaN|undefined|Infinity|\d\.\d{5}/);
    expect(JSON.stringify([GPU_CONTENT.ru, GPU_EXT.ru, GPU_FAQ.ru])).not.toMatch(/\d\.\d/);
    expect(cardOf('RTX 4090')[1]).toBe(24);
  });
});

describe('live feed', () => {
  const coin = (o: object) => ({ exchange_rate: 1, ...o });
  it('replaces the snapshot and takes nethash only together with its block time', () => {
    const m = mergeFeeds(
      { coins: { Bitcoin: { exchange_rate: 50_000, block_reward: 3.125, nethash: 9e20, block_time: '600' }, Kaspa: coin({ nethash: 2.7e17, block_time: '0.1', block_reward: 1.73 }) } },
      { coins: { Pearl: { exchange_rate: 0.00002, block_reward24: 2000, block_reward: 1999, nethash: 1e20, block_time: '200.0' }, Ergo: { exchange_rate: 0, nethash: 5e11 } } },
    );
    expect(m.PRL).toMatchObject({ price: 1, blockReward: 2000, networkHashrate: 1e14, blockTime: 200 });
    expect(m.BTC.price).toBe(50_000);
    expect(m.KAS.blockReward).toBe(1.73);
    expect(m.ERGO).toEqual(COINS.ERGO);            // no price, no block time: the snapshot stays
    expect(m.ZANO).toEqual(COINS.ZANO);            // not in the feed
    expect(miningDay(m.PRL, 320, 340).coins).toBeCloseTo((3.2e8 / 1e14) * 2000 * 432, 9);
    expect(() => mergeFeeds({ coins: {} }, { coins: {} })).toThrow();
  });
});
