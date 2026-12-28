// Shared locale-aware number/percent formatting helpers.
// Mirrors the existing per-component pattern: English → 'en-US', every other
// language → its own BCP-47 code (es/pt/tr/hi/ru), which Intl resolves to the
// correct decimal/grouping separators (e.g. tr → "65.000,00", ru → "65 000,00").

/** Resolve a UI language code to an Intl locale string. */
export const loc = (lang?: string): string => (lang && lang !== 'en' ? lang : 'en-US');

/**
 * Locale-aware number formatting. Non-finite input renders as an em-dash,
 * matching the guards many calculators already use.
 */
export const fmtNumber = (
  n: number,
  lang?: string,
  opts: Intl.NumberFormatOptions = {},
): string => {
  if (!Number.isFinite(n)) return '—';
  return n.toLocaleString(loc(lang), opts);
};

/**
 * Locale-aware percent string. The value is already in percent units
 * (e.g. 12.5 → "12,50%" on comma-locales). The '%' is always a suffix to match
 * the site's existing convention. `decimals` fixes the fraction digits and
 * `signed` prepends '+' for non-negative values (negatives keep their own sign).
 */
export const fmtPercent = (
  n: number,
  lang?: string,
  { decimals = 2, signed = false }: { decimals?: number; signed?: boolean } = {},
): string => {
  if (!Number.isFinite(n)) return '—';
  const sign = signed && n >= 0 ? '+' : '';
  const body = n.toLocaleString(loc(lang), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${sign}${body}%`;
};

/**
 * Localize a value that is rendered as `{value}%` inline (no fixed decimals).
 * Safe drop-in for raw JSX `{expr}%` interpolations: finite numbers are formatted
 * with the locale separator preserving their natural precision; anything else
 * (strings, NaN, undefined) passes through unchanged so display never breaks.
 */
export const fmtPctValue = (x: unknown, lang?: string): string => {
  if (typeof x === 'number' && Number.isFinite(x)) {
    return x.toLocaleString(loc(lang), { maximumFractionDigits: 20 });
  }
  return String(x);
};

/** Large amounts in the reader's own notation: "$1.25T" / "1,25 трлн $". Plain money below 1,000. */
export const fmtCompactUsd = (n: number, lang?: string, decimals = 2): string =>
  Number.isFinite(n)
    ? new Intl.NumberFormat(loc(lang), {
        style: 'currency', currency: 'USD', notation: 'compact',
        minimumFractionDigits: decimals, maximumFractionDigits: decimals,
      }).format(n)
    : '—';

/** The same for quantities without a currency: "20.13M" / "20,13 млн". */
export const fmtCompact = (n: number, lang?: string, decimals = 2): string => {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) < 1000) return n.toLocaleString(loc(lang));
  return new Intl.NumberFormat(loc(lang), {
    notation: 'compact', minimumFractionDigits: decimals, maximumFractionDigits: decimals,
  }).format(n);
};

/** A coin price: two decimals from $1 up, more for cheap coins so that the figure stays readable. */
export const fmtCoinPrice = (n: number, lang?: string): string => {
  if (!Number.isFinite(n)) return '—';
  const d = Math.abs(n) >= 1 || n === 0 ? 2 : Math.abs(n) >= 0.01 ? 4 : Math.abs(n) >= 0.0001 ? 6 : 8;
  return new Intl.NumberFormat(loc(lang), {
    style: 'currency', currency: 'USD', minimumFractionDigits: d, maximumFractionDigits: d,
  }).format(n);
};

/** Like toFixed(), with the decimal mark and digit groups of the page language. */
export const fmtFixed = (n: number, digits: number, lang?: string): string =>
  n.toLocaleString(loc(lang), { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** Dollars with a fixed number of decimals, for amounts too small for cents. */
export const fmtUsdFixed = (n: number, digits: number, lang?: string): string =>
  new Intl.NumberFormat(loc(lang), {
    style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits,
  }).format(n);

/**
 * A calendar day (UTC) for text that is already in the built HTML. Russian month names are written in
 * full: Safari shortens them differently from Node ("5 марта" / "5 мар."), and React then rebuilds the block.
 */
export const fmtDay = (t: number | string, lang?: string): string =>
  new Date(t).toLocaleDateString(loc(lang), {
    day: 'numeric', month: lang === 'ru' ? 'long' : 'short', year: 'numeric', timeZone: 'UTC',
  });
