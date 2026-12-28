/** Exit levels and break-even prices for a single trade. */

/**
 * How far each auto take-profit sits from the entry, as a multiple of the requested reward-to-risk ratio.
 * Weighted by the share of the position closed at each level, the multiples average to exactly 1,
 * so splitting the exit does not change the ratio the trader asked for.
 */
export const TP_LEVEL_MULTIPLES: Record<number, readonly number[]> = {
  1: [1],
  2: [0.5, 1.5], // 50% / 50%
  3: [0.6, 1.2, 1.7], // 50% / 30% / 20%
};

/** True when the stop is on the losing side of the entry and every target on the winning side. */
export function levelsMakeSense(entry: number, stop: number, targets: number[], isShort: boolean): boolean {
  const side = isShort ? -1 : 1;
  return (entry - stop) * side > 0 && targets.every((t) => (t - entry) * side > 0);
}

/**
 * Exit price at which the trade returns exactly what it cost. Each fee is a percentage of its own order:
 * the entry fee of the entry value, the exit fee of the exit value.
 */
export function breakEvenPrice(entry: number, entryFeePct: number, exitFeePct: number, isShort: boolean): number {
  const e = entryFeePct / 100;
  const x = exitFeePct / 100;
  return isShort ? (entry * (1 - e)) / (1 + x) : x < 1 ? (entry * (1 + e)) / (1 - x) : Infinity;
}
