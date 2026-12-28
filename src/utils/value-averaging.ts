/** Value averaging (DVA) against equal monthly purchases (DCA) over many simulated price paths. */

export interface AveragingInput {
  budget: number;
  months: number;
  /** Monthly DCA purchase; a DVA purchase is capped at twice this amount. */
  monthly: number;
  /** Monthly volatility as a fraction, e.g. 0.14 for Bitcoin at 50% a year. */
  volatility: number;
  startPrice: number;
  backLoaded: boolean;
  paths?: number;
}

export interface AveragingSide { invested: number; wealth: number; averageCost: number }

export interface AveragingResult {
  paths: number;
  /** Share of price paths, 0–1, on which DVA finished with more money. */
  dvaAhead: number;
  /** Median of (DVA wealth − DCA wealth) as a percentage of the budget. */
  medianGapPct: number;
  dva: AveragingSide;
  dca: AveragingSide;
  monthsMore: number;
  monthsLess: number;
}

/** Small seeded generator: the same inputs always give the same answer. */
function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const median = (v: number[]): number => {
  const s = [...v].sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
};

/** Money not spent stays in cash, so both plans are compared on the same budget. The price has no trend. */
export function compareAveraging(i: AveragingInput): AveragingResult {
  const paths = i.paths ?? 500;
  const next = seeded(20261228);
  const normal = () => Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next());
  const gaps: number[] = [];
  const dva = { invested: [] as number[], wealth: [] as number[], cost: [] as number[] };
  const dca = { invested: [] as number[], wealth: [] as number[], cost: [] as number[] };
  let ahead = 0, more = 0, less = 0;

  for (let p = 0; p < paths; p++) {
    let price = i.startPrice;
    let vUnits = 0, vSpent = 0, cUnits = 0, cSpent = 0;
    for (let m = 1; m <= i.months; m++) {
      price *= Math.exp(-(i.volatility ** 2) / 2 + i.volatility * normal());
      const target = i.budget * (i.backLoaded ? (m / i.months) ** 1.5 : m / i.months);
      const vBuy = Math.min(Math.max(0, target - vUnits * price), i.monthly * 2, i.budget - vSpent);
      const cBuy = Math.min(i.monthly, i.budget - cSpent);
      if (vBuy > i.monthly) more++;
      else if (vBuy < i.monthly) less++;
      vUnits += vBuy / price; vSpent += vBuy;
      cUnits += cBuy / price; cSpent += cBuy;
    }
    const vWealth = vUnits * price + i.budget - vSpent;
    const cWealth = cUnits * price + i.budget - cSpent;
    gaps.push(((vWealth - cWealth) / i.budget) * 100);
    if (vWealth > cWealth) ahead++;
    dva.invested.push(vSpent); dva.wealth.push(vWealth); if (vUnits > 0) dva.cost.push(vSpent / vUnits);
    dca.invested.push(cSpent); dca.wealth.push(cWealth); if (cUnits > 0) dca.cost.push(cSpent / cUnits);
  }
  const side = (s: typeof dva): AveragingSide => ({
    invested: median(s.invested), wealth: median(s.wealth), averageCost: s.cost.length ? median(s.cost) : 0,
  });
  return {
    paths, dvaAhead: ahead / paths, medianGapPct: median(gaps), dva: side(dva), dca: side(dca),
    monthsMore: more / paths, monthsLess: less / paths,
  };
}
