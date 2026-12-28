/**
 * Parametric Value at Risk with normally distributed log returns and no drift. A linear normal loss (value · z · σ√t)
 * passes 100% of the portfolio at long horizons; in log returns the loss approaches 100% and never exceeds it.
 */
export const Z_SCORE = { '90': 1.2816, '95': 1.6449, '99': 2.3263 } as const;
export type Confidence = keyof typeof Z_SCORE;

/** Standard normal distribution function (Numerical Recipes erfc, relative error below 1.2e-7). */
export function normCdf(x: number): number {
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.5 * z);
  const erfc = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 +
    t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
  return x < 0 ? erfc / 2 : 1 - erfc / 2;
}

/** Fractions of the portfolio: the loss not exceeded with the given confidence, and the average loss beyond it. */
export function valueAtRisk(dailyVol: number, days: number, confidence: Confidence): { varPct: number; esPct: number } | null {
  if (!(dailyVol > 0) || !(days > 0)) return null;
  const z = Z_SCORE[confidence];
  const s = dailyVol * Math.sqrt(days);
  const varPct = 1 - Math.exp(-z * s);
  const tail = normCdf(-z);
  const kept = (Math.exp((s * s) / 2) * normCdf(-z - s)) / tail;
  // Beyond s ≈ 37 the product is Infinity · 0; by then nothing is left of the position.
  const esPct = Number.isFinite(kept) ? 1 - kept : 1;
  return { varPct, esPct: Math.min(1, Math.max(varPct, esPct)) };
}
