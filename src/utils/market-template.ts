/**
 * Renders market-dependent figures in prose from src/data/market-snapshot.ts.
 *
 *   {{btc|num}}              → 50,000          (en grouping, 0 decimals)
 *   {{btc*0.5|num}}          → 25,000
 *   {{btc*0.9007|num}}       → 45,035
 *   {{1e5/1e8*btc|num:2}}    → 50.00
 *   {{btc|rnum}}             → 50 000          (ru: space grouping, decimal comma)
 *   {{1/1e8*btc|rnum:4}}     → 0,0005
 *   {{btc/1000|num}}k        → 50k             (the "$", "k", "T" etc. stay literal around the token)
 *   {{asof}} / {{asof_ru_gen}} → December 2026 / декабря 2026
 *
 * Expressions: numbers (incl. 1e5, 50_000), snapshot keys, results from ./market-derived (gridNet…), + - * / ( ), unary minus. Formats:
 * num[:d], rnum[:d] (regular space), rnumnb[:d] (no-break space), usd[:d] ($50,000), rusd[:d] ($50 000),
 * susd[:d] / rsusd[:d] (signed: +$0.81, −$0.26). Append "!" to the name (num!, usd!:2) when the sentence only makes
 * sense for a positive value: the build then fails instead of printing "pays back in -5,000 days".
 * Use usd/rusd rather than a literal "$" before "{{": in a backtick string "${{" is JS interpolation.
 * Anything else throws, so a typo
 * fails the build instead of shipping "{{btc|nmu}}" to readers.
 */
import { MARKET_SNAPSHOT, MARKET_TEXT } from '../data/market-snapshot';
import { MARKET_DERIVED } from './market-derived';

type Vars = Record<string, number>;

const DEFAULT_VARS: Vars = {
  ...(Object.fromEntries(Object.entries(MARKET_SNAPSHOT).filter(([, v]) => typeof v === 'number')) as Vars),
  ...MARKET_DERIVED,
};

function evaluate(expr: string, vars: Vars): number {
  const src = expr.replace(/\s+/g, '');
  let i = 0;
  const peek = () => src[i];
  function primary(): number {
    if (peek() === '(') { i++; const v = sum(); if (src[i++] !== ')') throw new Error(`missing ) in "${expr}"`); return v; }
    if (peek() === '-') { i++; return -primary(); }
    const num = /^(?:\d[\d_]*(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?/i.exec(src.slice(i));
    if (num) { i += num[0].length; return Number(num[0].replace(/_/g, '')); }
    const id = /^[A-Za-z][A-Za-z0-9]*/.exec(src.slice(i));
    if (id) {
      i += id[0].length;
      if (!(id[0] in vars)) throw new Error(`unknown market variable "${id[0]}" in "${expr}"`);
      return vars[id[0]];
    }
    throw new Error(`cannot parse "${expr}" at ${i}`);
  }
  function product(): number {
    let v = primary();
    while (peek() === '*' || peek() === '/') { const op = src[i++]; const r = primary(); v = op === '*' ? v * r : v / r; }
    return v;
  }
  function sum(): number {
    let v = product();
    while (peek() === '+' || peek() === '-') { const op = src[i++]; const r = product(); v = op === '+' ? v + r : v - r; }
    return v;
  }
  const v = sum();
  if (i !== src.length) throw new Error(`trailing input in "${expr}"`);
  if (!Number.isFinite(v)) throw new Error(`"${expr}" is not a finite number`);
  return v;
}

function group(intPart: string, sep: string): string {
  return intPart.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

function format(v: number, fmt: string): string {
  const [rawName, d = '0'] = fmt.split(':');
  // "!" = the example only makes sense for a positive value (a payback period, a loss quoted as "lose $X").
  // A snapshot that turns it ≤ 0 fails the build, so the sentence gets reworded instead of printing nonsense.
  const mustBePositive = rawName.endsWith('!');
  const name = mustBePositive ? rawName.slice(0, -1) : rawName;
  const decimals = Number(d);
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 8) throw new Error(`bad decimals in format "${fmt}"`);
  const fixed = Math.abs(v).toFixed(decimals);
  if (mustBePositive && (v <= 0 || Number(fixed) === 0)) {
    throw new Error(`market example no longer holds: value ${v} is not positive (format "${fmt}"); reword the sentence for this snapshot`);
  }
  const [ip, fp] = fixed.split('.');
  const zero = Number(fixed) === 0;
  const sign = v < 0 && !zero ? '-' : '';
  // Signed formats print "+" or a true minus sign (U+2212), as the prose writes "+$0.81" / "−$0.26".
  const signed = zero ? '' : v < 0 ? '\u2212' : '+';
  switch (name) {
    case 'num': return sign + group(ip, ',') + (fp ? '.' + fp : '');
    case 'rnum': return sign + group(ip, ' ') + (fp ? ',' + fp : '');
    case 'rnumnb': return sign + group(ip, '\u00a0') + (fp ? ',' + fp : '');
    // "$" inside the token: a literal "$" right before "{{" would be a ${…} interpolation in a backtick string.
    case 'usd': return sign + '$' + group(ip, ',') + (fp ? '.' + fp : '');
    case 'rusd': return sign + '$' + group(ip, ' ') + (fp ? ',' + fp : '');
    case 'susd': return signed + '$' + group(ip, ',') + (fp ? '.' + fp : '');
    case 'rsusd': return signed + '$' + group(ip, ' ') + (fp ? ',' + fp : '');
    default: throw new Error(`unknown market format "${fmt}"`);
  }
}

const TOKEN = /\{\{\s*([^{}|]+?)\s*(?:\|\s*([a-z]+!?(?::\d+)?)\s*)?\}\}/g;

/** Replace every {{…}} token in `text`. Strings without tokens are returned unchanged. */
export function fillMarket(text: string, vars: Vars = DEFAULT_VARS): string {
  if (!text.includes('{{')) return text;
  const out = text.replace(TOKEN, (_m, expr: string, fmt?: string) => {
    if (!fmt && expr in MARKET_TEXT) return MARKET_TEXT[expr];
    return format(evaluate(expr, vars), fmt ?? 'num');
  });
  if (out.includes('{{') || out.includes('}}')) throw new Error(`unrendered market token in: ${out.slice(0, 120)}`);
  return out;
}

/** One computed figure for .astro markup, where literal {{…}} would be parsed by Astro: `${market('btc*0.5')}`. */
export function market(expr: string, fmt = 'num', vars: Vars = DEFAULT_VARS): string {
  return format(evaluate(expr, vars), fmt);
}

/** A text token for .astro markup: `{marketText('asof')}` → "December 2026" (keys of MARKET_TEXT). */
export function marketText(key: string): string {
  if (!(key in MARKET_TEXT)) throw new Error(`unknown market text "${key}"`);
  return MARKET_TEXT[key];
}

/** Same as fillMarket for every string in an array (prose paragraphs). */
export function fillMarketAll(paragraphs: string[], vars?: Vars): string[] {
  return paragraphs.map((p) => fillMarket(p, vars));
}

export const MARKET_VARS = DEFAULT_VARS;
