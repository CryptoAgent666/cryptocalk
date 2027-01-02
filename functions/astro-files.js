/**
 * Scripts, styles and fonts (/_astro/*). Cloudflare serves the ones of the current build from this Worker's own files and
 * never asks the host, so this code runs only for what those files lack: a file of an earlier build that an open page
 * still wants, or one whose name differs because Cloudflare's build does not have the CoinGecko key.
 *
 * Since January 2027 some requests from Cloudflare to the host hang for 19 seconds and end in 522. One file that hangs
 * keeps a calculator from starting, so a second request goes out when the first is late, then a third, and the first good
 * answer wins.
 */
const LATE = 2_000; // ms until the next try
const TRIES = 4;
const GIVE_UP = 15_000;
const KEEP = ["content-type", "cache-control", "last-modified", "etag"];

const timer = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function handleAstroFile(request, ctx) {
  if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method Not Allowed", { status: 405 });
  const { origin, pathname } = new URL(request.url);
  // One copy for everybody. By itself Cloudflare keeps two: Chrome and Safari send an Origin header, Firefox does not.
  const key = new Request(origin + pathname);
  const cached = await caches.default.match(key);
  if (cached) return cached;

  const stop = new AbortController();
  // The mark in the address makes a try a request of its own: the same address would wait for the one that hangs.
  const ask = async (n) => {
    const res = await fetch(`${key.url}${n ? `?try=${n}` : ""}`, { signal: stop.signal });
    if (res.status >= 500) throw new Error(String(res.status));
    const headers = new Headers(KEEP.flatMap((name) => (res.headers.has(name) ? [[name, res.headers.get(name)]] : [])));
    // Read to the end here: an answer can also hang half way.
    return new Response(await res.arrayBuffer(), { status: res.status, headers });
  };
  const answer = new Promise((resolve) => {
    let started = 0;
    let failed = 0;
    const next = () => {
      if (started === TRIES || stop.signal.aborted) return;
      const mine = started++;
      ask(mine).then(resolve, () => {
        failed += 1;
        if (failed === TRIES) resolve(null);
        else if (mine === started - 1) next(); // failed before it was late
      });
      void timer(LATE).then(() => { if (mine === started - 1) next(); });
    };
    next();
  });
  const res = await Promise.race([answer, timer(GIVE_UP).then(() => null)]);
  stop.abort();
  if (!res) return new Response("The server does not answer", { status: 504, headers: { "cache-control": "no-store" } });
  if (res.status === 200) ctx.waitUntil(caches.default.put(key, res.clone()));
  return res;
}
