/** Result of a perpetual futures position with isolated margin. Rates and fees in percent, size = value at entry. */
export interface PerpInput {
  direction: 'long' | 'short';
  entry: number;
  exit: number;
  size: number;
  leverage: number;
  fundingPct: number;
  hours: number;
  entryFeePct: number;
  exitFeePct: number;
  maintenancePct: number;
}

export function perpetual(i: PerpInput) {
  if (!(i.entry > 0) || !(i.size > 0) || !(i.leverage > 0)) return null;
  const side = i.direction === 'long' ? 1 : -1;
  const margin = i.size / i.leverage;
  const exitValue = i.size * (i.exit / i.entry);
  const pricePnl = side * (exitValue - i.size);
  // A positive rate is paid by longs to shorts, a negative one by shorts to longs. fundingPaid < 0 = money received.
  const fundingPaid = side * i.size * (i.fundingPct / 100) * (i.hours / 8);
  const fees = i.size * (i.entryFeePct / 100) + exitValue * (i.exitFeePct / 100);
  const net = pricePnl - fundingPaid - fees;
  // Same convention as the liquidation calculator: the loss reaches the margin minus the maintenance margin.
  const liquidation = Math.max(0, i.entry * (1 - side * (1 / i.leverage - i.maintenancePct / 100)));
  const liquidated = side === 1 ? i.exit <= liquidation : i.exit >= liquidation;
  const equity = margin + net;
  return {
    margin, pricePnl, fundingPaid, fees, net,
    roe: (net / margin) * 100,
    liquidation, liquidated,
    leverageAtExit: equity > 0 ? exitValue / equity : null,
  };
}
