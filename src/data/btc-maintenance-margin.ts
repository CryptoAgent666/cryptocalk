/**
 * Maintenance margin of the BTC/USDT (Kraken: BTC/USD) perpetual, read from the exchanges' public endpoints on
 * 2026-12-28. Re-read with a market pass:
 *   Binance  POST www.binance.com/bapi/futures/v1/friendly/future/common/brackets {"symbol":"BTCUSDT"}
 *   Bybit    api.bybit.com/v5/market/risk-limit?category=linear&symbol=BTCUSDT
 *   OKX      www.okx.com/api/v5/public/position-tiers?instType=SWAP&tdMode=isolated&instFamily=BTC-USDT (contracts of 0.01 BTC)
 *   Kraken   futures.kraken.com/derivatives/api/v3/instruments (PF_XBTUSD marginLevels)
 *   KuCoin   api-futures.kucoin.com/api/v1/contracts/risk-limit/XBTUSDTM
 *   Bitget   api.bitget.com/api/v2/mix/market/query-position-lever?symbol=BTCUSDT&productType=usdt-futures
 *   Gate     api.gateio.ws/api/v4/futures/usdt/risk_limit_tiers?contract=BTC_USDT
 */
import { MARKET_SNAPSHOT } from './market-snapshot';

export const MAINTENANCE_CHECKED = '2026-12-28';

interface Tier { upTo: number; rate: number; maxLeverage: number }
interface Venue { name: string; marginal: boolean; tiers: Tier[] }

/** OKX states its tiers in BTC; the dollar limits follow the snapshot price. */
const okx = (btc: number) => btc * MARKET_SNAPSHOT.btc;

/**
 * `marginal`: a higher tier's rate applies only to the part of the position above the limit (the exchange publishes a
 * "maintenance amount" to subtract). Otherwise the rate of the tier applies to the whole position.
 */
export const BTC_MAINTENANCE = {
  binance: { name: 'Binance', marginal: true, tiers: [
    { upTo: 300_000, rate: 0.004, maxLeverage: 150 }, { upTo: 800_000, rate: 0.005, maxLeverage: 100 },
    { upTo: 3_000_000, rate: 0.0065, maxLeverage: 75 }, { upTo: 12_000_000, rate: 0.01, maxLeverage: 50 },
    { upTo: 70_000_000, rate: 0.02, maxLeverage: 25 }, { upTo: Infinity, rate: 0.025, maxLeverage: 20 }] },
  bybit: { name: 'Bybit', marginal: true, tiers: [
    { upTo: 300_000, rate: 0.0033, maxLeverage: 150 }, { upTo: 2_000_000, rate: 0.005, maxLeverage: 100 },
    { upTo: 2_600_000, rate: 0.0056, maxLeverage: 90 }, { upTo: 3_200_000, rate: 0.0063, maxLeverage: 80 },
    { upTo: 3_800_000, rate: 0.0067, maxLeverage: 75 }, { upTo: 4_400_000, rate: 0.0071, maxLeverage: 70 },
    { upTo: Infinity, rate: 0.0077, maxLeverage: 65 }] },
  okx: { name: 'OKX', marginal: false, tiers: [
    { upTo: okx(10), rate: 0.004, maxLeverage: 100 }, { upTo: okx(50), rate: 0.005, maxLeverage: 66 },
    { upTo: okx(200), rate: 0.0075, maxLeverage: 50 }, { upTo: okx(400), rate: 0.0125, maxLeverage: 40 },
    { upTo: okx(600), rate: 0.0175, maxLeverage: 33 }, { upTo: Infinity, rate: 0.0225, maxLeverage: 28 }] },
  kraken: { name: 'Kraken', marginal: false, tiers: [
    { upTo: 1_000_000, rate: 0.005, maxLeverage: 100 }, { upTo: 3_000_000, rate: 0.01, maxLeverage: 50 },
    { upTo: 5_000_000, rate: 0.02, maxLeverage: 25 }, { upTo: 10_000_000, rate: 0.025, maxLeverage: 20 },
    { upTo: Infinity, rate: 0.05, maxLeverage: 10 }] },
  kucoin: { name: 'KuCoin', marginal: false, tiers: [
    { upTo: 250_000, rate: 0.004, maxLeverage: 125 }, { upTo: 600_000, rate: 0.005, maxLeverage: 100 },
    { upTo: 2_500_000, rate: 0.007, maxLeverage: 75 }, { upTo: 10_000_000, rate: 0.01, maxLeverage: 50 },
    { upTo: Infinity, rate: 0.017, maxLeverage: 30 }] },
  bitget: { name: 'Bitget', marginal: false, tiers: [
    { upTo: 50_000, rate: 0.0025, maxLeverage: 200 }, { upTo: 300_000, rate: 0.004, maxLeverage: 150 },
    { upTo: 1_000_000, rate: 0.005, maxLeverage: 100 }, { upTo: 5_000_000, rate: 0.007, maxLeverage: 75 },
    { upTo: 15_000_000, rate: 0.01, maxLeverage: 50 }, { upTo: Infinity, rate: 0.02, maxLeverage: 25 }] },
  gate: { name: 'Gate', marginal: true, tiers: [
    { upTo: 1_000_000, rate: 0.003, maxLeverage: 200 }, { upTo: 1_500_000, rate: 0.0035, maxLeverage: 150 },
    { upTo: 2_000_000, rate: 0.004, maxLeverage: 125 }, { upTo: 2_500_000, rate: 0.0045, maxLeverage: 110 },
    { upTo: 3_000_000, rate: 0.005, maxLeverage: 100 }, { upTo: 5_000_000, rate: 0.007, maxLeverage: 80 },
    { upTo: Infinity, rate: 0.0085, maxLeverage: 60 }] },
} satisfies Record<string, Venue>;

export type VenueId = keyof typeof BTC_MAINTENANCE;

/** Maintenance margin for a position of `size` dollars: money, its share of the position, and the leverage limit. */
export function maintenanceFor(id: VenueId, size: number): { amount: number; rate: number; maxLeverage: number } {
  const { tiers, marginal } = BTC_MAINTENANCE[id] as Venue;
  let k = 0;
  while (size > tiers[k].upTo) k++;
  let amount = size * tiers[k].rate;
  if (marginal) for (let i = 1; i <= k; i++) amount -= tiers[i - 1].upTo * (tiers[i].rate - tiers[i - 1].rate);
  return { amount, rate: size > 0 ? amount / size : tiers[0].rate, maxLeverage: tiers[k].maxLeverage };
}
