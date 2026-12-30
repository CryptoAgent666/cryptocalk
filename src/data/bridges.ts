/**
 * What the Bridge Comparator knows about each bridge.
 *
 * Prices are measured, see scripts/measure-bridge-quotes.mjs. `losses` was read on 29 December 2026
 * from DefiLlama's list of hacks (api.llama.fi/hacks) and checked against news of the time; read the
 * list again with the market update.
 */
import MEASURED from './bridge-quotes.json';

export const NETWORKS = ['Ethereum', 'Arbitrum', 'Optimism', 'Base', 'Polygon', 'BSC', 'Solana'] as const;
export type Network = (typeof NETWORKS)[number];

export const QUOTES_AS_OF = MEASURED.asOf;

/**
 * Networks where a transfer that waits for final settlement takes 15–19 minutes, from Circle's CCTP
 * attestation table (developers.circle.com/cctp/required-block-confirmations, read 2026-12-28).
 * The others settle in seconds.
 */
export const SLOW_FINALITY: readonly string[] = ['Ethereum', 'Arbitrum', 'Optimism', 'Base'];

interface Quote {
  /** kept from the transfer, in dollars, at $1,000 and at $10,000 */
  fee: number[];
  /** paid on top in the network's own coin: a messaging fee and gas */
  message: number;
  gas: number;
  seconds: number;
}

export const BRIDGES = {
  across: {
    name: 'Across',
    how: 'Relayers pay you on the destination network from their own money and are repaid later.',
    losses: 'July 2026: forged Solana deposits cost its relayer about $4.5 million, most of it was returned, users lost nothing. November 2026: its web address was hijacked for some hours and led to a phishing page.',
  },
  relay: {
    name: 'Relay',
    how: 'A relayer pays you on the destination network from its own money and is repaid later.',
    losses: '',
  },
  stargate: {
    name: 'Stargate',
    how: 'You deposit into a pool on one network and are paid from a pool on the other. Messages between them go through LayerZero.',
    losses: 'None of its own. Another bridge built on LayerZero, Kelp, lost $293 million in April 2026: a single verifier was enough to approve a transfer.',
  },
  mayan: {
    name: 'Mayan',
    how: 'Solvers bid for your transfer in an auction and pay you from their own money.',
    losses: '',
  },
  near: {
    name: 'NEAR Intents',
    how: 'Solvers compete to fill your transfer, and it is settled on the NEAR network.',
    losses: 'October 2026: $3.8 million was withdrawn through a contract bug. The team promised to compensate users in full.',
  },
  cctp: {
    name: 'Circle CCTP',
    how: 'Circle, the issuer of USDC, destroys the coins on one network and issues them on the other. It moves USDC only. On some sites you claim the coins yourself and pay gas on the destination network.',
    losses: '',
  },
} as const;
export type BridgeId = keyof typeof BRIDGES;

export interface BridgeCost {
  id: BridgeId;
  name: string;
  /** taken out of the amount */
  fee: number;
  /** paid separately in the coin of the source network */
  network: number;
  total: number;
  received: number;
  /** null: waits for final settlement, 15–19 minutes */
  seconds: number | null;
}

/** Costs of every bridge that has a quote for this direction, cheapest first. */
export function bridgeCosts(from: string, to: string, amount: number): BridgeCost[] {
  const quotes = (MEASURED.quotes as Record<string, Partial<Record<BridgeId, Quote>>>)[`${from}>${to}`];
  if (!quotes || !(amount > 0)) return [];
  return (Object.keys(quotes) as BridgeId[]).map((id) => {
    const { fee: [small, large], message, gas, seconds } = quotes[id]!;
    // a straight line through the two measured amounts: a fixed part and a share of the transfer
    const fee = Math.min(amount, Math.max(0, small + ((large - small) / 9000) * (amount - 1000)));
    const network = message + gas;
    const waits = id === 'cctp' && SLOW_FINALITY.includes(from);
    return {
      id, name: BRIDGES[id].name, fee, network, total: fee + network, received: amount - fee,
      seconds: waits ? null : id === 'cctp' ? 60 : seconds,
    };
  }).sort((a, b) => a.total - b.total);
}
