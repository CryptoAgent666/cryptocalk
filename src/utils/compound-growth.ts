/** Balance after `years` of compounding with a contribution at the end of every full month. */
export interface GrowthRow { year: number; balance: number; deposited: number; interest: number }

export function growWithContributions(
  principal: number, monthly: number, annualRate: number, periodsPerYear: number, years: number,
): { balance: number; deposited: number; rows: GrowthRow[] } {
  // 2.3 * 12 is 27.599999999999998: the epsilon only absorbs that kind of rounding.
  const fullMonths = Math.floor(years * 12 + 1e-9);
  const restOfMonth = Math.max(0, years * 12 - fullMonths);
  const monthFactor = Math.pow(1 + annualRate / periodsPerYear, periodsPerYear / 12);
  const rows: GrowthRow[] = [];
  const push = (year: number, balance: number, deposited: number) => rows.push({ year, balance, deposited, interest: balance - deposited });

  let balance = principal;
  for (let m = 1; m <= fullMonths; m++) {
    balance = balance * monthFactor + monthly;
    if (m % 12 === 0) push(m / 12, balance, principal + monthly * m);
  }
  balance *= Math.pow(monthFactor, restOfMonth);
  const deposited = principal + monthly * fullMonths;
  if (fullMonths % 12 !== 0 || restOfMonth > 1e-6) push(years, balance, deposited);
  return { balance, deposited, rows };
}
