// Category → authoritative external sources (E-E-A-T). Shared by the localized
// calculator template and the standalone EN pages (AuthoritativeSources.astro).
export const CATEGORY_SOURCES: Record<string, { name: string; url: string; note: string }[]> = {
  'tax-reporting': [
    { name: 'IRS — Virtual Currency Transactions FAQ', url: 'https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions', note: 'US official crypto tax guidance' },
    { name: 'IRS Notice 2014-21', url: 'https://www.irs.gov/pub/irs-drop/n-14-21.pdf', note: 'Foundational US tax treatment of crypto' },
    { name: 'HMRC — Cryptoassets Manual', url: 'https://www.gov.uk/hmrc-internal-manuals/cryptoassets-manual', note: 'UK official crypto tax guidance' },
    { name: 'ATO — Crypto Asset Investments', url: 'https://www.ato.gov.au/individuals-and-families/investments-and-assets/crypto-asset-investments', note: 'Australian official crypto tax guidance' },
    { name: 'Income Tax Act (Canada) — s.38 Capital Gains', url: 'https://laws-lois.justice.gc.ca/eng/acts/i-3.3/section-38.html', note: 'Canadian statute setting the capital-gains inclusion rate' },
  ],
  'mining': [
    { name: 'IRS — Mining Income Guidance', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/digital-assets', note: 'US tax treatment of mining rewards' },
    { name: 'US Energy Information Admin (EIA)', url: 'https://www.eia.gov/electricity/', note: 'Electricity rate data' },
    { name: 'Cambridge Bitcoin Electricity Consumption Index', url: 'https://ccaf.io/cbnsi/cbeci', note: 'Independent estimate of Bitcoin network energy use' },
    { name: 'Bitcoin Core — Block Subsidy Source', url: 'https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/validation.cpp', note: 'Consensus code that defines the block reward and halving' },
  ],
  'defi-yield': [
    { name: 'IRS — Digital Assets Guidance', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/digital-assets', note: 'US tax treatment of staking and DeFi yields' },
    { name: 'SEC — DeFi Statement', url: 'https://www.sec.gov/news/statement/peirce-defi-2021-11-09', note: 'US securities perspective on DeFi' },
    { name: 'Ethereum.org — Staking Documentation', url: 'https://ethereum.org/en/staking/', note: 'Protocol documentation for validator staking' },
    { name: 'BIS — Decentralised Finance Report', url: 'https://www.bis.org/publ/qtrpdf/r_qt2112b.htm', note: 'Central-bank analysis of DeFi structure and risk' },
  ],
  'trading-tools': [
    { name: 'CFTC — Bitcoin & Virtual Currencies', url: 'https://www.cftc.gov/bitcoin/index.htm', note: 'US derivatives regulator on crypto' },
    { name: 'SEC — Investor Alerts on Crypto', url: 'https://www.sec.gov/investor/alerts', note: 'Risk warnings for crypto trading' },
    { name: 'ESMA — Crypto-Asset Investor Warning', url: 'https://www.esma.europa.eu/press-news/esma-news/esma-warns-investors-risks-crypto-assets', note: 'EU regulator on leverage and volatility risk' },
    { name: 'FCA — Cryptoasset Consumer Warning', url: 'https://www.fca.org.uk/news/news-stories/fca-warns-consumers-risks-investments-advertising-high-returns-based-cryptoassets', note: 'UK regulator on high-return crypto promotions' },
  ],
  'investment': [
    { name: 'SEC — Investor.gov on Crypto', url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/cryptocurrency', note: 'US investor education on crypto' },
    { name: 'US Treasury — Tokenization', url: 'https://home.treasury.gov/news/press-releases/jy2454', note: 'US Treasury on tokenized assets / RWA' },
    { name: 'IRS — Digital Assets', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/digital-assets', note: 'US tax basis for crypto investments' },
    { name: 'OECD — Crypto-Asset Reporting Framework (CARF)', url: 'https://www.oecd.org/tax/exchange-of-tax-information/crypto-asset-reporting-framework-and-amendments-to-the-common-reporting-standard.htm', note: 'International standard for crypto tax reporting' },
    { name: 'FCA — Investing in Cryptoassets', url: 'https://www.fca.org.uk/investsmart/crypto', note: 'UK investor education on cryptoasset risk' },
  ],
  'profit-loss': [
    { name: 'IRS — Capital Gains and Losses', url: 'https://www.irs.gov/taxtopics/tc409', note: 'US capital gains rules for crypto' },
    { name: 'IRS — Digital Assets', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/digital-assets', note: 'Crypto tax basis tracking' },
    { name: 'HMRC — Cryptoassets Manual (Disposals)', url: 'https://www.gov.uk/hmrc-internal-manuals/cryptoassets-manual/crypto22000', note: 'UK rules on what counts as a taxable disposal' },
    { name: 'ATO — CGT on Crypto Assets', url: 'https://www.ato.gov.au/individuals-and-families/investments-and-assets/crypto-asset-investments/transactions-acquiring-and-disposing-of-crypto-assets', note: 'Australian capital-gains treatment of crypto disposals' },
  ],
  'gas-fees': [
    { name: 'Etherscan Gas Tracker', url: 'https://etherscan.io/gastracker', note: 'Live Ethereum gas reference' },
    { name: 'Federal Reserve — Faster Payments', url: 'https://www.federalreserve.gov/paymentsystems.htm', note: 'US central bank on transaction systems' },
    { name: 'EIP-1559 — Fee Market Specification', url: 'https://eips.ethereum.org/EIPS/eip-1559', note: 'The specification that defines base fee and tip' },
    { name: 'Ethereum.org — Gas and Fees', url: 'https://ethereum.org/en/developers/docs/gas/', note: 'Protocol documentation on how gas is priced' },
  ],
  'converters': [
    { name: 'CoinGecko — Crypto Data', url: 'https://www.coingecko.com/en/api', note: 'Cryptocurrency market data source' },
    { name: 'Federal Reserve — FX Rates', url: 'https://www.federalreserve.gov/releases/h10/current/', note: 'US central bank FX reference' },
    { name: 'ECB — Euro Foreign Exchange Reference Rates', url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html', note: 'Official euro reference rates' },
    { name: 'Bitcoin Core — Dust Relay Policy', url: 'https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/policy/policy.cpp', note: 'Client source defining the 546-satoshi dust threshold' },
  ],
};

// The source NAMES are official document titles and stay in English; the NOTES are our own
// one-line descriptions, and they rendered untranslated on every ru/es/pt/tr page until
// 2026-08-24. Keyed by the English note so the data above stays untouched.
export const SOURCE_NOTE_I18N: Record<string, Partial<Record<string, string>>> = {
  'Australian capital-gains treatment of crypto disposals': {
    ru: 'Австралийский режим прироста капитала при продаже крипто',
  },
  'Australian official crypto tax guidance': {
    ru: 'Официальные налоговые разъяснения по крипто в Австралии',
  },
  'Canadian statute setting the capital-gains inclusion rate': {
    ru: 'Закон Канады, устанавливающий долю включения прироста капитала',
  },
  'Central-bank analysis of DeFi structure and risk': {
    ru: 'Анализ структуры и рисков DeFi от центробанков',
  },
  'Client source defining the 546-satoshi dust threshold': {
    ru: 'Исходный код клиента, задающий порог пыли 546 сатоши',
  },
  'Consensus code that defines the block reward and halving': {
    ru: 'Код консенсуса, задающий награду за блок и халвинг',
  },
  'EU regulator on leverage and volatility risk': {
    ru: 'Регулятор ЕС о рисках плеча и волатильности',
  },
  'Independent estimate of Bitcoin network energy use': {
    ru: 'Независимая оценка энергопотребления сети Bitcoin',
  },
  'International standard for crypto tax reporting': {
    ru: 'Международный стандарт налоговой отчётности по криптоактивам',
  },
  'Official euro reference rates': {
    ru: 'Официальные референсные курсы евро',
  },
  'Protocol documentation for validator staking': {
    ru: 'Документация протокола по стейкингу валидаторов',
  },
  'Protocol documentation on how gas is priced': {
    ru: 'Документация протокола о ценообразовании газа',
  },
  'The specification that defines base fee and tip': {
    ru: 'Спецификация, задающая base fee и чаевые',
  },
  'UK investor education on cryptoasset risk': {
    ru: 'Просвещение инвесторов Великобритании о рисках криптоактивов',
  },
  'UK regulator on high-return crypto promotions': {
    ru: 'Регулятор Великобритании о рекламе крипто с высокой доходностью',
  },
  'UK rules on what counts as a taxable disposal': {
    ru: 'Правила Великобритании о том, что считается налогооблагаемым выбытием',
  },
  'Crypto tax basis tracking': {
    ru: 'Учёт налоговой базы по криптоактивам',
  },
  'Cryptocurrency market data source': {
    ru: 'Источник рыночных данных по криптовалютам',
  },
  'Electricity rate data': {
    ru: 'Данные по тарифам на электроэнергию',
  },
  'Foundational US tax treatment of crypto': {
    ru: 'Основа налогового режима крипто в США',
  },
  'Live Ethereum gas reference': {
    ru: 'Актуальные значения газа в Ethereum',
  },
  'Risk warnings for crypto trading': {
    ru: 'Предупреждения о рисках крипто-трейдинга',
  },
  'UK official crypto tax guidance': {
    ru: 'Официальные налоговые разъяснения Великобритании',
  },
  'US Treasury on tokenized assets / RWA': {
    ru: 'Минфин США о токенизированных активах (RWA)',
  },
  'US capital gains rules for crypto': {
    ru: 'Правила прироста капитала США для крипто',
  },
  'US central bank FX reference': {
    ru: 'Курсы валют центрального банка США',
  },
  'US central bank on transaction systems': {
    ru: 'Центральный банк США о платёжных системах',
  },
  'US derivatives regulator on crypto': {
    ru: 'Регулятор деривативов США о криптовалютах',
  },
  'US investor education on crypto': {
    ru: 'Просвещение инвесторов США о криптовалютах',
  },
  'US official crypto tax guidance': {
    ru: 'Официальные налоговые разъяснения США',
  },
  'US securities perspective on DeFi': {
    ru: 'Взгляд регулятора ценных бумаг США на DeFi',
  },
  'US tax basis for crypto investments': {
    ru: 'Налоговая база США для криптоинвестиций',
  },
  'US tax treatment of mining rewards': {
    ru: 'Налогообложение наград за майнинг в США',
  },
  'US tax treatment of staking and DeFi yields': {
    ru: 'Налогообложение стейкинга и доходов DeFi в США',
  },
};

/** Localized note for a source, falling back to the English original. */
export function localizedSourceNote(note: string, lang: string): string {
  if (lang === 'en') return note;
  return SOURCE_NOTE_I18N[note]?.[lang] ?? note;
}
