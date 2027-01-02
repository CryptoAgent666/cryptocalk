/**
 * The coins whose price history is stored on the site (price-history-coins.json) and the two large stablecoins, with the
 * names people look them up by.
 * The coin search answers from this list at once, also without a connection; anything else comes from CoinGecko.
 * `say`: Russian names, old names and nicknames that CoinGecko's own search does not know.
 */
export interface Coin {
  id: string;
  symbol: string;
  name: string;
  thumb?: string;
}

const list = (rows: [id: string, symbol: string, name: string, say?: string][]) =>
  rows.map(([id, symbol, name, say = '']) => ({ id, symbol, name, say: say.split(',').filter(Boolean) }));

/** The most looked-up coins first: the first eight are shown before anything is typed. */
export const KNOWN_COINS = list([
  ['bitcoin', 'BTC', 'Bitcoin', 'биткоин,биткойн,битка,биток,xbt'],
  ['ethereum', 'ETH', 'Ethereum', 'эфириум,эфир,этериум,ether'],
  ['solana', 'SOL', 'Solana', 'солана'],
  ['ripple', 'XRP', 'XRP', 'рипл,ripple'],
  ['binancecoin', 'BNB', 'BNB', 'бинанс,binance coin'],
  ['dogecoin', 'DOGE', 'Dogecoin', 'догикоин,доги,догикойн'],
  ['cardano', 'ADA', 'Cardano', 'кардано'],
  ['tron', 'TRX', 'TRON', 'трон'],
  ['tether', 'USDT', 'Tether', 'тезер,усдт,стейблкоин,stablecoin'],
  ['usd-coin', 'USDC', 'USD Coin', 'юсдс,стейблкоин,stablecoin,usd coin'],
  ['the-open-network', 'GRAM', 'Gram (Toncoin)', 'тон,тонкоин,ton,toncoin,грам'],
  ['litecoin', 'LTC', 'Litecoin', 'лайткоин,лайткойн'],
  ['chainlink', 'LINK', 'Chainlink', 'чейнлинк,линк'],
  ['monero', 'XMR', 'Monero', 'монеро'],
  ['avalanche-2', 'AVAX', 'Avalanche', 'аваланч,авакс'],
  ['polkadot', 'DOT', 'Polkadot', 'полкадот'],
  ['bitcoin-cash', 'BCH', 'Bitcoin Cash', 'биткоин кэш,биткоин кеш'],
  ['stellar', 'XLM', 'Stellar', 'стеллар'],
  ['zcash', 'ZEC', 'Zcash', 'зикеш,зкэш'],
  ['dash', 'DASH', 'Dash', 'даш,дэш'],
  ['ethereum-classic', 'ETC', 'Ethereum Classic', 'эфириум классик,эфир классик'],
  ['shiba-inu', 'SHIB', 'Shiba Inu', 'шиба,шиба ину'],
  ['pepe', 'PEPE', 'Pepe', 'пепе'],
  ['uniswap', 'UNI', 'Uniswap', 'юнисвап'],
  ['aave', 'AAVE', 'Aave', 'ааве'],
  ['cosmos', 'ATOM', 'Cosmos', 'космос,атом,cosmos hub'],
  ['near', 'NEAR', 'NEAR Protocol', 'нир'],
  ['aptos', 'APT', 'Aptos', 'аптос'],
  ['sui', 'SUI', 'Sui', 'суи'],
  ['internet-computer', 'ICP', 'Internet Computer'],
  ['filecoin', 'FIL', 'Filecoin', 'файлкоин'],
  ['arbitrum', 'ARB', 'Arbitrum', 'арбитрум'],
  ['optimism', 'OP', 'Optimism', 'оптимизм'],
  ['injective-protocol', 'INJ', 'Injective', 'инжектив'],
  ['the-graph', 'GRT', 'The Graph'],
  ['hedera-hashgraph', 'HBAR', 'Hedera', 'хедера'],
  ['hyperliquid', 'HYPE', 'Hyperliquid', 'гиперликвид,хайперликвид'],
  ['kaspa', 'KAS', 'Kaspa', 'каспа'],
  ['polygon-ecosystem-token', 'POL', 'Polygon', 'полигон,matic,матик'],
  ['render-token', 'RENDER', 'Render', 'рендер,rndr'],
  ['sky', 'SKY', 'Sky (Maker)', 'maker,mkr,мейкер'],
  ['bonk', 'BONK', 'Bonk', 'бонк'],
  ['nervos-network', 'CKB', 'Nervos'],
  ['tezos', 'XTZ', 'Tezos', 'тезос'],
  ['zilliqa', 'ZIL', 'Zilliqa', 'зиллика'],
  ['ankr', 'ANKR', 'Ankr', 'анкр'],
  ['siacoin', 'SC', 'Siacoin', 'сиакоин'],
  ['algorand', 'ALGO', 'Algorand', 'алгоранд'],
  ['vechain', 'VET', 'VeChain', 'вечейн'],
  ['bittensor', 'TAO', 'Bittensor', 'битензор'],
  ['worldcoin-wld', 'WLD', 'Worldcoin', 'ворлдкоин'],
  ['ethena', 'ENA', 'Ethena', 'этена'],
  ['ondo-finance', 'ONDO', 'Ondo', 'ондо'],
  ['jupiter-exchange-solana', 'JUP', 'Jupiter', 'юпитер'],
  ['quant-network', 'QNT', 'Quant', 'квант'],
  ['wrapped-bitcoin', 'WBTC', 'Wrapped Bitcoin'],
  ['staked-ether', 'STETH', 'Lido Staked Ether', 'lido,лидо'],
]);

export const coinById = (id: string): Coin | undefined => KNOWN_COINS.find((coin) => coin.id === id);
