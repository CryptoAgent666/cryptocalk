// Standard normal CDF (Abramowitz & Stegun 7.1.26 approximation, error < 7.5e-8).
function normalCDF(x: number): number {
    const a1 = 0.254829592;
    const a2 = -0.284496736;
    const a3 = 1.421413741;
    const a4 = -1.453152027;
    const a5 = 1.061405429;
    const p = 0.3275911;
    const sign = x < 0 ? -1 : 1;
    const ax = Math.abs(x) / Math.sqrt(2);
    const t = 1.0 / (1.0 + p * ax);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
    return 0.5 * (1.0 + sign * y);
}

// Black-Scholes pricing with risk-free rate r=0 (close enough for short-dated crypto options).
// Returns { price, delta }.
export function blackScholes(spot: number, strike: number, daysToExpiry: number, ivPct: number, isCall: boolean): { price: number; delta: number } {
    if (spot <= 0 || strike <= 0 || daysToExpiry <= 0 || ivPct <= 0) {
        return { price: 0, delta: 0 };
    }
    const T = daysToExpiry / 365;
    const sigma = ivPct / 100;
    const sqrtT = Math.sqrt(T);
    const d1 = (Math.log(spot / strike) + (0.5 * sigma * sigma) * T) / (sigma * sqrtT);
    const d2 = d1 - sigma * sqrtT;
    if (isCall) {
        const price = spot * normalCDF(d1) - strike * normalCDF(d2);
        return { price, delta: normalCDF(d1) };
    } else {
        const price = strike * normalCDF(-d2) - spot * normalCDF(-d1);
        return { price, delta: normalCDF(d1) - 1 };
    }
}

/** Volatility (percent a year) at which Black-Scholes gives this call premium; null if no volatility does. */
export function impliedCallVol(spot: number, strike: number, daysToExpiry: number, premium: number): number | null {
    if (!(premium > Math.max(0, spot - strike)) || premium >= spot) return null;
    let lo = 0.1;
    let hi = 2000;
    for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (blackScholes(spot, strike, daysToExpiry, mid, true).price < premium) lo = mid;
        else hi = mid;
    }
    return hi > 1999 ? null : hi;
}

/** Chance (0-1) that the price ends above the strike, as the premium itself implies it: N(d2) at the implied volatility. */
export function chanceAboveStrike(spot: number, strike: number, daysToExpiry: number, premium: number): number | null {
    const iv = impliedCallVol(spot, strike, daysToExpiry, premium);
    if (iv === null) return null;
    const s = (iv / 100) * Math.sqrt(daysToExpiry / 365);
    return normalCDF(Math.log(spot / strike) / s - s / 2);
}
