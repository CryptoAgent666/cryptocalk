/**
 * Keeps a typed number inside a range the calculator can really work with. The field itself then shows the limit, so
 * the result always belongs to the number on screen. Without it a vesting term of 100,000 months froze the page: the
 * schedule draws one table row per month.
 */
export const capInput = (value: string, max: number): string => (Number(value) > max ? String(max) : value);

export const MAX_MONTHS = 600;
export const MAX_YEARS = 100;

/** Money for results that can overflow at absurd rates: a dash instead of "$∞" or "$NaN". */
export const finiteOr = (n: number, text: (n: number) => string): string => (Number.isFinite(n) ? text(n) : '—');
