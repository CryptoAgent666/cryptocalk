/**
 * What well-known airdropped coins did after the first trading day. `firstDay` is the closing price of the first day on
 * Binance, `peak` the all-time high from CoinGecko, `now` the price on AIRDROPS_AS_OF: update with the market snapshot.
 */
export const AIRDROPS_AS_OF = '2026-12-29';

export interface Airdrop {
  name: string;
  symbol: string;
  day: string;
  firstDay: number;
  peak: number;
  now: number;
}

export const AIRDROPS: readonly Airdrop[] = [
  { name: 'Uniswap', symbol: 'UNI', day: '2020-09-17', firstDay: 3.46, peak: 44.92, now: 4.46 },
  { name: 'ENS', symbol: 'ENS', day: '2021-11-10', firstDay: 73.82, peak: 83.4, now: 2.75 },
  { name: 'Optimism', symbol: 'OP', day: '2022-06-01', firstDay: 1.23, peak: 4.84, now: 0.0595 },
  { name: 'Arbitrum', symbol: 'ARB', day: '2023-03-23', firstDay: 1.32, peak: 2.39, now: 0.0963 },
  { name: 'Jupiter', symbol: 'JUP', day: '2024-01-31', firstDay: 0.66, peak: 2, now: 0.187 },
  { name: 'Starknet', symbol: 'STRK', day: '2024-02-20', firstDay: 1.965, peak: 4.41, now: 0.0544 },
];

/** Change in percent for someone who has held since the close of the first day. */
export const sinceFirstDay = (a: Airdrop): number => (a.now / a.firstDay - 1) * 100;
