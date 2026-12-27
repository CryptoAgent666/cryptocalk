# CryptoCalk — Deployment Guide

> This documents the **actual** production setup (shared hosting + Cloudflare + a small Worker),
> not generic platform guides. Last verified: 2026-06-10.

## Production topology

| Piece | What serves it |
|---|---|
| Static site (all pages) | Shared hosting (nginx) behind Cloudflare. Live docroot is `~/cryptocalk.com/dist/` on the host; `httpdocs/` is a secondary synced copy. |
| `/api/contact` + `/{lang}/contact` POST | Cloudflare Worker (`worker.js`, routes in `wrangler.toml`) → `functions/api/contact.js` (Resend + optional Turnstile). |
| `/api/whattomine?kind=asic\|gpu` GET | Same Worker → `functions/api/whattomine.js`: relays whattomine `asic.json` / `coins.json` for the ASIC and GPU mining calculators (feed chosen by name, never by URL; 10-min Cache API copy, stale copy up to 24 h if whattomine is down; CORS for the app's `https://localhost`). |
| Android app | Capacitor wrapper; web bundle updated OTA from `https://ota.cryptocalk.com` (self-hosted, `ota-backend-vps/`). |

## Site deploy

```bash
bash scripts/deploy.sh             # npm run build + FTPS upload + Cloudflare purge + CDN verify
bash scripts/deploy.sh --no-build  # deploy an existing dist/
```

Requirements:
- `.ftp-credentials` (gitignored): `host=`, `user=`, `pass=`, `remote_path=`
- `.cf-credentials` (gitignored, optional): `zone_id=`, `api_token=` (Zone → Cache Purge) — without it the purge step is skipped.

The script's upload order is load-bearing — don't "simplify" it:
1. Immutable `/_astro/` hashed assets first (full mirror, `--ignore-time` — the server clock is ~3h behind).
2. HTML last, with local mtimes stamped far-future so same-byte-size HTML (changed chunk refs) still re-uploads.
3. Same two steps again into the secondary `httpdocs/` copy.
4. Cloudflare `purge_everything`, then a CDN check that every `/_astro/*.js` returns 200.

Worker deploy (only when `worker.js`/`functions/` change): `npx wrangler deploy` (reads `./dist` for the assets binding — build first; the `/contact` pages are served from that upload, so deploy from the same `dist/` that went to FTP). Needs a wrangler login with Workers write scopes — `wrangler whoami` must list more than `account (read)` / `user (read)`. Secrets (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `TURNSTILE_SECRET`) live in Cloudflare, not in the repo. Local function testing: copy `.dev.vars.example` → `.dev.vars`, then `npm run build && npx wrangler dev`.

## Android OTA

```bash
npm run ota:publish        # build, zip the web bundle, upload bundle then manifest (order matters)
```

Publishes over the same `.ftp-credentials` to the OTA host. The manifest is uploaded **after** the
bundle so clients never see a manifest pointing at a missing zip. Native releases (versionCode bumps,
plugin changes) still go through Play Console — see `play-store-listing.md` and `android/`.

## Pages closed to search

`src/data/prune-noindex.json` lists pathnames that get `noindex`, are left out of the sitemap and get no hreflang link
(`astro.config.mjs`, `Layout.astro`). **It is empty since 2026-12-28**: the owner opened the last 19 Russian calculator
pages. The old generator, `~/Projects/DATA_HUB/_cryptocalk_prune_set.py`, writes straight into this repo with the June 2026
policy and would close them again, so do not run it.

## Environment notes

- The site is fully static (no SSR); `dist/` is **never committed** — every deploy builds it.
- Sitemap: `/sitemap-index.xml` (postbuild also copies it to `/sitemap.xml`).
- Legacy localized calculator URLs are redirected via `dist/_redirects` (generated from `public/_redirects`);
  `npm run verify:slug-migration` checks them after every build.
- Node 18+ (CI uses 22).
