/**
 * Results of the calculators' own formulas at their default inputs, for the prose: {{gridNet|usd:2}}.
 * The text then always shows the number the calculator on the same page shows, also after a market pass.
 */
import { MARKET_SNAPSHOT, NETWORK_EH } from '../data/market-snapshot';
import { gridBot } from './grid-bot';

const { btc } = MARKET_SNAPSHOT;
const grid = gridBot({ lower: btc * 0.9, upper: btc * 1.1, grids: 20, invest: 10_000, fee: 0.001, type: 'arithmetic', vol: 0.6, spot: btc })!;

export const MARKET_DERIVED: Record<string, number> = {
  networkEh: NETWORK_EH,
  gridStep: grid.step,
  gridNet: grid.netPerCycle,
  gridFee: grid.feePerCycle,
  gridPace: grid.cyclesPerDay,
  gridDay: grid.netPerDay,
  gridDays: grid.daysInRange,
  gridFall: -grid.atLower,
  gridRise: grid.atUpper,
  gridCover: Math.ceil(-grid.atLower / grid.netPerCycle),
};
