# CryptoCalk consolidation plan (draft for approval, 2026-12-11)

## Why
Health check 2026-12-11 (`DATA_HUB/_cryptocalk_health_probe.py`):
- **AdSense: $0.00 ever.** Site state in AdSense = `NEEDS_ATTENTION` (never approved; auto ads not even enabled).
  ~14,000 page views since September, 0 ad impressions. Other fleet sites on the same account are `READY`.
- **Google: 220 impressions / 6 clicks in 28 days; 190 clicks in all of 2026.** Pages are indexed (URL Inspection
  PASS 20/20) but rank 60–90 site-wide since the 3 Jun 2026 core update. Organic traffic is ~90% Bing/DuckDuckGo,
  and Bing fell ~3x from early November.
- **Footprint:** 128 calculators × 6 languages = 1,294 built pages, ~1.2 million words of prose (seo-ext alone
  ~660k), ~2,000 words per page. Each market move costs thousands of edits (10 Dec: ~2,000).
- **Demand is concentrated:** 55 calculators carry 85% of 2026 Google clicks and 89% of engaged visits.
  By language (engaged landing sessions, 2026): EN 2,747 · RU 118 · PT 35 · ES 24 · TR 20 · HI 4.

Both the Google demotion and the AdSense rejection point at the same thing: a large, templated, thin-per-page
footprint in a YMYL niche. The plan shrinks it to a site that is small, deep and maintainable.

## Phase 0 — you (≈15 min, before anything is deleted)
1. **AdSense → Sites → cryptocalk.com:** read the exact reason (built-in browser is not signed in to Google).
   Do NOT press "Request review" yet unless the reason is technical (ownership, site down, ads.txt).
2. **Search Console → Security & Manual actions:** confirm "No issues detected" (never checked since June; no API).
3. **Bing Webmaster Tools:** is cryptocalk.com verified? If yes, look at Search Performance around 1–8 Nov and at
   Site Scan / Recommendations. Bing is now the only working channel.

## Phase 1 — calculators: 128 → 55 (one session)
> **Done 2026-12-11** (commit `e603dde3e`): 30 tools became tabs on 19 pages (two more than planned:
> risk-reward and concentrated-liquidity got tabs instead of a plain redirect), 15 duplicates and 28 tools
> retired, 801 RewriteRules verified on a local Apache before deploy, build 674 HTML / sitemap 194,
> Kaspa task rewritten, ledger rows of retired calculators set to `removed` (the monitor retired them itself).
> Left for Phase 3: dead ui-strings of the deleted components in `src/i18n/ui-strings/*`.
- **Keep 55** (table A). **Merge 45** into a kept sibling (table B): `redirect` = target already does the job,
  `absorb` = the target gains the source's distinct output as a mode/tab first (29 of them). **Remove 28** (table C).
- Every removed or merged URL (all languages) gets a **301 in `public/.htaccess`** — verified 2026-12-11 that this
  host (Plesk/Apache behind Cloudflare) executes `.htaccess` rewrites; `_redirects` is ignored here.
  Deploy never deletes remote files, so the old directories stay but the 301 wins.
- Update everything that lists calculators: category hubs, related-calculators, homepage grid, search index,
  sitemap, llms.txt, internal links in prose (dead-link scan of `dist`), the app bundle (OTA).
- **Dependencies to carry:** `mining-coin-switcher` folds into `gpu-mining` → the Kaspa monthly task loses surface B
  (rewrite `cryptocalk-kaspa-emission-2027-01` in the same session). Removed components drop out of the constants
  ledger and the DATA_HUB monitor (dust 546, MSTR, on-chain, crypto-inheritance merge).

## Phase 2 — languages: keep EN + RU, retire ES / PT / TR / HI (same or next session)
> **Done 2026-12-11** (commits `4fa3b999a`, `51bb6579d`, `14d88792b`): ES retired as well (default kept).
> 480 locale pages 301 to the English page their own `hreflang="en"` named; the 582 Phase-1 locale rules now go
> straight to the English target; anything else under /es|pt|tr|hi/ drops the prefix. 2,264 redirect cases passed
> on a local Apache with the old locale folders still on disk. 1,172 language-keyed properties stripped from
> data/pages/components by a TypeScript-AST pass; EN/RU HTML byte-identical apart from two inline dictionaries.
> Build 194 HTML (was 674), sitemap 124 (72 EN + 52 RU, was 194); calculator-*.ts 3.7 MB → 1.3 MB.
- 301 every ES/PT/TR/HI page to its EN equivalent; remove the language switcher entries, hreflang, locale hubs.
- Cuts translation maintenance from 6 editions to 2. RU stays: it is the only non-EN locale with real demand.
- **Decision for you:** ES is the one borderline case (24 engaged visits in 2026, but a big market). Default: retire.

## Phase 3 — content: depth instead of volume (1–2 sessions)
> **Part 1 done 2026-12-11** (commits `763f0936d`…`16389e3ca`): scenarios, checklist, execution, hygiene and
> validation retired on every template page (31 EN + 55 RU), FAQ capped at 5 (schema = visible), HowTo built only
> from visible sections. Template prose EN ~1,760 → ~950 words, RU ~925 → ~655. Dead prose deleted from data
> (incl. EN blocks of the 24 hand-written EN pages, never rendered). 49 noindexed `/ru/<en-slug>/` copies → 301.
> 892 dead RU UI strings removed (`ru.js` 278 → 190 KB); 63 missing RU strings added (tax/inheritance notes had
> been English on RU pages since June). Build 145 HTML, sitemap 124.
> **Part 2 done 2026-12-11** (commit `15f5f01f4`): 30 generic advice sections removed from the 24 hand-written EN
> pages (median 2,008 → 1,639 words); FAQ ≤5 from one list that feeds both the visible FAQ and the schema (141 of
> 147 schema answers had drifted); page dates from `calculator-updated.ts`.
> **Market snapshot done 2026-12-11** (commits `22a256591`, `1f9fcf191`; live + OTA 1.7.24 on 12.12): worked examples
> and 20 calculator defaults read `src/data/market-snapshot.ts`; 135 prose figures are `{{expr|fmt}}` templates, a `!`
> guard fails the build when an example stops making sense at a new snapshot. 39 stale figures fixed on the way.
> **Still open:** one unique data block per page.
- For each of the 55 × EN+RU pages: a short, unique explanation of what the calculator does, one worked example
  produced by the calculator itself, 3–5 FAQ — target **600–900 words instead of ~2,000**. The long programmatic
  seo-ext sections go. Each page gets something no template can produce: live data (exchange fee tables, funding
  rates, gas), a sourced table, or a real comparison.
- **Market numbers stop living in prose:** worked examples read prices from one dated snapshot module
  (`src/data/market-snapshot.ts`), so the next BTC move is a one-file change, not 2,000 edits.

## Phase 4 — monetisation (after Phases 1–3 are live)
- Publish an AdSense **CMP** message for EEA/UK/CH (cryptocalk is one of three fleet sites without one).
- **Request AdSense review** with the reason from Phase 0 addressed.
- Re-run the health probe at 4 and 8 weeks; recovery in Google normally lands only at the next core update.

## Phase 5 — off-site (ongoing, mostly you)
Reddit/crypto communities, GitHub, Product Hunt, Wikidata — the site has almost no external signals.

## What stays the same
Monthly Kaspa/DASH protocol tasks, the constants ledger for kept calculators, the Android app (now ~55 tools).


## Table A — keep (55)
slug | category | Google clicks 2026 | Google impressions 2026 | GA engaged sessions 2026
---|---|---|---|---
bridge-comparator | gas-fees | 1 | 147 | 308
what-if | profit-loss | 1 | 164 | 207
nft-rarity-calculator | profit-loss | 0 | 20 | 146
position-size-calculator | trading-tools | 4 | 36 | 182
mining-calculator | mining | 0 | 563 | 138
liquidation-calculator | trading-tools | 14 | 793 | 46
tp-sl-calculator | trading-tools | 23 | 430 | 20
gas-calculator | gas-fees | 9 | 617 | 76
leverage-calculator | trading-tools | 2 | 197 | 63
satoshi-converter | converters | 5 | 1,386 | 48
profit-calculator | profit-loss | 0 | 208 | 93
converter | converters | 0 | 379 | 68
staking-calculator | defi-yield | 1 | 575 | 67
airdrop-calculator | tax-reporting | 4 | 158 | 26
lightning-network-fee-calculator | gas-fees | 0 | 3 | 40
slippage-calculator | gas-fees | 11 | 699 | 6
tax-calculator | tax-reporting | 1 | 566 | 61
dca-calculator | investment | 2 | 241 | 54
margin-calculator | trading-tools | 7 | 396 | 15
asic-mining-calculator | mining | 7 | 962 | 17
options-calculator | trading-tools | 1 | 29 | 38
nft-profit-calculator | profit-loss | 8 | 2,179 | 4
break-even-calculator | profit-loss | 4 | 1,695 | 47
gpu-mining-calculator | mining | 4 | 2,174 | 15
vesting-calculator | tax-reporting | 0 | 0 | 25
market-cap-calculator | investment | 2 | 783 | 22
gwei-converter | converters | 2 | 321 | 14
pip-calculator | trading-tools | 0 | 4 | 19
crypto-correlation-calculator | investment | 1 | 12 | 15
uniswap-calculator | defi-yield | 3 | 444 | 11
portfolio-calculator | investment | 0 | 60 | 57
exchange-fees | gas-fees | 2 | 302 | 9
impermanent-loss-calculator | defi-yield | 1 | 526 | 12
looping-yield-calculator | defi-yield | 4 | 22 | 5
compound-calculator | defi-yield | 0 | 89 | 13
yield-farming-calculator | defi-yield | 4 | 307 | 1
flash-loan-calculator | defi-yield | 2 | 50 | 6
perpetual-futures-calculator | trading-tools | 1 | 31 | 10
validator-calculator | defi-yield | 0 | 70 | 10
difficulty-calculator | mining | 3 | 589 | 1
var-calculator | trading-tools | 3 | 273 | 2
arbitrage-calculator | trading-tools | 0 | 6 | 11
rebalancing-calculator | investment | 3 | 267 | 2
funding-rate-calculator | trading-tools | 2 | 291 | 2
hashrate-converter | converters | 1 | 343 | 3
grid-trading-calculator | trading-tools | 1 | 14 | 4
polymarket-odds-calculator | trading-tools | 1 | 74 | 2
sharpe-calculator | trading-tools | 1 | 81 | 1
stock-to-flow-calculator | investment | 0 | 48 | 3
halving-calculator | mining | 0 | 29 | 3
crypto-loan-calculator | defi-yield | 0 | 14 | 3
trade-expectancy-calculator | trading-tools | 0 | 93 | 2
apy-apr-calculator | defi-yield | 0 | 352 | 1
tax-loss-harvesting-calculator | tax-reporting | 0 | 2 | 1
inheritance-tax-calculator | tax-reporting | 0 | 17 | 0

## Table B — merge (45)
slug | into | mode | Google clicks | impressions | GA engaged
---|---|---|---|---|---
mining-roi-calculator | asic-mining-calculator | absorb | 1 | 539 | 0
cross-chain-bridge-calculator | bridge-comparator | absorb | 0 | 30 | 88
compound-interest-calculator | compound-calculator | redirect | 1 | 8 | 0
lending-calculator | crypto-loan-calculator | absorb | 0 | 19 | 1
loan-calculator | crypto-loan-calculator | redirect | 1 | 10 | 0
dva-calculator | dca-calculator | absorb | 0 | 10 | 0
exchange-fee-comparator | exchange-fees | absorb | 0 | 16 | 7
futures-basis-calculator | funding-rate-calculator | absorb | 0 | 8 | 0
perpetual-funding-arbitrage-calculator | funding-rate-calculator | absorb | 1 | 26 | 0
gas-fee-calculator | gas-calculator | redirect | 0 | 2 | 1
gas-optimization-calculator | gas-calculator | absorb | 0 | 20 | 1
mining-coin-switcher-calculator | gpu-mining-calculator | absorb | 0 | 35 | 0
lp-value-calculator | impermanent-loss-calculator | absorb | 0 | 17 | 0
crypto-inheritance-calculator | inheritance-tax-calculator | absorb | 0 | 10 | 0
market-cap-comparator | market-cap-calculator | absorb | 0 | 19 | 11
electricity-cost-calculator | mining-calculator | redirect | 2 | 41 | 8
covered-call-calculator | options-calculator | absorb | 0 | 10 | 1
iron-condor-calculator | options-calculator | absorb | 1 | 48 | 0
wallet-net-worth-calculator | portfolio-calculator | redirect | 0 | 12 | 2
reverse-roi | profit-calculator | absorb | 0 | 26 | 1
roi-calculator | profit-calculator | redirect | 0 | 116 | 10
crypto-portfolio-rebalance-calculator | rebalancing-calculator | redirect | 3 | 54 | 1
bitcoin-unit-converter | satoshi-converter | redirect | 0 | 29 | 10
unit-converter | satoshi-converter | absorb | 2 | 53 | 2
calmar-calculator | sharpe-calculator | absorb | 1 | 30 | 1
drawdown-calculator | sharpe-calculator | absorb | 0 | 27 | 1
information-ratio-calculator | sharpe-calculator | absorb | 0 | 17 | 0
sortino-calculator | sharpe-calculator | absorb | 0 | 42 | 0
treynor-calculator | sharpe-calculator | absorb | 0 | 8 | 0
liquid-staking-calculator | staking-calculator | absorb | 0 | 7 | 0
restaking-calculator | staking-calculator | absorb | 0 | 8 | 0
staking-rewards-calculator | staking-calculator | redirect | 0 | 0 | 0
mayer-multiple-calculator | stock-to-flow-calculator | absorb | 1 | 35 | 1
rainbow-chart-calculator | stock-to-flow-calculator | absorb | 0 | 4 | 0
risk-reward-calculator | tp-sl-calculator | redirect | 0 | 13 | 0
trailing-stop-loss-calculator | tp-sl-calculator | absorb | 0 | 18 | 0
kelly-calculator | trade-expectancy-calculator | absorb | 0 | 15 | 0
profit-factor-calculator | trade-expectancy-calculator | absorb | 0 | 21 | 0
risk-of-ruin-calculator | trade-expectancy-calculator | absorb | 0 | 18 | 0
concentrated-liquidity-calculator | uniswap-calculator | redirect | 3 | 94 | 10
node-calculator | validator-calculator | redirect | 0 | 2 | 1
token-unlock-calculator | vesting-calculator | redirect | 0 | 8 | 18
ico-roi-calculator | what-if | redirect | 2 | 163 | 2
if-i-had-bought | what-if | redirect | 1 | 219 | 3
millionaire-calculator | what-if | redirect | 0 | 1 | 1

## Table C — remove (28), 301 to
slug | 301 to | Google clicks | impressions | GA engaged
---|---|---|---|---
ai-token-sector-calculator | market-cap-calculator | 0 | 13 | 1
bitcoin-energy-calculator | mining-calculator | 0 | 10 | 2
crypto-card-cashback-calculator | calculators/investment/ | 0 | 20 | 1
crypto-index-fund-calculator | portfolio-calculator | 0 | 4 | 0
crypto-sentiment-calculator | calculators/trading-tools/ | 1 | 10 | 2
defi-insurance-calculator | calculators/defi-yield/ | 0 | 1 | 0
defi-yield-aggregator | yield-farming-calculator | 0 | 6 | 0
depin-earnings-calculator | mining-calculator | 0 | 26 | 0
dust-attack-calculator | calculators/trading-tools/ | 0 | 6 | 0
etf-fee-calculator | exchange-fees | 0 | 0 | 1
gamefi-calculator | profit-calculator | 1 | 117 | 1
geometric-mean-return-calculator | sharpe-calculator | 0 | 25 | 0
governance-voting-calculator | calculators/defi-yield/ | 0 | 8 | 3
hodl-vs-trade | profit-calculator | 0 | 142 | 0
inflation-hedge | what-if | 0 | 4 | 0
mev-calculator | slippage-calculator | 1 | 7 | 0
mstr-mnav-calculator | market-cap-calculator | 0 | 87 | 3
on-chain-metrics-calculator | stock-to-flow-calculator | 0 | 0 | 2
payback-period-calculator | profit-calculator | 0 | 13 | 0
pizza-day-calculator | what-if | 2 | 85 | 0
pumpfun-bonding-curve-calculator | market-cap-calculator | 0 | 30 | 4
retirement-calculator | dca-calculator | 0 | 3 | 1
rwa-yield-calculator | apy-apr-calculator | 0 | 9 | 2
salary-calculator | satoshi-converter | 0 | 48 | 0
timestamp-converter | converter | 0 | 24 | 0
token-burn-calculator | market-cap-calculator | 0 | 21 | 2
token-valuation-calculator | market-cap-calculator | 0 | 10 | 2
whale-alert-calculator | market-cap-calculator | 0 | 9 | 0

Totals 2026 — keep: 146 clicks / 20,131 impressions / 2,055 engaged; merge: 20 / 1,908 / 182; remove: 5 / 738 / 27.
