/**
 * ASIC miners of /asic-mining-calculator/ and /mining-calculator/.
 *
 * Hash rate and power: manufacturer's figures as listed by asicminervalue.com and whattomine.com/miners, both read
 * 2 January 2027. Where the two differ by a few percent (Z15 Pro, Z15k) the higher-rated listing of asicminervalue is used.
 * price: the lowest offer IN STOCK at the shops asicminervalue.com compares, read the same day, before shipping and duties.
 * `used` marks models offered only second-hand; null means nobody had it in stock. Refresh all prices together with
 * ASIC_PRICES_DATE: they move by tens of percent a year, and an old price makes the payback wrong by as much
 * (until January 2027 the calculator still had prices of 2024, two to four times too high).
 *
 * The names are part of shared links (the select keeps the name), so a model must not be renamed.
 */
export const ASIC_PRICES_DATE = '2027-01-02';

export interface AsicMiner {
  name: string;
  /** In the unit of the algorithm: TH/s for SHA-256 and kHeavyHash, GH/s for Scrypt, X11 and Etchash, KSol/s for Equihash, MH/s for RandomX. */
  hashrate: number;
  power: number;
  algo: string;
  coin: string;
  price: number | null;
  used?: true;
  /** Cooled by water: needs a cooling loop, not a socket in a flat. */
  hydro?: true;
}

const btc = (name: string, hashrate: number, power: number, price: number | null, extra: Partial<AsicMiner> = {}): AsicMiner =>
  ({ name, hashrate, power, algo: 'SHA-256', coin: 'BTC', price, ...extra });
const ltc = (name: string, hashrate: number, power: number, price: number | null): AsicMiner =>
  ({ name, hashrate, power, algo: 'Scrypt', coin: 'LTC', price });

export const ASIC_MINERS: AsicMiner[] = [
  btc('Antminer S23 XP Hyd', 600, 5340, 15330, { hydro: true }),
  btc('Antminer S23 Hyd', 580, 5510, 12690, { hydro: true }),
  btc('Antminer S23', 318, 3498, 5100),
  btc('Antminer S21 XP+ Hyd', 500, 5500, 8800, { hydro: true }),
  btc('Antminer S21 XP Hyd', 473, 5676, 6935, { hydro: true }),
  btc('Antminer S21 XP', 270, 3645, 3170),
  btc('Antminer S21 Pro', 234, 3510, 2100),
  btc('Antminer S21+', 216, 3564, 1620),
  btc('Antminer S21', 200, 3500, 1200),
  btc('Antminer S21 Hyd', 335, 5360, 2400, { hydro: true, used: true }),
  btc('Antminer T21', 190, 3610, 860, { used: true }),
  btc('Antminer S19 XP', 140, 3010, 720),
  btc('Antminer S19k Pro', 120, 2760, 630),
  btc('Antminer S19j Pro', 104, 3068, 450, { used: true }),
  btc('Whatsminer M70S', 226, 3140, 3195),
  btc('Whatsminer M66S', 298, 5513, 2390, { hydro: true }),
  btc('Whatsminer M60S++', 226, 3600, null),
  btc('Whatsminer M60S', 186, 3441, null),
  btc('Whatsminer M50S', 126, 3276, null),
  btc('Avalon A16XP', 300, 3850, 6100),
  btc('Avalon A15 Pro', 218, 3662, null),
  btc('Avalon A1466', 150, 3230, null),
  btc('Avalon Q', 90, 1674, 1650),
  ltc('Antminer L11', 20, 3680, 4855),
  ltc('Antminer L9', 16, 3360, 2700),
  ltc('Antminer L7', 9.5, 3425, 1350),
  ltc('VolcMiner D1 Pro', 20, 3700, null),
  ltc('ElphaPex DG2+', 20.5, 3900, null),
  ltc('Fluminer L3', 9.5, 1700, null),
  { name: 'Antminer Z15 Pro', hashrate: 840, power: 2780, algo: 'Equihash', coin: 'ZEC', price: 8335 },
  { name: 'Antminer Z15k', hashrate: 525, power: 2483, algo: 'Equihash', coin: 'ZEC', price: 4065 },
  { name: 'Antminer Z15', hashrate: 420, power: 1510, algo: 'Equihash', coin: 'ZEC', price: 3700, used: true },
  { name: 'Antminer D9', hashrate: 1770, power: 2839, algo: 'X11', coin: 'DASH', price: 1500, used: true },
  { name: 'Antminer KS7', hashrate: 40, power: 3080, algo: 'kHeavyHash', coin: 'KAS', price: 1800 },
  { name: 'Antminer KS5 Pro', hashrate: 21, power: 3150, algo: 'kHeavyHash', coin: 'KAS', price: null },
  { name: 'Antminer E11', hashrate: 9, power: 2340, algo: 'Etchash', coin: 'ETC', price: 2400 },
  { name: 'Jasminer X44-P', hashrate: 23.4, power: 2550, algo: 'Etchash', coin: 'ETC', price: null },
  { name: 'Antminer X9', hashrate: 1, power: 2472, algo: 'RandomX', coin: 'XMR', price: 5370 },
];

export const asicOf = (name: string): AsicMiner => {
  const m = ASIC_MINERS.find((a) => a.name === name);
  if (!m) throw new Error(`no ASIC ${name}`);
  return m;
};

/** What the select and the table group the models by. */
export const ASIC_GROUPS: { coin: string; en: string; ru: string }[] = [
  { coin: 'BTC', en: 'Bitcoin (SHA-256)', ru: 'Биткоин (SHA-256)' },
  { coin: 'LTC', en: 'Litecoin + Dogecoin (Scrypt)', ru: 'Litecoin + Dogecoin (Scrypt)' },
  { coin: 'ZEC', en: 'Zcash (Equihash)', ru: 'Zcash (Equihash)' },
  { coin: 'DASH', en: 'Dash (X11)', ru: 'Dash (X11)' },
  { coin: 'KAS', en: 'Kaspa (kHeavyHash)', ru: 'Kaspa (kHeavyHash)' },
  { coin: 'ETC', en: 'Ethereum Classic (Etchash)', ru: 'Ethereum Classic (Etchash)' },
  { coin: 'XMR', en: 'Monero (RandomX)', ru: 'Monero (RandomX)' },
];

/** Shown on the Bitcoin mining page; the full list is on the ASIC page. */
export const POPULAR_BTC = ['Antminer S23 XP Hyd', 'Antminer S23 Hyd', 'Antminer S23', 'Antminer S21 XP', 'Antminer S21 Pro', 'Antminer S21', 'Whatsminer M70S', 'Avalon A16XP', 'Avalon Q'];
