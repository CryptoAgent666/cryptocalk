import { describe, expect, it } from 'vitest';
import { allocateLots, computeTax, type Lot, type TaxRules } from '../utils/crypto-tax';
import { COUNTRIES } from '../components/TaxCalculator';
import { INHERITANCE_COUNTRIES } from '../components/InheritanceTaxCalculator';
import { blackScholes } from '../utils/black-scholes';

/** 1 coin at 20,000 (held long), then 1 at 60,000 and 1 at 40,000 (both recent). */
const LOTS: Lot[] = [
    { price: 20_000, qty: 1, long: true },
    { price: 60_000, qty: 1, long: false },
    { price: 40_000, qty: 1, long: false },
];

const cost = (m: Parameters<typeof allocateLots>[2], qty = 1) => {
    const a = allocateLots(LOTS, qty, m);
    return a.shortCost + a.longCost;
};

describe('allocateLots', () => {
    it('picks the purchase each method names', () => {
        expect(cost('fifo')).toBe(20_000);
        expect(cost('lifo')).toBe(40_000);
        expect(cost('hifo')).toBe(60_000);
        expect(cost('avg')).toBeCloseTo(40_000, 6);
    });

    it('spills into the next lot and splits by holding period', () => {
        const a = allocateLots(LOTS, 1.5, 'fifo');
        expect(a).toMatchObject({ longQty: 1, longCost: 20_000, shortQty: 0.5, shortCost: 30_000, soldQty: 1.5 });
    });

    it('gives the same cost under every method when everything is sold', () => {
        for (const m of ['fifo', 'lifo', 'hifo', 'avg'] as const) expect(cost(m, 3)).toBeCloseTo(120_000, 6);
    });

    it('never matches more coins than were bought', () => {
        expect(allocateLots(LOTS, 10, 'fifo').soldQty).toBe(3);
        expect(allocateLots([], 1, 'avg').soldQty).toBe(0);
    });

    it('leaves the caller\'s lots in place', () => {
        const before = JSON.stringify(LOTS);
        allocateLots(LOTS, 2, 'lifo');
        allocateLots(LOTS, 2, 'hifo');
        expect(JSON.stringify(LOTS)).toBe(before);
    });
});

const run = (rules: TaxRules, shortGain: number, longGain = 0, proceeds = 100_000, reliefAvailable = true) =>
    computeTax({ shortGain, longGain, proceeds, reliefAvailable }, rules);
const rulesOf = (code: string, band: number, extra?: object): TaxRules => {
    const c = COUNTRIES[code];
    return { shortRate: c.brackets[band].shortTermRate, longRate: c.brackets[band].longTermRate, ...c.rules, ...extra };
};

describe('computeTax with the published country rules', () => {
    it('UK: the first £3,000 is free, the rest taxed', () => {
        const rate = COUNTRIES.uk.brackets[0].shortTermRate / 100;
        expect(run(rulesOf('uk', 0), 10_000).tax).toBeCloseTo(7_000 * rate, 6);
        expect(run(rulesOf('uk', 0), 10_000, 0, 100_000, false).tax).toBeCloseTo(10_000 * rate, 6);
        expect(run(rulesOf('uk', 0), 2_500).tax).toBe(0);
    });

    it('Germany: €999.99 is free, €1,000 is taxed in full, a year-old coin is outside the tax', () => {
        const rate = COUNTRIES.de.brackets[0].shortTermRate / 100;
        expect(run(rulesOf('de', 0), 999.99).tax).toBe(0);
        expect(run(rulesOf('de', 0), 1_000).tax).toBeCloseTo(1_000 * rate, 6);
        expect(run(rulesOf('de', 0), 0, 50_000).tax).toBe(0);
        // A loss on a long-held coin does not reduce a taxable short-term gain.
        expect(run(rulesOf('de', 0), 5_000, -5_000).tax).toBeCloseTo(5_000 * rate, 6);
    });

    it('France and Brazil: the limit is on what you sold for, and it is inclusive', () => {
        expect(run(rulesOf('fr', 0), 300, 0, 305).tax).toBe(0);
        expect(run(rulesOf('fr', 0), 300, 0, 305.01).tax).toBeCloseTo(300 * 0.314, 6);
        expect(run(rulesOf('br', 0), 20_000, 0, 35_000).tax).toBe(0);
        expect(run(rulesOf('br', 0), 20_000, 0, 35_001).tax).toBeCloseTo(20_000 * 0.15, 6);
    });

    it('India: 30% plus the 4% cess', () => {
        expect(run(rulesOf('in', 0), 100_000).tax).toBeCloseTo(31_200, 6);
    });

    it('Korea: 22% above the ₩2.5M deduction', () => {
        expect(run(rulesOf('kr', 0), 10_000_000).tax).toBeCloseTo(7_500_000 * 0.22, 4);
    });

    it('Netherlands: the lower of the deemed and the real return is taxed at 36%', () => {
        // (100,000 − 59,357) × 6% × 36%
        const deemed = run(rulesOf('nl', 0), 50_000);
        expect(deemed.basis).toBe('deemed');
        expect(deemed.tax).toBeCloseTo(877.89, 2);
        const actual = run(rulesOf('nl', 0), 1_000);
        expect(actual.basis).toBe('actual');
        expect(actual.tax).toBeCloseTo(360, 6);
        expect(run(rulesOf('nl', 0), -5_000).tax).toBe(0);
        // 2027: (100,000 − 60,280) × 6.38% × 36%
        expect(run(rulesOf('nl', 0, COUNTRIES.nl.next!.rules), 50_000).tax).toBeCloseTo(912.29, 2);
    });

    it('Russia: 13% up to ₽2.4M, 15% on the part above', () => {
        expect(run(rulesOf('ru', 0), 300_000).tax).toBeCloseTo(39_000, 6);
        expect(run(rulesOf('ru', 0), 2_400_000).tax).toBeCloseTo(312_000, 6);
        // The tax service's own example: 2.7M = 312,000 + 15% of 300,000.
        expect(run(rulesOf('ru', 0), 2_700_000).tax).toBeCloseTo(357_000, 6);
        expect(run(rulesOf('ru', 0), 0).tax).toBe(0);
    });

    it('Kazakhstan: the 15% band starts above 8,500 monthly calculation indices', () => {
        const limit = (b: { label: string }[]) => Number(b[0].label.replace(/\D/g, ''));
        expect(limit(COUNTRIES.kz.brackets)).toBe(8_500 * 4_325);
        expect(limit(COUNTRIES.kz.next!.brackets!)).toBe(8_500 * 4_693);
        expect(run(rulesOf('kz', 0), 1_000_000).tax).toBeCloseTo(100_000, 6);
    });

    it('Canada: half of the federal rate in both years', () => {
        for (const bands of [COUNTRIES.ca.brackets, COUNTRIES.ca.next!.brackets!]) {
            expect(bands.map((b) => b.shortTermRate * 2)).toEqual([14, 20.5, 26, 29, 33]);
        }
    });

    it('US: a short-term loss offsets a long-term gain', () => {
        const r = rulesOf('us', 2);
        expect(run(r, -4_000, 10_000).tax).toBeCloseTo(6_000 * (r.longRate / 100), 6);
        expect(run(r, -4_000, 1_000).tax).toBe(0);
    });

    it('never returns a negative tax', () => {
        for (const code of Object.keys(COUNTRIES)) {
            for (let b = 0; b < COUNTRIES[code].brackets.length; b++) {
                expect(run(rulesOf(code, b), -10_000, -10_000).tax).toBe(0);
            }
        }
    });

    it('publishes the 2027 bands only where they are official, in the same shape', () => {
        const withNext = Object.keys(COUNTRIES).filter((c) => COUNTRIES[c].next);
        expect(withNext.sort()).toEqual(['ca', 'kz', 'nl', 'us']);
        for (const c of withNext) expect(COUNTRIES[c].next!.brackets).toHaveLength(COUNTRIES[c].brackets.length);
    });
});

describe('inheritance rules', () => {
    const taxOn = (code: string, value: number, rel: string, year: '2026' | '2027' = '2026', heirs = 1) => {
        const c = INHERITANCE_COUNTRIES[code];
        const taxable = Math.max(0, value - c.exemption(rel, heirs, year));
        return c.computeTax ? c.computeTax(taxable, rel, heirs) : taxable * (c.rate(taxable, rel, heirs) / 100);
    };

    it('US: $15M in 2026, $15.48M in 2027, nothing between spouses', () => {
        expect(taxOn('us', 20_000_000, 'child')).toBe(2_000_000);
        expect(taxOn('us', 20_000_000, 'child', '2027')).toBeCloseTo(1_808_000, 6);
        expect(taxOn('us', 100_000_000, 'spouse')).toBe(0);
    });

    it('UK: 40% above £325,000, spouse exempt', () => {
        expect(taxOn('uk', 500_000, 'child')).toBe(70_000);
        expect(taxOn('uk', 5_000_000, 'spouse')).toBe(0);
    });

    it('Japan: matches the tax agency\'s worked example (¥100M, three heirs)', () => {
        expect(taxOn('jp', 100_000_000, 'child', '2026', 3)).toBeCloseTo(6_300_000, 2);
    });

    it('resets the cost basis only where the law does', () => {
        const stepUp = Object.keys(INHERITANCE_COUNTRIES).filter((c) => INHERITANCE_COUNTRIES[c].stepUp);
        expect(stepUp.sort()).toEqual(['uk', 'us']);
    });
});

describe('blackScholes', () => {
    it('prices a 30-day at-the-money option at 60% volatility near 6.85% of spot', () => {
        const call = blackScholes(100, 100, 30, 60, true);
        const put = blackScholes(100, 100, 30, 60, false);
        expect(call.price).toBeCloseTo(6.854, 2);
        // With a zero rate and strike = spot, put-call parity makes the two prices equal.
        expect(put.price).toBeCloseTo(call.price, 4);
        expect(call.delta - put.delta).toBeCloseTo(1, 4);
    });
});
