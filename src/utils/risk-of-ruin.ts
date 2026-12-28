/**
 * Chance that a strategy with a fixed bet (always the same amount: `risk` percent of the starting balance) ever falls by
 * `drawdown` percent of that balance.
 *
 * A trade wins `rr` units with probability p or loses one unit. If x is the root of p·x^(rr+1) − x + (1 − p) = 0 between
 * 0 and 1, then x^(balance in units) is a fair game, so the chance of ever losing N units is x^N. For rr = 1 the root is
 * the textbook (1 − p)/p; for other ratios that shortcut is wrong (at 45% wins, 1.8 : 1 and 15 units it gave 0.3%
 * instead of 1.5%).
 */
export function ruinRoot(p: number, rr: number): number {
  const q = 1 - p;
  if (p * rr - q <= 0) return 1; // no edge: ruin is certain in the long run
  const f = (x: number) => p * Math.pow(x, rr + 1) - x + q;
  // f(0) = q > 0; f has one root in (0, 1) and is negative between it and 1. Bisection on that bracket.
  let lo = 0;
  let hi = Math.pow(1 / (p * (rr + 1)), 1 / rr); // the minimum of f, where f < 0
  for (let i = 0; i < 200 && hi - lo > 1e-15; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) > 0) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

export function riskOfRuin(p: number, rr: number, riskPct: number, drawdownPct: number): number {
  return Math.pow(ruinRoot(p, rr), drawdownPct / riskPct);
}
