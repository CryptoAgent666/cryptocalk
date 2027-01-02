// Relay for the two whattomine feeds the ASIC and GPU mining calculators read.
//
// Not an open proxy: the client picks a feed by NAME (?kind=asic|gpu), never by URL,
// and only the two upstreams below can ever be fetched. A malformed body is never cached.
import { cachedJson, jsonError, notGet } from "./cached-json.js";

const FEEDS = {
  asic: "https://whattomine.com/asic.json",
  gpu: "https://whattomine.com/coins.json",
};

const UPSTREAM_TIMEOUT_MS = 5000;

async function fetchFeed(upstream) {
  const res = await fetch(upstream, {
    headers: {
      accept: "application/json",
      "user-agent": "cryptocalk.com mining calculators (+https://cryptocalk.com/methodology/)",
    },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`upstream HTTP ${res.status}`);
  const text = await res.text();
  const data = JSON.parse(text);
  const coins = data && data.coins;
  if (!coins || typeof coins !== "object" || Array.isArray(coins) || Object.keys(coins).length === 0) {
    throw new Error("upstream payload has no coins");
  }
  return text;
}

export async function handleWhattomine(request, ctx) {
  const refused = notGet(request);
  if (refused) return refused;
  const kind = new URL(request.url).searchParams.get("kind");
  const upstream = Object.hasOwn(FEEDS, kind) ? FEEDS[kind] : null;
  if (!upstream) return jsonError("unknown_feed", 400, request.headers.get("origin"));
  return cachedJson({
    request,
    ctx,
    key: `/api/whattomine?kind=${kind}`,
    freshSeconds: 600,
    staleSeconds: 86400,
    load: () => fetchFeed(upstream),
  });
}
