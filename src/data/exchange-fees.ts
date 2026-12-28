/**
 * Trading fees by exchange, in percent of the order value. The calculator and the table on /exchange-fees/ both read this file.
 *
 * Read on 2026-12-28: MEXC (mexc.com/fee and API), HTX (htx.com/fee), Kraken Pro (kraken.com fee schedule), Bybit (VIP table),
 * KuCoin and Bitget futures (contract APIs), OKX (okx.com/fees; US residents pay 0.20/0.35 at the entry level).
 * Coinbase shows its tiers only after login: US entry level from 16 Sep 2026, checked 2026-10-13 (0.25/0.50 in the EU and UK).
 * The BNB, KCS and BGB discounts come from the exchanges' help pages and were not re-read that day.
 * `tiers` holds only published rates; an exchange without them is shown at its entry rate for every volume.
 */
export type VolumeTier = '<10K' | '10K-50K' | '50K-1M' | '>1M';
export interface Rates { maker: number; taker: number }
export interface ExchangeFees {
  name: string;
  spot: Rates;
  futures: Rates;
  tiers?: Partial<Record<VolumeTier, { spot?: Rates; futures?: Rates }>>;
  /** Percent off when fees are paid with the exchange's own token, where the exchange offers it. */
  discount?: { token: string; spot?: number; futures?: number };
}

export const FEES_CHECKED = '2026-12-28';

export const EXCHANGES: ExchangeFees[] = [
  { name: 'Binance', spot: { maker: 0.10, taker: 0.10 }, futures: { maker: 0.02, taker: 0.05 }, discount: { token: 'BNB', spot: 25, futures: 10 } },
  {
    name: 'Bybit', spot: { maker: 0.10, taker: 0.10 }, futures: { maker: 0.02, taker: 0.055 },
    tiers: {
      '10K-50K': { spot: { maker: 0.10, taker: 0.10 }, futures: { maker: 0.02, taker: 0.055 } },
      '50K-1M': { spot: { maker: 0.10, taker: 0.10 }, futures: { maker: 0.02, taker: 0.055 } },
      '>1M': { spot: { maker: 0.0675, taker: 0.08 }, futures: { maker: 0.018, taker: 0.04 } },
    },
  },
  { name: 'OKX', spot: { maker: 0.08, taker: 0.10 }, futures: { maker: 0.02, taker: 0.05 } },
  { name: 'Coinbase', spot: { maker: 0.50, taker: 0.90 }, futures: { maker: 0.02, taker: 0.05 } },
  {
    name: 'Kraken', spot: { maker: 0.40, taker: 0.80 }, futures: { maker: 0.02, taker: 0.05 },
    tiers: {
      '10K-50K': { spot: { maker: 0.22, taker: 0.38 } },
      '50K-1M': { spot: { maker: 0.15, taker: 0.30 } },
      '>1M': { spot: { maker: 0.06, taker: 0.18 } },
    },
  },
  { name: 'KuCoin', spot: { maker: 0.10, taker: 0.10 }, futures: { maker: 0.02, taker: 0.06 }, discount: { token: 'KCS', spot: 20 } },
  { name: 'Gate', spot: { maker: 0.10, taker: 0.10 }, futures: { maker: 0.015, taker: 0.05 } },
  { name: 'Bitget', spot: { maker: 0.10, taker: 0.10 }, futures: { maker: 0.02, taker: 0.06 }, discount: { token: 'BGB', spot: 20 } },
  { name: 'MEXC', spot: { maker: 0, taker: 0.05 }, futures: { maker: 0, taker: 0.02 }, discount: { token: 'MX', spot: 20, futures: 20 } },
  {
    name: 'HTX', spot: { maker: 0.20, taker: 0.20 }, futures: { maker: 0.02, taker: 0.05 }, discount: { token: 'HTX', spot: 25 },
    tiers: {
      '10K-50K': { spot: { maker: 0.20, taker: 0.20 } },
      '50K-1M': { spot: { maker: 0.16, taker: 0.17 } },
      '>1M': { spot: { maker: 0.10, taker: 0.10 } },
    },
  },
];

/** Rates for a 30-day volume at the lower end of the tier. `published` is false when only the entry rate is known. */
export function ratesFor(e: ExchangeFees, market: 'spot' | 'futures', tier: VolumeTier): Rates & { published: boolean } {
  const own = e.tiers?.[tier]?.[market];
  return { ...(own ?? e[market]), published: tier === '<10K' || own !== undefined };
}
