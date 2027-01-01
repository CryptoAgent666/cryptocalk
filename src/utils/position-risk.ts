/** How dangerous a leveraged position is, by how far the price can move against it before the exchange closes it. */
import moves from '../data/price-moves.json';

export type RiskLevel = 'safe' | 'moderate' | 'danger' | 'extreme';

/** `distance` in percent of the entry price. The same bands in the liquidation and the margin calculator. */
export const riskByDistance = (distance: number): RiskLevel =>
  distance > 20 ? 'safe' : distance > 10 ? 'moderate' : distance > 5 ? 'danger' : 'extreme';

export const RISK_COLOR: Record<RiskLevel, string> = {
  safe: 'var(--color-accent-green)',
  moderate: 'var(--color-accent-amber)',
  danger: 'var(--color-accent-orange)',
  extreme: 'var(--color-accent-red)',
};
/** Keys for getUiString(). */
export const RISK_LABEL: Record<RiskLevel, string> = {
  safe: 'Low Risk',
  moderate: 'Moderate Risk',
  danger: 'High Risk',
  extreme: 'Extreme Risk',
};

/** Maintenance margin of the table on the margin page; the distances in price-moves.json are measured for it. */
const TABLE_MAINTENANCE = 0.5;
/** Leverage → how far an isolated long can fall before the margin call, and how often that happened. */
export const riskRows = () => [2, 3, 5, 10, 20, 50].map((leverage) => {
  const distance = Math.round((100 / leverage - TABLE_MAINTENANCE) * 10) / 10;
  return {
    leverage, distance, risk: RISK_LABEL[riskByDistance(distance)],
    week: reached('BTC', 'long', distance, 'week'), month: reached('BTC', 'long', distance, 'month'),
  };
});

type Side = 'long' | 'short';
type Shares = Record<string, { week: number; month: number }>;
export const MOVES_YEARS = `${moves.from}–${moves.to}`;
/**
 * Share of days, in percent, after which the coin moved at least `distance` percent against the position within the next
 * 7 or 30 days. Measured by scripts/measure-btc-moves.mjs; only the distances listed there exist.
 */
export function reached(coin: 'BTC' | 'ETH', side: Side, distance: number, window: 'week' | 'month'): number {
  const row = (moves[coin][side] as Shares)[String(distance)];
  if (!row) throw new Error(`price-moves.json has no distance ${distance}`);
  return row[window];
}
