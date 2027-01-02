/** Official currency rates: units of a currency for one US dollar, and the day each rate is from (functions/api/fx.js). */
import STORED from '../data/fiat-rates.json';
import { getJson } from './cryptoPriceService';
import { apiBase } from './whattomine';

export type FiatRates = Record<string, [rate: number, day: string]>;

/** Stored on the site by scripts/bake-market-fallback.mjs, for when the Worker does not answer. */
export const STORED_RATES = STORED as unknown as FiatRates;

let asked: Promise<FiatRates> | null = null;

export function getFiatRates(): Promise<FiatRates> {
  asked ??= getJson(`${apiBase()}/api/fx`, 5_000).then(
    ({ rates }) => Object.fromEntries(Object.entries(STORED_RATES).map(([code, stored]) => {
      const [rate, day] = rates?.[code] ?? [];
      return [code, rate > 0 && /^\d{4}-\d\d-\d\d$/.test(day) && day >= stored[1] ? [rate, day] : stored];
    })),
    () => { asked = null; return STORED_RATES; },
  );
  return asked;
}

/** Who sets the rate we use. The dollar has none. */
export const rateSource = (code: string): string | null =>
  code === 'USD' ? null : ['RUB', 'UAH', 'KZT'].includes(code) ? 'Bank of Russia' : 'European Central Bank';
