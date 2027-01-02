/*
 * What may come from this store, and what must not:
 * - /_astro/ files: from the store first. Their names contain a hash, so they never change.
 * - Pages and /data/ (price history): from the network; the stored copy only when there is no answer for WAIT ms or no
 *   connection. The store first would show an old page after every release (the bug of v3).
 * - Pictures and /i18n/ru.js?v=…: from the store first, their addresses change with the content.
 * - Everything else, /api/ above all: not touched. Up to v4 the live mining feed was stored on the first visit and
 *   repeated on every later one as if it were live (13 October 2026 to January 2027).
 * A new CACHE_NAME deletes the stores of all earlier versions.
 */
const CACHE_NAME = 'cryptocalk-v5';
const PRECACHE_URLS = ['/', '/favicon.svg', '/icon-192.png', '/icon-512.png', '/manifest.json'];
const WAIT = 5000;
const MAX_FILES = 250; // hashed files of old releases are never asked for again

self.addEventListener('install', (event) => {
  // One by one: with addAll a single request that hangs would throw away the whole installation.
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => Promise.allSettled(PRECACHE_URLS.map((url) => cache.add(url)))),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

async function keep(request, response) {
  if (!response.ok || response.redirected) return;
  const cache = await caches.open(CACHE_NAME);
  await cache.put(request, response);
  const files = (await cache.keys()).filter((r) => new URL(r.url).pathname.startsWith('/_astro/'));
  await Promise.all(files.slice(0, Math.max(0, files.length - MAX_FILES)).map((r) => cache.delete(r)));
}

async function storeFirst(event) {
  const stored = await caches.match(event.request);
  if (stored) return stored;
  const response = await fetch(event.request);
  event.waitUntil(keep(event.request, response.clone()));
  return response;
}

async function networkFirst(event, fallback) {
  const { request } = event;
  const network = fetch(request).then((response) => {
    event.waitUntil(keep(request, response.clone()));
    return response;
  });
  // The page itself reads what a "Share" link holds, so a copy stored without the query serves as well.
  const stored = async () => (await caches.match(request)) || (await caches.match(request, { ignoreSearch: true }));
  const late = new Promise((resolve) => setTimeout(resolve, WAIT, 'late'));
  try {
    const first = await Promise.race([network, late]);
    // 522 and its kin: Cloudflare got no answer from the host
    if (first !== 'late' && first.status < 500) return first;
    return (await stored()) || (first === 'late' ? await network : first);
  } catch {
    return (await stored()) || (fallback && (await caches.match(fallback))) || Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') event.respondWith(networkFirst(event, '/'));
  else if (url.pathname.startsWith('/data/')) event.respondWith(networkFirst(event));
  else if (url.pathname.startsWith('/_astro/') && !url.search) event.respondWith(storeFirst(event));
  else if (request.destination === 'image' || (url.pathname.startsWith('/i18n/') && url.search)) event.respondWith(storeFirst(event));
});
