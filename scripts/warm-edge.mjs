#!/usr/bin/env node
/**
 * Puts the freshly deployed site into Cloudflare's cache and checks it on the way. Called by deploy.sh after the purge.
 *
 * Why it repeats: some requests from Cloudflare to the host hang or end in 522 (since January 2027). A page opened while
 * one of its scripts hangs shows a calculator that does not react. A file that has reached the cache is safe, so every
 * address is asked again until Cloudflare answers from its cache (HIT), for at most MAX_MINUTES.
 *
 * Scripts and fonts are asked for twice. Chrome and Safari send an Origin header with them, Firefox does not, and
 * Cloudflare keeps a separate copy for each. Until January 2, 2027 only Firefox's copy was filled here, so for everybody
 * else the calculators still waited for the host.
 *
 *   node scripts/warm-edge.mjs            # pages of the sitemap, hashed assets, dictionary, price history, link pictures
 *   MAX_MINUTES=5 node scripts/warm-edge.mjs
 *
 * Exit code 1 when a file answers 404 (it did not reach the host), 0 otherwise: a cold page is not a failed deploy.
 */
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://cryptocalk.com';
const DIST = path.join(process.cwd(), 'dist');
const THREADS = 3; // more at once and the host starts to hang more often
const TIMEOUT = 15_000;
const deadline = Date.now() + Number(process.env.MAX_MINUTES || 12) * 60_000;

const pages = [...fs.readFileSync(path.join(DIST, 'sitemap-0.xml'), 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
const filesOf = (dir) => (fs.existsSync(path.join(DIST, dir)) ? fs.readdirSync(path.join(DIST, dir)) : [])
  .filter((f) => fs.statSync(path.join(DIST, dir, f)).isFile())
  .map((f) => `${SITE}/${dir}/${f}`);
// Pictures for links, with the ?v= the pages name them by: a messenger asks once and does not come back.
const pictures = new Set(pages.flatMap((url) => {
  const html = path.join(DIST, new URL(url).pathname, 'index.html');
  return fs.existsSync(html) ? (fs.readFileSync(html, 'utf8').match(/(?<=property="og:image" content=")[^"]+/) ?? []) : [];
}));
const WITH_ORIGIN = ' (as Chrome and Safari ask)';
const assets = filesOf('_astro');
const all = [...assets.filter((url) => /\.(js|woff2)$/.test(url)).map((url) => url + WITH_ORIGIN),
  ...assets, `${SITE}/i18n/ru.js`, ...pages, ...filesOf('data/price-history'), ...pictures];

const state = new Map(all.map((url) => [url, 'not asked']));

async function ask(entry) {
  const url = entry.replace(WITH_ORIGIN, '');
  const headers = { 'user-agent': 'CryptoCalk-cache-warmer', 'accept-encoding': 'br, gzip', ...(url !== entry && { origin: SITE }) };
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT), headers });
    await res.arrayBuffer(); // an answer that is not read to the end may not be stored
    if (res.status !== 200) return String(res.status);
    return res.headers.get('cf-cache-status') || 'no cache header';
  } catch {
    return 'no answer';
  }
}

// STALE and UPDATING are also answers from the cache; BYPASS, DYNAMIC and the contact pages (a Worker) never become a HIT.
const done = (s) => ['no cache header', 'HIT', 'STALE', 'UPDATING', 'REVALIDATED', 'BYPASS', 'DYNAMIC', '404'].includes(s);

let round = 0;
while (Date.now() < deadline) {
  const queue = all.filter((url) => !done(state.get(url)));
  if (queue.length === 0) break;
  round += 1;
  if (round > 2) await new Promise((r) => setTimeout(r, 5_000));
  await Promise.all(Array.from({ length: THREADS }, async () => {
    for (let url = queue.shift(); url && Date.now() < deadline; url = queue.shift()) state.set(url, await ask(url));
  }));
  const cold = all.filter((url) => !done(state.get(url)));
  console.log(`  round ${round}: ${all.length - cold.length} of ${all.length} in the cache`);
}

const missing = all.filter((url) => state.get(url) === '404');
const cold = all.filter((url) => !done(state.get(url)));
for (const url of missing) console.log(`  ⚠️ 404: ${url}`);
for (const url of cold.slice(0, 15)) console.log(`  ⚠️ still not cached (${state.get(url)}): ${url}`);
console.log(missing.length || cold.length
  ? `⚠️ ${missing.length} missing, ${cold.length} not in the cache. Run "node scripts/warm-edge.mjs" again later.`
  : `✅ All ${all.length} pages and files answer from Cloudflare's cache.`);
process.exit(missing.length ? 1 : 0);
