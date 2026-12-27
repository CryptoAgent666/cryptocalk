/**
 * A Uniswap V3 position in the range [pa, pb], priced in token1 (USD). Formulas: Uniswap V3 whitepaper, section 6.
 */
export interface Range { p: number; pa: number; pb: number }

/** Value of one unit of liquidity at price s. Below the range it is all token0, above it all token1. */
export function unitValue(s: number, pa: number, pb: number): number {
  const a = Math.sqrt(pa);
  const b = Math.sqrt(pb);
  if (s <= pa) return pa > 0 ? s * (1 / a - 1 / b) : 0;
  if (s >= pb) return b - a;
  return 2 * Math.sqrt(s) - s / b - a;
}

/** How many times more liquidity a dollar gives in this range than over the whole price curve. */
export function rangeEfficiency({ p, pa, pb }: Range): number {
  return (2 * Math.sqrt(p)) / unitValue(p, pa, pb);
}

/** Loss against holding the tokens you put in, as a fraction (0 or negative), if the price ends at s. */
export function impermanentLoss({ p, pa, pb }: Range, s: number): number {
  const inside = Math.min(Math.max(p, pa), pb);
  const token0 = 1 / Math.sqrt(inside) - 1 / Math.sqrt(pb);
  const token1 = Math.sqrt(inside) - Math.sqrt(pa);
  const hold = token0 * s + token1;
  return hold > 0 ? Math.min(0, unitValue(s, pa, pb) / hold - 1) : 0;
}

/** Normal distribution function, Abramowitz & Stegun 26.2.17 (error below 1e-7). */
function normal(x: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const tail = (Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI))
    * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x >= 0 ? 1 - tail : tail;
}

const STEPS = 400;

/**
 * What to expect if the price wanders without a trend at the given yearly volatility: the share of time spent inside the
 * range, and the average loss against holding on the last day (a fraction of the deposit, 0 or positive).
 *
 * Until 2026-12-28 the share of time was "range width ÷ 50%", whatever the term and the asset: 0.4% for a USDC/USDT
 * range that is almost never left.
 */
export function rangeForecast({ p, pa, pb }: Range, volatilityPct: number, days: number): { timeInRange: number; expectedLoss: number } {
  const sigma = volatilityPct / 100;
  const years = days / 365;
  if (sigma <= 0) return { timeInRange: p >= pa && p <= pb ? 1 : 0, expectedLoss: 0 };

  let time = 0;
  for (let i = 0; i < STEPS; i += 1) {
    const u = (i + 0.5) / STEPS; // t = years × u², so the steps are finest at the start
    const sd = sigma * Math.sqrt(years) * u;
    const upper = normal((Math.log(pb / p) + (sd * sd) / 2) / sd);
    const lower = pa > 0 ? normal((Math.log(pa / p) + (sd * sd) / 2) / sd) : 0;
    time += ((upper - lower) * 2 * u) / STEPS;
  }

  const sd = sigma * Math.sqrt(years);
  let value = 0;
  let weights = 0;
  for (let i = 0; i < STEPS; i += 1) {
    const z = -8 + (16 * (i + 0.5)) / STEPS;
    const w = Math.exp((-z * z) / 2);
    value += w * unitValue(p * Math.exp(sd * z - (sd * sd) / 2), pa, pb);
    weights += w;
  }
  const kept = value / weights / unitValue(p, pa, pb);
  return { timeInRange: Math.min(1, Math.max(0, time)), expectedLoss: Math.min(1, Math.max(0, 1 - kept)) };
}
