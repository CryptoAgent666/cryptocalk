import { useMemo, useState } from 'react';
import { getUiString } from '../i18n/ui-strings';
import {
    Globe,
    Coins,
    Calendar,
    RotateCcw,
    Info,
    Plus,
    Trash2,
    TrendingUp,
    TrendingDown,
    ChevronDown,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtPctValue, fmtPreset } from '../i18n/format';
import { allocateLots, computeTax, type LotMethod, type TaxRules } from '../utils/crypto-tax';

interface TaxBracket {
    label: string;
    shortTermRate: number;
    longTermRate: number;
}

interface CountryConfig {
    name: string;
    currency: string;
    shortTermLabel: string;
    longTermLabel: string;
    longTermThreshold: string;
    brackets: TaxBracket[];
    /** Band preselected when the country is chosen; the first one if absent. */
    defaultBracket?: number;
    /** Reliefs and special models, applied by computeTax() in utils/crypto-tax.ts. */
    rules?: Pick<TaxRules, 'longOutside' | 'relief' | 'surcharge' | 'deemed' | 'upper'>;
    /** Wording of the relief toggle, e.g. "£3,000 yearly allowance". */
    reliefLabel?: string;
    /** Published figures for 2027, offered as a second tax year. */
    next?: Partial<Pick<CountryConfig, 'brackets' | 'rules' | 'reliefLabel' | 'notes'>>;
    notes: string;
}

export const COUNTRIES: Record<string, CountryConfig> = {
    us: {
        name: 'United States',
        currency: 'USD',
        shortTermLabel: 'Short-term (1 year or less)',
        longTermLabel: 'Long-term (over 1 year)',
        longTermThreshold: '1 year',
        // Single filer, IRS Rev. Proc. 2025-32 (2026) and 2026-35 (2027), read 2026-12-27. The
        // $256,226-$640,600 band is split where the long-term rate moves from 15% to 20%.
        brackets: [
            { label: '$0 – $12,400', shortTermRate: 10, longTermRate: 0 },
            { label: '$12,401 – $50,400', shortTermRate: 12, longTermRate: 0 },
            { label: '$50,401 – $105,700', shortTermRate: 22, longTermRate: 15 },
            { label: '$105,701 – $201,775', shortTermRate: 24, longTermRate: 15 },
            { label: '$201,776 – $256,225', shortTermRate: 32, longTermRate: 15 },
            { label: '$256,226 – $545,500', shortTermRate: 35, longTermRate: 15 },
            { label: '$545,501 – $640,600', shortTermRate: 35, longTermRate: 20 },
            { label: '$640,601+', shortTermRate: 37, longTermRate: 20 },
        ],
        defaultBracket: 2,
        notes: 'US taxes crypto as property. Gains on coins held a year or less are taxed as ordinary income. The 0% long-term rate ends at $49,450 of taxable income and the 20% rate starts above $545,500. A 3.8% net investment income tax may apply to high earners. Single-filer brackets for the 2026 tax year.',
        next: {
            brackets: [
                { label: '$0 – $12,800', shortTermRate: 10, longTermRate: 0 },
                { label: '$12,801 – $52,025', shortTermRate: 12, longTermRate: 0 },
                { label: '$52,026 – $109,125', shortTermRate: 22, longTermRate: 15 },
                { label: '$109,126 – $208,325', shortTermRate: 24, longTermRate: 15 },
                { label: '$208,326 – $264,550', shortTermRate: 32, longTermRate: 15 },
                { label: '$264,551 – $563,200', shortTermRate: 35, longTermRate: 15 },
                { label: '$563,201 – $661,375', shortTermRate: 35, longTermRate: 20 },
                { label: '$661,376+', shortTermRate: 37, longTermRate: 20 },
            ],
            notes: 'US taxes crypto as property. Gains on coins held a year or less are taxed as ordinary income. The 0% long-term rate ends at $51,050 of taxable income and the 20% rate starts above $563,200. A 3.8% net investment income tax may apply to high earners. Single-filer brackets for the 2027 tax year.',
        },
    },
    uk: {
        name: 'United Kingdom',
        currency: 'GBP',
        shortTermLabel: 'Any holding period',
        longTermLabel: 'Any holding period',
        longTermThreshold: 'N/A (no holding period benefit)',
        brackets: [
            { label: '£0 – £37,700', shortTermRate: 18, longTermRate: 18 },
            { label: '£37,701 – £125,140', shortTermRate: 24, longTermRate: 24 },
            { label: '£125,141+', shortTermRate: 24, longTermRate: 24 },
        ],
        defaultBracket: 1,
        rules: { relief: { kind: 'deduct', amount: 3000 } },
        reliefLabel: '£3,000 yearly allowance',
        notes: 'UK: the first £3,000 of gains in the tax year is free (2026/27, and the same is set for 2027/28). Above it, 18% within the basic-rate band and 24% beyond, however long you held. HMRC pools all your purchases of a coin at their average cost, with special rules for coins bought the same day or within 30 days after the sale. The government plans that from 6 April 2027 many crypto loans and liquidity pool deposits will no longer count as a sale.',
    },
    de: {
        name: 'Germany',
        currency: 'EUR',
        shortTermLabel: 'Held 1 year or less',
        longTermLabel: 'Held over 1 year',
        longTermThreshold: '1 year',
        brackets: [
            { label: '€0 – €12,348 (exempt)', shortTermRate: 0, longTermRate: 0 },
            { label: '€12,349 – €69,878', shortTermRate: 25, longTermRate: 0 },
            { label: '€69,879 – €277,825', shortTermRate: 42, longTermRate: 0 },
            { label: '€277,826+', shortTermRate: 45, longTermRate: 0 },
        ],
        defaultBracket: 1,
        rules: { longOutside: true, relief: { kind: 'cliff', amount: 1000 } },
        reliefLabel: '€1,000 yearly limit',
        notes: 'Germany: crypto held over 1 year is TAX FREE. Short-term gains are free if they total less than €1,000 in the year; from €1,000 the whole gain is taxed, not just the excess. Rates here are typical marginal rates for 2026 and leave out the solidarity surcharge and church tax. Two changes are planned but not law (as of 2 Jan 2027). A higher basic allowance of €12,564 for 2027 is still before parliament. A Finance Ministry draft would tax crypto bought from 1 Jan 2027 at 25% plus the solidarity surcharge however long it is held and keep the one-year rule for coins bought earlier. The cabinet has not adopted it; until a law passes, the one-year rule applies to all purchases.',
    },
    au: {
        name: 'Australia',
        currency: 'AUD',
        shortTermLabel: 'Short-term (< 12 months)',
        longTermLabel: 'Long-term (≥ 12 months, 50% discount)',
        longTermThreshold: '12 months',
        brackets: [
            { label: 'A$0 – A$18,200 (tax-free)', shortTermRate: 0, longTermRate: 0 },
            { label: 'A$18,201 – A$45,000', shortTermRate: 15, longTermRate: 7.5 },
            { label: 'A$45,001 – A$135,000', shortTermRate: 30, longTermRate: 15 },
            { label: 'A$135,001 – A$190,000', shortTermRate: 37, longTermRate: 18.5 },
            { label: 'A$190,001+', shortTermRate: 45, longTermRate: 22.5 },
        ],
        defaultBracket: 2,
        notes: 'Australia: only half of the gain is taxed if you held the coin for at least 12 months. The A$18,201–A$45,000 rate is 15% since 1 July 2026 and falls to 14% on 1 July 2027. On that day a new law also replaces the 50% discount: only growth above inflation will be taxed, at 30% or more. Growth up to 1 July 2027 keeps the discount, even if you sell later, so note what your coins are worth on that date.',
    },
    ca: {
        name: 'Canada',
        currency: 'CAD',
        shortTermLabel: 'Any holding period',
        longTermLabel: 'Any holding period',
        longTermThreshold: 'N/A (no holding period benefit)',
        // 2026 federal brackets (CRA "Tax rates and income brackets — current year", read 2026-10-13;
        // cross-checked on taxtips.ca) x 50% inclusion. The lowest federal rate fell 15% -> 14% on
        // 1 Jul 2025 (14.5% blended for 2025), so the first band is 7%, not 7.5%. Federal only —
        // provincial tax is not modelled. Until 2026-10-13 these were a mix of 2022/2024 thresholds.
        brackets: [
            { label: 'C$0 – C$58,523', shortTermRate: 7, longTermRate: 7 },
            { label: 'C$58,524 – C$117,045', shortTermRate: 10.25, longTermRate: 10.25 },
            { label: 'C$117,046 – C$181,440', shortTermRate: 13, longTermRate: 13 },
            { label: 'C$181,441 – C$258,482', shortTermRate: 14.5, longTermRate: 14.5 },
            { label: 'C$258,483+', shortTermRate: 16.5, longTermRate: 16.5 },
        ],
        defaultBracket: 1,
        // 2027: CRA T4127, 124th edition (indexation 2.6%), read 2027-01-02.
        next: {
            brackets: [
                { label: 'C$0 – C$60,044', shortTermRate: 7, longTermRate: 7 },
                { label: 'C$60,045 – C$120,088', shortTermRate: 10.25, longTermRate: 10.25 },
                { label: 'C$120,089 – C$186,157', shortTermRate: 13, longTermRate: 13 },
                { label: 'C$186,158 – C$265,203', shortTermRate: 14.5, longTermRate: 14.5 },
                { label: 'C$265,204+', shortTermRate: 16.5, longTermRate: 16.5 },
            ],
            notes: 'Canada: half of every capital gain is taxed, however long you held (a planned rise to two thirds was cancelled in 2025). These are federal rates for 2027; provincial tax comes on top.',
        },
        notes: 'Canada: half of every capital gain is taxed, however long you held (a planned rise to two thirds was cancelled in 2025). These are federal rates for 2026; provincial tax comes on top.',
    },
    in: {
        name: 'India',
        currency: 'INR',
        shortTermLabel: 'Flat rate',
        longTermLabel: 'Flat rate',
        longTermThreshold: 'N/A (flat rate)',
        brackets: [
            { label: 'All gains', shortTermRate: 30, longTermRate: 30 },
        ],
        rules: { surcharge: 1.04 },
        notes: 'India: flat 30% tax on all crypto gains + 4% cess = 31.2% effective, the rate used here. No deduction allowed except cost of acquisition. 1% TDS on transfers above ₹10,000.',
    },
    jp: {
        name: 'Japan',
        currency: 'JPY',
        shortTermLabel: 'Miscellaneous income',
        longTermLabel: 'Miscellaneous income',
        longTermThreshold: 'N/A (no holding period benefit)',
        brackets: [
            { label: '¥0 – ¥1,950,000', shortTermRate: 15, longTermRate: 15 },
            { label: '¥1,950,001 – ¥3,300,000', shortTermRate: 20, longTermRate: 20 },
            { label: '¥3,300,001 – ¥6,950,000', shortTermRate: 30, longTermRate: 30 },
            { label: '¥6,950,001 – ¥9,000,000', shortTermRate: 33, longTermRate: 33 },
            { label: '¥9,000,001 – ¥18,000,000', shortTermRate: 43, longTermRate: 43 },
            { label: '¥18,000,001 – ¥40,000,000', shortTermRate: 50, longTermRate: 50 },
            { label: '¥40,000,001+', shortTermRate: 55, longTermRate: 55 },
        ],
        defaultBracket: 1,
        notes: 'Japan classifies crypto as miscellaneous income (雑所得). Rates include 10% local inhabitant tax. A salaried employee (one employer, salary ≤¥20M, year-end adjustment completed) need not file an income tax return if TOTAL non-salary income is ¥200,000 or less — this waives the filing requirement, not the tax, and local inhabitant tax (住民税) must still be declared with your municipality. A flat 20% rate for coins sold through registered Japanese dealers has been passed and is expected to apply from 2028; nothing changes for 2027.',
    },
    br: {
        name: 'Brazil',
        currency: 'BRL',
        shortTermLabel: 'Progressive rate',
        longTermLabel: 'Progressive rate',
        longTermThreshold: 'N/A (progressive)',
        brackets: [
            { label: 'Up to R$5M', shortTermRate: 15, longTermRate: 15 },
            { label: 'R$5M – R$10M', shortTermRate: 17.5, longTermRate: 17.5 },
            { label: 'R$10M – R$30M', shortTermRate: 20, longTermRate: 20 },
            { label: 'Above R$30M', shortTermRate: 22.5, longTermRate: 22.5 },
        ],
        rules: { relief: { kind: 'proceeds', amount: 35000 } },
        reliefLabel: 'R$35,000 monthly sales limit',
        notes: 'Brazil: progressive 15%–22.5% on crypto gains (the 17.5% flat from MP 1303 was rejected by Congress in Oct 2025). No tax in a month when your total sales are R$35,000 or less. Losses carry forward 5 quarters.',
    },
    fr: {
        name: 'France',
        currency: 'EUR',
        shortTermLabel: 'Flat tax (PFU)',
        longTermLabel: 'Flat tax (PFU)',
        longTermThreshold: 'N/A (flat rate)',
        brackets: [
            { label: 'All gains', shortTermRate: 31.4, longTermRate: 31.4 },
        ],
        rules: { relief: { kind: 'proceeds', amount: 305 } },
        reliefLabel: '€305 yearly sales limit',
        notes: 'France: 31.4% flat tax (PFU, raised from 30% effective 2026). Crypto-to-crypto swaps are NOT taxable. No tax if your total crypto sales in the year are €305 or less.',
    },
    es_country: {
        name: 'Spain',
        currency: 'EUR',
        shortTermLabel: 'Savings tax',
        longTermLabel: 'Savings tax',
        longTermThreshold: 'N/A (no holding period benefit)',
        brackets: [
            { label: '€0 – €6,000', shortTermRate: 19, longTermRate: 19 },
            { label: '€6,001 – €50,000', shortTermRate: 21, longTermRate: 21 },
            { label: '€50,001 – €200,000', shortTermRate: 23, longTermRate: 23 },
            { label: '€200,001 – €300,000', shortTermRate: 27, longTermRate: 27 },
            { label: '€300,001+', shortTermRate: 30, longTermRate: 30 },
        ],
        defaultBracket: 1,
        notes: 'Spain: progressive savings tax. No holding period benefit. FIFO required. Losses carry forward 4 years.',
    },
    kr: {
        name: 'South Korea',
        currency: 'KRW',
        shortTermLabel: 'Flat rate (from 2029)',
        longTermLabel: 'Flat rate (from 2029)',
        longTermThreshold: 'N/A (flat rate)',
        brackets: [
            { label: 'All gains above ₩2.5M', shortTermRate: 22, longTermRate: 22 },
        ],
        rules: { relief: { kind: 'deduct', amount: 2500000 } },
        reliefLabel: '₩2.5M yearly deduction',
        notes: 'South Korea: no tax on crypto gains yet. On 2 December 2026 parliament passed a fourth delay and moved the start from 1 January 2027 to 1 January 2029. From then the rate is 22% (incl. local tax) on gains above a ₩2.5M yearly deduction. The figure here shows what the tax would be under those rules.',
    },
    pt_country: {
        name: 'Portugal',
        currency: 'EUR',
        shortTermLabel: 'Held < 365 days (28%)',
        longTermLabel: 'Held ≥ 365 days (0%)',
        longTermThreshold: '365 days',
        brackets: [
            { label: 'All gains', shortTermRate: 28, longTermRate: 0 },
        ],
        rules: { longOutside: true },
        notes: 'Portugal: crypto held over 365 days is TAX FREE. Short-term gains taxed at 28%. Crypto-to-crypto swaps are not taxable.',
    },
    it: {
        name: 'Italy',
        currency: 'EUR',
        shortTermLabel: 'Flat rate',
        longTermLabel: 'Flat rate',
        longTermThreshold: 'N/A (flat rate)',
        brackets: [
            { label: 'All gains', shortTermRate: 33, longTermRate: 33 },
        ],
        notes: 'Italy: flat 33% on all crypto gains (raised from 26% in 2026, and the 2027 budget keeps it). Stablecoins pegged to the euro that qualify as e-money stay at 26%. No annual exemption since 2025.',
    },
    ch: {
        name: 'Switzerland',
        currency: 'CHF',
        shortTermLabel: 'Private investor',
        longTermLabel: 'Private investor',
        longTermThreshold: 'N/A (no capital gains tax)',
        brackets: [
            { label: 'All gains', shortTermRate: 0, longTermRate: 0 },
        ],
        notes: 'Switzerland: 0% capital gains tax for private investors. Annual wealth tax of ~0.15–1% applies. Professional traders taxed as income.',
    },
    at: {
        name: 'Austria',
        currency: 'EUR',
        shortTermLabel: 'Flat rate',
        longTermLabel: 'Flat rate',
        longTermThreshold: 'N/A (flat rate)',
        brackets: [
            { label: 'All gains', shortTermRate: 27.5, longTermRate: 27.5 },
        ],
        notes: 'Austria: flat 27.5% on crypto gains. Crypto-to-crypto swaps are NOT taxed. Legacy assets (pre-March 2021) may be exempt.',
    },
    pl: {
        name: 'Poland',
        currency: 'PLN',
        shortTermLabel: 'Flat rate',
        longTermLabel: 'Flat rate',
        longTermThreshold: 'N/A (flat rate)',
        brackets: [
            { label: 'All gains', shortTermRate: 19, longTermRate: 19 },
        ],
        notes: 'Poland: flat 19% on crypto-to-fiat gains. Crypto-to-crypto swaps are tax-neutral. Acquisition costs are deductible.',
    },
    nl: {
        name: 'Netherlands',
        currency: 'EUR',
        shortTermLabel: 'Deemed return',
        longTermLabel: 'Deemed return',
        longTermThreshold: 'N/A (wealth-based)',
        brackets: [
            { label: 'Above €59,357 threshold', shortTermRate: 2.16, longTermRate: 2.16 },
        ],
        // Belastingdienst, "Berekening box 3-inkomen" 2026 and 2027, read 2026-12-27.
        rules: { deemed: { allowance: 59357, returnPct: 6, taxPct: 36 } },
        reliefLabel: '€59,357 tax-free wealth',
        notes: 'Netherlands: box 3 taxes your holding, not your sale. The tax office assumes a 6.00% return on the value above €59,357 per person (total savings and investments on 1 January) and taxes it at 36%, about 2.16% of that value. If your real return for the year was lower, you can have that taxed instead, with no tax-free amount. This estimate uses the lower of the two and treats the sale value as your 1 January holding and the gain as this year\'s return. From 2029 a new law taxes the real return instead, including the growth of coins you have not sold.',
        next: {
            brackets: [
                { label: 'Above €60,280 threshold', shortTermRate: 2.2968, longTermRate: 2.2968 },
            ],
            rules: { deemed: { allowance: 60280, returnPct: 6.38, taxPct: 36 } },
            reliefLabel: '€60,280 tax-free wealth',
            notes: 'Netherlands: box 3 taxes your holding, not your sale. For 2027 the tax office assumes a 6.38% return on the value above €60,280 per person (total savings and investments on 1 January) and taxes it at 36%, about 2.30% of that value. If your real return for the year was lower, you can have that taxed instead, with no tax-free amount. This estimate uses the lower of the two and treats the sale value as your 1 January holding and the gain as this year\'s return. From 2029 a new law taxes the real return instead, including the growth of coins you have not sold.',
        },
    },
    ru: {
        name: 'Russia',
        currency: 'RUB',
        shortTermLabel: 'Any holding period',
        longTermLabel: 'Any holding period',
        longTermThreshold: 'N/A (no holding period benefit)',
        // Federal Tax Service (nalog.gov.ru/mining) and Tax Code art. 210(6)(13), 224(1.1), read 2027-01-02: 13%, and 15% on
        // what exceeds ₽2.4M. Law 421-FZ of 2026-12-28: no loss carry-forward; brokers withhold from 2028.
        brackets: [
            { label: 'All gains', shortTermRate: 13, longTermRate: 13 },
        ],
        rules: { upper: { from: 2_400_000, rate: 15 } },
        notes: 'Russia (tax residents): 13% on crypto profit up to ₽2.4M a year and 15% on the part above. Dividends, securities and bank interest count towards the same limit, your salary does not. Swapping one coin for another is taxed like a sale. Keep proof of what you paid: without it the whole sale amount is taxed. Losses reduce only the profits of the same year. File form 3-NDFL yourself by 30 April. From 1 January 2028 Russian brokers and exchange services will withhold the tax.',
    },
    kz: {
        name: 'Kazakhstan',
        currency: 'KZT',
        shortTermLabel: 'Any holding period',
        longTermLabel: 'Any holding period',
        longTermThreshold: 'N/A (no holding period benefit)',
        // Tax Code of 2025 (K2500000214): art. 389 (gain on digital assets), rates 10% and 15% above 8,500 MCI.
        // MCI 4,325 ₸ in 2026 and 4,693 ₸ in 2027 (gov.kz, State Revenue Committee). Read 2027-01-02.
        brackets: [
            { label: 'Yearly income up to ₸36,762,500', shortTermRate: 10, longTermRate: 10 },
            { label: 'The part above ₸36,762,500', shortTermRate: 15, longTermRate: 15 },
        ],
        next: {
            brackets: [
                { label: 'Yearly income up to ₸39,890,500', shortTermRate: 10, longTermRate: 10 },
                { label: 'The part above ₸39,890,500', shortTermRate: 15, longTermRate: 15 },
            ],
            notes: 'Kazakhstan: 10% on the gain while your taxable income for the year is within 8,500 monthly calculation indices (₸39,890,500 in 2027) and 15% on the part above. The gain is the sale price minus the documented purchase price; without documents the cost counts as zero. An exemption for trades on licensed Kazakh platforms has been proposed but is not law.',
        },
        notes: 'Kazakhstan: 10% on the gain while your taxable income for the year is within 8,500 monthly calculation indices (₸36,762,500 in 2026) and 15% on the part above. The gain is the sale price minus the documented purchase price; without documents the cost counts as zero. An exemption for trades on licensed Kazakh platforms has been proposed but is not law.',
    },
};

/** Visitors of the Russian pages start with Russia; Russia and Kazakhstan lead their list. */
const homeCountry = (lang: string) => (lang === 'ru' ? 'ru' : 'us');
const countryOrder = (lang: string) => {
    const all = Object.keys(COUNTRIES);
    return lang === 'ru' ? ['ru', 'kz', ...all.filter((c) => c !== 'ru' && c !== 'kz')] : all;
};

const METHODS: { id: LotMethod; label: string; description: string }[] = [
    { id: 'fifo', label: 'FIFO', description: 'First In, First Out — sell your oldest coins first' },
    { id: 'lifo', label: 'LIFO', description: 'Last In, First Out — sell your newest coins first' },
    { id: 'hifo', label: 'HIFO', description: 'Highest In, First Out — sell coins with the highest cost basis first (best for tax minimization)' },
    { id: 'avg', label: 'AVG', description: 'Average cost — all purchases pooled at one average price, as the UK and Canada require' },
];

const MAX_PURCHASES = 6;
/** The UK (section 104 pool) and Canada (adjusted cost base) price a sale at the average cost. */
const defaultMethod = (country: string): LotMethod => (country === 'uk' || country === 'ca' ? 'avg' : 'fifo');

const BUY_PRICE_PILLS = [10000, 30000, 60000, 100000];
const SELL_PRICE_PILLS = [30000, 50000, 90000, 120000];
/** Lifts the price buttons to the level of one bitcoin in currencies with small units. */
const PRICE_SCALE: Record<string, number> = { INR: 100, JPY: 100, RUB: 100, KZT: 500, KRW: 1000 };
const QUANTITY_PILLS = ['0.1', '0.5', '1', '2'];
const TAX_SCENARIOS = [
    {
        label: 'US Short-Term',
        country: 'us',
        buyPrice: '30000',
        sellPrice: '50000',
        quantity: '1',
        holdingPeriod: 'short' as const,
        bracketIndex: 2,
    },
    {
        label: 'DE 1Y+ Exempt',
        country: 'de',
        buyPrice: '30000',
        sellPrice: '50000',
        quantity: '1',
        holdingPeriod: 'long' as const,
        bracketIndex: 1,
    },
    {
        label: 'PT 365D Free',
        country: 'pt_country',
        buyPrice: '30000',
        sellPrice: '50000',
        quantity: '1',
        holdingPeriod: 'long' as const,
        bracketIndex: 0,
    },
    {
        label: 'CH 0% Tax',
        country: 'ch',
        buyPrice: '30000',
        sellPrice: '50000',
        quantity: '1',
        holdingPeriod: 'short' as const,
        bracketIndex: 0,
    },
    {
        label: 'JP High Rate',
        country: 'jp',
        buyPrice: '4500000',
        sellPrice: '9500000',
        quantity: '1',
        holdingPeriod: 'short' as const,
        bracketIndex: 4,
    },
] as const;
type Scenario = (typeof TAX_SCENARIOS)[number] | (typeof TAX_SCENARIOS_RU)[number];
/** The Russian page: the same number of buttons, because shared links refer to buttons by position. */
const TAX_SCENARIOS_RU = [
    { label: 'Russia 13%', country: 'ru', buyPrice: '3000000', sellPrice: '5000000', quantity: '1', holdingPeriod: 'short', bracketIndex: 0 },
    { label: 'Kazakhstan 10%', country: 'kz', buyPrice: '15000000', sellPrice: '25000000', quantity: '1', holdingPeriod: 'short', bracketIndex: 0 },
] as const;
const scenarios = (lang: string): Scenario[] =>
    lang === 'ru' ? [...TAX_SCENARIOS_RU, ...TAX_SCENARIOS.filter((x) => x.country !== 'pt_country' && x.country !== 'ch')] : [...TAX_SCENARIOS];

interface Purchase {
    price: string;
    qty: string;
    long: boolean;
}

function TaxCalculator({ lang = 'en' }: { lang?: string }) {
    const [example] = scenarios(lang);   // the page opens with it; Reset empties the prices
    const [country, setCountry] = useState<string>(example.country);
    const [taxYear, setTaxYear] = useState<'2026' | '2027'>('2026');
    const [buyPrice, setBuyPrice] = useState<string>(example.buyPrice);
    const [sellPrice, setSellPrice] = useState<string>(example.sellPrice);
    const [quantity, setQuantity] = useState<string>(example.quantity);
    const [holdingPeriod, setHoldingPeriod] = useState<'short' | 'long'>(example.holdingPeriod);
    const [bracketIndex, setBracketIndex] = useState<number>(example.bracketIndex);
    const [reliefAvailable, setReliefAvailable] = useState(true);
    // With one purchase its quantity is the quantity sold. Further purchases turn the form into a list
    // of lots, oldest first; only then does the accounting method change anything.
    const [firstQty, setFirstQty] = useState('1');
    const [extra, setExtra] = useState<Purchase[]>([]);
    const [method, setMethod] = useState<LotMethod>('fifo');
    const multi = extra.length > 0;

    const chooseCountry = (next: string) => {
        setCountry(next);
        setBracketIndex(COUNTRIES[next].defaultBracket ?? 0);
        setMethod(defaultMethod(next));
        setReliefAvailable(true);
        if (!COUNTRIES[next].next) setTaxYear('2026');
    };
    const applyScenario = (scenario: Scenario) => {
        chooseCountry(scenario.country);
        setTaxYear('2026');
        setBuyPrice(scenario.buyPrice);
        setSellPrice(scenario.sellPrice);
        setQuantity(scenario.quantity);
        setHoldingPeriod(scenario.holdingPeriod);
        setBracketIndex(scenario.bracketIndex);
        setExtra([]);
    };
    const isScenarioActive = (scenario: Scenario) => (
        !multi
        && country === scenario.country
        && taxYear === '2026'
        && buyPrice === scenario.buyPrice
        && sellPrice === scenario.sellPrice
        && quantity === scenario.quantity
        && holdingPeriod === scenario.holdingPeriod
        && bracketIndex === scenario.bracketIndex
    );

    const base = COUNTRIES[country];
    const config: CountryConfig = taxYear === '2027' && base.next ? { ...base, ...base.next } : base;
    const bracket = config.brackets[Math.min(bracketIndex, config.brackets.length - 1)];
    const holdingMatters = config.brackets.some((b) => b.shortTermRate !== b.longTermRate);

    const priceScale = (list: number[]) => list.map((v) => String(v * (PRICE_SCALE[config.currency] ?? 1)));

    const addPurchase = () => {
        if (!multi) setFirstQty(quantity);
        setExtra((prev) => [...prev, { price: '', qty: '1', long: false }]);
    };
    const updatePurchase = (index: number, patch: Partial<Purchase>) =>
        setExtra((prev) => prev.map((p, i) => (i === index ? { ...p, ...patch } : p)));

    const results = useMemo(() => {
        const sell = parseFloat(sellPrice);
        const qty = parseFloat(quantity);
        const rows: Purchase[] = [
            { price: buyPrice, qty: multi ? firstQty : quantity, long: holdingPeriod === 'long' },
            ...extra,
        ];
        const lots = rows
            .map((p) => ({ price: parseFloat(p.price), qty: parseFloat(p.qty), long: p.long }))
            .filter((l) => !isNaN(l.price) && l.qty > 0);
        if (isNaN(sell) || isNaN(qty) || qty <= 0 || lots.length === 0) return null;

        const evaluate = (m: LotMethod, hold?: 'short' | 'long') => {
            const alloc = allocateLots(hold ? lots.map((l) => ({ ...l, long: hold === 'long' })) : lots, qty, m);
            const proceeds = sell * alloc.soldQty;
            const outcome = computeTax({
                shortGain: sell * alloc.shortQty - alloc.shortCost,
                longGain: sell * alloc.longQty - alloc.longCost,
                proceeds,
                reliefAvailable,
            }, { shortRate: bracket.shortTermRate, longRate: bracket.longTermRate, ...config.rules });
            const cost = alloc.shortCost + alloc.longCost;
            return { ...alloc, ...outcome, proceeds, cost, gain: proceeds - cost };
        };
        return {
            main: evaluate(method),
            byMethod: multi ? METHODS.map((m) => ({ id: m.id, label: m.label, ...evaluate(m.id) })) : [],
            ifShort: evaluate(method, 'short').tax,
            ifLong: evaluate(method, 'long').tax,
            shortOfLots: multi && lots.reduce((sum, l) => sum + l.qty, 0) < qty,
        };
    }, [buyPrice, sellPrice, quantity, firstQty, extra, multi, holdingPeriod, method, reliefAvailable, bracket, config]);

    const result = results?.main ?? null;
    // Rate on the taxable amount, with any cess; two figures when the sale mixes holding periods.
    const surcharge = config.rules?.surcharge ?? 1;
    const rateText = (() => {
        const pct = (n: number) => `${fmtPctValue(Math.round(n * surcharge * 100) / 100, lang)}%`;
        if (!result) return '';
        if (result.basis === 'actual') return pct(config.rules?.deemed?.taxPct ?? 0);
        const upper = config.rules?.upper;
        if (upper && result.taxable > upper.from) return `${pct(bracket.shortTermRate)} / ${pct(upper.rate)}`;
        if (!holdingMatters || result.longQty === 0) return pct(bracket.shortTermRate);
        if (result.shortQty === 0) return pct(bracket.longTermRate);
        return `${pct(bracket.shortTermRate)} / ${pct(bracket.longTermRate)}`;
    })();
    const effectiveRate = result && result.gain > 0 ? (result.tax / result.gain) * 100 : 0;

    const reset = () => {
        chooseCountry(homeCountry(lang));
        setTaxYear('2026');
        setBuyPrice('');
        setSellPrice('');
        setQuantity('1');
        setFirstQty('1');
        setExtra([]);
        setHoldingPeriod('short');
    };

    const formatCurrency = (n: number) => {
        const symbols: Record<string, string> = {
            USD: '$', GBP: '£', EUR: '€', AUD: 'A$', CAD: 'C$', INR: '₹',
            JPY: '¥', BRL: 'R$', KRW: '₩', CHF: 'CHF ',
        };
        const after: Record<string, string> = { PLN: 'zł', RUB: '₽', KZT: '₸' };
        // cents matter in small sums only; "2 000 000,00 ₽" does not fit a phone
        const digits = Math.abs(n) >= 1e6 || ['JPY', 'KRW', 'KZT'].includes(config.currency) ? 0 : 2;
        const text = Math.abs(n).toLocaleString(loc(lang), { minimumFractionDigits: digits, maximumFractionDigits: digits });
        return after[config.currency] ? `${text}\u00a0${after[config.currency]}` : `${symbols[config.currency] || '$'}${text}`;
    };

    /** "€6,001 – €50,000" → "€6 001 – €50 000" on the Russian page. */
    const bandLabel = (label: string) => {
        const text = getUiString(lang, label);
        return lang === 'ru' ? text.replace(/(\d),(?=\d{3})/g, '$1\u00a0') : text;
    };

    const isGain = result ? result.gain >= 0 : true;

    const holdingToggle = (isLong: boolean, onChange: (long: boolean) => void) => (
        <div className="holding-pills">
            <button type="button" className={`holding-pill ${!isLong ? 'active' : ''}`} aria-pressed={!isLong} onClick={() => onChange(false)}>
                {getUiString(lang, config.shortTermLabel)}
            </button>
            <button type="button" className={`holding-pill ${isLong ? 'active' : ''}`} aria-pressed={isLong} onClick={() => onChange(true)}>
                {getUiString(lang, config.longTermLabel)}
            </button>
        </div>
    );
    const numberField = (id: string, value: string, onChange: (v: string) => void, label?: string) => (
        <div className="input-with-unit">
            <input
                type="number" inputMode="decimal"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder=""
                id={id}
                aria-label={label}
                step="any"
                min="0"
                onFocus={(e) => e.target.select()} />
        </div>
    );

    return (
        <div className="tax-wrapper">
            <div className="tax-grid">
                {/* Left: Inputs */}
                <div className="tax-input-panel">
                    <div className="input-group">
                        <label className="input-label">{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {scenarios(lang).map((scenario) => (
                                <button
                                    key={scenario.label}
                                    className={`pill-btn ${isScenarioActive(scenario) ? 'active' : ''}`} aria-pressed={isScenarioActive(scenario)}
                                    onClick={() => applyScenario(scenario)}
                                >
                                    {getUiString(lang, scenario.label)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Country Selector */}
                    <div className="input-group">
                        <label className="input-label" htmlFor="tax-country">
                            <Globe size={14} />
                            {getUiString(lang, 'COUNTRY')}
                        </label>
                        <div className="select-wrap">
                            <select
                                value={country}
                                onChange={(e) => chooseCountry(e.target.value)}
                                className="select-input"
                                id="tax-country"
                            >
                                {countryOrder(lang).map((key) => (
                                    <option key={key} value={key}>{getUiString(lang, COUNTRIES[key].name)}</option>
                                ))}
                            </select>
                            <ChevronDown size={14} className="select-icon" />
                        </div>
                    </div>

                    {/* Tax year: only where next year's figures are published and differ */}
                    {base.next && (
                        <div className="input-group">
                            <label className="input-label">
                                <Calendar size={14} />
                                {getUiString(lang, 'TAX YEAR')}
                            </label>
                            <div className="pills-row">
                                {(['2026', '2027'] as const).map((y) => (
                                    <button key={y} type="button" className={`pill-btn ${taxYear === y ? 'active' : ''}`} aria-pressed={taxYear === y} onClick={() => setTaxYear(y)}>
                                        {y}
                                    </button>
                                ))}
                            </div>
                            <span className="input-hint">{getUiString(lang, 'The year you sold in, not the year you file the return.')}</span>
                        </div>
                    )}

                    {/* Income Bracket: nothing to choose under a flat rate */}
                    {config.brackets.length > 1 && (
                    <div className="input-group">
                        <label className="input-label" htmlFor="tax-bracket">
                            <Coins size={14} />
                            {getUiString(lang, 'INCOME BRACKET')}
                        </label>
                        <div className="select-wrap">
                            <select
                                value={Math.min(bracketIndex, config.brackets.length - 1)}
                                onChange={(e) => {
                                    setBracketIndex(parseInt(e.target.value));
                                }}
                                className="select-input"
                                id="tax-bracket"
                            >
                                {config.brackets.map((b, i) => (
                                    <option key={i} value={i}>{bandLabel(b.label)}</option>
                                ))}
                            </select>
                            <ChevronDown size={14} className="select-icon" />
                        </div>
                    </div>

                    )}

                    {/* Holding Period */}
                    {holdingMatters && !multi && (
                        <div className="input-group">
                            <label className="input-label">
                                <Calendar size={14} />
                                {getUiString(lang, 'HOLDING PERIOD')}
                            </label>
                            {holdingToggle(holdingPeriod === 'long', (long) => setHoldingPeriod(long ? 'long' : 'short'))}
                        </div>
                    )}

                    {/* Yearly allowance, where the country has one */}
                    {config.reliefLabel && (
                        <div className="input-group">
                            <label className="input-label">{getUiString(lang, config.reliefLabel)}</label>
                            <div className="pills-row">
                                <button type="button" className={`pill-btn ${reliefAvailable ? 'active' : ''}`} aria-pressed={reliefAvailable} onClick={() => setReliefAvailable(true)}>
                                    {getUiString(lang, 'Still available')}
                                </button>
                                <button type="button" className={`pill-btn ${!reliefAvailable ? 'active' : ''}`} aria-pressed={!reliefAvailable} onClick={() => setReliefAvailable(false)}>
                                    {getUiString(lang, 'Already used up')}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Buy price, or the list of purchases */}
                    {!multi ? (
                        <div className="input-group">
                            <label className="input-label" htmlFor="tax-buy-price">
                                <Coins size={14} />
                                {getUiString(lang, 'BUY PRICE (per coin)')}
                            </label>
                            <div className="pills-row">
                                {priceScale(BUY_PRICE_PILLS).map((price) => (
                                    <button
                                        key={price}
                                        className={`pill-btn ${buyPrice === price ? 'active' : ''}`} aria-pressed={buyPrice === price}
                                        onClick={() => setBuyPrice(price)}
                                    >
                                        {Number(price).toLocaleString(loc(lang))}
                                    </button>
                                ))}
                            </div>
                            {numberField('tax-buy-price', buyPrice, setBuyPrice)}
                        </div>
                    ) : (
                        <div className="input-group">
                            <span className="input-label">
                                <Coins size={14} />
                                {getUiString(lang, 'PURCHASES (oldest first)')}
                            </span>
                            {[{ price: buyPrice, qty: firstQty, long: holdingPeriod === 'long' }, ...extra].map((p, i) => {
                                const update = (patch: Partial<Purchase>) => {
                                    if (i > 0) { updatePurchase(i - 1, patch); return; }
                                    if (patch.price !== undefined) setBuyPrice(patch.price);
                                    if (patch.qty !== undefined) setFirstQty(patch.qty);
                                    if (patch.long !== undefined) setHoldingPeriod(patch.long ? 'long' : 'short');
                                };
                                return (
                                    <div key={i} data-share-row style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '10px', marginBottom: '8px' }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: i > 0 ? '1fr 1fr 44px' : '1fr 1fr', gap: '8px', alignItems: 'end' }}>
                                            <label style={{ fontSize: '0.75rem', flexDirection: 'column', alignItems: 'stretch' }}>
                                                {getUiString(lang, 'Price per coin')}
                                                {numberField(`tax-lot-price-${i}`, p.price, (v) => update({ price: v }))}
                                            </label>
                                            <label style={{ fontSize: '0.75rem', flexDirection: 'column', alignItems: 'stretch' }}>
                                                {getUiString(lang, 'Coins bought')}
                                                {numberField(`tax-lot-qty-${i}`, p.qty, (v) => update({ qty: v }))}
                                            </label>
                                            {i > 0 && (
                                                <button
                                                    data-share-remove
                                                    type="button"
                                                    aria-label={getUiString(lang, 'Remove purchase')}
                                                    onClick={() => setExtra((prev) => prev.filter((_, k) => k !== i - 1))}
                                                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-accent-red)', minWidth: '44px', minHeight: '44px' }}
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            )}
                                        </div>
                                        {holdingMatters && <div style={{ marginTop: '8px' }}>{holdingToggle(p.long, (long) => update({ long }))}</div>}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                    {extra.length < MAX_PURCHASES - 1 && (
                        <button data-share-add type="button" className="reset-btn" onClick={addPurchase}>
                            <Plus size={14} />
                            {getUiString(lang, multi ? 'Add another purchase' : 'Bought in several parts? Add a purchase')}
                        </button>
                    )}

                    {/* Sell Price */}
                    <div className="input-group">
                        <label className="input-label" htmlFor="tax-sell-price">
                            <Coins size={14} />
                            {getUiString(lang, 'SELL PRICE (per coin)')}
                        </label>
                        <div className="pills-row">
                            {priceScale(SELL_PRICE_PILLS).map((price) => (
                                <button
                                    key={price}
                                    className={`pill-btn ${sellPrice === price ? 'active' : ''}`} aria-pressed={sellPrice === price}
                                    onClick={() => setSellPrice(price)}
                                >
                                    {Number(price).toLocaleString(loc(lang))}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-unit">
                            <input
                                type="number" inputMode="decimal"
                                value={sellPrice}
                                onChange={(e) => setSellPrice(e.target.value)}
                                placeholder=""
                                id="tax-sell-price"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Quantity */}
                    <div className="input-group">
                        <label className="input-label" htmlFor="tax-quantity">
                            {getUiString(lang, multi ? 'QUANTITY SOLD' : 'QUANTITY')}
                        </label>
                        <div className="pills-row">
                            {QUANTITY_PILLS.map((qty) => (
                                <button
                                    key={qty}
                                    className={`pill-btn ${quantity === qty ? 'active' : ''}`} aria-pressed={quantity === qty}
                                    onClick={() => setQuantity(qty)}
                                >
                                    {fmtPreset(qty, lang)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-unit">
                            <input
                                type="number" inputMode="decimal"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                placeholder=""
                                id="tax-quantity"
                                step="any"
                                min="0.000001"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Method: with a single purchase every method gives the same answer */}
                    {multi && (
                        <div className="input-group">
                            <label className="input-label">{getUiString(lang, 'ACCOUNTING METHOD')}</label>
                            <div className="method-pills" style={{ flexWrap: 'wrap' }}>
                                {METHODS.map(m => (
                                    <button
                                        key={m.id}
                                        className={`method-pill ${method === m.id ? 'active' : ''}`} aria-pressed={method === m.id}
                                        onClick={() => setMethod(m.id)}
                                    >
                                        {m.label}
                                    </button>
                                ))}
                            </div>
                            <p className="method-desc">
                                {getUiString(lang, METHODS.find(m => m.id === method)?.description ?? '')}
                            </p>
                            {country === 'us' && (
                                <p className="method-desc">
                                    {getUiString(lang, 'US: choose the coins by the time of the sale and keep a record, otherwise the IRS applies FIFO within each wallet or account. Average cost is not available for ordinary coins.')}
                                </p>
                            )}
                        </div>
                    )}

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} />
                        {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Use price and quantity presets for a quick tax estimate.')}
                    </span>
                </div>

                {/* Right: Results */}
                <div className="tax-results-panel">
                    {result ? (
                        <>
                            {/* Hero */}
                            <div className={`tax-hero ${isGain ? 'gain' : 'loss'}`}>
                                <span className="tax-hero-label">
                                    {isGain ? getUiString(lang, 'Capital Gain') : getUiString(lang, 'Capital Loss')}
                                </span>
                                <span className="tax-hero-value">
                                    {isGain ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                                    {isGain ? '' : '−'}{formatCurrency(result.gain)}
                                </span>
                            </div>

                            {/* Tax Owed */}
                            <div className="tax-owed-card">
                                <div className="tax-owed-row">
                                    <span className="tax-owed-label">{getUiString(lang, 'Estimated Tax')}</span>
                                    <span className="tax-owed-value">
                                        {result.tax > 0 ? formatCurrency(result.tax) : getUiString(lang, 'No tax owed')}
                                    </span>
                                </div>
                                <div className="tax-owed-row">
                                    <span className="tax-owed-label">{getUiString(lang, 'Applicable Rate')}</span>
                                    <span className="tax-owed-value">{rateText}</span>
                                </div>
                                <div className="tax-owed-row">
                                    <span className="tax-owed-label">{getUiString(lang, 'Effective Rate')}</span>
                                    <span className="tax-owed-value">{effectiveRate.toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</span>
                                </div>
                            </div>

                            {/* Breakdown */}
                            <div className="tax-breakdown">
                                <div className="breakdown-row">
                                    <span className="breakdown-label">{getUiString(lang, 'Country')}</span>
                                    <span className="breakdown-value">{getUiString(lang, config.name)}</span>
                                </div>
                                <div className="breakdown-row">
                                    <span className="breakdown-label">{getUiString(lang, 'Income Bracket')}</span>
                                    <span className="breakdown-value">{bandLabel(bracket.label)}</span>
                                </div>
                                {holdingMatters && !multi && (
                                    <div className="breakdown-row">
                                        <span className="breakdown-label">{getUiString(lang, 'Holding Period')}</span>
                                        <span className="breakdown-value">{getUiString(lang, holdingPeriod === 'long' ? config.longTermLabel : config.shortTermLabel)}</span>
                                    </div>
                                )}
                                {multi && (
                                    <div className="breakdown-row">
                                        <span className="breakdown-label">{getUiString(lang, 'Method')}</span>
                                        <span className="breakdown-value">{method.toUpperCase()}</span>
                                    </div>
                                )}
                                <div className="breakdown-row">
                                    <span className="breakdown-label">{getUiString(lang, 'Total Cost Basis')}</span>
                                    <span className="breakdown-value">{formatCurrency(result.cost)}</span>
                                </div>
                                <div className="breakdown-row">
                                    <span className="breakdown-label">{getUiString(lang, 'Total Proceeds')}</span>
                                    <span className="breakdown-value">{formatCurrency(result.proceeds)}</span>
                                </div>
                                {result.reliefUsed > 0 && (
                                    <div className="breakdown-row">
                                        <span className="breakdown-label">{getUiString(lang, 'Tax-free part of the gain')}</span>
                                        <span className="breakdown-value">{formatCurrency(result.reliefUsed)}</span>
                                    </div>
                                )}
                                {config.rules?.deemed && (
                                    <div className="breakdown-row">
                                        <span className="breakdown-label">{getUiString(lang, result.basis === 'actual' ? 'Taxed on your real return' : 'Taxed on the deemed return')}</span>
                                        <span className="breakdown-value">{formatCurrency(result.taxable)}</span>
                                    </div>
                                )}
                                <div className="breakdown-row">
                                    <span className="breakdown-label">{getUiString(lang, 'After-Tax Proceeds')}</span>
                                    <span className={`breakdown-value ${isGain ? 'text-profit' : 'text-loss'}`}>
                                        {formatCurrency(result.proceeds - result.tax)}
                                    </span>
                                </div>
                            </div>

                            {results?.shortOfLots && (
                                <div className="tax-notes">
                                    <Info size={14} />
                                    <p>{getUiString(lang, 'You entered fewer coins bought than sold. Only the coins you listed are counted.')}</p>
                                </div>
                            )}

                            {/* The same sale under every method */}
                            {results && results.byMethod.length > 0 && (
                                <div className="tax-breakdown">
                                    <h2 className="comparison-title">{getUiString(lang, 'Tax by Accounting Method')}</h2>
                                    {results.byMethod.map((m) => (
                                        <div key={m.id} className="breakdown-row">
                                            <span className="breakdown-label">
                                                {m.label} · {getUiString(lang, m.gain >= 0 ? 'gain' : 'loss')} {formatCurrency(m.gain)}
                                            </span>
                                            <span className="breakdown-value">{formatCurrency(m.tax)}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Short vs Long Comparison */}
                            {results && holdingMatters && !multi && result.gain > 0 && results.ifShort > results.ifLong && (
                                <div className="tax-comparison">
                                    <h2 className="comparison-title">{getUiString(lang, 'Short-Term vs Long-Term')}</h2>
                                    <div className="comparison-grid">
                                        <div className={`comparison-card ${holdingPeriod === 'short' ? 'current' : ''}`}>
                                            <span className="comparison-label">{getUiString(lang, 'Short-Term')}</span>
                                            <span className="comparison-value">{fmtPctValue(bracket.shortTermRate, lang)}%</span>
                                            <span className="comparison-tax">{formatCurrency(results.ifShort)}</span>
                                        </div>
                                        <div className={`comparison-card ${holdingPeriod === 'long' ? 'current' : ''}`}>
                                            <span className="comparison-label">{getUiString(lang, 'Long-Term')}</span>
                                            <span className="comparison-value">{fmtPctValue(bracket.longTermRate, lang)}%</span>
                                            <span className="comparison-tax">{formatCurrency(results.ifLong)}</span>
                                        </div>
                                    </div>
                                    <p className="comparison-saving">
                                        💡 {getUiString(lang, 'Holding longer could save you')}{' '}
                                        <strong>{formatCurrency(results.ifShort - results.ifLong)}</strong>
                                    </p>
                                </div>
                            )}

                            {/* Country Notes */}
                            <div className="tax-notes">
                                <Info size={14} />
                                <p>{getUiString(lang, config.notes)}</p>
                            </div>

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'This is an estimate only, not tax advice. Tax laws vary and change frequently. Consult a qualified tax professional for your specific situation.')}
                            </p>
                        </>
                    ) : (
                        <div className="tax-empty">
                            <Globe size={40} strokeWidth={1} />
                            <h2>{getUiString(lang, 'Estimate Your Crypto Taxes')}</h2>
                            <p>{getUiString(lang, 'Select your country, enter your trade details, and see your estimated capital gains tax instantly.')}</p>
                            <div className="tax-features">
                                <span>🌍 {getUiString(lang, '{n} countries').replace('{n}', String(Object.keys(COUNTRIES).length))}</span>
                                <span>📊 FIFO / LIFO / HIFO</span>
                                <span>📅 {getUiString(lang, 'Short / Long-term')}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(TaxCalculator);
