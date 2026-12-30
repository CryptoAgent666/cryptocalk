#!/usr/bin/env node
/**
 * Asks LI.FI what each bridge would charge for the same USDC transfer and writes
 * src/data/bridge-quotes.json for the Bridge Comparator.
 *
 * Every direction between the seven networks is asked for $1,000 and $10,000; the calculator draws a
 * line between the two. LI.FI's own 0.25% is taken out, because a person who opens the bridge itself
 * does not pay it. Nothing is signed or sent: these are price requests.
 *
 *   node scripts/measure-bridge-quotes.mjs             # all 42 directions
 *   node scripts/measure-bridge-quotes.mjs --missing   # only the directions the file does not have
 *
 * Without a key LI.FI answers about 100 requests in two hours, and a full run needs 84. If it stops
 * with 429, wait and run it with --missing. Run it with the market update.
 */
import fs from 'node:fs';

const OUT = 'src/data/bridge-quotes.json';
const NETWORKS = {
  Ethereum: [1, '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', 6],
  Arbitrum: [42161, '0xaf88d065e77c8cC2239327C5EDb3A432268e5831', 6],
  Optimism: [10, '0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85', 6],
  Base: [8453, '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', 6],
  Polygon: [137, '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359', 6],
  BSC: [56, '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d', 18],
  Solana: [1151111081099710, 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', 6],
};
/** LI.FI's name of a bridge → ours */
const BRIDGES = {
  across: 'across', relaydepository: 'relay', stargateV2: 'stargate', mayan: 'mayan', near: 'near', polymerStandard: 'cctp',
};
// any addresses will do for a price request
const EVM = '0x552008c0f6870c2f77e5cC1d2eb9bdff03e30Ea0';
const SOL = '7BgBvyjrZX1YKz4oh9mjb8ZScatkkwb8DzFx7LoiVkM3';
const AMOUNTS = [1000, 10000];

const round = (x) => Math.round(x * 1000) / 1000;

async function quotes(from, to, amount) {
  const [fromId, fromToken, fromDecimals] = NETWORKS[from];
  const [toId, toToken, toDecimals] = NETWORKS[to];
  const res = await fetch('https://li.quest/v1/advanced/routes', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    signal: AbortSignal.timeout(40_000),
    body: JSON.stringify({
      fromChainId: fromId, toChainId: toId, fromTokenAddress: fromToken, toTokenAddress: toToken,
      fromAmount: String(BigInt(amount) * 10n ** BigInt(fromDecimals)),
      fromAddress: from === 'Solana' ? SOL : EVM, toAddress: to === 'Solana' ? SOL : EVM,
      options: { order: 'CHEAPEST', allowSwitchChain: false },
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const out = {};
  for (const route of (await res.json()).routes) {
    const parts = route.steps.flatMap((s) => s.includedSteps || []);
    const crossings = parts.filter((s) => s.type === 'cross');
    if (crossings.length !== 1 || parts.some((s) => s.type === 'swap')) continue;
    const name = BRIDGES[crossings[0].tool];
    if (!name) continue;
    const costs = route.steps.flatMap((s) => s.estimate.feeCosts || []);
    const own = costs.some((c) => c.name === 'LIFI Fixed Fee') ? amount * 0.0025 : 0;
    const got = Number(BigInt(route.toAmount)) / 10 ** toDecimals;
    out[name] = {
      fee: Math.max(0, round(amount - got - own)),
      message: round(costs.filter((c) => !c.included).reduce((sum, c) => sum + Number(c.amountUSD), 0)),
      gas: round(route.steps.flatMap((s) => s.estimate.gasCosts || []).reduce((sum, g) => sum + Number(g.amountUSD), 0)),
      seconds: route.steps.reduce((sum, s) => sum + (s.estimate.executionDuration || 0), 0),
    };
  }
  return out;
}

const names = Object.keys(NETWORKS);
const previous = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { quotes: {} };
const missingOnly = process.argv.includes('--missing');
const todo = names.flatMap((from) => names.filter((to) => to !== from).map((to) => [from, to]))
  .filter(([from, to]) => !missingOnly || !previous.quotes[`${from}>${to}`]);
const result = missingOnly ? { ...previous.quotes } : {};
let failed = 0;

const queue = [...todo];
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let pair = queue.shift(); pair; pair = queue.shift()) {
    const [from, to] = pair;
    try {
      const [small, large] = await Promise.all(AMOUNTS.map((amount) => quotes(from, to, amount)));
      const row = {};
      for (const name of Object.values(BRIDGES)) {
        if (!small[name] || !large[name]) continue;
        const { message, gas, seconds } = small[name];
        row[name] = { fee: [small[name].fee, large[name].fee], message, gas, seconds };
      }
      result[`${from}>${to}`] = row;
    } catch (e) {
      failed += 1;
      console.log(`${from} > ${to}: ${e.message}`);
    }
  }
}));

const ordered = Object.fromEntries(names.flatMap((from) => names.map((to) => `${from}>${to}`))
  .filter((key) => result[key] && Object.keys(result[key]).length > 0).map((key) => [key, result[key]]));
if (failed > 0 && !missingOnly && Object.keys(ordered).length < Object.keys(previous.quotes).length) {
  console.log('Fewer directions than before: the file is left as it was.');
  process.exit(1);
}
const asOf = missingOnly && previous.asOf ? previous.asOf : new Date().toISOString().slice(0, 10);
fs.writeFileSync(OUT, `${JSON.stringify({ asOf, quotes: ordered }).replace(/("[A-Za-z]+>[A-Za-z]+":)/g, '\n    $1')}\n`);
console.log(`${Object.keys(ordered).length} of 42 directions, ${failed} failed`);
process.exit(failed ? 1 : 0);
