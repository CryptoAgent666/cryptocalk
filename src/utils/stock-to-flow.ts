/** PlanB's published stock-to-flow fit (2019): price = e^(-1.84) x S2F^3.36. */
export const s2fModelPrice = (ratio: number): number => Math.exp(-1.84) * Math.pow(ratio, 3.36);
