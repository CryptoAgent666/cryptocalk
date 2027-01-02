// The gas price on seven networks in gwei, as their own nodes suggest it (eth_gasPrice), for the gas calculator.
import { cachedJson, notGet } from "./cached-json.js";

// Public nodes, asked in this order. The names are the ones the calculator uses.
const NODES = {
  ethereum: ["https://ethereum-rpc.publicnode.com", "https://eth.drpc.org"],
  polygon: ["https://polygon-bor-rpc.publicnode.com", "https://polygon.drpc.org"],
  arbitrum: ["https://arbitrum-one-rpc.publicnode.com", "https://arbitrum.drpc.org"],
  optimism: ["https://optimism-rpc.publicnode.com", "https://optimism.drpc.org"],
  bsc: ["https://bsc-rpc.publicnode.com", "https://bsc.drpc.org"],
  avalanche: ["https://avalanche-c-chain-rpc.publicnode.com", "https://avalanche.drpc.org"],
  base: ["https://base-rpc.publicnode.com", "https://base.drpc.org"],
};

async function gasPrice(node) {
  const res = await fetch(node, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: '{"jsonrpc":"2.0","id":1,"method":"eth_gasPrice","params":[]}',
    signal: AbortSignal.timeout(2500),
  });
  if (!res.ok) throw new Error(`${node}: HTTP ${res.status}`);
  const gwei = Number((await res.json()).result) / 1e9;
  if (!(gwei > 0 && gwei < 1e6)) throw new Error(`${node}: no price`);
  // Nodes answer to the wei; three significant digits are plenty for a fee estimate
  return Number(gwei.toPrecision(3));
}

/** Networks whose nodes do not answer are left out. Throws when none does. */
export async function readGas() {
  const answers = await Promise.all(
    Object.entries(NODES).map(async ([network, [first, second]]) => {
      const gwei = await gasPrice(first).catch(() => gasPrice(second)).catch(() => null);
      return [network, gwei];
    }),
  );
  const good = answers.filter(([, gwei]) => gwei !== null);
  if (good.length === 0) throw new Error("no node answered");
  return Object.fromEntries(good);
}

export async function handleGas(request, ctx) {
  return notGet(request) ?? cachedJson({
    request,
    ctx,
    key: "/api/gas",
    freshSeconds: 60,
    // Gas moves within minutes: an hour-old price must not pass for the current one
    staleSeconds: 900,
    load: async () => JSON.stringify({ gwei: await readGas() }),
  });
}
