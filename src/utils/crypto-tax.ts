/**
 * Pure maths behind the crypto tax calculator (src/components/TaxCalculator.tsx).
 *
 * Two steps: allocateLots() works out which purchases a sale uses up under an accounting method,
 * computeTax() applies a country's reliefs and rates to the resulting gain. Rates, bands and reliefs
 * stay in the component's COUNTRIES config next to their ledger entries; nothing here is a constant.
 */

export type LotMethod = 'fifo' | 'lifo' | 'hifo' | 'avg';

/** One purchase. Lots are passed oldest first. `long` = held past the country's holding threshold. */
export interface Lot {
    price: number;
    qty: number;
    long: boolean;
}

export interface Allocation {
    /** Cost of the coins sold, split by how long they were held. */
    shortCost: number;
    longCost: number;
    shortQty: number;
    longQty: number;
    /** Coins actually matched to a purchase; less than asked when the lots run out. */
    soldQty: number;
}

export function allocateLots(lots: Lot[], sellQty: number, method: LotMethod): Allocation {
    const valid = lots.filter((l) => l.qty > 0 && l.price >= 0);
    const held = valid.reduce((s, l) => s + l.qty, 0);
    const soldQty = Math.min(Math.max(0, sellQty), held);
    const out: Allocation = { shortCost: 0, longCost: 0, shortQty: 0, longQty: 0, soldQty };
    if (soldQty <= 0) return out;

    const take = (long: boolean, qty: number, price: number) => {
        if (long) { out.longQty += qty; out.longCost += qty * price; }
        else { out.shortQty += qty; out.shortCost += qty * price; }
    };

    if (method === 'avg') {
        // One pool: every coin costs the average, and the sale draws on each purchase in proportion.
        const avg = valid.reduce((s, l) => s + l.qty * l.price, 0) / held;
        for (const l of valid) take(l.long, (l.qty / held) * soldQty, avg);
        return out;
    }

    const order = [...valid];
    if (method === 'lifo') order.reverse();
    if (method === 'hifo') order.sort((a, b) => b.price - a.price);
    let left = soldQty;
    for (const l of order) {
        if (left <= 0) break;
        const qty = Math.min(l.qty, left);
        take(l.long, qty, l.price);
        left -= qty;
    }
    return out;
}

export type Relief =
    /** Amount taken off the year's gain before tax (UK annual exempt amount, Korea's basic deduction). */
    | { kind: 'deduct'; amount: number }
    /** All-or-nothing: short-term gains BELOW the amount are free, at or above it fully taxed (Germany). */
    | { kind: 'cliff'; amount: number }
    /** Free while sale PROCEEDS stay at or under the amount, whatever the gain (France, Brazil). */
    | { kind: 'proceeds'; amount: number };

export interface TaxRules {
    shortRate: number;
    longRate: number;
    /** Long-held coins are outside the tax altogether, so their losses do not offset either (DE, PT). */
    longOutside?: boolean;
    relief?: Relief;
    /** A higher rate on the part of the taxable amount above `from` (Russia: 15% above ₽2.4M). */
    upper?: { from: number; rate: number };
    /** Multiplies the tax itself, e.g. 1.04 for India's 4% cess. */
    surcharge?: number;
    /** Tax on a deemed return on the holding's value instead of the gain (Netherlands box 3). */
    deemed?: { allowance: number; returnPct: number; taxPct: number };
}

export interface TaxInput {
    shortGain: number;
    longGain: number;
    proceeds: number;
    /** False when the yearly allowance is already used up by other sales. */
    reliefAvailable: boolean;
}

export interface TaxOutcome {
    tax: number;
    /** What the rate is applied to. */
    taxable: number;
    /** Gain removed by the relief, 0 when it does not apply. */
    reliefUsed: number;
    /** Netherlands: which return the tax ended up on. */
    basis: 'gain' | 'deemed' | 'actual';
}

export function computeTax(input: TaxInput, rules: TaxRules): TaxOutcome {
    const { proceeds, reliefAvailable } = input;
    const surcharge = rules.surcharge ?? 1;

    if (rules.deemed) {
        const d = rules.deemed;
        const deemed = Math.max(0, proceeds - (reliefAvailable ? d.allowance : 0)) * (d.returnPct / 100);
        // The lower of the two is taxed; the actual return gets no allowance (Belastingdienst).
        const actual = Math.max(0, input.shortGain + input.longGain);
        const taxable = Math.min(deemed, actual);
        return { tax: taxable * (d.taxPct / 100), taxable, reliefUsed: 0, basis: actual < deemed ? 'actual' : 'deemed' };
    }

    let short = input.shortGain;
    let long = rules.longOutside ? 0 : input.longGain;
    // A loss on one side offsets a gain on the other.
    if (short < 0 && long > 0) { long = Math.max(0, long + short); short = 0; }
    else if (long < 0 && short > 0) { short = Math.max(0, short + long); long = 0; }
    short = Math.max(0, short);
    long = Math.max(0, long);

    let reliefUsed = 0;
    if (rules.relief && reliefAvailable) {
        const { kind, amount } = rules.relief;
        if (kind === 'deduct') {
            const offShort = Math.min(short, amount);
            const offLong = Math.min(long, amount - offShort);
            short -= offShort;
            long -= offLong;
            reliefUsed = offShort + offLong;
        } else if (kind === 'cliff' ? short > 0 && short < amount : proceeds <= amount) {
            reliefUsed = kind === 'cliff' ? short : short + long;
            short = 0;
            if (kind === 'proceeds') long = 0;
        }
    }

    const taxable = short + long;
    const u = rules.upper;
    const above = u ? Math.max(0, taxable - u.from) : 0;
    const base = taxable > 0 ? (short * rules.shortRate + long * rules.longRate) * (1 - above / taxable) : 0;
    const tax = ((base + above * (u?.rate ?? 0)) / 100) * surcharge;
    return { tax, taxable, reliefUsed, basis: 'gain' };
}
