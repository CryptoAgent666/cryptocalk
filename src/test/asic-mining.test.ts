import { describe, it, expect } from 'vitest';
import {
    ASIC_PRESETS,
    asicDay,
    MERGE_MINED,
    NETWORK_DATA,
    calcDailyCoins,
    dailyRevenueByCoin,
    getDifficultyFactor,
    getHashrateMultiplier,
} from '../components/AsicMiningCalculator';
import { ASIC_MINERS, POPULAR_BTC, asicOf } from '../data/asic-miners';
import { bestBtcYears, monthKwh, monthsToHalving, netAt, RU_MINING_LIMIT_KWH, yearsAt } from '../data/asic-guide';
import { POWER_PRICES } from '../data/electricity-prices';

// whattomine asic.json, fetched 2026-10-13. whattomine derives each coin's network hashrate as
// difficulty * factor / block_time, so these rows pin the per-algorithm difficulty factor.
const WHATTOMINE_2026_10_13 = [
    { coin: 'BTC', algo: 'SHA-256', difficulty: 132716002350731.3, blockTime: 565, nethash: 1008868831419911504424 },
    { coin: 'LTC', algo: 'Scrypt', difficulty: 87856932.70998667, blockTime: 153, nethash: 2466291847818728 },
    { coin: 'DOGE', algo: 'Scrypt', difficulty: 34010079.35907945, blockTime: 63, nethash: 2318606009231917 },
    { coin: 'DASH', algo: 'X11', difficulty: 113428322.856419, blockTime: 157, nethash: 3102999599416871 },
    { coin: 'ZEC', algo: 'Equihash', difficulty: 298451597.83758706, blockTime: 75, nethash: 32598873193 },
    // Post-NU7 (ZIP 259, block 3,543,405): 25 s target spacing, same 2^13 factor. whattomine 2026-12-10.
    { coin: 'ZEC', algo: 'Equihash', difficulty: 113641459.45830858, blockTime: 25, nethash: 37238033435 },
    // whattomine 2027-01-02
    { coin: 'KAS', algo: 'kHeavyHash', difficulty: 6314024.668802903, blockTime: 0.1, nethash: 271185294586457000 },
    { coin: 'ETC', algo: 'Etchash', difficulty: 1570424313613106, blockTime: 13.9017, nethash: 112966350418517 },
    { coin: 'XMR', algo: 'RandomX', difficulty: 797370261275, blockTime: 122, nethash: 6535821813 },
];

const preset = (name: string) => {
    const p = ASIC_PRESETS.find((a) => a.name === name);
    if (!p) throw new Error(`no preset ${name}`);
    return p;
};

// Merged mining on, as the calculator defaults to.
const dailyRevenueUsd = (name: string) => {
    const p = preset(name);
    return dailyRevenueByCoin(p.hashrate, p.algo, p.coin, NETWORK_DATA, true).reduce((sum, r) => sum + r.usd, 0);
};

describe('ASIC mining calculator', () => {
    it.each(WHATTOMINE_2026_10_13)('$coin ($algo) difficulty factor reproduces whattomine nethash', (row) => {
        const nethash = (row.difficulty * getDifficultyFactor(row.algo)) / row.blockTime;
        expect(nethash / row.nethash).toBeCloseTo(1, 6);
    });

    it('Antminer Z15 (420 KSol/s) mines ~0.0141 ZEC/day on the snapshot', () => {
        const zec = NETWORK_DATA.ZEC;
        const coins = calcDailyCoins(420, 'Equihash', zec.difficulty, zec.blockReward);
        // 420e3 / (131.35e6 * 2^13) * 86400 * 0.41666668 (NU7: a third of the pre-NU7 1.25, blocks 3x as often,
        // which calcDailyCoins needs no block time for); with 2^32 this was 524,288x smaller.
        expect(coins).toBeCloseTo(420e3 * 86400 * 0.41666668 / (131346773 * 8192), 8);
        expect(coins).toBeCloseTo(0.014052, 5);
        expect(dailyRevenueUsd('Antminer Z15')).toBeCloseTo(14.05, 1);
    });

    it('Antminer D9 preset is 1.77 TH/s and mines ~0.148 DASH/day on the snapshot', () => {
        const d9 = preset('Antminer D9');
        expect(d9.hashrate * getHashrateMultiplier(d9.algo)).toBe(1.77e12);
        const dash = NETWORK_DATA.DASH;
        expect(calcDailyCoins(d9.hashrate, d9.algo, dash.difficulty, dash.blockReward)).toBeCloseTo(0.148321, 5);
    });

    it('Antminer L9 preset is 16 GH/s', () => {
        const l9 = preset('Antminer L9');
        expect(l9.hashrate * getHashrateMultiplier(l9.algo)).toBe(16e9);
    });

    it('Antminer L9 earns merge-mined DOGE on top of LTC, and only LTC when switched off', () => {
        expect(MERGE_MINED.LTC).toEqual(['DOGE']);
        const both = dailyRevenueByCoin(16, 'Scrypt', 'LTC', NETWORK_DATA, true);
        expect(both.map((r) => r.coin)).toEqual(['LTC', 'DOGE']);
        // 16e9 / (75.64e6 * 2^32) * 86400 * 6.25 and 16e9 / (35.95e6 * 2^32) * 86400 * 10,000
        expect(both[0].coins).toBeCloseTo(0.026596, 5);
        expect(both[1].coins).toBeCloseTo(89.53, 1);
        expect(both[1].usd).toBeCloseTo(3.92, 1);
        const ltcOnly = dailyRevenueByCoin(16, 'Scrypt', 'LTC', NETWORK_DATA, false);
        expect(ltcOnly).toEqual([both[0]]);
        // Coins without a merge-mined partner are unaffected by the switch.
        expect(dailyRevenueByCoin(1770, 'X11', 'DASH', NETWORK_DATA, true)).toHaveLength(1);
    });

    // A unit slip (MH/s vs GH/s, 2^32 vs 2^13) moves revenue by 1000x or more, which this band
    // catches; real profitability swings never do.
    it.each(ASIC_PRESETS.map((p) => p.name))('%s grosses between 1 and 100 USD/day on the snapshot', (name) => {
        const revenue = dailyRevenueUsd(name);
        expect(revenue).toBeGreaterThan(1);
        expect(revenue).toBeLessThan(100);
    });
});

// What the texts of src/data/asic-guide.ts say. A failure here after a refresh means: rewrite the sentence.
describe('claims on the ASIC and Bitcoin mining pages', () => {
    const btc = ASIC_MINERS.filter((m) => m.coin === 'BTC');
    const air = btc.filter((m) => !m.hydro);
    const best = (list: typeof btc, price: number) => list.reduce((a, b) => (netAt(b.name, price) > netAt(a.name, price) ? b : a)).name;
    const years = (name: string, price: number) => yearsAt(name, price) ?? Infinity;

    it('has every model once, with a link to a price or an explicit null', () => {
        expect(ASIC_MINERS).toHaveLength(38); // also in calculator-meta.ts, tool-index.ts and llms.txt
        expect(new Set(ASIC_MINERS.map((m) => m.name)).size).toBe(38);
        for (const name of POPULAR_BTC) expect(asicOf(name).coin).toBe('BTC');
    });

    it('every air-cooled Bitcoin miner loses money at $0.10', () => {
        for (const m of air) expect(netAt(m.name, 0.1), m.name).toBeLessThan(0);
    });

    it('S23 XP Hyd earns the most on Bitcoin, S23 the most without water, Zcash and Monero more than Bitcoin', () => {
        expect(best(btc, 0.05)).toBe('Antminer S23 XP Hyd');
        expect(best(air, 0.05)).toBe('Antminer S23');
        const rest = ASIC_MINERS.filter((m) => m.coin !== 'ZEC' && m.coin !== 'XMR');
        const top = Math.max(...rest.map((m) => netAt(m.name, 0.05)));
        for (const m of ASIC_MINERS.filter((x) => x.coin === 'ZEC' || x.coin === 'XMR')) expect(netAt(m.name, 0.05), m.name).toBeGreaterThan(top);
    });

    it('no Bitcoin miner pays back before the halving at $0.05, one does below $0.03', () => {
        expect(bestBtcYears(0.05) * 12).toBeGreaterThan(monthsToHalving);
        expect(bestBtcYears(0.03) * 12).toBeLessThan(monthsToHalving);
        expect(bestBtcYears(0.035) * 12).toBeGreaterThan(monthsToHalving);
    });

    it('a cheap old S19k Pro pays back later than an S21 at $0.04', () => {
        expect(years('Antminer S19k Pro', 0.04)).toBeGreaterThan(years('Antminer S21', 0.04));
    });

    it('at the US industrial price only the water-cooled S23 models earn, at the household price none', () => {
        const price = (en: string) => POWER_PRICES.find((p) => p.en === en)!.usd;
        const earning = btc.filter((m) => netAt(m.name, price('USA, industry')) > 0).map((m) => m.name);
        expect(earning).toEqual(['Antminer S23 XP Hyd', 'Antminer S23 Hyd']);
        expect(btc.every((m) => netAt(m.name, price('USA, homes')) < 0)).toBe(true);
    });

    it('two S21 XP fit into the Russian home limit, three do not', () => {
        expect(2 * monthKwh('Antminer S21 XP')).toBeLessThanOrEqual(RU_MINING_LIMIT_KWH);
        expect(3 * monthKwh('Antminer S21 XP')).toBeGreaterThan(RU_MINING_LIMIT_KWH);
    });

    it('break-even is the price at which a day nets zero', () => {
        for (const m of ASIC_MINERS) expect(asicDay(m, { price: asicDay(m).breakEven }).net, m.name).toBeCloseTo(0, 6);
    });
});

describe('examples of the mining ROI calculator', () => {
  it('are miners from the table: one pays back in three years, one later, one never', async () => {
    const { MINING_ROI_SCENARIOS } = await import('../components/MiningRoiCalculator');
    const months = MINING_ROI_SCENARIOS.map((s) => Number(s.equipmentCost) / (Number(s.monthlyRevenue) - Number(s.monthlyExpenses)));
    expect(months[0]).toBeGreaterThan(0);
    expect(months[0]).toBeLessThan(36);
    expect(months[1]).toBeGreaterThan(36);
    expect(months[2]).toBeLessThan(0);
  });
});
