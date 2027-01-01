/** Income of a graphics card per coin. The calculator, its tables and the texts on the page all use these functions. */
import type { GpuRow } from '../data/gpu-cards';
import { COINS, COIN_KEYS, HEIGHTS, type CoinData, type GpuCoin } from '../data/gpu-network';

const GIB = 2 ** 30;
const MIB = 2 ** 20;

/**
 * Size of the file (DAG, dataset) a card keeps in memory while mining, in GiB. Formulas from the source of each network:
 * Ravencoin and Zano — ethash 1 GiB + 8 MiB per epoch (7,500 and 30,000 blocks); Ethereum Classic — the same with epochs of
 * 60,000 blocks (ECIP-1099); Conflux — 4 GiB + 16 MiB per 524,288 blocks (cfxcore/pow/src/shared.rs); Ergo — 2^26
 * elements of 31 bytes, 5% more every 51,200 blocks from 614,400 to 4,198,400 (AutolykosPowScheme.calcN).
 */
export const fileGiB = {
  RVN: (h: number) => (GIB + Math.floor(h / 7_500) * 8 * MIB) / GIB,
  ZANO: (h: number) => (GIB + Math.floor(h / 30_000) * 8 * MIB) / GIB,
  ETC: (h: number) => (GIB + Math.floor(h / 60_000) * 8 * MIB) / GIB,
  CFX: (h: number) => (4 * GIB + Math.floor(h / 524_288) * 16 * MIB) / GIB,
  ERGO: (h: number) => {
    let n = 2 ** 26;
    const steps = h < 614_400 ? 0 : Math.floor((Math.min(h, 4_198_400) - 614_400) / 51_200) + 1;
    for (let i = 0; i < steps; i++) n = Math.floor(n / 100) * 105;
    return (n * 31) / GIB;
  },
};

/** Working file on the snapshot date; 0 for coins that do not need one. */
export const FILE_GIB: Record<GpuCoin, number> = {
  PRL: 0, QTC: 0, KAS: 0,
  CFX: fileGiB.CFX(HEIGHTS.CFX), ERGO: fileGiB.ERGO(HEIGHTS.ERGO), RVN: fileGiB.RVN(HEIGHTS.RVN),
  ETC: fileGiB.ETC(HEIGHTS.ETC), ZANO: fileGiB.ZANO(HEIGHTS.ZANO),
};

/** The driver and the miner take part of the memory too, so a card needs about half a gigabyte more than the file. */
const SPARE_GIB = 0.5;
export const fits = (coin: GpuCoin, vram: number): boolean => FILE_GIB[coin] === 0 || FILE_GIB[coin] + SPARE_GIB <= vram;

const SIZES = [2, 3, 4, 6, 8, 10, 11, 12, 16];
/** Smallest card memory that is enough for the coin, GB. */
export const minCardGb = (coin: GpuCoin): number => SIZES.find((s) => fits(coin, s)) ?? 24;

export interface CoinDay {
  coin: GpuCoin;
  /** Hash rate of one card in the unit of the coin, and its draw. */
  hashrate: number;
  watts: number;
  coins: number;
  revenue: number;
  poolFee: number;
  electricity: number;
  net: number;
}

/** Coins a day for a hash rate given in MH/s. */
export const coinsPerDay = (mh: number, c: CoinData): number =>
  (mh / c.networkHashrate) * c.blockReward * (86_400 / c.blockTime);

export interface DayOptions { cards?: number; price?: number; feePct?: number }

/** A day of mining one coin: hash rate in the unit of the coin and watts of ONE device. */
export function miningDay(c: CoinData, hashrate: number, watts: number, { cards = 1, price = 0.1, feePct = 1 }: DayOptions = {}): Omit<CoinDay, 'coin'> {
  const coins = coinsPerDay(hashrate * c.unitMh * cards, c);
  const revenue = coins * c.price;
  const poolFee = revenue * (feePct / 100);
  const electricity = ((watts * cards) / 1000) * 24 * price;
  return { hashrate, watts, coins, revenue, poolFee, electricity, net: revenue - poolFee - electricity };
}

export const coinDay = (
  coin: GpuCoin, hashrate: number, watts: number,
  { data = COINS, ...opts }: DayOptions & { data?: Record<GpuCoin, CoinData> } = {},
): CoinDay => ({ coin, ...miningDay(data[coin], hashrate, watts, opts) });

/** Coins this card can mine: measured on it and small enough for its memory. */
export const coinsOf = ([, vram, rates]: GpuRow): GpuCoin[] => COIN_KEYS.filter((k) => rates[k] && fits(k, vram));

/** Brings at least a cent a day. */
export const pays = (d: Pick<CoinDay, 'revenue'>): boolean => d.revenue >= 0.01;

/**
 * The best first. Coins that bring less than a cent a day go last: Kaspa draws little power, so by the net figure alone it
 * would beat every coin that really pays something but not enough.
 */
export const byNet = (a: Pick<CoinDay, 'revenue' | 'net'>, b: Pick<CoinDay, 'revenue' | 'net'>): number =>
  Number(pays(b)) - Number(pays(a)) || b.net - a.net;

/** All coins of a card, the best first. */
export const rankCoins = (card: GpuRow, opts?: Parameters<typeof coinDay>[3]): CoinDay[] =>
  coinsOf(card).map((k) => coinDay(k, ...card[2][k]!, opts)).sort(byNet);

/** Electricity price at which mining exactly pays for itself. */
export const breakEvenPrice = (d: Pick<CoinDay, 'revenue' | 'poolFee' | 'watts'>, cards = 1): number =>
  (d.revenue - d.poolFee) / (((d.watts * cards) / 1000) * 24);
