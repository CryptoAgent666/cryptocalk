import { CALCULATOR_SUITES } from './calculator-suites';
import { getLocalizedPath, type Lang } from '../i18n/utils';

/**
 * One list of every tool on the site: the 55 calculator pages and the 30 calculators that live as tabs inside them.
 * The home-page search, the category pages and the home-page cards all read it, so a tool has one name and one
 * description everywhere.
 *
 * - `name` / `about`: English, then Russian. `about` says what goes in and what comes out, nothing more. It is written
 *   from what the calculator shows, so change it together with the calculator.
 * - `also`: other words people type for the tool, both languages in one string. Search already knows the name, the
 *   description and the English slug, so list only what is missing there (synonyms, abbreviations, coin names).
 *
 * src/test/registry-invariants.test.ts fails when a page or a tab has no entry here.
 */
interface ToolEntry {
  name: Record<Lang, string>;
  about: Record<Lang, string>;
  also?: string;
}

const tool = (en: [string, string], ru: [string, string], also?: string): ToolEntry => ({
  name: { en: en[0], ru: ru[0] },
  about: { en: en[1], ru: ru[1] },
  also,
});

export const TOOL_INDEX: Record<string, ToolEntry> = {
  // ===== Profit and loss =====
  'profit-calculator': tool(
    ['Profit Calculator', 'Profit, ROI and fees of a trade from its buy price, sell price and amount.'],
    ['Калькулятор прибыли', 'Прибыль, ROI и комиссии сделки по цене покупки, цене продажи и сумме.'],
    'p&l pnl gain earnings return bitcoin btc ethereum eth solana sol xrp doge доход заработок пнл рои биткоин эфир солана додж'),
  'reverse-roi': tool(
    ['Reverse ROI Calculator', 'The price a coin has to reach for the profit you want.'],
    ['Обратный ROI', 'До какой цены должна дойти монета, чтобы получить нужную прибыль.'],
    'target price goal how much needed целевая цена сколько нужно'),
  'nft-profit-calculator': tool(
    ['NFT Profit Calculator', 'Net profit from an NFT flip after the marketplace fee, royalty and gas.'],
    ['Калькулятор прибыли NFT', 'Чистая прибыль с перепродажи NFT после комиссии площадки, роялти и газа.'],
    'opensea blur magic eden royalty нфт опенси'),
  'nft-rarity-calculator': tool(
    ['NFT Rarity Calculator', 'Rarity score and tier of an NFT from how common its traits are.'],
    ['Калькулятор редкости NFT', 'Оценка и уровень редкости NFT по частоте его свойств в коллекции.'],
    'traits collection rank нфт трейты коллекция'),
  'what-if': tool(
    ['What If Calculator', 'What a past purchase of a coin would be worth today, at historical prices.'],
    ['Калькулятор «Что если»', 'Сколько сегодня стоила бы давняя покупка монеты, по историческим ценам.'],
    'if i had invested bitcoin btc regret history если бы купил биткоин инвестировал история'),
  'break-even-calculator': tool(
    ['Break-Even Calculator', 'The gain that recovers a loss, or the exit price that covers your trading fees.'],
    ['Калькулятор точки безубыточности', 'Какой рост отыграет убыток и при какой цене выхода окупятся комиссии.'],
    'breakeven recovery ноль окупить комиссии отыграть'),

  // ===== Converters =====
  'converter': tool(
    ['Crypto Converter', 'What an amount of any coin is worth in 16 currencies, or how many coins your money buys.'],
    ['Криптоконвертер', 'Сколько стоят ваши монеты в рублях, долларах и ещё 14 валютах или сколько монет можно купить.'],
    'exchange rate price bitcoin btc ethereum eth solana sol xrp doge usdt usd eur gbp cad rub kzt uah курс обмен цена биткоин эфир доллар евро рубль тенге гривна юань'),
  'satoshi-converter': tool(
    ['Satoshi Converter', 'Satoshis to bitcoin, dollars or euros and back.'],
    ['Конвертер сатоши', 'Сатоши в биткоины, доллары или евро и обратно.'],
    'sats sat btc bitcoin сат биткоин'),
  'unit-converter': tool(
    ['Crypto Unit Converter', 'Units of BTC, ETH, SOL and USDT: satoshi, mBTC, wei, gwei, lamport.'],
    ['Единицы криптовалют', 'Единицы BTC, ETH, SOL и USDT: сатоши, mBTC, wei, gwei, лампорт.'],
    'lamports denomination лампорты вей'),
  'gwei-converter': tool(
    ['Gwei Converter', 'Wei, gwei and ether, with their value in dollars.'],
    ['Конвертер Gwei', 'Wei, gwei и эфир — друг в друга и в долларах.'],
    'eth ethereum unit гвей вей эфир'),
  'hashrate-converter': tool(
    ['Hashrate Converter', 'Hashrate units from H/s to EH/s, with typical devices for comparison.'],
    ['Конвертер хешрейта', 'Единицы хешрейта от H/s до EH/s, с примерами устройств.'],
    'th/s gh/s mh/s ph/s terahash хэшрейт терахеш'),

  // ===== Mining =====
  'mining-calculator': tool(
    ['Bitcoin Mining Calculator', 'Daily, monthly and yearly bitcoin mining profit for a miner, power price and pool fee.'],
    ['Калькулятор майнинга', 'Доход от майнинга биткоина за день, месяц и год с учётом электричества и комиссии пула.'],
    'btc miner profitability electricity antminer биткоин электричество рентабельность'),
  'gpu-mining-calculator': tool(
    ['GPU Mining Calculator', 'What a graphics card or a rig earns per day after electricity, with a table of 70 cards.'],
    ['Калькулятор майнинга видеокарт', 'Сколько приносит видеокарта или ферма в день после электричества, с таблицей по 70 картам.'],
    'video card rtx 4090 3080 gtx 1060 pearl prl zano conflux ravencoin ergo kaspa etc nvidia amd radeon видеокарта риг ферма gpu-майнинг доходность хешрейт'),
  'mining-coin-switcher-calculator': tool(
    ['Best Coin to Mine', 'Coins ranked by daily profit for your card or ASIC and your electricity price.'],
    ['Какую монету майнить', 'Монеты по доходу в день для вашей видеокарты или ASIC и цены электричества.'],
    'switcher ranking most profitable pearl zano ravencoin ergo kaspa выгодно лучшая монета'),
  'asic-mining-calculator': tool(
    ['ASIC Mining Calculator', 'Profit of an ASIC miner after power and pool fee, with a table of 38 models.'],
    ['Калькулятор ASIC-майнинга', 'Доход ASIC после электричества и комиссии пула, с таблицей 38 моделей.'],
    'antminer s21 s23 whatsminer avalon l9 d9 z15 x9 ks7 litecoin ltc dogecoin dash zcash kaspa monero асик антмайнер'),
  'mining-roi-calculator': tool(
    ['Mining ROI Calculator', 'How many months mining equipment takes to pay for itself.'],
    ['Окупаемость майнинга', 'За сколько месяцев окупится оборудование для майнинга.'],
    'payback period hardware cost окупится срок'),
  'difficulty-calculator': tool(
    ['Difficulty Calculator', 'How a change in bitcoin mining difficulty changes your daily revenue.'],
    ['Калькулятор сложности майнинга', 'Как изменение сложности сети биткоина изменит ваш доход в день.'],
    'network adjustment btc корректировка пересчёт'),
  'halving-calculator': tool(
    ['Bitcoin Halving Calculator', 'Countdown to the next halving and your mining profit before and after it.'],
    ['Калькулятор халвинга биткоина', 'Сколько осталось до халвинга и как он изменит доход от майнинга.'],
    'btc block reward date when 2028 дата когда награда за блок'),

  // ===== DeFi and yield =====
  'staking-calculator': tool(
    ['Staking Rewards Calculator', 'Staking rewards by day, month and year after the validator commission.'],
    ['Калькулятор вознаграждений за стейкинг', 'Награды за стейкинг за день, месяц и год после комиссии валидатора.'],
    'eth sol ada dot atom avax cosmos cardano solana polkadot passive income пассивный доход солана эфир'),
  'liquid-staking-calculator': tool(
    ['Liquid Staking Calculator', 'Net yield of ETH staked through Lido, Rocket Pool, Coinbase or Frax.'],
    ['Ликвидный стейкинг', 'Чистая доходность ETH в Lido, Rocket Pool, Coinbase и Frax.'],
    'steth reth cbeth lst эфир лидо'),
  'restaking-calculator': tool(
    ['Restaking Calculator', 'Extra yield from restaked ETH, and how the slashing risk grows with it.'],
    ['Рестейкинг', 'Добавочная доходность рестейкинга ETH и рост риска слэшинга.'],
    'eigenlayer avs lrt эйгенлейер'),
  'validator-calculator': tool(
    ['Validator Economics', 'Yearly profit of running your own validator after hardware and other costs.'],
    ['Экономика валидатора', 'Годовая прибыль собственного валидатора после расходов на оборудование.'],
    'node 32 eth solana slashing нода узел слэшинг'),
  'apy-apr-calculator': tool(
    ['APY vs APR Calculator', 'APR to APY and back for daily to yearly compounding.'],
    ['Калькулятор APY и APR', 'Перевод APR в APY и обратно при начислении от раза в день до раза в год.'],
    'interest rate annual yield процентная ставка годовых годовая доходность'),
  'compound-calculator': tool(
    ['Compound Interest Calculator', 'Growth of a deposit with reinvested yield and monthly contributions.'],
    ['Калькулятор сложных процентов', 'Рост вклада с реинвестированием дохода и ежемесячными взносами.'],
    'savings reinvest retirement fire капитализация накопления вклад сложный процент пенсия'),
  'yield-farming-calculator': tool(
    ['Yield Farming Calculator', 'Net farming income after gas, harvests and impermanent loss.'],
    ['Калькулятор фарминга', 'Чистый доход фарминга после газа на сбор наград и непостоянных потерь.'],
    'farm harvest liquidity mining apy фарм доходное фермерство'),
  'impermanent-loss-calculator': tool(
    ['Impermanent Loss Calculator', 'How much a liquidity pool lags behind simply holding the two coins.'],
    ['Калькулятор непостоянных потерь', 'Насколько пул ликвидности отстаёт от простого хранения двух монет.'],
    'il amm pool hodl пул ликвидность'),
  'lp-value-calculator': tool(
    ['LP Position Value', 'Current value of a pool position with fees, compared with holding.'],
    ['Стоимость LP-позиции', 'Сколько сейчас стоит позиция в пуле с учётом комиссий и против хранения.'],
    'liquidity provider pool token пул ликвидность'),
  'uniswap-calculator': tool(
    ['Uniswap Fee Calculator', 'Fees a pool position earns per day, from the pool size, volume and fee tier.'],
    ['Калькулятор комиссий Uniswap', 'Сколько комиссий в день приносит позиция при заданных объёме, размере пула и ставке.'],
    'lp v3 dex pool swap юнисвоп пул ликвидность'),
  'concentrated-liquidity-calculator': tool(
    ['Concentrated Liquidity Calculator', 'Fees and capital efficiency of a Uniswap V3 price range.'],
    ['Концентрированная ликвидность', 'Комиссии и эффективность капитала для диапазона цен в Uniswap V3.'],
    'range ticks v3 диапазон тики'),
  'crypto-loan-calculator': tool(
    ['Crypto Loan Calculator', 'Interest on a loan against crypto, and the price drops that trigger a margin call or liquidation.'],
    ['Калькулятор криптозайма', 'Проценты по займу под залог криптовалюты и падение цены до маржин-колла и ликвидации.'],
    'borrow collateral ltv nexo aave кредит залог'),
  'lending-calculator': tool(
    ['Crypto Lending Calculator', 'Net income from lending crypto after the platform fee.'],
    ['Доход от займов', 'Чистый доход, если давать криптовалюту в долг, после комиссии платформы.'],
    'lend deposit interest earn лендинг дать в долг депозит'),
  'looping-yield-calculator': tool(
    ['Looping Calculator', 'Net yield, leverage and liquidation distance when you borrow and deposit again in a loop.'],
    ['Калькулятор лупинга', 'Чистая доходность, плечо и запас до ликвидации при повторном займе и депозите.'],
    'recursive lending leverage aave loop рекурсивный займ петля лендинг'),
  'flash-loan-calculator': tool(
    ['Flash Loan Calculator', 'Profit of a flash-loan arbitrage after the protocol fee and gas.'],
    ['Калькулятор флеш-займа', 'Прибыль арбитража с флеш-займом после комиссии протокола и газа.'],
    'aave dydx arbitrage флэш кредит мгновенный займ'),

  // ===== Tax =====
  'tax-calculator': tool(
    ['Crypto Tax Calculator', 'Tax on crypto gains in 19 countries, with FIFO, LIFO, HIFO or average cost.'],
    ['Налоговый калькулятор', 'Налог на прибыль с криптовалюты в 19 странах по FIFO, LIFO, HIFO или средней цене.'],
    'capital gains irs hmrc usa uk germany canada russia kazakhstan form 8949 1099-da налоги сша германия россия казахстан украина ндфл 3-ндфл ипн декларация'),
  'airdrop-calculator': tool(
    ['Airdrop Calculator', 'Value of an airdrop, tax when you receive it and tax when you sell.'],
    ['Калькулятор аирдропа', 'Стоимость аирдропа, налог при получении и налог при продаже.'],
    'free tokens claim эирдроп дроп раздача'),
  'vesting-calculator': tool(
    ['Token Vesting Calculator', 'Month-by-month unlock schedule with a cliff, a first unlock and vesting.'],
    ['Калькулятор вестинга', 'Помесячный график разблокировки токенов с клиффом и первой разблокировкой.'],
    'unlock cliff tge разлок клифф'),
  'tax-loss-harvesting-calculator': tool(
    ['Tax Loss Harvesting Calculator', 'US tax saved by selling losing coins, with the 30-day rule for ETF shares.'],
    ['Сбор налоговых убытков', 'Экономия на налоге США от продажи убыточных монет и правило 30 дней для ETF.'],
    'wash sale irs offset вош сейл налог убыток'),
  'inheritance-tax-calculator': tool(
    ['Inheritance Tax Calculator', 'Inheritance tax on crypto in 8 countries, by relationship and exemption.'],
    ['Налог на наследство', 'Налог на наследство в криптовалюте в 8 странах с учётом родства и льгот.'],
    'estate death heirs наследник завещание'),
  'crypto-inheritance-calculator': tool(
    ['Crypto Estate Planning', 'Estate tax and a custody setup so that heirs can reach the coins.'],
    ['Планирование наследства', 'Налог на наследство и способ хранения, при котором наследники получат доступ.'],
    'will multisig seed phrase завещание мультисиг наследник'),

  // ===== Investment =====
  'dca-calculator': tool(
    ['DCA Calculator', 'Result of regular fixed purchases on real past prices, next to a lump sum.'],
    ['DCA-калькулятор', 'Итог регулярных покупок на реальных прошлых ценах и сравнение с разовой покупкой.'],
    'dollar cost averaging bitcoin btc recurring усреднение регулярные покупки биткоин'),
  'dva-calculator': tool(
    ['DVA Calculator', 'Buying to a target value each month, compared with DCA on 500 simulated price paths.'],
    ['DVA-калькулятор', 'Докупка до целевой стоимости каждый месяц против DCA на 500 смоделированных траекториях цены.'],
    'value averaging усреднение по стоимости'),
  'portfolio-calculator': tool(
    ['Portfolio Allocation Calculator', 'Share of each coin in your portfolio and how far it is from the target.'],
    ['Калькулятор портфеля', 'Доля каждой монеты в портфеле и отклонение от цели.'],
    'allocation weights diversification распределение диверсификация'),
  'rebalancing-calculator': tool(
    ['Rebalancing Calculator', 'What to buy and sell to bring a portfolio back to its target shares.'],
    ['Калькулятор ребалансировки', 'Что купить и продать, чтобы вернуть портфель к целевым долям.'],
    'rebalance allocation target ребаланс'),
  'crypto-correlation-calculator': tool(
    ['Crypto Correlation Calculator', 'How closely two assets move together, from the returns you enter.'],
    ['Калькулятор корреляции', 'Насколько синхронно движутся два актива — по введённым доходностям.'],
    'pearson diversification gold s&p 500 корреляция золото'),
  'market-cap-calculator': tool(
    ['Market Cap Calculator', 'Coin price at a chosen market cap, or market cap at a chosen price.'],
    ['Калькулятор рыночной капитализации', 'Цена монеты при заданной капитализации и наоборот.'],
    'marketcap mcap supply $1 token капа капитализация эмиссия'),
  'market-cap-comparator': tool(
    ['Market Cap Comparison', 'The price of one coin if it had the market cap of another.'],
    ['Сравнение капитализаций', 'Цена одной монеты при капитализации другой.'],
    'if doge had ethereum market cap shib xrp капа'),
  'stock-to-flow-calculator': tool(
    ['Stock-to-Flow Calculator', 'Bitcoin price by the Stock-to-Flow scarcity model against the real price.'],
    ['Модель Stock-to-Flow', 'Цена биткоина по модели дефицита Stock-to-Flow и реальная цена.'],
    's2f scarcity planb btc дефицит биткоин'),
  'mayer-multiple-calculator': tool(
    ['Mayer Multiple Calculator', 'Bitcoin price divided by its 200-day average: is it stretched or cheap.'],
    ['Коэффициент Майера', 'Цена биткоина к средней за 200 дней: перегрет рынок или нет.'],
    '200 day moving average 200dma btc перекупленность биткоин майер'),
  'rainbow-chart-calculator': tool(
    ['Bitcoin Rainbow Chart', 'Which band of the Rainbow Chart a bitcoin price falls into.'],
    ['Радужный график биткоина', 'В какую полосу радужного графика попадает цена биткоина.'],
    'log regression bands btc радуга'),

  // ===== Trading =====
  'position-size-calculator': tool(
    ['Position Size Calculator', 'How much to buy so that a stop-loss costs only the risk you chose.'],
    ['Калькулятор размера позиции', 'Сколько купить, чтобы стоп-лосс стоил не больше выбранного риска.'],
    'lot risk per trade futures лот объём риск на сделку'),
  'leverage-calculator': tool(
    ['Leverage Calculator', 'Profit and loss of the same price move at different leverage.'],
    ['Калькулятор кредитного плеча', 'Прибыль и убыток от одного движения цены при разном плече.'],
    '10x 20x 50x 100x futures левередж фьючерсы'),
  'margin-calculator': tool(
    ['Margin Calculator', 'Required margin, margin level and margin-call price of a leveraged position.'],
    ['Калькулятор маржи', 'Нужная маржа, уровень маржи и цена маржин-колла для позиции с плечом.'],
    'collateral futures залог фьючерсы'),
  'liquidation-calculator': tool(
    ['Liquidation Calculator', 'Price at which Binance, Bybit or OKX closes a leveraged position.'],
    ['Калькулятор ликвидации', 'Цена, при которой Binance, Bybit или OKX закроет позицию с плечом.'],
    'liq price isolated cross futures изолированная кросс фьючерсы бинанс байбит'),
  'funding-rate-calculator': tool(
    ['Funding Rate Calculator', 'What funding costs or pays while you hold a perpetual position.'],
    ['Калькулятор ставки финансирования', 'Сколько стоит или приносит фандинг, пока открыта бессрочная позиция.'],
    'perp perpetual fee фандинг фондирование'),
  'perpetual-funding-arbitrage-calculator': tool(
    ['Funding Arbitrage Calculator', 'Yearly yield of holding spot and shorting the perpetual to collect funding.'],
    ['Арбитраж фандинга', 'Годовая доходность связки «спот + шорт бессрочного фьючерса».'],
    'delta neutral cash and carry дельта-нейтральная'),
  'futures-basis-calculator': tool(
    ['Futures Basis Calculator', 'Yearly yield locked in by the gap between a futures price and spot.'],
    ['Базис фьючерсов', 'Годовая доходность, заложенная в разнице цены фьючерса и спота.'],
    'contango backwardation cash and carry контанго бэквордация'),
  'perpetual-futures-calculator': tool(
    ['Perpetual Futures Calculator', 'Result of a perpetual trade after leverage, funding and fees.'],
    ['Бессрочные фьючерсы', 'Итог сделки с бессрочным фьючерсом с учётом плеча, фандинга и комиссий.'],
    'perp pnl перпетуал перпы'),
  'tp-sl-calculator': tool(
    ['TP/SL Calculator', 'Take-profit and stop-loss prices for the risk-to-reward ratio you want.'],
    ['Калькулятор TP/SL', 'Цены тейк-профита и стоп-лосса под нужное соотношение риска и прибыли.'],
    'take profit stop loss exit target тейк профит стоп лосс'),
  'risk-reward-calculator': tool(
    ['Risk/Reward Calculator', 'Risk-to-reward ratio of a trade from its entry, stop and target.'],
    ['Риск и прибыль сделки', 'Соотношение риска и прибыли по входу, стопу и цели.'],
    'rr r:r ratio стоп лосс'),
  'trailing-stop-loss-calculator': tool(
    ['Trailing Stop Calculator', 'Where a trailing stop stands now and the profit it has locked in.'],
    ['Трейлинг-стоп', 'Где сейчас стоит трейлинг-стоп и какую прибыль он закрепил.'],
    'trailing stop loss стоп лосс скользящий'),
  'pip-calculator': tool(
    ['Pip / Tick Value Calculator', 'Dollar value of one price tick for your position size.'],
    ['Калькулятор стоимости пипса/тика', 'Сколько долларов стоит один шаг цены при вашем объёме.'],
    'pips point пункт пипс тик'),
  'trade-expectancy-calculator': tool(
    ['Trade Expectancy Calculator', 'Average result per trade from your win rate and average win and loss.'],
    ['Калькулятор математического ожидания', 'Средний результат сделки по доле прибыльных и среднему выигрышу и убытку.'],
    'win rate edge strategy винрейт стратегия матожидание'),
  'profit-factor-calculator': tool(
    ['Profit Factor Calculator', 'Total wins divided by total losses: whether a system makes money.'],
    ['Фактор прибыли', 'Сумма прибылей к сумме убытков: зарабатывает ли система.'],
    'win rate strategy винрейт профит фактор'),
  'kelly-calculator': tool(
    ['Kelly Criterion Calculator', 'Share of capital to risk per trade by the Kelly formula, and the position size for it.'],
    ['Критерий Келли', 'Какой долей капитала рисковать в сделке по формуле Келли и какой нужен размер позиции.'],
    'bet size bankroll размер ставки банкролл'),
  'risk-of-ruin-calculator': tool(
    ['Risk of Ruin Calculator', 'Chance of losing the share of the account you cannot afford to lose.'],
    ['Риск разорения', 'Вероятность потерять недопустимую для вас долю счёта.'],
    'blow up account слив депозита'),
  'sharpe-calculator': tool(
    ['Sharpe Ratio Calculator', 'Return per unit of volatility above the risk-free rate.'],
    ['Калькулятор коэффициента Шарпа', 'Доходность на единицу волатильности сверх безрисковой ставки.'],
    'risk adjusted performance шарп'),
  'sortino-calculator': tool(
    ['Sortino Ratio Calculator', 'Like Sharpe, but only downside volatility counts as risk.'],
    ['Коэффициент Сортино', 'Как Шарп, но риском считаются только падения.'],
    'downside deviation'),
  'calmar-calculator': tool(
    ['Calmar Ratio Calculator', 'Yearly return divided by the deepest drawdown.'],
    ['Коэффициент Кальмара', 'Годовая доходность, делённая на самую глубокую просадку.'],
    'max drawdown калмар'),
  'treynor-calculator': tool(
    ['Treynor Ratio Calculator', 'Return above the risk-free rate per unit of market beta.'],
    ['Коэффициент Трейнора', 'Доходность сверх безрисковой ставки на единицу рыночной беты.'],
    'beta бета'),
  'information-ratio-calculator': tool(
    ['Information Ratio Calculator', 'How steadily a portfolio beats its benchmark.'],
    ['Информационный коэффициент', 'Насколько стабильно портфель обгоняет эталон.'],
    'tracking error benchmark бенчмарк'),
  'drawdown-calculator': tool(
    ['Drawdown Calculator', 'Size of a drawdown, the gain needed to recover and roughly how long it takes.'],
    ['Выход из просадки', 'Глубина просадки, рост для восстановления и примерный срок.'],
    'recovery loss восстановление убыток'),
  'var-calculator': tool(
    ['Portfolio VaR Calculator', 'Loss your portfolio should not exceed at 90, 95 or 99% confidence.'],
    ['Калькулятор VaR портфеля', 'Убыток, который портфель не превысит с вероятностью 90, 95 или 99%.'],
    'value at risk cvar expected shortfall стоимость под риском'),
  'arbitrage-calculator': tool(
    ['Arbitrage Calculator', 'Profit from a price gap between two exchanges after all fees.'],
    ['Калькулятор арбитража', 'Прибыль на разнице цен двух бирж после всех комиссий.'],
    'spread cex p2p спред связка'),
  'options-calculator': tool(
    ['Options Calculator', 'Break-even, payoff table, Black-Scholes fair value and delta of a call or put.'],
    ['Калькулятор опционов', 'Безубыточность, таблица выплат, цена по Блэку — Шоулзу и дельта колла или пута.'],
    'call put strike premium deribit колл пут страйк премия'),
  'covered-call-calculator': tool(
    ['Covered Call Calculator', 'Yearly yield and capped profit of selling a call against coins you hold.'],
    ['Покрытый колл', 'Годовая доходность и предел прибыли при продаже колла под свои монеты.'],
    'premium income option премия опцион'),
  'iron-condor-calculator': tool(
    ['Iron Condor Calculator', 'Maximum profit, maximum loss and profit zone of a four-leg options trade.'],
    ['Железный кондор', 'Максимум прибыли и убытка и зона прибыли опционной сделки из четырёх ног.'],
    'spread option strategy опцион спред'),
  'grid-trading-calculator': tool(
    ['Grid Trading Calculator', 'Net profit per completed grid after fees, and the loss if the price leaves the range.'],
    ['Грид-трейдинг', 'Чистая прибыль за цикл после комиссий и убыток при выходе цены из диапазона.'],
    'bot range сетка сеточный бот'),
  'polymarket-odds-calculator': tool(
    ['Polymarket Odds Calculator', 'Implied probability, payout and expected value of a Polymarket bet.'],
    ['Калькулятор ставок Polymarket', 'Вероятность, выплата и ожидаемая прибыль ставки на Polymarket.'],
    'prediction market betting hedge полимаркет рынок предсказаний коэффициент'),

  // ===== Gas and fees =====
  'gas-calculator': tool(
    ['Gas Fee Calculator', 'Cost of a transfer, swap or mint on Ethereum and six other networks.'],
    ['Калькулятор комиссий за газ', 'Стоимость перевода, свопа или минта в Ethereum и ещё шести сетях.'],
    'eth gwei polygon arbitrum optimism base bnb avalanche transaction эфир транзакция swap'),
  'gas-optimization-calculator': tool(
    ['Gas Optimization Calculator', 'What batching transactions saves, compared with sending them one by one.'],
    ['Экономия на газе', 'Сколько экономит объединение транзакций в пакеты.'],
    'batch multicall save пакет'),
  'exchange-fees': tool(
    ['Exchange Fee Comparator', 'Fee for your trade on 10 exchanges, spot or futures, maker or taker.'],
    ['Сравнение комиссий бирж', 'Комиссия за вашу сделку на 10 биржах: спот и фьючерсы, мейкер и тейкер.'],
    'binance bybit okx coinbase kraken kucoin gate bitget mexc htx cheapest trading бинанс байбит'),
  'bridge-comparator': tool(
    ['Bridge Comparator', 'Cheapest and fastest bridge between two networks for your amount.'],
    ['Сравнение мостов', 'Самый дешёвый и быстрый мост между двумя сетями для вашей суммы.'],
    'cross chain transfer usdc across relay stargate mayan near cctp circle l2 бридж мост кроссчейн'),
  'cross-chain-bridge-calculator': tool(
    ['Bridge Route Cost', 'Total cost of one bridge route, with gas on both networks.'],
    ['Стоимость маршрута через мост', 'Полная стоимость одного маршрута с газом в обеих сетях.'],
    'cross chain бридж кроссчейн'),
  'slippage-calculator': tool(
    ['DEX Slippage Calculator', 'Price impact and minimum received for a swap in a pool of a given size.'],
    ['Калькулятор проскальзывания DEX', 'Влияние на цену и минимум к получению при обмене в пуле заданного размера.'],
    'swap price impact uniswap своп обмен'),
  'lightning-network-fee-calculator': tool(
    ['Lightning Network Fee Calculator', 'Lightning routing fee over several hops, next to an on-chain payment.'],
    ['Комиссии Lightning Network', 'Комиссия за маршрут Lightning через несколько узлов и сравнение с обычным платежом.'],
    'ln sats ppm routing bitcoin btc лайтнинг биткоин'),
};

const HOST: Record<string, string> = Object.fromEntries(
  Object.entries(CALCULATOR_SUITES).flatMap(([page, tabs]) => tabs.map((tab) => [tab, page])),
);

/** The page a tab lives on, or null when the tool has its own page. */
export const hostPage = (slug: string): string | null => HOST[slug] ?? null;

export const toolName = (slug: string, lang: Lang): string => TOOL_INDEX[slug].name[lang];
export const toolAbout = (slug: string, lang: Lang): string => TOOL_INDEX[slug].about[lang];

/** Link to a tool: its own page, or its tab on the host page. */
export function toolHref(slug: string, lang: Lang): string {
  const host = hostPage(slug);
  return host ? `${getLocalizedPath(`/${host}`, lang)}#${slug}` : getLocalizedPath(`/${slug}`, lang);
}

export interface SearchEntry {
  name: string;
  about: string;
  href: string;
  /** Name of the page when the tool is one of its tabs. */
  inside?: string;
  /** Extra words to match: synonyms and the English slug. */
  also: string;
}

/** What the home-page search needs, in one language. English names stay searchable in Russian through the slug. */
export function searchEntries(lang: Lang): SearchEntry[] {
  return Object.keys(TOOL_INDEX).map((slug) => {
    const host = hostPage(slug);
    return {
      name: toolName(slug, lang),
      about: toolAbout(slug, lang),
      href: toolHref(slug, lang),
      ...(host ? { inside: toolName(host, lang) } : {}),
      also: `${TOOL_INDEX[slug].also ?? ''} ${slug.replace(/-/g, ' ')}`.trim(),
    };
  });
}
