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
  // a value kept as text, like a button's '0.5'
  return typeof x === 'string' && /^-?\d+\.\d+$/.test(x) ? fmtPreset(x, lang) : String(x);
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
  }).replace(/\s*г\.$/, ''); // "29 декабря 2026 г." at the end of a sentence gave two full stops

/** The same day for a table column: "17.09.2020" / "Sep 17, 2020". */
export const fmtDayShort = (t: number | string, lang?: string): string =>
  lang === 'ru'
    ? new Date(t).toLocaleDateString('ru', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' })
    : fmtDay(t, lang);

const RU_SPAN = {
  h: ['час', 'часа', 'часов'], d: ['день', 'дня', 'дней'], w: ['неделя', 'недели', 'недель'],
  mo: ['мес', 'мес', 'мес'], y: ['год', 'года', 'лет'],
} as const;

/** A period on a button or in a label: "30d" / "30 дней", "5y" / "5 лет". */
export const fmtSpan = (n: number | string, unit: keyof typeof RU_SPAN, lang?: string): string => {
  if (lang !== 'ru') return `${n}${unit}`;
  return `${n} ${RU_SPAN[unit][ruForm(Number(n))]}`;
};

/** 0 for "1 день", 1 for "2 дня" and fractions, 2 for "5 дней". */
const ruForm = (n: number): 0 | 1 | 2 => {
  const v = Math.abs(n), d = v % 10, h = v % 100;
  return !Number.isInteger(v) ? 1 : d === 1 && h !== 11 ? 0 : d >= 2 && d <= 4 && (h < 12 || h > 14) ? 1 : 2;
};

const NOUN = {
  token: ['токен', 'токена', 'токенов'],
  coin: ['монета', 'монеты', 'монет'],
  transaction: ['транзакция', 'транзакции', 'транзакций'],
  asset: ['актив', 'актива', 'активов'],
} as const;
/**
 * The noun after a number that is already formatted: "1 token", "2 tokens" / "1 токен", "22 токена", "1,0000 монеты".
 * It looks at the text, not the value: what the reader sees decides the form.
 */
export const countNoun = (shown: string | number, noun: keyof typeof NOUN, lang?: string): string => {
  const text = String(shown);
  if (lang !== 'ru') return text === '1' ? noun : `${noun}s`;
  return NOUN[noun][text.includes(',') ? 1 : ruForm(Number(text.replace(/\D/g, '')))];
};

const EN_UNIT = { h: 'hour', d: 'day', w: 'week', mo: 'month', y: 'year' } as const;
/**
 * A period in a result or a sentence: "12 months" / "12 месяцев", "1 day" / "1 день". With `digits` the number is shown
 * with that many decimals, and Russian takes the form for fractions: "2,5 года", "12,0 месяца".
 */
export const fmtPeriod = (n: number, unit: keyof typeof RU_SPAN, lang?: string, digits = 0): string => {
  const text = digits ? fmtFixed(n, digits, lang) : fmtNumber(n, lang, { maximumFractionDigits: 20 });
  if (lang !== 'ru') return `${text} ${EN_UNIT[unit]}${n === 1 && !digits ? '' : 's'}`;
  return `${text} ${(unit === 'mo' ? ['месяц', 'месяца', 'месяцев'] : RU_SPAN[unit])[digits ? 1 : ruForm(n)]}`;
};

/** Time until a purchase pays for itself: days up to two months, then months, from two years on years. */
export const fmtPayback = (days: number, lang?: string): string =>
  days <= 60 ? fmtPeriod(Math.ceil(days), 'd', lang) : days < 730 ? fmtPeriod(days / 30.44, 'mo', lang, 1) : fmtPeriod(days / 365, 'y', lang, 1);

/** A ready-made value on a button, written in the source as 0.5: "0.5" / "0,5". */
export const fmtPreset = (v: string | number, lang?: string): string =>
  lang === 'ru' ? String(v).replace('.', ',') : String(v);

/** An amount too small for fixed decimals: four significant digits, "0.000003" and never "3.0000e-6". */
export const fmtTiny = (n: number, lang?: string): string =>
  n.toLocaleString(loc(lang), { maximumSignificantDigits: 4 });

/** A number with too many zeros to read: "1.5 × 10¹⁸" / "1,5 × 10¹⁸". */
export const fmtPower = (n: number, lang?: string): string => {
  const [m, e] = n.toExponential(4).split('e');
  const sup = String(Number(e)).replace(/[-\d]/g, (c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]));
  return `${Number(m).toLocaleString(loc(lang), { maximumFractionDigits: 4 })} × 10${sup}`;
};
