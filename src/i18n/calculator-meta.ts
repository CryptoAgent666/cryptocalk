import type { Lang, SpecCalculatorSlug } from './utils';

export const CALCULATOR_META: Record<Lang, Record<SpecCalculatorSlug, { title: string; description: string }>> = {
  'en': {
    'converter': {
      title: 'Crypto Converter',
      description: 'Free Crypto Converter. Convert Bitcoin, Ethereum and any other coin to 16 currencies and back, with live prices and official currency rates.'
    },
    'profit-calculator': {
      title: 'Crypto Profit Calculator',
      description: 'Free Crypto Profit Calculator. Enter buy and sell prices to see ROI, total fees, and net profit for any coin on CoinGecko. No signup required.'
    },
    'mining-calculator': {
      title: 'Bitcoin Mining Calculator',
      description: 'Free Bitcoin Mining Calculator. Enter hashrate, power consumption, and electricity cost to estimate daily, monthly, and yearly BTC mining revenue.'
    },
    'dca-calculator': {
      title: 'DCA Calculator',
      description: 'Free DCA Calculator for Bitcoin, Ethereum, and 500+ cryptos. Simulate dollar-cost averaging with historical data and compare DCA vs lump sum.'
    },
    'tax-calculator': {
      title: 'Crypto Tax Calculator 2026/2027 — US, UK, EU Capital Gains',
      description: 'Free crypto tax calculator for 19 countries with 2026 and 2027 rates. Estimate capital gains tax and compare FIFO, LIFO, HIFO and average cost.'
    },
    'what-if': {
      title: 'What If Calculator',
      description: 'Free What If Calculator. See what a past purchase of Bitcoin, Ethereum or another coin would be worth today, with ROI and a growth chart at historical prices.'
    },
    'position-size-calculator': {
      title: 'Position Size Calculator',
      description: 'Free Position Size Calculator for crypto traders. Determine optimal trade size based on balance, risk tolerance, and stop-loss. Up to 125x leverage.'
    },
    'liquidation-calculator': {
      title: 'Liquidation Calculator',
      description: 'Free Liquidation Price Calculator for crypto futures. Supports Binance, Bybit, OKX in Isolated and Cross margin. Know your liquidation price.'
    },
    'funding-rate-calculator': {
      title: 'Funding Rate Calculator — Perpetual Futures Cost',
      description: 'Free funding rate calculator for perpetual futures. See what funding costs or pays per day, week, month and year on Binance, Bybit or OKX.'
    },
    'tp-sl-calculator': {
      title: 'TP / SL Calculator',
      description: 'Free TP/SL Calculator for crypto traders. Set optimal take-profit and stop-loss levels with R:R ratio, partial TPs, and visual price scale.'
    },
    'margin-calculator': {
      title: 'Margin Calculator',
      description: 'Free Margin Calculator for crypto futures. Calculate required collateral, available balance, and margin call price for Binance, Bybit, and OKX positions.'
    },
    'pip-calculator': {
      title: 'Pip / Tick Value Calculator',
      description: 'Free Pip and Tick Value Calculator for crypto traders. Calculate the dollar value of price movements for any position size in BTC, ETH, SOL or any other coin.'
    },
    'break-even-calculator': {
      title: 'Break-Even Calculator',
      description: 'Free Break-Even Calculator. See how much gain you need to recover from a loss, or calculate the exit price that covers your trading fees.'
    },
    'staking-calculator': {
      title: 'Crypto Staking Calculator',
      description: 'Free Crypto Staking Calculator. Calculate daily, weekly, and annual staking rewards after validator commission and token-price assumptions.'
    },
    'impermanent-loss-calculator': {
      title: 'Impermanent Loss Calculator',
      description: 'Free Impermanent Loss Calculator for DeFi. Calculate IL for AMM liquidity pools, compare LP returns vs HODLing, and see if fee earnings overcome IL.'
    },
    'apy-apr-calculator': {
      title: 'APR to APY Calculator — Convert with Compounding',
      description: 'Free APR to APY converter and reverse APY to APR calculator. Compare daily, weekly, monthly, quarterly and yearly compounding on one deposit.'
    },
    'yield-farming-calculator': {
      title: 'Yield Farming Calculator — Farm Profit & True APY',
      description: 'Free yield farming calculator. Net profit and true APY after gas for harvests and impermanent loss, and the harvest frequency that leaves you the most.'
    },
    'gas-calculator': {
      title: 'Gas Fee Calculator — ETH, BSC, Polygon, Arbitrum',
      description: 'Free gas fee calculator for Ethereum, BNB Chain, Polygon, Arbitrum, Base, Optimism and Avalanche: cost of a transfer, swap, NFT mint or bridge.'
    },
    'uniswap-calculator': {
      title: 'Uniswap V3 Fee Calculator — LP Returns & IL',
      description: 'Free Uniswap V3 fee calculator. Estimate LP fee income, impermanent loss, break-even time, and net returns for concentrated liquidity ranges on any V3 pool.'
    },
    'bridge-comparator': {
      title: 'Bridge Cost Comparator',
      description: 'Compare what Across, Relay, Stargate, Mayan, NEAR Intents and Circle CCTP charge to move USDC between 7 networks: fee, gas, time and past losses.'
    },
    'gpu-mining-calculator': {
      title: 'GPU Mining Profitability Calculator: 70 Cards',
      description: 'Daily mining income of 70 GeForce and Radeon cards on Pearl, Zano, Conflux, Ergo, Ravencoin and more, after electricity. With a hash rate table.'
    },
    'asic-mining-calculator': {
      title: 'ASIC Miner Profitability Calculator: 38 Models',
      description: 'Daily profit, break-even electricity price and payback of 38 ASIC miners: Antminer, Whatsminer, Avalon for Bitcoin, Litecoin, Zcash, Kaspa, Monero.'
    },
    'difficulty-calculator': {
      title: 'Bitcoin Mining Difficulty Calculator',
      description: 'Free Bitcoin mining difficulty calculator. Enter the change you expect at the next adjustment and see its effect on your daily and monthly revenue.'
    },
    'hashrate-converter': {
      title: 'Hashrate Converter',
      description: 'Free Hashrate Converter. Convert mining hashrate units from H/s up to EH/s and compare typical ranges for ASIC and GPU hardware.'
    },
    'market-cap-calculator': {
      title: 'Crypto Market Cap Calculator — Price from Supply',
      description: 'Free crypto market cap calculator. Find token price from market cap and circulating supply, or calculate market cap from current price.'
    },
    'rebalancing-calculator': {
      title: 'Crypto Portfolio Rebalancing Calculator — Lazy & Target',
      description: 'Free crypto portfolio rebalancing tool. Calculate exact buy/sell amounts to hit target allocations or use buy-only mode for lazy rebalancing.'
    },
    'compound-calculator': {
      title: 'Compound Interest Calculator (Crypto)',
      description: 'Free Compound Interest Calculator for crypto. Project compound growth for staking, yield farming, and savings with recurring contributions.'
    },
    'airdrop-calculator': {
      title: 'Airdrop Value Calculator',
      description: 'Free Airdrop Value Calculator. See what your airdropped tokens are worth, the income tax when you receive them and the capital gains tax when you sell.'
    },
    'satoshi-converter': {
      title: 'Satoshi to USD Converter — Live BTC Sats Calculator',
      description: 'Free Satoshi to USD/EUR/BTC converter with live Bitcoin price. Convert 100, 1000, 50000, 100000 sats instantly. See sats per dollar and quick reference tables.'
    },
    'gwei-converter': {
      title: 'Gwei Converter',
      description: 'Free Gwei Converter. Convert Wei, Gwei, and Ether units instantly with live ETH price and practical gas cost examples for Ethereum transactions.'
    },
    'exchange-fees': {
      title: 'Exchange Trading Fee Calculator',
      description: 'Free Exchange Trading Fee Calculator. Calculate total trading fees for any order size with maker/taker rates across Binance, Bybit, OKX, and more.'
    },
    'crypto-loan-calculator': {
      title: 'Crypto Loan Calculator',
      description: 'Free Crypto Loan Calculator. Estimate crypto-backed loan amount, interest costs, margin call threshold, and liquidation risk for DeFi and CeFi loans.'
    },
    'vesting-calculator': {
      title: 'Token Vesting Calculator',
      description: 'Free Token Vesting Calculator. Visualize unlock schedules with cliff periods, TGE unlocks, and monthly or quarterly vesting to plan your exit strategy.'
    },
    'nft-profit-calculator': {
      title: 'NFT Profit Calculator',
      description: 'Free NFT Profit Calculator. Calculate true NFT trading profit after marketplace fees, creator royalties and gas on OpenSea, Rarible and others.'
    },
    'halving-calculator': {
      title: 'Bitcoin Halving Calculator',
      description: 'Free Bitcoin Halving Calculator with live countdown timer. See how the next BTC halving affects mining revenue with historical halving data and price analysis.'
    },
    'leverage-calculator': {
      title: 'Crypto Leverage Calculator — Position Size & Liquidation',
      description: 'Free crypto leverage trading calculator. See how 5x, 10x, 25x, 50x leverage amplifies gains and losses, find your liquidation distance.'
    },
    'portfolio-calculator': {
      title: 'Portfolio Allocation Calculator',
      description: 'Free portfolio allocation calculator. Visualize asset weights, set target allocations, and get rebalancing suggestions for your crypto portfolio.'
    },
    'sharpe-calculator': {
      title: 'Sharpe Ratio Calculator',
      description: 'Free Sharpe ratio calculator: return per unit of risk from expected return, volatility and the risk-free rate. Sortino, Calmar and Treynor on the same page.'
    },
    'slippage-calculator': {
      title: 'DEX Slippage Calculator',
      description: 'Estimate swap slippage, minimum received amount, and total execution cost for DEX trades. Optimize your Uniswap and SushiSwap transactions.'
    },
    'trade-expectancy-calculator': {
      title: 'Trade Expectancy Calculator',
      description: 'Free trade expectancy calculator. Estimate strategy edge per trade and project monthly outcomes using win rate, R-multiples, and risk per trade.'
    },
    'var-calculator': {
      title: 'Value at Risk (VaR) Calculator',
      description: 'Estimate portfolio downside risk with parametric VaR and expected shortfall (CVaR) across confidence levels.'
    },
    'crypto-correlation-calculator': {
      title: 'Crypto Correlation Calculator',
      description: 'Free Crypto Correlation Calculator. Enter the returns of two assets to get their Pearson correlation and see how well they diversify a portfolio.'
    },
    'flash-loan-calculator': {
      title: 'Flash Loan Calculator',
      description: 'Free Flash Loan Calculator. Estimate the profit of a flash-loan arbitrage after the protocol fee and the gas for every hop.'
    },
    'nft-rarity-calculator': {
      title: 'NFT Rarity Calculator',
      description: "Free NFT Rarity Calculator. Enter how many NFTs share each trait to get a rarity score, tier, information content and the chance of the same trait set."
    },
    'arbitrage-calculator': {
      title: 'Crypto Arbitrage Calculator',
      description: 'Free Crypto Arbitrage Calculator. Calculate arbitrage profit between exchanges after trading fees and withdrawal costs.'
    },
    'stock-to-flow-calculator': {
      title: 'Bitcoin Stock-to-Flow Calculator',
      description: 'Free Bitcoin Stock-to-Flow Calculator. Evaluate Bitcoin scarcity with the S2F model and compare the real price with the model prediction.'
    },
    'options-calculator': {
      title: 'Crypto Options Calculator',
      description: 'Free Crypto Options Calculator. Break-even price, payoff table, Black-Scholes fair value and delta of a call or put, plus covered calls and iron condors.'
    },
    'tax-loss-harvesting-calculator': {
      title: 'Tax Loss Harvesting Calculator',
      description: 'Free Tax Loss Harvesting Calculator. Identify harvestable crypto losses to offset capital gains and estimate tax savings.'
    },
    'perpetual-futures-calculator': {
      title: 'Perpetual Futures Calculator',
      description: "Free Perpetual Futures Calculator. Net profit or loss of a long or short with leverage, funding paid or received, fees and liquidation price."
    },
    'grid-trading-calculator': {
      title: 'Grid Trading Calculator',
      description: "Free Grid Trading Calculator. Net profit per completed grid after fees, expected trades per day, and the loss if the price falls out of the range."
    },
    'inheritance-tax-calculator': {
      title: 'Crypto Inheritance Tax Calculator',
      description: 'Free Crypto Inheritance Tax Calculator. Estimate inheritance tax on crypto assets in 8 countries with relationship-type exemptions.'
    },
    'validator-calculator': {
      title: 'Validator Economics Calculator',
      description: "Free Validator Economics Calculator. Yearly profit of an Ethereum, Solana or other validator after server costs, with commission and break-even stake."
    },
    'lightning-network-fee-calculator': {
      title: 'Lightning Network Fee Calculator',
      description: 'Free Lightning Network fee calculator. Compute routing fees with base + ppm rate per hop. Compare to on-chain Bitcoin fees and find break-even payment size.'
    },
    'looping-yield-calculator': {
      title: 'Looping / Recursive Lending Calculator',
      description: 'Free DeFi looping calculator. Recursive borrow → re-deposit for amplified yield. Compute effective leverage, net APR, and liquidation distance.'
    },
    'polymarket-odds-calculator': {
      title: 'Polymarket Odds Calculator — Probability & Payout',
      description: 'Free Polymarket odds calculator. Convert market prices ($0.65) to implied probability (65%), calculate bet payout, hedge positions.'
    },
  },
  'ru': {
    'converter': {
      title: 'Конвертер криптовалют',
      description: 'Переведите биткоин, эфир и любую другую монету в рубли, доллары, евро и ещё 13 валют или обратно: живые цены и официальные курсы ЕЦБ и Банка России.'
    },
    'profit-calculator': {
      title: 'Калькулятор прибыли криптовалют',
      description: 'Бесплатный калькулятор прибыли. Введите цены покупки и продажи, чтобы увидеть ROI, общие комиссии и чистую прибыль для любой монеты с CoinGecko.'
    },
    'mining-calculator': {
      title: 'Калькулятор майнинга биткоина: доход и окупаемость',
      description: 'Сколько биткоинов добудет майнер за день, месяц и год, что останется после электричества и за сколько он окупится. Доход популярных ASIC и правила в РФ.'
    },
    'dca-calculator': {
      title: 'Калькулятор DCA',
      description: 'Бесплатный DCA-калькулятор для Bitcoin, Ethereum и 500+ криптовалют. Регулярные покупки на исторических ценах и сравнение с разовой покупкой.'
    },
    'tax-calculator': {
      title: 'Калькулятор налога на криптовалюту 2026/2027',
      description: 'Налог на криптовалюту в России, Казахстане, США, Германии и ещё 15 странах по ставкам 2026 и 2027 годов. Методы FIFO, LIFO, HIFO и средняя цена.'
    },
    'what-if': {
      title: 'Калькулятор «Что если»: доходность криптовалют за 2026 год',
      description: 'Сколько сегодня стоила бы давняя покупка биткоина, эфира или другой монеты. И таблица: рост и падение 53 криптовалют за 2026 год, за три года и за пять лет.'
    },
    'position-size-calculator': {
      title: 'Калькулятор размера позиции',
      description: 'Бесплатный калькулятор размера позиции. Определите оптимальный размер сделки на основе баланса, риска и стоп-лосса. Плечо до 125x.'
    },
    'liquidation-calculator': {
      title: 'Калькулятор ликвидации',
      description: 'Бесплатный калькулятор цены ликвидации для криптофьючерсов. Поддержка Binance, Bybit, OKX с режимами Isolated и Cross маржи.'
    },
    'funding-rate-calculator': {
      title: 'Калькулятор ставки финансирования',
      description: 'Бесплатный калькулятор фандинга для бессрочных фьючерсов. Сколько стоит или приносит удержание позиции за день, неделю, месяц и год.'
    },
    'tp-sl-calculator': {
      title: 'Калькулятор тейк-профита и стоп-лосса',
      description: 'Бесплатный TP/SL-калькулятор. Установите оптимальные уровни тейк-профит и стоп-лосс с соотношением R:R, частичными TP и визуальной шкалой цен.'
    },
    'margin-calculator': {
      title: 'Калькулятор маржи',
      description: 'Бесплатный калькулятор маржи для криптофьючерсов. Рассчитайте требуемую маржу, уровень маржи, свободную маржу и цену маржин-колла на Binance, Bybit и OKX.'
    },
    'pip-calculator': {
      title: 'Калькулятор стоимости пипса и тика',
      description: 'Бесплатный калькулятор стоимости пипса. Сколько долларов стоит движение цены при вашем размере позиции: BTC, ETH, SOL или любая другая монета.'
    },
    'break-even-calculator': {
      title: 'Калькулятор безубыточности',
      description: 'Бесплатный калькулятор безубыточности. Узнайте, какой рост нужен для восстановления после убытка, или рассчитайте цену выхода, покрывающую торговые комиссии.'
    },
    'staking-calculator': {
      title: 'Калькулятор стейкинга',
      description: 'Бесплатный калькулятор стейкинга. Рассчитайте дневные, недельные и годовые награды стейкинга с учётом комиссии валидатора и прогнозов цены токена.'
    },
    'impermanent-loss-calculator': {
      title: 'Калькулятор непостоянных потерь',
      description: 'Бесплатный калькулятор непостоянных потерь для DeFi. Рассчитайте IL для AMM-пулов, сравните доход LP vs HODL и оцените, покрывают ли комиссии убыток.'
    },
    'apy-apr-calculator': {
      title: 'Калькулятор APY и APR',
      description: 'Бесплатный калькулятор APY vs APR. Конвертируйте между APR и APY, сравните частоту начисления и рассчитайте реальный доход от DeFi-yield и стейкинга.'
    },
    'yield-farming-calculator': {
      title: 'Калькулятор фарминга',
      description: 'Бесплатный калькулятор фарминга. Чистая прибыль и реальный APY после газа на сбор наград и непостоянных потерь, и как часто выгодно собирать.'
    },
    'gas-calculator': {
      title: 'Калькулятор газа криптовалют',
      description: 'Бесплатный калькулятор газа для Ethereum, BNB Chain, Polygon, Arbitrum, Base, Optimism и Avalanche: стоимость перевода, свопа, минта NFT и моста.'
    },
    'uniswap-calculator': {
      title: 'Калькулятор комиссий Uniswap',
      description: 'Бесплатный калькулятор комиссий Uniswap. Оцените доход LP от комиссий, влияние непостоянных потерь, время окупаемости и чистый результат пула.'
    },
    'bridge-comparator': {
      title: 'Сравнение стоимости криптомостов',
      description: 'Сколько берут Across, Relay, Stargate, Mayan, NEAR Intents и Circle CCTP за перевод USDC между 7 сетями: комиссия, газ, время и прошлые потери.'
    },
    'gpu-mining-calculator': {
      title: 'Калькулятор майнинга видеокарт: доходность 70 карт',
      description: 'Сколько приносит видеокарта в день после электричества: таблица доходности и хешрейта GeForce и Radeon на Pearl, Zano, Ergo, Ravencoin и других монетах.'
    },
    'asic-mining-calculator': {
      title: 'Калькулятор майнинга ASIC: доходность 38 асиков',
      description: 'Сколько приносит асик в день после электричества и за сколько окупится: Antminer, Whatsminer, Avalon для биткоина, Litecoin, Zcash, Dash, Kaspa и Monero.'
    },
    'difficulty-calculator': {
      title: 'Калькулятор сложности майнинга',
      description: 'Бесплатный калькулятор сложности. Введите ожидаемое изменение при следующей корректировке и увидите, как изменится доход от майнинга за день и месяц.'
    },
    'hashrate-converter': {
      title: 'Конвертер хешрейта',
      description: 'Бесплатный конвертер хешрейта. Конвертируйте единицы хешрейта от H/s до EH/s и сравните типичные диапазоны для ASIC и GPU оборудования.'
    },
    'market-cap-calculator': {
      title: 'Калькулятор рыночной капитализации',
      description: 'Бесплатный калькулятор рыночной капитализации. Цена токена по капитализации и числу монет в обращении или капитализация по цене токена.'
    },
    'rebalancing-calculator': {
      title: 'Калькулятор ребалансировки портфеля',
      description: 'Бесплатный калькулятор ребалансировки портфеля. Рассчитайте действия покупки/продажи для ребалансировки вашего криптопортфеля к целевым распределениям.'
    },
    'compound-calculator': {
      title: 'Калькулятор сложного процента',
      description: 'Бесплатный калькулятор сложного процента. Спрогнозируйте рост капитала для стейкинга, фарминга и сбережений с регулярными взносами.'
    },
    'airdrop-calculator': {
      title: 'Калькулятор стоимости аирдропа',
      description: 'Бесплатный калькулятор аирдропа. Сколько стоят полученные токены, какой налог возникает при получении и какой — при продаже.'
    },
    'satoshi-converter': {
      title: 'Конвертер сатоши',
      description: 'Бесплатный конвертер сатоши. Мгновенно конвертируйте между Bitcoin, сатоши и USD/EUR. Сатоши за доллар, таблицы и курс BTC в реальном времени.'
    },
    'gwei-converter': {
      title: 'Конвертер Gwei',
      description: 'Бесплатный конвертер Gwei. Мгновенно конвертируйте единицы Wei, Gwei и Ether с актуальной ценой ETH и примерами стоимости газа для транзакций Ethereum.'
    },
    'exchange-fees': {
      title: 'Калькулятор торговых комиссий биржи',
      description: 'Бесплатный калькулятор торговых комиссий. Рассчитайте итоговую комиссию для любого объёма ордера с тарифами мейкер/тейкер на Binance, Bybit и OKX.'
    },
    'crypto-loan-calculator': {
      title: 'Калькулятор криптозайма',
      description: 'Бесплатный калькулятор криптозаймов. Оцените сумму кредита, процентные расходы, порог маржин-колла и риск ликвидации для DeFi и CeFi кредитов.'
    },
    'vesting-calculator': {
      title: 'Калькулятор вестинга токенов',
      description: 'Бесплатный калькулятор вестинга. Визуализируйте графики разблокировки с периодами клиффа, TGE и ежемесячным или квартальным вестингом.'
    },
    'nft-profit-calculator': {
      title: 'Калькулятор прибыли NFT',
      description: 'Бесплатный калькулятор прибыли NFT. Рассчитайте реальную прибыль от торговли NFT после комиссий маркетплейса, роялти создателя и стоимости газа.'
    },
    'halving-calculator': {
      title: 'Калькулятор халвинга биткоина',
      description: 'Бесплатный калькулятор халвинга с живым обратным отсчётом. Узнайте, как следующий халвинг BTC повлияет на доход от майнинга, с историей и анализом цен.'
    },
    'leverage-calculator': {
      title: 'Калькулятор кредитного плеча',
      description: 'Бесплатный калькулятор плеча для крипто. Узнайте, как плечо усиливает прибыль и убытки, с расстоянием до ликвидации и таблицей PnL.'
    },
    'portfolio-calculator': {
      title: 'Калькулятор распределения портфеля',
      description: 'Бесплатный калькулятор распределения портфеля. Визуализируйте веса активов, задайте целевые доли и получите рекомендации по ребалансировке.'
    },
    'sharpe-calculator': {
      title: 'Калькулятор коэффициента Шарпа',
      description: 'Бесплатный калькулятор коэффициента Шарпа. Оцените доходность портфеля с поправкой на риск, используя ожидаемый доход, волатильность и безрисковую ставку.'
    },
    'slippage-calculator': {
      title: 'Калькулятор проскальзывания DEX',
      description: 'Калькулятор проскальзывания DEX: оцените слиппидж свопа, минимальную получаемую сумму и полную стоимость исполнения на Uniswap.'
    },
    'trade-expectancy-calculator': {
      title: 'Калькулятор математического ожидания сделки',
      description: 'Бесплатный калькулятор математического ожидания сделки. Оцените преимущество стратегии и спрогнозируйте месячные результаты по винрейту и R-мультипликаторам.'
    },
    'var-calculator': {
      title: 'Калькулятор стоимости под риском (VaR)',
      description: 'Бесплатный VaR-калькулятор. Оцените нисходящий риск портфеля с параметрическим VaR и ожидаемым дефицитом (CVaR) на разных уровнях доверия.'
    },
    'crypto-correlation-calculator': {
      title: 'Калькулятор корреляции криптовалют',
      description: 'Бесплатный калькулятор корреляции. Введите доходности двух активов и получите коэффициент Пирсона: насколько они диверсифицируют портфель.'
    },
    'flash-loan-calculator': {
      title: 'Калькулятор флеш-займа',
      description: 'Бесплатный калькулятор флеш-займа. Прибыль арбитража с флеш-займом после комиссии протокола и газа на каждый шаг сделки.'
    },
    'nft-rarity-calculator': {
      title: 'Калькулятор редкости NFT',
      description: "Бесплатный калькулятор редкости NFT. Укажите, у скольких NFT есть каждое свойство, и получите оценку, уровень, информационное содержание и шанс такого набора."
    },
    'arbitrage-calculator': {
      title: 'Калькулятор арбитража криптовалют',
      description: 'Рассчитайте прибыль от арбитража между биржами с учётом комиссий и стоимости вывода.'
    },
    'stock-to-flow-calculator': {
      title: 'Калькулятор Stock-to-Flow Bitcoin',
      description: 'Оцените дефицитность биткоина по модели S2F и сравните реальную цену с прогнозом модели.'
    },
    'options-calculator': {
      title: 'Калькулятор криптоопционов',
      description: 'Бесплатный калькулятор опционов: точка безубыточности, таблица выплат, цена по Блэку — Шоулзу и дельта, а также покрытый колл и железный кондор.'
    },
    'tax-loss-harvesting-calculator': {
      title: 'Калькулятор сбора налоговых убытков',
      description: 'Определите убытки от криптовалют для компенсации прироста капитала и оценки налоговой экономии.'
    },
    'perpetual-futures-calculator': {
      title: 'Калькулятор бессрочных фьючерсов',
      description: "Чистая прибыль или убыток лонга и шорта с плечом, уплаченное или полученное финансирование, комиссии и цена ликвидации."
    },
    'grid-trading-calculator': {
      title: 'Калькулятор грид-трейдинга',
      description: "Калькулятор сеточного бота: чистая прибыль за цикл после комиссий, примерное число сделок в день и убыток, если цена выйдет из диапазона вниз."
    },
    'inheritance-tax-calculator': {
      title: 'Калькулятор налога на наследство криптовалют',
      description: 'Оцените налог на наследство криптоактивов в 8 странах с учётом льгот по степени родства.'
    },
    'validator-calculator': {
      title: 'Калькулятор экономики валидатора',
      description: "Годовая прибыль валидатора Ethereum, Solana и других сетей после расходов на сервер: комиссия с делегаторов и стейк для безубыточности."
    },
    'lightning-network-fee-calculator': {
      title: 'Калькулятор комиссий Lightning Network',
      description: 'Расчёт комиссий маршрутизации Lightning: base + ppm на хоп. Сравнение с on-chain Bitcoin комиссиями.'
    },
    'looping-yield-calculator': {
      title: 'Калькулятор лупинга (рекурсивного займа)',
      description: 'Калькулятор лупинга в DeFi: повторный заём и депозит ради большей доходности. Эффективное плечо, чистый APR и запас до ликвидации.'
    },
    'polymarket-odds-calculator': {
      title: 'Калькулятор коэффициентов Polymarket — вероятность и выплата',
      description: 'Бесплатный калькулятор коэффициентов Polymarket. Конвертируйте цену рынка ($0,65) в вероятность (65%), рассчитайте выплату ставки.'
    },
  },
};
