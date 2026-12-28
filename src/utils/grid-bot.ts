/**
 * Grid bot arithmetic.
 *
 * The bot splits the range lower…upper into N intervals. In each interval it buys the same quantity q at the lower line
 * and sells it at the upper one. Intervals above the current price start with coins bought at that price; intervals
 * below it start with cash. So the money needed is q · Σ min(L_i, spot), which fixes q for a given investment.
 *
 * How often a cycle completes follows from the price itself: a random walk with volatility σ needs (δ/σS)² of a year
 * to move by one step δ, and half of those moves are sales. Before fees the expected result of the whole bot is then
 * exactly zero: what the cycles earn is what the exits from the range lose on average (see grid-bot.test.ts).
 */
export type GridType = 'arithmetic' | 'geometric';

export interface GridInput {
  lower: number;
  upper: number;
  grids: number;
  invest: number;
  /** Fee per trade as a fraction (0.001 = 0.1%). */
  fee: number;
  type: GridType;
  /** Yearly volatility as a fraction. 0 = no estimate of the pace. */
  vol: number;
  /** Current price. Omitted or 0 = middle of the range. */
  spot?: number;
}

export interface GridResult {
  levels: number[];
  spot: number;
  inRange: boolean;
  /** Coins bought and sold in each interval. */
  qty: number;
  /** Distance between neighbouring lines around the current price: money and fraction of the price. */
  step: number;
  stepPct: number;
  /** Money behind one interval on average. */
  perGrid: number;
  /** One completed buy + sell, averaged over the intervals. */
  grossPerCycle: number;
  feePerCycle: number;
  netPerCycle: number;
  /** Lowest and highest net result of a cycle as a fraction of its buy price. */
  netPctMin: number;
  netPctMax: number;
  /** Expected pace while the price is inside the range; 0 without volatility or outside the range. */
  cyclesPerDay: number;
  netPerDay: number;
  /** Average number of days until the price leaves the range. */
  daysInRange: number;
  /** Result of a straight move to a border, without any completed cycles in between. */
  atLower: number;
  atUpper: number;
}

export function gridLevels(lower: number, upper: number, grids: number, type: GridType): number[] {
  const levels: number[] = [];
  const step = (upper - lower) / grids;
  const ratio = Math.pow(upper / lower, 1 / grids);
  for (let i = 0; i <= grids; i++) levels.push(type === 'arithmetic' ? lower + step * i : lower * Math.pow(ratio, i));
  levels[grids] = upper;
  return levels;
}

export function gridBot(input: GridInput): GridResult | null {
  const { lower, upper, invest, fee, type, vol } = input;
  const grids = Math.floor(input.grids);
  if (!(lower > 0) || !(upper > lower) || !(grids >= 2) || !(invest > 0) || !(fee >= 0) || !(vol >= 0)) return null;

  const spot = input.spot && input.spot > 0 ? input.spot : (lower + upper) / 2;
  const levels = gridLevels(lower, upper, grids, type);
  const buyLines = levels.slice(0, grids);

  const needed = buyLines.reduce((sum, line) => sum + Math.min(line, spot), 0);
  const qty = invest / needed;

  let feeSum = 0;
  let netPctMin = Infinity;
  let netPctMax = -Infinity;
  for (let i = 0; i < grids; i++) {
    const buy = levels[i];
    const sell = levels[i + 1];
    feeSum += qty * fee * (buy + sell);
    const pct = (sell * (1 - fee) - buy * (1 + fee)) / buy;
    netPctMin = Math.min(netPctMin, pct);
    netPctMax = Math.max(netPctMax, pct);
  }
  const grossPerCycle = (qty * (upper - lower)) / grids;
  const feePerCycle = feeSum / grids;
  const netPerCycle = grossPerCycle - feePerCycle;

  const inRange = spot > lower && spot < upper;
  // The step where the price is now (equal everywhere for the arithmetic grid).
  let k = 0;
  while (k < grids - 1 && levels[k + 1] <= spot) k++;
  const step = levels[k + 1] - levels[k];
  const stepPct = type === 'arithmetic' ? step / spot : levels[k + 1] / levels[k] - 1;

  let cyclesPerDay = 0;
  let daysInRange = 0;
  if (inRange && vol > 0) {
    const move = type === 'arithmetic' ? stepPct : Math.log(1 + stepPct);
    cyclesPerDay = (vol * vol) / (move * move) / 2 / 365;
    const years = (2 / (vol * vol)) * (Math.log(spot / lower) - ((spot - lower) / (upper - lower)) * Math.log(upper / lower));
    daysInRange = years * 365;
  }

  // Straight fall: every interval ends up holding coins (bought at its line, or at the start above the price).
  const fallFees = buyLines.reduce((sum, line) => sum + qty * fee * Math.min(line, spot), 0);
  const atLower = qty * grids * lower - invest - fallFees;
  // Straight rise: the coins of the intervals above the price are sold one by one.
  let atUpper = 0;
  for (let i = 0; i < grids; i++) {
    if (buyLines[i] < spot) continue;
    atUpper += qty * (levels[i + 1] * (1 - fee) - spot * (1 + fee));
  }

  return {
    levels, spot, inRange, qty, step, stepPct,
    perGrid: invest / grids,
    grossPerCycle, feePerCycle, netPerCycle, netPctMin, netPctMax,
    cyclesPerDay, netPerDay: cyclesPerDay * netPerCycle, daysInRange,
    atLower, atUpper,
  };
}
