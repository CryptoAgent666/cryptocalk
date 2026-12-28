/**
 * Yield of a farming position that is harvested and re-deposited every `every` days.
 *
 * An APR is a nominal rate. An APY already contains daily compounding, so it is first turned back into the nominal
 * rate that gives it; how much of the compounding you really get then depends on how often you harvest.
 */
export type RateType = 'APR' | 'APY';

export const nominalRate = (rate: number, type: RateType): number =>
  type === 'APR' ? rate : 365 * (Math.pow(1 + rate, 1 / 365) - 1);

export function farmGrowth(principal: number, nominal: number, days: number, every: number): number {
  const harvests = Math.floor(days / every);
  const rest = days - harvests * every;
  return principal * (Math.pow(1 + (nominal * every) / 365, harvests) * (1 + (nominal * rest) / 365) - 1);
}

export interface FarmInput {
  deposit: number;
  nominal: number;
  days: number;
  gasEntry: number;
  gasExit: number;
  gasHarvest: number;
  /** Impermanent loss as a fraction of the deposit. */
  il: number;
}

export function farmResult(i: FarmInput, every: number) {
  const harvests = Math.floor(i.days / every);
  const gross = farmGrowth(i.deposit, i.nominal, i.days, every);
  const gas = i.gasEntry + i.gasExit + i.gasHarvest * harvests;
  return { harvests, gross, gas, net: gross - gas - i.deposit * i.il };
}

/** The harvest interval with the highest net result; on a tie the rarer one, because it is less work. */
export function bestInterval(i: FarmInput, intervals: readonly number[]): number {
  return [...intervals].sort((a, b) => b - a)
    .reduce((best, every) => (farmResult(i, every).net > farmResult(i, best).net + 1e-9 ? every : best));
}

/** First day on which the yield so far has paid all gas so far; null if not within `limit` days. */
export function daysToCoverGas(i: FarmInput, every: number, limit = 3650): number | null {
  for (let d = 1; d <= limit; d++) {
    const r = farmResult({ ...i, days: d, il: 0 }, every);
    if (r.gross >= r.gas) return d;
  }
  return null;
}
