// JSON that the Worker fetches from elsewhere for the calculators, with a copy kept in the colo's Cache API.
//
// The copy is served as fresh for `freshSeconds`. After that the next request loads it again, and if the source is
// down or answers with something unusable, the old copy (up to `staleSeconds`) is served instead of an error.

// The site itself is same-origin and needs no CORS. The Android app serves its pages
// from https://localhost (Capacitor, androidScheme https), the iOS build from
// capacitor://localhost: both call https://cryptocalk.com/api/… directly.
const ALLOWED_ORIGINS = new Set([
  "https://cryptocalk.com",
  "https://www.cryptocalk.com",
  "https://localhost",
  "capacitor://localhost",
]);

function corsHeaders(origin) {
  const headers = { vary: "Origin" };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers["access-control-allow-origin"] = origin;
    headers["access-control-expose-headers"] = "X-Cache, X-Fetched-At";
  }
  return headers;
}

export function jsonError(error, status, origin, extra = {}) {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
      ...corsHeaders(origin),
      ...extra,
    },
  });
}

/** Answers everything that is not a GET, otherwise null. */
export function notGet(request) {
  const origin = request.headers.get("origin");
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "access-control-allow-methods": "GET, OPTIONS",
        "access-control-max-age": "86400",
        ...corsHeaders(origin),
      },
    });
  }
  return request.method === "GET" ? null : jsonError("method_not_allowed", 405, origin, { allow: "GET, OPTIONS" });
}

/**
 * @param key    path and query that name the copy, whatever else the visitor's address carries (?cb=… etc.)
 * @param load   gives the body as text, or throws. Gets the old copy, or null.
 */
export async function cachedJson({ request, ctx, key, freshSeconds, staleSeconds, load }) {
  const origin = request.headers.get("origin");
  const respond = (body, fetchedAt, cacheState) => {
    const ageSeconds = Math.max(0, Math.floor((Date.now() - fetchedAt) / 1000));
    return new Response(body, {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": `public, max-age=${Math.max(0, freshSeconds - ageSeconds)}`,
        "x-cache": cacheState,
        "x-fetched-at": new Date(fetchedAt).toISOString(),
        "x-robots-tag": "noindex",
        ...corsHeaders(origin),
      },
    });
  };

  const cacheKey = new Request(new URL(key, request.url));
  const cache = caches.default;
  const cached = await cache.match(cacheKey);
  let cachedBody = null;
  let cachedAt = 0;
  if (cached) {
    cachedAt = Number(cached.headers.get("x-fetched-at-ms")) || 0;
    cachedBody = await cached.text();
    if (Date.now() - cachedAt < freshSeconds * 1000) return respond(cachedBody, cachedAt, "HIT");
  }

  try {
    const body = await load(cachedBody);
    const fetchedAt = Date.now();
    ctx.waitUntil(
      cache.put(
        cacheKey,
        new Response(body, {
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": `public, max-age=${staleSeconds}`,
            "x-fetched-at-ms": String(fetchedAt),
          },
        }),
      ),
    );
    return respond(body, fetchedAt, "MISS");
  } catch (err) {
    if (cachedBody !== null) return respond(cachedBody, cachedAt, "STALE");
    console.error(`${key}: ${err && err.message}`);
    return jsonError("upstream_unavailable", 502, origin);
  }
}
