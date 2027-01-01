/**
 * Coins of the GPU mining calculator: prices, rewards and network hash rates.
 *
 * This is a dated snapshot. The browser replaces it with the live feed (/api/whattomine) and the calculator says so; the
 * tables and texts on the page are computed from the snapshot at build time and carry its date. Refresh ALL of it together
 * with `NETWORK_SNAPSHOT_DATE`: the table ranks coins, and a mix of old and new figures ranks them wrongly.
 *
 * price, blockTime and networkHashrate are whattomine's exchange_rate, block_time and nethash, prices checked against
 * CoinGecko (within 1%). networkHashrate is in MH/s: whattomine gives H/s, so divide by 1e6. blockTime is the MEASURED
 * time that belongs to the same nethash; taking the protocol's target instead skews the result (ETC: 13 s against 13.9).
 */
import { MARKET_SNAPSHOT, NETWORK_EH } from './market-snapshot';

export type GpuCoin = 'PRL' | 'QTC' | 'CFX' | 'ZANO' | 'ERGO' | 'RVN' | 'ETC' | 'KAS';

export interface CoinData {
  symbol: string;
  name: string;
  algo: string;
  price: number;
  blockReward: number;
  blockTime: number;
  networkHashrate: number;
  /** Unit in which a card's hash rate is shown, and how many MH/s it is. */
  unit: 'TH/s' | 'GH/s' | 'MH/s';
  unitMh: number;
}

export const NETWORK_SNAPSHOT_DATE = '2027-01-01';

export const COINS: Record<GpuCoin, CoinData> = {
  // Matrix multiplications of AI models as proof of work (mainnet 2026). Reward by formula: 2.1 bn × C ÷ ((h + C)(h − 1 + C)),
  // C = 650,226 blocks (4 years of 194 s), node/blockchain/validate.go; 2,053.6 at block 165,194, about 3% less every month.
  PRL: { symbol: 'PRL', name: 'Pearl', algo: 'PearlHash', price: 1.4, blockReward: 2053.65, blockTime: 191, networkHashrate: 103_950_000_000_000, unit: 'TH/s', unitMh: 1e6 },
  // Launched in autumn 2026, traded mostly on small exchanges. whattomine lists it under the tag QUANTUS.
  QTC: { symbol: 'QTC', name: 'Quantus', algo: 'QPoW', price: 17, blockReward: 0.3, blockTime: 14.59, networkHashrate: 19_550_000, unit: 'MH/s', unitMh: 1 },
  CFX: { symbol: 'CFX', name: 'Conflux', algo: 'Octopus', price: 0.0283, blockReward: 0.4172, blockTime: 0.498, networkHashrate: 296_260, unit: 'MH/s', unitMh: 1 },
  ZANO: { symbol: 'ZANO', name: 'Zano', algo: 'ProgPowZ', price: 2.49, blockReward: 1, blockTime: 120, networkHashrate: 115_400, unit: 'MH/s', unitMh: 1 },
  ERGO: { symbol: 'ERG', name: 'Ergo', algo: 'Autolykos2', price: 0.15, blockReward: 3, blockTime: 123, networkHashrate: 416_500, unit: 'MH/s', unitMh: 1 },
  RVN: { symbol: 'RVN', name: 'Ravencoin', algo: 'KawPow', price: 0.000461, blockReward: 1250, blockTime: 60, networkHashrate: 362_800, unit: 'MH/s', unitMh: 1 },
  // ECIP-1017 era 6 since block 25,000,000 (22 Jul 2026); -20% to 1.31072 at block 30,000,001 (~2028).
  ETC: { symbol: 'ETC', name: 'Ethereum Classic', algo: 'Etchash', price: 4.6, blockReward: 1.6384, blockTime: 13.93, networkHashrate: 112_270_000, unit: 'MH/s', unitMh: 1 },
  // Kaspa's chromatic halving steps the reward down ~5.6% EVERY MONTH, so this fallback is a dated snapshot by nature.
  // 1.83540480 = emission month 55 (consensus SUBSIDY_BY_MONTH_TABLE[55] 1835404799 sompi / 10 BPS, div_ceil; api.kaspa.org
  // 2026-12-06, DAA 611,248,882, past 610,101,000). Next step month 56 at DAA 636,399,000 (~2027-01-04) → 1.73239145.
  // This is the ONLY place: the coin switcher (MiningCoinSwitcherCalculator) is computed from it as well.
  KAS: { symbol: 'KAS', name: 'Kaspa', algo: 'kHeavyHash', price: 0.021, blockReward: 1.83540480, blockTime: 0.1, networkHashrate: 270_290_000_000, unit: 'GH/s', unitMh: 1e3 },
  // FLUX removed 2026-06: since block 2,020,000 (October 2025) its blocks come from FluxNodes, not from cards.
};

/** Bitcoin for the ASIC in the coin switcher: price and difficulty come from the market snapshot of the whole site. */
export const BTC: CoinData = {
  symbol: 'BTC', name: 'Bitcoin', algo: 'SHA-256', price: MARKET_SNAPSHOT.btc, blockReward: 3.125, blockTime: 600,
  networkHashrate: NETWORK_EH * 1e12, unit: 'TH/s', unitMh: 1e6,
};

export const COIN_KEYS = Object.keys(COINS) as GpuCoin[];

/** Names in whattomine's feeds. Kaspa is mined with ASICs and is listed only in asic.json, the rest in coins.json. */
export const FEED_NAMES: Record<GpuCoin | 'BTC', string> = {
  BTC: 'Bitcoin',
  PRL: 'Pearl', QTC: 'Quantus', CFX: 'Conflux', ZANO: 'Zano', ERGO: 'Ergo', RVN: 'Ravencoin', ETC: 'EthereumClassic', KAS: 'Kaspa',
};

/** Block heights on NETWORK_SNAPSHOT_DATE, needed for the size of the working file (nodes of each network). */
export const HEIGHTS = { CFX: 163_953_867, ERGO: 1_951_215, RVN: 4_694_426, ETC: 26_042_366, ZANO: 3_972_589 } as const;
