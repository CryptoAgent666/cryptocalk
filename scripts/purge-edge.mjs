#!/usr/bin/env node
/**
 * Empties Cloudflare's cache of everything a deploy can change, and leaves the hashed files of _astro alone: they never
 * change, and after a full purge each of them had to come from the host again, where a hanging request left a dead
 * calculator. Called by deploy.sh.
 *
 * By address prefix, because that also covers the copies with a query ("Share" links). Not by Cache-Tag: nginx at
 * Hoster.kz serves the files itself and passes on only Cache-Control, so a tag never reaches Cloudflare, while the purge
 * still answers "success" (found on 2 January 2027). For the same reason the result is checked here on a real page.
 *
 *   node scripts/purge-edge.mjs          # reads zone_id and api_token from .cf-credentials, page names from dist/
 *   node scripts/purge-edge.mjs --all    # the whole cache
 *
 * Exit code 1 when the request failed or a page is still the old copy.
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'cryptocalk.com';
const CHECK = [`https://${HOST}/`, `https://${HOST}/ru/`, `https://${HOST}/tax-calculator/`];
const PER_REQUEST = 30; // the limit of the free plan
const creds = fs.readFileSync('.cf-credentials', 'utf8');
const value = (name) => creds.match(new RegExp(`^${name}=["']?([^"'\\s]+)`, 'm'))?.[1];

async function purge(body) {
  const res = await fetch(`https://api.cloudflare.com/client/v4/zones/${value('zone_id')}/purge_cache`, {
    method: 'POST',
    headers: { authorization: `Bearer ${value('api_token')}`, 'content-type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  });
  const answer = await res.json();
  if (!answer.success) throw new Error(`Cloudflare: ${JSON.stringify(answer.errors)}`);
}

/** Seconds a copy has been in the cache; 0 when the page came from the host; null when there was no answer. */
async function age(url) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(25_000), headers: { 'user-agent': 'CryptoCalk-cache-check' } });
    await res.arrayBuffer();
    return res.status === 200 ? Number(res.headers.get('age') || 0) : null;
  } catch {
    return null;
  }
}

const KEEP = new Set(['_astro', '.htaccess', '_headers', '_redirects', 'index.html', '404.html']);
const prefixes = fs.readdirSync('dist', { withFileTypes: true })
  .filter((e) => !KEEP.has(e.name) && !e.name.startsWith('.DS'))
  .map((e) => `${HOST}/${e.name}${e.isDirectory() ? '/' : ''}`);

const started = Date.now();
try {
  if (process.argv.includes('--all')) {
    await purge({ purge_everything: true });
  } else {
    await purge({ files: [`https://${HOST}/`] }); // its prefix would be the whole site
    for (let i = 0; i < prefixes.length; i += PER_REQUEST) await purge({ prefixes: prefixes.slice(i, i + PER_REQUEST) });
  }
} catch (error) {
  console.log(`  ⚠️ purge failed: ${error.message}`);
  process.exit(1);
}

await new Promise((resolve) => setTimeout(resolve, 3_000));
const old = [];
for (const url of CHECK) {
  const seconds = await age(url);
  if (seconds !== null && seconds > (Date.now() - started) / 1000 + 2) old.push(`${url} (${seconds} s)`);
}
if (old.length) {
  console.log(`  ⚠️ still the old copy: ${old.join(', ')}`);
  process.exit(1);
}
console.log(process.argv.includes('--all') ? '  everything' : `  the front page and ${prefixes.length} prefixes, ${path.join('dist', '_astro')} kept`);
