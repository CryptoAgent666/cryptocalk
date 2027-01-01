// Coins of the GPU calculator and the coin switcher: the dated snapshot first, then whattomine's live figures.
import { useEffect, useState } from 'react';
import { BTC, COINS, FEED_NAMES, type CoinData, type GpuCoin } from '../data/gpu-network';
import { fetchWhattomine, type WhattominePayload } from './whattomine';

export type MiningCoins = Record<GpuCoin | 'BTC', CoinData>;
export type FeedStatus = 'loading' | 'live' | 'fallback';

const SNAPSHOT: MiningCoins = { BTC, ...COINS };

/** Snapshot with everything the two feeds know written over it. Without a Bitcoin price nothing can be converted to dollars. */
export function mergeFeeds(asic: WhattominePayload, gpu: WhattominePayload): MiningCoins {
  const btcPrice = Number(asic.coins[FEED_NAMES.BTC]?.exchange_rate);
  if (!(btcPrice > 0)) throw new Error('whattomine: no BTC price');
  const merged = { ...SNAPSHOT };
  for (const key of Object.keys(SNAPSHOT) as (keyof MiningCoins)[]) {
    const live = gpu.coins[FEED_NAMES[key]] ?? asic.coins[FEED_NAMES[key]];
    if (!live) continue;
    const old = SNAPSHOT[key];
    const nethash = Number(live.nethash), blockTime = Number(live.block_time), rate = Number(live.exchange_rate);
    merged[key] = {
      ...old,
      blockReward: Number(live.block_reward24) || Number(live.block_reward) || old.blockReward,
      price: key === 'BTC' ? btcPrice : rate > 0 ? rate * btcPrice : old.price, // the other coins are quoted in BTC
      // nethash (H/s) is computed from block_time, so the two are taken together or not at all.
      ...(nethash > 0 && blockTime > 0 ? { networkHashrate: nethash / 1e6, blockTime } : {}),
    };
  }
  return merged;
}

export function useMiningCoins(): { coins: MiningCoins; status: FeedStatus } {
  const [state, setState] = useState<{ coins: MiningCoins; status: FeedStatus }>({ coins: SNAPSHOT, status: 'loading' });
  useEffect(() => {
    let alive = true;
    Promise.all([fetchWhattomine('asic'), fetchWhattomine('gpu')])
      .then(([asic, gpu]) => { if (alive) setState({ coins: mergeFeeds(asic, gpu), status: 'live' }); })
      .catch(() => { if (alive) setState({ coins: SNAPSHOT, status: 'fallback' }); });
    return () => { alive = false; };
  }, []);
  return state;
}
