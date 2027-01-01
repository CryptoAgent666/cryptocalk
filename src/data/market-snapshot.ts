/**
 * One dated market snapshot for every worked example and default on the site.
 *
 * Prose (src/i18n/calculator-*.ts, hand-written pages, FAQ lists) writes market-dependent figures as
 * templates — `{{btc*0.5|num}}` — rendered by src/utils/market-template.ts, and calculator defaults read
 * the same values. When the market moves, change the numbers HERE (and `asOf`), rebuild, and every worked
 * example and default follows. Before this module (consolidation phase 3, 2026-12-11) a BTC move meant
 * hand-editing ~2,000 strings in six languages (market pass of 2026-12-10: 857 edits in 50 files).
 *
 * These are round example prices, not live quotes; the live calculators fetch real prices themselves.
 * Re-read two sources before changing a value (CoinGecko + CoinPaprika for prices, mempool.space +
 * blockchain.info for difficulty) and keep the rounding style (BTC to $1,000s, ETH to $100s).
 */
export const MARKET_SNAPSHOT = {
  /** Month the figures describe; prose prints it via {{asof}} / {{asof_ru}} / {{asof_ru_gen}} / {{asof_ru_prep}}. */
  asOf: '2027-01',
  /** USD prices used in worked examples (spot ~$48,990 / ~$1,610 / ~$60.6 on 2027-01-02, CoinGecko and CoinPaprika). */
  btc: 49_000,
  eth: 1_600,
  sol: 60,
  /** BNB and DOGE, used only by the what-if returns table (2027-01-02). */
  bnb: 463,
  doge: 0.046,
  /** Bitcoin network difficulty in T: 126.67 since block 981,792 (2026-12-27 05:08 UTC, -5.95%; blockstream.info ==
   *  mempool.space block header). It was 145.09 until 12 Dec and 134.68 after that.
   *  Re-read on 2027-01-02: unchanged, next retarget at block 983,808 (about 9 January). */
  btcDifficultyT: 126.67,
  /** Average BTC close of the last 200 days, to $100 (Kraken daily candles, 2027-01-01: $68,017). */
  btcAvg200d: 68_000,
} as const;

/** Network hashrate in EH/s that this difficulty stands for: difficulty x 2^32 / 600 s. */
export const NETWORK_EH = (MARKET_SNAPSHOT.btcDifficultyT * 1e12 * 2 ** 32) / 600 / 1e18;

export type MarketKey = Exclude<keyof typeof MARKET_SNAPSHOT, 'asOf'>;

const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const RU_NOM = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
const RU_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const RU_PREP = ['январе', 'феврале', 'марте', 'апреле', 'мае', 'июне', 'июле', 'августе', 'сентябре', 'октябре', 'ноябре', 'декабре'];

const [ASOF_YEAR, ASOF_MONTH] = MARKET_SNAPSHOT.asOf.split('-').map(Number);

/** Text tokens: {{asof}} → "December 2026", {{asof_short}} → "Dec 2026", {{asof_ru}} → "декабрь 2026", {{asof_ru_gen}} → "декабря 2026", {{asof_ru_prep}} → "декабре 2026". */
export const MARKET_TEXT: Record<string, string> = {
  asof: `${EN_MONTHS[ASOF_MONTH - 1]} ${ASOF_YEAR}`,
  asof_short: `${EN_MONTHS[ASOF_MONTH - 1].slice(0, 3)} ${ASOF_YEAR}`,
  asof_ru: `${RU_NOM[ASOF_MONTH - 1]} ${ASOF_YEAR}`,
  asof_ru_gen: `${RU_GEN[ASOF_MONTH - 1]} ${ASOF_YEAR}`,
  asof_ru_prep: `${RU_PREP[ASOF_MONTH - 1]} ${ASOF_YEAR}`,
};

/**
 * Calculator defaults and presets as fractions of the snapshot price, returned as input strings:
 * `btcx(1)` → "50000" (spot), `btcx(0.9)` → "45000" (10% below), `ethx(1.05)` → "1680".
 * A preset keeps its shape (stop 4% below entry, strike 5% OTM) whatever the snapshot price is.
 * `dp` = decimal places kept (default 0; use it for cheap coins, e.g. solx(1.009, 2) → "60.54").
 */
function priced(price: number, f: number, dp = 0): string {
  const v = price * f;
  return dp > 0 ? v.toFixed(dp) : String(Math.round(v));
}
export const btcx = (f: number, dp = 0) => priced(MARKET_SNAPSHOT.btc, f, dp);
export const ethx = (f: number, dp = 0) => priced(MARKET_SNAPSHOT.eth, f, dp);
export const solx = (f: number, dp = 0) => priced(MARKET_SNAPSHOT.sol, f, dp);
