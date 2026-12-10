import type { Lang } from './utils';
import type { SeoBodyContent } from './seo-body-text';

type CalcOverride = Pick<SeoBodyContent, 'how' | 'inputs'> & { quickAnswer?: string };
type CalcContent = Partial<Record<Lang, CalcOverride>>;

export const calculatorSeoContent: Partial<Record<string, CalcContent>> = {
  'converter': {
    en: {
      quickAnswer: 'Enter any cryptocurrency amount to instantly convert between coins and fiat currencies using real-time CoinGecko prices. For example, 1 BTC ≈ $50,000 USD (December 2026).',
      how: [
      `The Crypto Converter translates any cryptocurrency amount into one of 10 fiat currencies using real-time market prices. Select your source asset, type an amount, choose your target currency, and the result updates instantly. Use it before placing an order to confirm exactly how much of one asset equals your intended position in another, eliminating manual arithmetic and rounding errors.`,
      `To size an order, open the converter alongside your exchange order form, enter the coin amount you plan to buy or sell, and copy its fiat value directly into your trade ticket. The converter supports 500+ cryptocurrencies and 10 fiat currencies (USD, EUR, GBP, JPY, AUD, CAD, BRL, TRY, INR and RUB), making it equally useful for spot conversions, invoice calculations, and portfolio bookkeeping.`
      ],
      inputs: [
      `The two required inputs are the source currency and the target currency. The source is always a cryptocurrency (pick it from the list or search by name or ticker, e.g. BTC, ETH, SOL, USDT), and the target is one of 10 fiat currencies (USD, EUR, GBP, JPY, CAD and others). The amount field supports any decimal value, from fractional satoshi amounts to large institutional positions. Prices are fetched live from CoinGecko whenever you change the coin or currency; press Refresh for the latest rate.`,
      `The converter displays mid-market rates, not bid/ask spread-adjusted exchange rates. Your actual execution will include a spread and possibly maker/taker fees. For a precise after-fee equivalent, apply your exchange fee to the converted output, or use the Profit Calculator which has a dedicated fee field. During high volatility, refresh before confirming any position size.`
      ],
    },
    ru: {
      quickAnswer: 'Введите любое количество криптовалюты для мгновенной конвертации между монетами и фиатными валютами по ценам CoinGecko в реальном времени. Например, 1 BTC ≈ $50 000 USD (декабрь 2026).',
      how: [
      `Крипто-конвертер переводит любую сумму криптовалюты в одну из 10 фиатных валют по актуальным рыночным ценам в реальном времени. Выберите исходный актив, введите сумму, укажите целевую валюту — результат обновляется мгновенно. Используйте перед размещением ордера, чтобы точно знать, сколько одного актива эквивалентно нужной позиции в другом.`,
      `Чтобы рассчитать размер ордера, откройте конвертер рядом с формой ордера на бирже, введите количество монет, которое собираетесь купить или продать, и скопируйте их стоимость в фиате прямо в тикет сделки. Конвертер поддерживает 500+ криптовалют и 10 фиатных валют (USD, EUR, GBP, JPY, AUD, CAD, BRL, TRY, INR и RUB).`
      ],
      inputs: [
      `Два обязательных поля — исходная и целевая валюта. Исходной всегда выступает криптовалюта (выберите её из списка или найдите по названию либо тикеру: BTC, ETH, SOL, USDT), а целевой — одна из 10 фиатных валют (USD, EUR, RUB и другие). Поле суммы принимает любые дробные значения. Цены загружаются в реальном времени с CoinGecko.`,
      `Конвертер показывает среднерыночные курсы, а не курсы с учётом bid/ask спреда. Реальное исполнение ордера будет включать спред и комиссии maker/taker. Для точного значения после комиссий примените ставку комиссии биржи к полученному результату или воспользуйтесь Калькулятором прибыли со встроенным полем для комиссий.`
      ],
    },
  },
  'profit-calculator': {
    en: {
      quickAnswer: 'Crypto profit = (Sell Price − Buy Price) × Quantity − Fees. For example, buying 0.5 BTC at $60,000 and selling at $72,000 with 0.1% fees yields $5,934 net profit (19.76% ROI).',
      how: [
      `The Crypto Profit Calculator computes your exact profit or loss from any trade by factoring in entry price, exit price, position size, and trading fees. Start by selecting Long or Short mode, then search for your coin to auto-fill the current market price or type a custom price manually. Toggle between Investment ($) mode and Quantity mode depending on how you think about your position size.`,
      `Enter your entry and exit prices, specify your investment or quantity, add your exchange fee percentages, and the calculator instantly returns net profit or loss after fees, ROI, total invested and total return, the entry, exit and total fees, and the effective buy and sell prices. Run two scenarios back-to-back, first with your target exit price and then with your stop-loss level, to compare the upside potential against the downside risk before committing to the trade.`
      ],
      inputs: [
      `Entry price and exit price are the core inputs; the exit price is auto-filled with the live CoinGecko price only when you pick a coin in the optional Cryptocurrency search, and a blank exit price shows no result. The investment field accepts a dollar amount, while quantity mode accepts the number of tokens. The fee fields take percentage values matching your exchange's maker or taker rate, always include both entry and exit fees for an accurate net result.`,
      `For short positions, enter the price you opened the short as 'entry' and your closing target as 'exit' — the direction is handled automatically. The effective price fields reveal your true cost basis and net exit price after all fees. If you're analyzing a closed trade, enter the exact executed prices rather than the order prices to get precise historical profit or loss figures.`
      ],
    },
    ru: {
      quickAnswer: 'Прибыль = (Цена продажи − Цена покупки) × Количество − Комиссии. Покупка 0,5 BTC по $60 000 и продажа по $72 000 при комиссии 0,1% приносит $5 934 чистой прибыли (ROI 19,76%).',
      how: [
      `Калькулятор прибыли криптовалют вычисляет точный доход или убыток по любой сделке с учётом цены входа, цены выхода, размера позиции и торговых комиссий. Выберите режим Лонг или Шорт, затем найдите монету для автоподстановки текущей рыночной цены или введите произвольную цену вручную.`,
      `Введите цены входа и выхода, укажите инвестицию или количество токенов, добавьте проценты комиссий — калькулятор мгновенно покажет чистую прибыль или убыток после комиссий, ROI, общие вложения и общий доход, комиссии за вход, за выход и итоговую, а также эффективные цены входа и выхода. Запустите два сценария: с целевой ценой выхода и с уровнем стоп-лосса, чтобы сравнить потенциал роста с риском падения.`
      ],
      inputs: [
      `Цена входа и цена выхода — ключевые поля; цена выхода подставляется из CoinGecko только после выбора монеты в необязательном поиске криптовалюты, а при пустом поле результат не показывается. Поле инвестиции принимает сумму в долларах, режим количества — число токенов. Поля комиссий принимают процентные значения соответственно тарифам вашей биржи.`,
      `Для шорт-позиций введите цену открытия шорта как «вход», а целевой уровень закрытия — как «выход»: направление учитывается автоматически. Поля эффективной цены показывают реальную себестоимость и чистую цену выхода с учётом всех комиссий.`
      ],
    },
  },
  'mining-calculator': {
    en: {
      quickAnswer: 'Enter your hash rate, power consumption, and electricity cost to estimate daily Bitcoin mining revenue. At 140 TH/s (an Antminer S19 XP, 3,010 W) and $0.06/kWh, revenue is about $3.03/day, well short of the roughly $4.33/day power bill (a loss of about $1.30/day), at December 2026 difficulty and price (BTC ~$50,000).',
      how: [
      `The Mining Calculator shows whether your hardware setup is profitable by comparing estimated daily revenue against your electricity and operational costs. Enter your hashrate, power consumption in watts, electricity rate per kWh, and pool fee percentage, the calculator returns daily, weekly, and monthly profit or loss projections alongside a break-even timeline.`,
      `Use it to evaluate hardware purchases before buying: enter the specs and price of the ASIC you're considering and your local electricity rate to see the payback period. The Bitcoin price is pulled live and cannot be edited, so to stress-test a 30% lower price, take 70% of the USD revenue figure and subtract the electricity cost. Revisit the calculator whenever difficulty adjusts or your power rate changes.`
      ],
      inputs: [
      `Hashrate is entered in TH/s, the unit Bitcoin ASIC miners report; choosing a model from the ASIC Miner list fills in its hashrate, power draw and hardware cost. Power consumption in watts comes from hardware specs; add 10–15% overhead for PSU inefficiency and cooling. Electricity rate is your billing rate in $/kWh, use your actual utility bill figure rather than a national average for accurate results.`,
      `Pool fee typically ranges from 0% to 2% depending on your mining pool. Network difficulty is pulled live and the block reward is fixed at 3.125 BTC; neither can be edited, so the projections assume today's network conditions. For several machines, sum the combined wattage and total hashrate across all units before entering the values.`
      ],
    },
    ru: {
      quickAnswer: 'Введите хешрейт, энергопотребление и стоимость электричества для оценки суточного дохода от майнинга Bitcoin. При 140 TH/s (Antminer S19 XP, 3010 Вт) и $0,06/кВт·ч выручка — около $3,03 в день, заметно меньше примерно $4,33 в день за электричество (убыток около $1,30 в день; сложность и цена декабря 2026, BTC ~$50 000).',
      how: [
      `Калькулятор майнинга показывает, прибыльна ли ваша конфигурация оборудования, сравнивая расчётный суточный доход с затратами на электроэнергию и операционными расходами. Введите хешрейт, потребляемую мощность в ваттах, тариф на электричество и процент комиссии пула.`,
      `Используйте для оценки покупки оборудования: введите характеристики и цену рассматриваемого ASIC и ваш тариф на электроэнергию, чтобы увидеть срок окупаемости. Цена Bitcoin подтягивается в реальном времени и не редактируется, поэтому для стресс-теста при цене на 30% ниже возьмите 70% дохода в USD и вычтите стоимость электричества.`
      ],
      inputs: [
      `Хешрейт вводится в TH/s — в этих единицах его указывают ASIC-майнеры для Bitcoin; выбор модели в списке «ASIC-майнер» сам заполняет хешрейт, энергопотребление и стоимость оборудования. Мощность потребления в ваттах берётся из характеристик оборудования; добавьте 10–15% накладных расходов на КПД блока питания.`,
      `Комиссия пула обычно составляет от 0% до 2%. Сложность сети подтягивается из актуальных данных, а награда за блок зафиксирована на 3,125 BTC; ни то, ни другое редактировать нельзя, поэтому прогноз исходит из текущего состояния сети.`
      ],
    },
  },
  'dca-calculator': {
    en: {
      quickAnswer: 'Dollar-cost averaging spreads your crypto investment over regular intervals. A Vanguard study showed DCA reduces downside risk by up to 30% versus lump-sum investing during volatile markets.',
      how: [
      `The DCA Calculator backtests a dollar-cost averaging strategy against real historical price data, showing exactly how a recurring purchase plan would have performed over your chosen period. Select a cryptocurrency, set a start date, choose a purchase frequency (daily, weekly, bi-weekly, or monthly), and enter your recurring buy amount to see total invested, final portfolio value, average cost basis, and overall ROI.`,
      `Use preset buttons for popular coins and time horizons to quickly explore different scenarios. Compare a monthly DCA into Bitcoin over 3 years against a weekly DCA to understand how frequency affects average cost. The chart plots portfolio value against total invested over time, and the summary lists your average buy price, total coins and number of purchases, plus a DCA vs lump-sum comparison, so you can see how volatility affected your average entry price.`
      ],
      inputs: [
      `The key inputs are the cryptocurrency (searched by name or ticker), start date (how far back to begin the simulation), purchase frequency, and recurring buy amount in USD. The calculator pulls historical OHLC price data to simulate actual purchase prices on each scheduled date rather than theoretical averages.`,
      `Start date coverage depends on when the asset was listed, most major coins support up to 5 years of history. If you set a start date before a coin's listing, the simulation begins from the actual listing date. For stablecoins or very new assets, historical data may be limited; there is no warning for a short history, and only a period with no price data at all returns an error instead of a result.`
      ],
    },
    ru: {
      quickAnswer: 'Усреднение долларовой стоимости распределяет криптоинвестиции равными частями через регулярные промежутки. Исследование Vanguard показало, что DCA снижает риск просадки до 30% по сравнению с разовым вложением на волатильных рынках.',
      how: [
      `Калькулятор DCA тестирует стратегию усреднения долларовой стоимости на реальных исторических данных, показывая, как план регулярных покупок работал бы за выбранный период. Выберите криптовалюту, установите дату начала, частоту покупок и сумму каждой покупки.`,
      `Используйте предустановленные кнопки для популярных монет и временных горизонтов для быстрого сравнения сценариев. Сравните ежемесячный DCA в Bitcoin за 3 года с еженедельным, чтобы понять, как частота влияет на среднюю цену входа.`
      ],
      inputs: [
      `Ключевые поля: криптовалюта, дата начала, частота покупок и сумма разового пополнения в USD. Калькулятор использует исторические данные OHLC для симуляции реальных цен покупки на каждую запланированную дату.`,
      `Доступная история зависит от даты листинга актива. Если указать дату раньше листинга монеты, симуляция начнётся с фактической даты листинга.`
      ],
    },
  },
  'tax-calculator': {
    en: {
      quickAnswer: 'US crypto tax: short-term gains (held &lt;1 year) taxed at 10–37%, long-term gains at 0–20%. Use this calculator to estimate your tax liability, including cost basis and holding period.',
      how: [
      `The Crypto Tax Calculator estimates the tax on a single crypto sale using preset rules for 17 countries. Choose your country, income bracket and holding period, then enter the buy price per coin, the sell price per coin and the quantity to get the capital gain or loss, the estimated tax, the applicable and effective rates, and your after-tax proceeds.`,
      `Use it to prepare for tax season by entering your larger sales one at a time and seeing which of them carries the largest tax bill. For wash-sale planning, run hypothetical sell scenarios to see the estimated tax impact before executing. Where the selected bracket has different short- and long-term rates, a Short-Term vs Long-Term panel shows how much holding longer could save.`
      ],
      inputs: [
      `A calculation needs only the buy price per coin, the sell price per coin and the quantity, in the selected country's currency. There are no tax-rate fields: the rate comes from the country and income bracket you pick, and the holding-period toggle switches between that bracket's short- and long-term rate; in the US, short-term gains are taxed as ordinary income and long-term gains use reduced rates for assets held over 12 months. Because there are no trade dates, you set the holding period yourself.`,
      `There is no fee field, so for accurate results add purchase fees to the buy price and subtract sale fees from the sell price, as they reduce your taxable gain. FIFO is the default accounting method, but the FIFO, LIFO and HIFO buttons only label the result: each calculation uses a single buy price, so the method does not change the tax. If your jurisdiction allows LIFO or specific lot identification, adjust your entries accordingly. Always consult a qualified tax professional for jurisdiction-specific advice.`
      ],
    },
    ru: {
      quickAnswer: 'Налог на крипто в США: краткосрочная прибыль (до 1 года) облагается по ставке 10–37%, долгосрочная — 0–20%. Рассчитайте налоговое обязательство с учётом себестоимости и срока владения.',
      how: [
      `Калькулятор налогов на криптовалюту оценивает налог с одной продажи криптовалюты по заранее заданным правилам 17 стран. Выберите страну, налоговую категорию и срок владения, затем введите цену покупки и цену продажи за монету и количество — калькулятор покажет прирост или убыток капитала, расчётный налог, применимую и эффективную ставки и доход после налогов.`,
      `Используйте для подготовки к налоговому сезону: введите по очереди свои крупные продажи и посмотрите, какая из них создаёт наибольшую налоговую нагрузку. Если у выбранной категории краткосрочная и долгосрочная ставки различаются, блок «Краткосрочный vs Долгосрочный» покажет, сколько можно сэкономить, удерживая монеты дольше.`
      ],
      inputs: [
      `Для расчёта нужны только цена покупки за монету, цена продажи за монету и количество — в валюте выбранной страны. Полей для налоговых ставок и дат нет: ставка берётся из выбранной страны и налоговой категории, а срок владения вы указываете сами — переключатель выбирает краткосрочную или долгосрочную ставку этой категории.`,
      `Отдельного поля для комиссий нет, поэтому для точности прибавьте комиссию за покупку к цене покупки, а комиссию за продажу вычтите из цены продажи — они уменьшают налогооблагаемую прибыль. По умолчанию выбран метод учёта FIFO, но кнопки FIFO, LIFO и HIFO лишь подписывают результат: каждый расчёт использует одну цену покупки, поэтому метод не меняет сумму налога. Всегда консультируйтесь с квалифицированным налоговым специалистом.`
      ],
    },
  },
  'what-if': {
    en: {
      quickAnswer: 'Model hypothetical crypto scenarios: "What if I had bought $1,000 of BTC in 2020?" Enter any asset, amount, and historical date to see what your portfolio would be worth today.',
      how: [
      `The What If Calculator answers the classic question: 'What would my investment be worth today if I had bought X on date Y?' Enter your investment amount in USD, pick a cryptocurrency and a past purchase date, then press Calculate to see the current value, profit or loss, and ROI of that scenario.`,
      `Use it to explore missed opportunities or evaluate past decision-making. Six quick scenarios, such as BTC in 2013 or ETH in 2015, run with one click. The results show the coins bought, the price then and now, and a chart of how the position's value moved against the amount you invested.`
      ],
      inputs: [
      `Required inputs are the cryptocurrency, the purchase date (pick it in the date field or use the 1 to 10 years-ago buttons), and the investment amount in USD. The historical and current prices are looked up when you press Calculate, with the current price coming live from CoinGecko. Results do not update as you type: press Calculate after changing an input (the quick scenarios calculate straight away).`,
      `The tool only looks backward: there is no field for a custom current or future price. For historical analysis, use the date picker to select a specific past date and the calculator fills the actual closing price for that day. Results include the profit or loss, ROI, the coins bought and the price then and now.`
      ],
    },
    ru: {
      quickAnswer: 'Моделируйте гипотетические крипто-сценарии: «Что если бы я купил BTC на $1 000 в 2020 году?» Введите любой актив, сумму и историческую дату, чтобы узнать, сколько стоил бы ваш портфель сегодня.',
      how: [
      `Калькулятор «Что если» отвечает на классический вопрос: «Сколько стоила бы моя инвестиция сегодня, если бы я купил X в день Y?» Введите сумму инвестиции в USD, выберите криптовалюту и дату покупки в прошлом, затем нажмите «Рассчитать».`,
      `Используйте для анализа упущенных возможностей и оценки прошлых решений. Шесть быстрых сценариев — например, BTC в 2013 году или ETH в 2015-м — считаются в один клик.`
      ],
      inputs: [
      `Обязательные поля: криптовалюта, дата покупки (в поле даты или кнопками от 1 до 10 лет назад) и сумма инвестиции в USD. Текущая цена загружается с CoinGecko в реальном времени.`,
      `Инструмент смотрит только назад: поля для произвольной текущей или будущей цены нет. Для исторического анализа выберите дату в прошлом, и калькулятор подставит фактическую цену закрытия за тот день.`
      ],
    },
  },
  'position-size-calculator': {
    en: {
      quickAnswer: 'Position size = (Account Balance × Risk %) / (Entry − Stop Loss). Risking 2% of a $10,000 account with a $500 stop distance means 0.4 BTC ($200 ÷ $500), a $20,000 position at a $50,000 entry, this keeps you in the game long-term.',
      how: [
      `The Position Size Calculator tells you exactly how many coins or dollars to deploy per trade based on how much of your account you're willing to risk. Enter your account balance, your risk percentage per trade (typically 1–2%), your entry price, and your stop-loss price, the calculator returns the exact position size in both USD and coin quantity.`,
      `Use it before every trade to maintain consistent risk discipline regardless of market conditions or conviction level. For trades with tight stops close to the entry, the position size will be larger; for trades with wide stops, it will be smaller, ensuring each trade risks the same dollar amount. This prevents one bad trade from significantly damaging your account.`
      ],
      inputs: [
      `Account balance is your total trading capital in USD. Risk percentage is the maximum portion of your account you will lose if the trade hits the stop-loss — 1% per trade is a common conservative standard. Entry price is your planned buy price and stop-loss is the price at which you will exit if the trade goes wrong.`,
      `The distance between entry and stop-loss is the key risk variable: a stop that is 5% below entry requires twice the position size compared to a stop 10% below to achieve the same dollar risk. If you're trading a coin worth less than $1, ensure the quantity field is showing a realistic coin count, very cheap assets can produce very large nominal quantities.`
      ],
    },
    ru: {
      quickAnswer: 'Размер позиции = (Баланс × % риска) / (Вход − Стоп-лосс). Рискуя 2% от счёта $10 000 при стопе в $500, размер позиции составит 0,4 BTC ($200 ÷ $500), то есть $20 000 при входе по $50 000 — это сохраняет вас в игре надолго.',
      how: [
      `Калькулятор размера позиции показывает, сколько монет или долларов выставлять на сделку, исходя из того, какой процент счёта вы готовы рискнуть. Введите баланс счёта, процент риска на сделку, цену входа и уровень стоп-лосса.`,
      `Используйте перед каждой сделкой для поддержания дисциплины риска. Для сделок с тесным стопом размер позиции будет больше; с широким — меньше. Это гарантирует одинаковую долларовую потерю при любом стопе.`
      ],
      inputs: [
      `Баланс счёта — общий торговый капитал в USD. Процент риска — максимальная доля счёта, которую вы потеряете при срабатывании стоп-лосса. Цена входа — планируемая цена покупки, стоп-лосс — уровень выхода при неблагоприятном движении.`,
      `Расстояние между входом и стоп-лоссом — ключевая переменная риска: стоп на 5% ниже входа требует вдвое большего размера позиции по сравнению со стопом на 10% ниже при одинаковом долларовом риске.`
      ],
    },
  },
  'liquidation-calculator': {
    en: {
      quickAnswer: 'Liquidation price = Entry Price × (1 − 1/Leverage) for longs, or Entry Price × (1 + 1/Leverage) for shorts. At 10x leverage on a $50,000 BTC long, liquidation hits at ~$45,000.',
      how: [
      `The Liquidation Calculator tells you the exact price at which your leveraged position will be forcibly closed by the exchange. Enter your entry price, leverage multiplier, and whether you're long or short, the calculator instantly returns the liquidation price along with the percentage move required to trigger liquidation from your entry.`,
      `Use it before opening any leveraged position to set appropriate stop-losses above the liquidation level. If the liquidation price is uncomfortably close to current market price, reduce your leverage or increase your margin. Run the calculator with different leverage levels (5×, 10×, 20×) to see how dramatically liquidation risk changes with each step up.`
      ],
      inputs: [
      `Entry price is the price at which you open the position. Leverage multiplier (e.g., 10× means 10:1 leverage) determines how amplified your exposure is. For cross-margin mode, the liquidation price is based on your total account balance; for isolated margin, only the margin allocated to this trade is at risk.`,
      `Maintenance margin rate varies by exchange and asset, most perpetual futures markets use 0.5% to 1% maintenance margin. If you're unsure of your exchange's rate, check the contract specifications page. The calculator has no field for a custom rate: it applies the rate of the exchange you pick (0.4% for Binance, 0.5% for Bybit and OKX) and shows it as MMR in the results.`
      ],
    },
    ru: {
      quickAnswer: 'Цена ликвидации = Цена входа × (1 − 1/Плечо) для лонга или Цена входа × (1 + 1/Плечо) для шорта. При 10x плече на лонг BTC по $50 000 ликвидация наступает при ~$45 000.',
      how: [
      `Калькулятор ликвидации показывает точную цену, при которой биржа принудительно закроет вашу позицию с плечом. Введите цену входа, кратность плеча и направление позиции (лонг или шорт).`,
      `Используйте перед открытием любой позиции с плечом для установки стоп-лоссов выше уровня ликвидации. Если цена ликвидации слишком близка к текущей рыночной цене — снизьте плечо или увеличьте маржу.`
      ],
      inputs: [
      `Цена входа — это цена открытия позиции. Кратность плеча определяет степень усиления вашей экспозиции. При кросс-марже цена ликвидации рассчитывается от всего баланса счёта, при изолированной марже — только от маржи, выделенной на эту позицию.`,
      `Ставка поддерживающей маржи варьируется в зависимости от биржи и инструмента. Если не знаете точную ставку, проверьте страницу спецификации контракта на своей бирже.`
      ],
    },
  },
  'funding-rate-calculator': {
    en: {
      quickAnswer: 'Funding payment = Position Size × Funding Rate. With a $10,000 long and 0.01% rate (every 8 hours), you pay $1 per interval, that\'s $3/day or ~$1,095/year.',
      how: [
      `The Funding Rate Calculator computes the cost or income from holding a perpetual futures position over time. Funding payments are exchanged between longs and shorts every 8 hours on most exchanges, when the rate is positive, longs pay shorts; when negative, shorts pay longs. Enter your position size and the current funding rate to see your funding impact per interval, per day, week, month and year, and over the holding period you pick.`,
      `Use it to evaluate whether carrying a long or short perpetual position is cost-effective for your time horizon. For trades held over weeks or months, accumulated funding can significantly erode profits even from a well-timed directional trade. Compare the expected funding cost against your profit target to ensure the trade has a positive net expected value.`
      ],
      inputs: [
      `Position size in USD and the funding rate percentage are the two main inputs. Funding rates are quoted as 8-hour rates on most exchanges (Binance, Bybit, OKX), the calculator shows both the 8-hour rate and the annualized equivalent. A funding rate of 0.01% per 8 hours equals approximately 10.95% per year.`,
      `Rates change every 8 hours based on market conditions, so the projected cost assumes a constant rate equal to the current rate. In trending markets, funding can spike significantly, check historical funding rate charts if you're planning a multi-week hold. Isolated margin positions have the same funding mechanics as cross-margin positions.`
      ],
    },
    ru: {
      quickAnswer: 'Платёж финансирования = Размер позиции × Ставка финансирования. При лонге $10 000 и ставке 0,01% (каждые 8 часов) вы платите $1 за интервал — $3/день или ~$1 095/год.',
      how: [
      `Калькулятор ставки финансирования рассчитывает стоимость или доход от удержания позиции по бессрочному фьючерсу. Платежи финансирования обмениваются между лонгами и шортами каждые 8 часов. Введите размер позиции и текущую ставку финансирования.`,
      `Используйте для оценки, выгодно ли держать долгосрочную или короткую позицию по бессрочному контракту. Для сделок, удерживаемых неделями или месяцами, накопленное финансирование может существенно съесть прибыль.`
      ],
      inputs: [
      `Размер позиции в USD и процент ставки финансирования — два основных поля. На большинстве бирж ставки финансирования указываются как 8-часовые ставки.`,
      `Ставки меняются каждые 8 часов в зависимости от рыночных условий, поэтому расчётная стоимость предполагает постоянную ставку, равную текущей.`
      ],
    },
  },
  'staking-calculator': {
    en: {
      quickAnswer: 'Estimate your staking rewards based on APY, duration, and validator fees. ETH staking currently yields ~3.2% APY; SOL ~7%; ATOM ~13%. Auto-compounding can boost effective returns by 5–15%.',
      how: [
      `The Staking Rewards Calculator shows how much passive income your staked cryptocurrency will generate over time based on the current annual percentage yield (APY). Enter your staking amount, the APY offered by your validator or staking pool, and your intended staking duration to see projected rewards in both coin quantity and USD value.`,
      `Use it to compare different staking options: enter the same amount with different APY rates from various validators or platforms to find the most rewarding option. Run scenarios with a higher APY that compounds daily versus a simpler annual reward structure to understand how compounding frequency affects your final return.`
      ],
      inputs: [
      `Staking Amount is entered in US dollars, not tokens; pick a coin from Quick Select or the search and its live price fills the Token Price field, so the amount and the rewards are also shown in tokens. APY (Annual Percentage Yield) already accounts for compounding, while APR (Annual Percentage Rate) does not, if your platform quotes APR, use the APY/APR converter to get the compounded equivalent. Staking Period is entered in days, with quick buttons from 30 days to 3 years.`,
      `There is no end-of-period price field: rewards are projected in US dollars at today's value, and the Token Price only converts them into a token count. Validator Commission is subtracted from the APY to give the Effective APY, and what it costs you appears as Fees Paid to Validator. For Ethereum staking, note that the APY varies dynamically based on total ETH staked on the network, validator-specific rates may differ from the network average.`
      ],
    },
    ru: {
      quickAnswer: 'Рассчитайте награды за стейкинг по APY, сроку и комиссии валидатора. ETH даёт ~3,2% APY; SOL ~7%; ATOM ~13%. Автокомпаундинг может повысить эффективную доходность на 5–15%.',
      how: [
      `Калькулятор вознаграждений за стейкинг показывает, сколько пассивного дохода принесут ваши застейканные токены на основе текущей годовой доходности (APY). Введите сумму стейкинга, APY вашего валидатора или пула и планируемый срок.`,
      `Используйте для сравнения различных вариантов стейкинга: введите одинаковую сумму с разными APY от различных валидаторов, чтобы найти наиболее выгодный вариант.`
      ],
      inputs: [
      `Сумма стейкинга вводится в долларах, а не в токенах; если выбрать монету в «Быстром выборе» или через поиск, её текущая цена подставится в поле «Цена токена», и сумма с наградами будут показаны ещё и в токенах. APY (Годовая процентная доходность) уже учитывает реинвестирование, тогда как APR — нет. Если платформа указывает APR, используйте конвертер APY/APR.`,
      `Поля «цена на конец периода» нет: награды прогнозируются в долларах по сегодняшней стоимости, а «Цена токена» лишь пересчитывает их в токены, так что рост или падение цены не моделируется.`
      ],
    },
  },
  'break-even-calculator': {
    en: {
      quickAnswer: 'Break-even price = Buy Price × (1 + Total Fee %). After buying BTC at $50,000 with 0.2% total fees, you need the price to reach $50,100 just to break even.',
      how: [
      `The Break-Even Calculator finds the exact price at which a trade becomes profitable after its entry and exit fees. In Trade Break-Even mode, choose Long or Short, then enter your entry price, position size in USD and the separate entry and exit fee percentages, and the calculator returns the minimum exit price required to break even before making any profit.`,
      `Use it to set realistic minimum profit targets. Many traders overlook that exchange fees of 0.1% each way mean you need a 0.2% price move just to cover costs. For leveraged positions, break-even is further affected by funding rates and interest. Run the calculator with your actual fee tier to understand your true profitability threshold.`
      ],
      inputs: [
      `Entry price is your purchase price or short open price. Entry Fee and Exit Fee are separate fields, 0.1% each by default, and the calculator adds them into the round-trip cost. For limit orders using maker fees and market orders using taker fees, ensure you're using the right tier.`,
      `For short positions, the break-even price is below the entry price, the calculator adjusts direction automatically. If you're using leverage, add your expected funding rate cost to the Exit Fee field for a more accurate break-even point on positions held overnight or longer.`
      ],
    },
    ru: {
      quickAnswer: 'Цена безубыточности = Цена покупки × (1 + % общей комиссии). Купив BTC по $50 000 при комиссии 0,2%, для выхода в ноль цена должна достичь $50 100.',
      how: [
      `Калькулятор безубыточности находит точную цену, при которой сделка становится прибыльной после всех затрат. В режиме «Безубыточность сделки» выберите лонг или шорт и введите цену входа, размер позиции в USD и комиссии за вход и за выход — каждую в своём поле.`,
      `Используйте для установки реалистичных минимальных целей прибыли. Многие трейдеры забывают, что комиссии биржи 0,1% в каждую сторону означают необходимость движения цены на 0,2% только для покрытия издержек.`
      ],
      inputs: [
      `Цена входа — цена покупки или открытия шорта. Комиссии за вход и за выход вводятся в отдельные поля (по умолчанию по 0,1%), и калькулятор складывает их в издержки на полный круг.`,
      `Для шорт-позиций цена безубыточности находится ниже цены входа — направление учитывается автоматически. При использовании плеча добавьте ожидаемую стоимость финансирования к комиссии за выход.`
      ],
    },
  },
  'impermanent-loss-calculator': {
    en: {
      quickAnswer: 'Impermanent loss occurs when providing liquidity to AMMs. If one token doubles while the other stays flat, you lose ~5.7% compared to just holding. The loss grows with price divergence.',
      how: [
      `The Impermanent Loss Calculator quantifies the value difference between holding tokens in a liquidity pool versus simply holding them in a wallet. Enter the total liquidity you provide in USD and the percentage price change of Token A and of Token B (the pool is assumed to be a 50/50 split), and the calculator shows the exact dollar and percentage impermanent loss at any price point.`,
      `Use it before providing liquidity to understand your worst-case scenario. If ETH triples in price, you might expect to profit substantially, but impermanent loss reduces your gains versus simply holding ETH. The calculator helps you determine if the trading fee income from the pool is likely to outweigh the impermanent loss risk over your planned holding period.`
      ],
      inputs: [
      `The price changes are the key inputs, entered as percentages: if ETH starts at $2,000 and you want to model it at $4,000, that's a 2× price change, so enter 100% for that token. For a 50/50 pool, a 2× price increase in one asset causes approximately 5.7% impermanent loss. The calculator shows impermanent loss across a range of price scenarios, from 0.1× (90% price drop) to 6× (500% price increase).`,
      `Total Liquidity Provided, in USD, is used to calculate the absolute dollar impact alongside the percentage; there are no token-quantity fields. The fee APR field is optional: enter the annualized trading fee income from the pool (available on DEX analytics sites like Uniswap Info or DefiLlama) to see whether fee income compensates for the impermanent loss over your expected holding duration.`
      ],
    },
    ru: {
      quickAnswer: 'Непостоянные потери возникают при предоставлении ликвидности в AMM. Если один токен удваивается, а другой остаётся на месте, вы теряете ~5,7% по сравнению с простым удержанием. Потери растут с расхождением цен.',
      how: [
      `Калькулятор непостоянных потерь рассчитывает разницу в стоимости между удержанием токенов в пуле ликвидности и простым хранением их в кошельке. Введите общую сумму предоставленной ликвидности в USD и изменение цены токена A и токена B в процентах; пул считается разделённым 50/50.`,
      `Используйте перед добавлением ликвидности для понимания наихудшего сценария. Рост цены ETH в 2 раза при пуле 50/50 вызывает примерно 5,7% непостоянных потерь.`
      ],
      inputs: [
      `Ключевые параметры — изменения цены в процентах: если ETH начинает с $2000 и вы хотите смоделировать $4000, это изменение в 2×, то есть для этого токена нужно ввести 100%. Калькулятор показывает непостоянные потери для всего диапазона сценариев цены.`,
      `Общая предоставленная ликвидность в USD используется для расчёта абсолютного долларового воздействия; полей для количества токенов нет. Поле APR комиссий позволяет оценить, перекрывают ли доходы от комиссий пула непостоянные потери.`
      ],
    },
  },
  'apy-apr-calculator': {
    en: {
      quickAnswer: 'APY = (1 + APR/n)^n − 1, where n = compounding periods. A 12% APR compounded daily equals 12.75% APY, the more frequent the compounding, the higher your effective yield.',
      how: [
      `The APY/APR Calculator converts between Annual Percentage Yield (compounded) and Annual Percentage Rate (simple) across any compounding frequency. Platforms often quote either APR or APY without clearly distinguishing them, this calculator makes both figures transparent and comparable so you can make accurate comparisons between DeFi protocols, staking pools, and savings products.`,
      `Enter an APY to find the equivalent APR, or enter an APR with your compounding frequency to find the APY. Use it when comparing a protocol that quotes 12% APY against one that quotes 12% APR, they're not equal. At monthly compounding, 12% APR equals approximately 12.68% APY; daily compounding pushes it to 12.75%.`
      ],
      inputs: [
      `Input either APR or APY, the calculator solves for the missing one. Compounding frequency can be set to daily (365×), weekly (52×), monthly (12×), quarterly (4×), or annually (1×). The formula is: APY = (1 + APR/n)^n - 1, where n is the number of compounding periods per year.`,
      `For continuous compounding (used by some DeFi protocols), APY = e^APR - 1. A rate quoted as daily compound is the most aggressive compounding available, this matters most for high-APR protocols where the difference between daily and monthly compounding can be several percentage points. Always verify which convention your platform uses.`
      ],
    },
    ru: {
      quickAnswer: 'APY = (1 + APR/n)^n − 1, где n = количество периодов начисления. APR 12% при ежедневной капитализации равен 12,75% APY — чем чаще начисление, тем выше эффективная доходность.',
      how: [
      `Калькулятор APY/APR конвертирует между годовой процентной доходностью (с учётом реинвестирования) и годовой процентной ставкой (без реинвестирования) для любой частоты начисления.`,
      `Введите APY, чтобы найти эквивалентный APR, или введите APR с частотой начисления, чтобы найти APY. Полезно при сравнении DeFi-протоколов, публикующих разные метрики.`
      ],
      inputs: [
      `Введите APR или APY — калькулятор вычислит недостающий параметр. Частота начисления может быть ежедневной (365×), еженедельной (52×), ежемесячной (12×), ежеквартальной (4×) или ежегодной (1×).`,
      `Для непрерывного начисления APY = e^APR - 1. Это важно для высокодоходных протоколов, где разница между ежедневным и ежемесячным реинвестированием может составлять несколько процентных пунктов.`
      ],
    },
  },
  'market-cap-calculator': {
    en: {
      quickAnswer: 'Market cap = Price × Circulating Supply. If a token trades at $5 with 100M supply, market cap is $500M. Fully diluted valuation (FDV) includes max supply, useful for spotting overvalued projects.',
      how: [
      `The Market Cap Calculator determines either the market capitalization from a price and supply, or the price that would result from a given market cap. Enter a cryptocurrency's current supply and price to calculate market cap, or enter a target market cap with the circulating supply to find the implied price per token.`,
      `Use the reverse calculation to answer 'what price would my coin be at if it had Bitcoin's market cap?' Enter Bitcoin's market cap and your coin's circulating supply to get a price target. This is the single most useful tool for identifying realistic price ceilings and floors based on market cap comparisons to established projects.`
      ],
      inputs: [
      `Circulating supply is the number of tokens currently in public circulation, not the total supply or max supply. You can find this on CoinGecko or CoinMarketCap for any listed token. Target Price is the per-token price you want to test; selecting a coin auto-fills its current price, market cap and supply for reference. Market cap = price × circulating supply; the calculator solves for either the price (What price? mode) or the market cap (What market cap? mode), and circulating supply is always an input.`,
      `For tokens with significant locked or vested supply, use fully diluted valuation (FDV) for a more conservative comparison: FDV = price × max supply. Many early-stage tokens have 80–95% of supply still locked, making their FDV many times higher than their market cap. The calculator itself works with circulating supply only, so to estimate FDV, enter the max supply in the Circulating Supply field instead.`
      ],
    },
    ru: {
      quickAnswer: 'Рыночная капитализация = Цена × Обращающееся предложение. Если токен торгуется по $5 при предложении 100M, капитализация составляет $500M. Полностью разводнённая оценка (FDV) учитывает максимальное предложение — полезно для выявления переоценённых проектов.',
      how: [
      `Калькулятор рыночной капитализации вычисляет капитализацию по цене и предложению, или цену при заданной капитализации. Введите текущее предложение и цену монеты, чтобы получить рыночную капитализацию.`,
      `Используйте обратный расчёт: «По какой цене была бы моя монета, если бы её рыночная капитализация равнялась капитализации Bitcoin?» — введите капитализацию Bitcoin и обращающееся предложение вашей монеты.`
      ],
      inputs: [
      `Обращающееся предложение — количество токенов в публичном обороте (не максимальное). Рыночная капитализация = цена × обращающееся предложение; калькулятор находит цену (режим «Какая цена?») или капитализацию (режим «Какая капитализация?»), а обращающееся предложение всегда задаётся вами или подставляется автоматически при выборе монеты.`,
      `Для токенов с большим заблокированным или вестинговым предложением используйте полностью разводнённую стоимость (FDV) = цена × максимальное предложение для консервативного сравнения.`
      ],
    },
  },
  'compound-calculator': {
    en: {
      quickAnswer: 'Compound growth: Final = Initial × (1 + Rate/n)^(n×t). $5,000 compounding at 10% yearly for 5 years becomes $8,053 — 61% total return versus 50% with simple interest.',
      how: [
      `The Compound Interest Calculator projects the growth of a cryptocurrency holding over time assuming periodic reinvestment of gains at a fixed rate. Enter your principal amount, annual interest or yield rate, compounding frequency, and investment duration to see the final value, total interest earned, and a year-by-year growth breakdown.`,
      `Use it to model staking, yield farming, or lending returns over multi-year periods. Compare daily compounding versus monthly to see the real-world impact of reinvestment frequency. For a DCA scenario, enter your regular deposit in the Monthly Contribution field; it is added at the end of every month and compounds along with the starting amount.`
      ],
      inputs: [
      `Principal is your starting investment amount in US dollars. Annual rate is the expected percentage gain per year, use historical averages conservatively. Compounding frequency determines how often gains are reinvested: daily (365), weekly (52), monthly (12), quarterly (4) or yearly (1). Duration is specified in years (Investment Period), with quick picks from 1 to 10.`,
      `For cryptocurrency, rates are highly variable, the calculator assumes a constant rate which is a simplification. Use conservative estimates (e.g., 5–10% for major coins, 30–50% for DeFi staking) to avoid overoptimistic projections. Taxes on realized gains during each compounding period may reduce the effective return, factor in your local tax rate for a more accurate net projection.`
      ],
    },
    ru: {
      quickAnswer: 'Сложный рост: Итого = Начальная сумма × (1 + Ставка/n)^(n×t). $5 000 при 10% годовых за 5 лет превращаются в $8 053 — 61% общего дохода против 50% при простом проценте.',
      how: [
      `Калькулятор сложных процентов прогнозирует рост криптовалютной позиции с учётом периодического реинвестирования дохода по фиксированной ставке.`,
      `Используйте для моделирования доходов от стейкинга, фарминга или кредитования на несколько лет. Сравните ежедневное реинвестирование с ежемесячным для оценки реального эффекта.`
      ],
      inputs: [
      `Основная сумма — начальный размер инвестиции в USD. Годовая ставка — ожидаемый процентный доход в год. Частота реинвестирования определяет, как часто доход добавляется к основной сумме.`,
      `Для криптовалют ставки сильно варьируются — калькулятор предполагает постоянную ставку, что является упрощением. Используйте консервативные оценки для избегания чрезмерно оптимистичных прогнозов.`
      ],
    },
  },
  'satoshi-converter': {
    en: {
      quickAnswer: 'Convert between Bitcoin and satoshis instantly. 1 BTC = 100,000,000 satoshis. At $50,000/BTC (December 2026), one satoshi equals $0.0005, useful for pricing micro-transactions and Lightning Network payments.',
      how: [
      `The Satoshi Converter translates Bitcoin amounts between satoshis and BTC, and converts either into its current USD or EUR equivalent. Pick an input mode (Satoshi, BTC or USD), type an amount, and the satoshi, BTC and fiat values update together, making it fast to see that 1 satoshi equals 0.00000001 BTC, or that 100,000 satoshis equal 0.001 BTC.`,
      `Use it when reading Bitcoin transaction amounts quoted in satoshis (common in Lightning Network and on-chain inscriptions), or when setting fee rates quoted in sat/vByte. The calculator also converts to and from USD or EUR using the live BTC price so you always know the real-world cost.`
      ],
      inputs: [
      `Choose Satoshi or BTC as the input mode, enter a value, and the other unit plus its fiat value fill automatically; the Quick Amounts buttons offer common values. You can also type a fiat amount and see the BTC/satoshi equivalent at the current market price.`,
      `Satoshi values are always whole numbers since 1 satoshi is the smallest indivisible Bitcoin unit. Lightning Network amounts are sometimes quoted in millisatoshis (1 satoshi = 1,000 millisatoshis); this converter has no mSat unit, so divide an mSat figure by 1,000 before entering it. The BTC price is loaded from CoinGecko when the page opens and can be reloaded with the Refresh button.`
      ],
    },
    ru: {
      quickAnswer: 'Мгновенная конвертация между Bitcoin и сатоши. 1 BTC = 100 000 000 сатоши. При цене $50 000/BTC (декабрь 2026) один сатоши равен $0,0005 — удобно для микроплатежей и Lightning Network.',
      how: [
      `Конвертер сатоши переводит суммы Bitcoin между сатоши и BTC, а также конвертирует их в текущий эквивалент в USD или EUR.`,
      `Используйте при чтении сумм транзакций Bitcoin в сатошах (распространено в Lightning Network и надписях), или при установке комиссий в сат/vByte.`
      ],
      inputs: [
      `Выберите режим ввода (Сатоши, BTC или USD), введите значение — и сумма в сатоши, BTC и фиатный эквивалент рассчитаются автоматически.`,
      `Значения в сатошах всегда целые числа, поскольку 1 сатоши — наименьшая неделимая единица Bitcoin. Цена BTC загружается с CoinGecko при открытии страницы, а обновить её можно кнопкой «Обновить».`
      ],
    },
  },
  'gwei-converter': {
    en: {
      quickAnswer: 'Convert between ETH, Gwei, and Wei instantly. 1 ETH = 1,000,000,000 Gwei = 10^18 Wei. At 0.15 Gwei, a typical gas price in December 2026, and $1,500/ETH, a standard 21,000-gas transfer costs about $0.005; during a 100-Gwei spike in a sell-off it costs about $3.15.',
      how: [
      `The Gwei Converter translates Ethereum gas price units between wei, gwei, and ETH, shows the amount's current USD value, and adds a reference table of what typical transactions cost at 1 to 100 gwei. Understanding gwei is essential for Ethereum users, when you set a gas price of 20 gwei, you're specifying 20 × 10⁻⁹ ETH per unit of gas consumed.`,
      `Use it when MetaMask or your wallet shows a gas price in gwei and you want to understand the actual dollar cost. For EIP-1559 transactions, add your priority fee (tip) to the base fee yourself and enter the total as one gwei amount. The calculator also shows the total transaction cost for standard ETH transfers (21,000 gas) and ERC-20 token transfers (≈65,000 gas).`
      ],
      inputs: [
      `Enter a gas price in gwei to see the wei and ETH equivalents (plus Kwei, Mwei, Microether and Milliether) and the amount's USD value; the Gas Cost Reference table shows what a 21,000-gas ETH transfer and six other operations cost at 0.05, 0.15, 1, 10, 50 and 100 gwei (0.05–0.15 is an ordinary day in December 2026; 10–100 is a sell-off spike). Alternatively, enter an ETH amount and get the gwei conversion. The current ETH price is loaded automatically and used for all USD calculations.`,
      `The converter has no gas limit field: total fee = gas price × gas limit (units of computation), so multiply the two yourself or use the Gas Cost Reference table, which applies a typical limit to each operation. A standard ETH transfer uses exactly 21,000 gas. A Uniswap swap typically uses 100,000–200,000 gas depending on complexity.`
      ],
    },
    ru: {
      quickAnswer: 'Мгновенная конвертация между ETH, Gwei и Wei. 1 ETH = 1 000 000 000 Gwei = 10^18 Wei. При цене газа 0,15 Gwei (типичный уровень в декабре 2026 года) и $1 500/ETH стандартный перевод (21 000 газа) стоит около $0,005; при всплеске до 100 Gwei во время распродажи — около $3,15.',
      how: [
      `Конвертер Gwei переводит единицы цены газа Ethereum между wei, gwei и ETH, показывает текущую стоимость суммы в USD и приводит справочную таблицу стоимости типичных транзакций при цене газа от 1 до 100 gwei.`,
      `Используйте, когда MetaMask или ваш кошелёк показывает цену газа в gwei и вы хотите понять реальную стоимость в долларах.`
      ],
      inputs: [
      `Введите цену газа в gwei, чтобы увидеть эквиваленты в wei и ETH и стоимость суммы в USD; таблица «Справка по стоимости газа» показывает, сколько стоят перевод ETH на 21 000 единиц газа и ещё шесть операций при 0,05, 0,15, 1, 10, 50 и 100 gwei (0,05–0,15 — обычный день в декабре 2026 года; 10–100 — всплеск во время распродажи).`,
      `Поля для лимита газа в конвертере нет: итоговая комиссия = цена газа × лимит газа, поэтому перемножьте их сами или воспользуйтесь справочной таблицей, где для каждой операции заложен типичный лимит. Стандартный перевод ETH использует ровно 21 000 единиц газа.`
      ],
    },
  },
  'gas-calculator': {
    en: {
      quickAnswer: 'Ethereum gas fee = Gas Price (Gwei) × Gas Limit × ETH Price. A standard ETH transfer (21,000 gas) at 0.15 Gwei and ETH at $1,500 costs about $0.005. At the ~0.05–0.2 Gwei base fee of an ordinary day in December 2026 a DeFi swap costs only a few cents; it takes a spike to 10–20 Gwei to push a complex swap to $2–9, and during sell-offs the base fee has briefly jumped to tens or hundreds of Gwei (367 Gwei on 5 December 2026).',
      how: [
      `The Gas Calculator estimates the total transaction fee in USD for Ethereum and EVM-compatible network transactions. Enter the current gas price in gwei, the gas limit for your transaction type, and the current ETH price to instantly see the total fee, allowing you to decide whether to proceed now or wait for network congestion to ease.`,
      `Use it to compare transaction costs across different networks: enter the same gas limit with the native token price for Polygon, BNB Chain, or Arbitrum to see how much cheaper layer-2 transactions are compared to Ethereum mainnet. For time-sensitive trades, use the 'fast' gas preset; for non-urgent transfers, 'standard' saves significant fees during peak hours.`
      ],
      inputs: [
      `Gas price in gwei is the price you're willing to pay per unit of gas, this determines transaction priority. Transaction Speed then scales that price: Slow ×0.8, Standard ×1.0, Fast ×1.3 and Instant ×1.8, and the result shows the fee at all four levels side by side. Gas limit is the maximum gas your transaction can consume: 21,000 for ETH transfers, 65,000 for ERC-20 transfers, 150,000–300,000 for DeFi interactions.`,
      `ETH price is auto-filled from CoinGecko. The total fee = gas price × gas limit ÷ 10⁹ (converting gwei to ETH) × ETH price in USD. For EIP-1559 transactions, actual cost = (base fee + priority fee) × gas used, where gas used ≤ gas limit. Setting gas limit too low causes transaction failure; setting it too high wastes no ETH (unused gas is refunded).`
      ],
    },
    ru: {
      quickAnswer: 'Комиссия газа Ethereum = Цена газа (Gwei) × Лимит газа × Цена ETH. Стандартный перевод ETH (21 000 газа) при 0,15 Gwei и ETH $1 500 стоит около $0,005. При базовой плате ~0,05–0,2 Gwei, как в обычный день декабря 2026, DeFi-своп стоит считанные центы; чтобы сложный своп обошёлся в $2–9, нужен всплеск до 10–20 Gwei, а при резких распродажах базовая плата на час-два подскакивала до десятков и сотен Gwei (367 Gwei 5 декабря 2026).',
      how: [
      `Калькулятор газа оценивает общую стоимость транзакции в USD для Ethereum и EVM-совместимых сетей. Введите текущую цену газа в gwei, лимит газа и цену ETH.`,
      `Используйте для сравнения стоимости транзакций в разных сетях: введите одинаковый лимит газа с ценой нативного токена для Polygon, BNB Chain или Arbitrum.`
      ],
      inputs: [
      `Цена газа в gwei — цена за единицу газа, которую вы готовы заплатить. Лимит газа — максимальное потребление газа: 21 000 для переводов ETH, 65 000 для токенов ERC-20.`,
      `Цена ETH подставляется автоматически из CoinGecko. Итоговая комиссия = цена газа × лимит газа ÷ 10⁹ × цена ETH в USD.`
      ],
    },
  },
  'halving-calculator': {
    en: {
      quickAnswer: 'Bitcoin halving cuts the block reward every 210,000 blocks (~4 years). After the April 2024 halving, the reward dropped from 6.25 to 3.125 BTC. The next halving is expected around March–April 2028.',
      how: [
      `The Bitcoin Halving Calculator counts down the estimated time and blocks remaining until the next Bitcoin halving event, when the block reward paid to miners is cut in half. It displays an estimate of the current block height, the next halving block (1,050,000), days remaining, estimated halving date, and the post-halving block reward.`,
      `Use it to track the halvings cycle for timing investment decisions or understanding supply dynamics. Bitcoin's inflation rate drops by 50% at each halving, historically, the 12–18 months following a halving have seen significant price appreciation as reduced supply issuance meets continued or growing demand. The calculator also shows historical halving dates and price data for context.`
      ],
      inputs: [
      `The countdown needs no input: it estimates the current block height from the April 2024 halving (block 840,000) at 144 blocks a day rather than reading it from the network, and counts the blocks left until the next halving (halving occurs every 210,000 blocks). The Mining Impact Analysis uses four inputs, Your Hashrate (TH/s), Electricity Cost per kWh, Power Consumption in watts and the Current BTC Price (auto-filled from CoinGecko), to compare your daily revenue and net profit before and after the halving. The estimated date assumes a 10-minute average block time, which may drift slightly based on current hash rate and difficulty.`,
      `Bitcoin blocks are not mined at a perfectly uniform rate, periods of high hash rate produce blocks faster than 10 minutes, shortening the countdown. The 2024 halving (block 840,000) reduced the reward from 6.25 to 3.125 BTC per block. After the 2028 halving, the reward will be 1.5625 BTC, and the total supply approaches but never exceeds 21 million BTC.`
      ],
    },
    ru: {
      quickAnswer: 'Халвинг Bitcoin уменьшает награду за блок вдвое каждые 210 000 блоков (~4 года). После халвинга апреля 2024 награда снизилась с 6,25 до 3,125 BTC. Следующий халвинг ожидается около марта–апреля 2028.',
      how: [
      `Калькулятор халвинга Bitcoin ведёт обратный отсчёт расчётного времени и блоков до следующего события халвинга, когда награда майнерам за блок уменьшается вдвое.`,
      `Используйте для отслеживания цикла халвингов при принятии инвестиционных решений. Уровень инфляции Bitcoin снижается вдвое на каждом халвинге.`
      ],
      inputs: [
      `Для обратного отсчёта ввод не нужен: калькулятор не запрашивает высоту блока из сети, а оценивает её от халвинга апреля 2024 года (блок 840 000) из расчёта 144 блока в сутки и вычисляет оставшиеся блоки до следующего халвинга (каждые 210 000 блоков). «Анализ влияния на майнинг» использует ваш хешрейт (TH/s), стоимость электричества за кВт·ч, энергопотребление в ваттах и текущую цену BTC (подставляется автоматически с CoinGecko), чтобы сравнить ваш дневной доход и чистую прибыль до и после халвинга.`,
      `Блоки Bitcoin добываются не с идеально равномерной скоростью. Халвинг 2024 года (блок 840 000) снизил вознаграждение с 6,25 до 3,125 BTC за блок.`
      ],
    },
  },
  'nft-profit-calculator': {
    en: {
      quickAnswer: 'NFT profit = Sale Price − (Buy Price + Gas + Marketplace Fee). Selling an NFT for 2 ETH that cost 1.2 ETH with 2.5% marketplace fee nets 0.75 ETH profit after fees.',
      how: [
      `The NFT Profit Calculator computes the net gain or loss from buying and selling an NFT after accounting for marketplace fees, gas costs, and royalties. Enter the buy and sell prices in ETH, pick a marketplace (OpenSea, Blur, Magic Eden or a custom fee), set the creator royalty percentage and the gas you paid in dollars to buy and to sell, and see your net profit in ETH and USD plus the break-even sale price.`,
      `Use it before listing an NFT to determine the minimum sale price needed to break even or hit a profit target. With typical OpenSea fees of ~1% and creator royalties of 5–10%, you need to sell at 6–11% above your purchase price just to break even. The calculator makes this threshold explicit and helps you avoid underpricing your listing.`
      ],
      inputs: [
      `Buy Price is what you paid for the NFT in ETH, without gas: gas for the purchase and for the sale goes into the two separate Gas Cost fields, in dollars, and the auto-fetched ETH price converts between the two. Sale price is your planned or actual sale price. Marketplace fee percentage varies by platform (OpenSea: ~1%, Blur: 0.5%, Magic Eden: ~2%). Creator royalty is set by the NFT project and typically ranges from 0% to 10%.`,
      `Gas fees for the sale transaction depend on the network and the moment: on Ethereum mainnet an NFT trade costs about $0.03–0.05 on an ordinary December 2026 day, but $10–30 or more during sell-off spikes, while Polygon or Arbitrum gas stays at fractions of a cent. For collections trading on multiple marketplaces, compare the fee structures side by side using different fee percentages to find where selling is most profitable.`
      ],
    },
    ru: {
      quickAnswer: 'Прибыль NFT = Цена продажи − (Цена покупки + Газ + Комиссия маркетплейса). Продажа NFT за 2 ETH, купленного за 1,2 ETH, при комиссии 2,5% приносит 0,75 ETH чистой прибыли.',
      how: [
      `Калькулятор прибыли NFT вычисляет чистый доход или убыток от покупки и продажи NFT с учётом комиссий маркетплейса, стоимости газа и роялти.`,
      `Используйте перед выставлением NFT, чтобы определить минимальную цену продажи для выхода в ноль или достижения целевой прибыли.`
      ],
      inputs: [
      `Цена покупки — сумма, уплаченная за NFT в ETH, без газа: газ за покупку и за продажу вводится в долларах в два отдельных поля «Стоимость газа». Комиссия маркетплейса варьируется по платформам (OpenSea: ~1%, Blur: 0,5%, Magic Eden: ~2%). Роялти — установлено создателем коллекции.`,
      `Стоимость газа при продаже зависит от сети. Для коллекций, торгующихся на нескольких маркетплейсах, сравните структуру комиссий, вводя разные процентные значения.`
      ],
    },
  },
  'gpu-mining-calculator': {
    en: {
      quickAnswer: 'GPU mining profit = coin reward per day × price − electricity − pool fee. At December 2026 network conditions an RTX 4090 grosses about $0.20/day on Ravencoin or Ergo, about $0.04/day on Ethereum Classic and under a cent on Kaspa, while its power costs $0.84–1.08/day at $0.10/kWh, so every coin runs at a loss; break-even needs electricity below about $0.02/kWh.',
      how: [
      `The GPU Mining Calculator estimates profitability for Ravencoin, Ergo, Ethereum Classic, and Kaspa. Enter your GPU hashrate, power consumption, electricity rate, and pool fee to see daily, monthly and yearly revenue and profit projections alongside a hardware payback period.`,
      `Use it to compare mining different coins with the same GPU setup, a 3080 Ti might earn more mining Kaspa than ETC depending on current difficulty and price. Coin prices come from live data and cannot be edited, so treat a thin Net Profit as a warning: a 20% drop in the coin's price cuts Revenue by 20% while the Electricity cost stays the same. Factor in cooling overhead (typically 10–15% extra power consumption for enclosed rigs).`
      ],
      inputs: [
      `GPU hashrate must match the specific algorithm used by the target coin, your GPU may hash at 100 MH/s on Ethash but only 1.5 GH/s on KHeavyHash (Kaspa). Refer to benchmark databases like WhatToMine for algorithm-specific hashrates for your GPU model. Power consumption should include the full system draw, not just the GPU TDP.`,
      `Pool fee varies by pool, major pools like 2Miners, F2Pool, and Ethermine charge between 0.5% and 2%. The calculator auto-fills network difficulty and coin price from live data for the most popular GPU coins. Only these four coins are supported and there are no manual difficulty or block reward fields; if the live feed is unavailable, the calculator falls back to built-in reference values.`
      ],
    },
    ru: {
      quickAnswer: 'Прибыль GPU-майнинга = доход в монетах за день × цена − электричество − комиссия пула. При состоянии сетей на декабрь 2026 года RTX 4090 приносит около $0,20/день брутто на Ravencoin или Ergo, около $0,04/день на Ethereum Classic и меньше цента на Kaspa, а электричество при $0,10/кВт·ч стоит $0,84–1,08/день, так что в минусе любая монета; безубыточность — только при тарифе ниже примерно $0,02/кВт·ч.',
      how: [
      `Калькулятор майнинга на GPU оценивает прибыльность для Ravencoin, Ergo, Ethereum Classic и Kaspa.`,
      `Используйте для сравнения майнинга разных монет на одинаковой конфигурации GPU. Цены монет берутся из актуальных данных и не редактируются, поэтому считайте небольшую чистую прибыль тревожным сигналом: падение цены монеты на 20% снижает доход на 20%, а расходы на электричество остаются прежними.`
      ],
      inputs: [
      `Хешрейт GPU должен соответствовать конкретному алгоритму целевой монеты. Данные по хешрейту для каждого алгоритма можно найти на WhatToMine.`,
      `Комиссия пула варьируется. Для наиболее популярных GPU-монет калькулятор автоматически заполняет данные о сложности сети и цене монеты из актуальных источников.`
      ],
    },
  },
  'exchange-fees': {
    en: {
      quickAnswer: 'Compare trading fees across major exchanges for your trade size. A 0.1% fee difference on a $100,000 trade saves $100. Binance charges 0.1% base; Coinbase Advanced 0.5–0.9% at US entry pricing, and more on its simple buy screen.',
      how: [
      `The Exchange Fees Calculator compares the trading fee cost across multiple cryptocurrency exchanges for a given trade size. Enter your trade amount, choose Spot or Futures, Maker or Taker, and one 30-day volume tier that applies to all ten exchanges, to instantly see each exchange's fee rate and fee in dollars, with and without its native-token discount, identifying which platform offers the best deal for your order type and volume.`,
      `Use it when deciding where to execute a large trade: a 0.1% fee difference on a $100,000 trade is $100 in direct cost. Also use it to evaluate whether holding an exchange's native token (like BNB on Binance or KCS on KuCoin) for a fee discount is worth the opportunity cost versus deploying that capital elsewhere.`
      ],
      inputs: [
      `Trade amount is the total value of your order in USD. Select maker fees for limit orders that add liquidity to the order book and taker fees for market orders that remove liquidity. Base-tier spot fees differ a lot between big exchanges: Binance charges 0.10% on both sides, while Kraken Pro starts at 0.40% maker / 0.80% taker and Coinbase Advanced at 0.50% / 0.90% in the US; both fall steeply with monthly volume.`,
      `Some exchanges offer flat fee structures (Coinbase Advanced), tiered volume discounts (Binance, OKX), or token-based discounts (BNB discount on Binance reduces fees by 25%). For high-frequency traders, the distinction between maker and taker is critical since maker fees are often zero or even negative (rebates) on the highest tiers.`
      ],
    },
    ru: {
      quickAnswer: 'Сравните торговые комиссии на ведущих биржах для вашего объёма сделки. Разница в 0,1% при сделке на $100 000 экономит $100. Binance берёт 0,1% базовых; Coinbase Advanced — 0,5–0,9% по начальному тарифу в США, а в простом интерфейсе покупки ещё дороже.',
      how: [
      `Калькулятор комиссий биржи сравнивает стоимость торговых комиссий на нескольких криптовалютных биржах для заданного объёма сделки.`,
      `Используйте при выборе биржи для крупной сделки: разница в 0,1% комиссии при сделке на $100 000 — это $100 прямых затрат.`
      ],
      inputs: [
      `Объём сделки — общая стоимость ордера в USD. Выберите комиссии мейкера для лимитных ордеров, добавляющих ликвидность, и комиссии тейкера для рыночных ордеров.`,
      `Некоторые биржи предлагают фиксированные тарифы, уровневые скидки за объём или скидки при оплате нативным токеном (например, BNB снижает комиссии на Binance на 25%).`
      ],
    },
  },
  'vesting-calculator': {
    en: {
      quickAnswer: 'Calculate token vesting schedules and unlock values. A 4-year vest with 1-year cliff and monthly unlocks releases 0% for 12 months, then ~2.78% monthly for the remaining 36 months.',
      how: [
      `The Vesting Calculator shows the token unlock schedule for a crypto project, breaking down exactly how many tokens become available at each vesting milestone. Enter the total token allocation, cliff period, vesting duration, and vesting frequency to see an unlock chart and a month-by-month release table, with the dollar value of the unlocked tokens at the token price you enter.`,
      `Use it before participating in an ICO, IDO, or token round to understand when your tokens will be liquid. For project tokens with large team or VC allocations vesting over 2–4 years, compare the scheduled unlock rate against daily trading volume, if monthly unlocks exceed 5% of daily volume, there may be consistent sell pressure at each vesting date.`
      ],
      inputs: [
      `Total allocation is the number of tokens you or a specific stakeholder group will receive. Cliff period is the initial lockup duration during which no tokens are released, typically 6–12 months for team allocations. Vesting duration is the total time over which tokens are released after the cliff. Frequency options include monthly, quarterly, or linear continuous vesting.`,
      `TGE (Token Generation Event) unlock percentage is the portion released immediately at launch, seed round investors often receive 5–10% at TGE with the remainder vesting over 12–24 months. Token Price is always entered by hand (default $0.50) and only converts unlocks into dollar values: use the current market price for a listed token, or the round price or target listing price for an unlisted one.`
      ],
    },
    ru: {
      quickAnswer: 'Рассчитайте графики вестинга токенов и стоимость разблокировок. 4-летний вестинг с 1-летним клиффом и ежемесячными разблокировками: 0% за первые 12 месяцев, затем ~2,78% ежемесячно в оставшиеся 36 месяцев.',
      how: [
      `Калькулятор вестинга показывает расписание разблокировки токенов для криптопроекта с разбивкой по каждому вестинговому событию.`,
      `Используйте перед участием в ICO, IDO или токенраунде, чтобы понять, когда ваши токены станут ликвидными.`
      ],
      inputs: [
      `Общее распределение — количество токенов, которые вы получите. Клифф — начальный период блокировки без выпуска токенов. Период вестинга — полное время выпуска токенов после клиффа.`,
      `Процент разблокировки на TGE — доля, выпущенная сразу на старте. Цена токена всегда вводится вручную (по умолчанию $0,50) и нужна только для пересчёта разблокировок в доллары: для торгуемого токена укажите рыночную цену, для неразмещённого — цену раунда.`
      ],
    },
  },
  'margin-calculator': {
    en: {
      quickAnswer: 'Required margin = Position Size / Leverage. Opening a $50,000 BTC position at 10x leverage requires $5,000 margin. Your margin ratio (equity/position) determines how close you are to liquidation.',
      how: [
      `The Margin Calculator computes the required initial margin, free margin, margin level and margin call price for any leveraged crypto position. Enter your account balance, desired position size, and leverage ratio to see the exact margin required to open the trade and how much buffer you have before a margin call.`,
      `Use it to plan positions that use a defined portion of your account margin, never over-allocating. For cross-margin accounts, factor in all open positions when calculating remaining available margin. For isolated-margin positions, the margin required is fixed at open regardless of your total account balance.`
      ],
      inputs: [
      `Account balance is your total margin account equity. Position size is the notional value of the trade (e.g., $50,000 worth of BTC). Leverage is the multiplier (e.g., 10× means you control $50,000 with $5,000 margin). Initial margin = position size / leverage. Maintenance Margin Rate is the share of position value you must keep as equity (0.5% by default, with 0.4% and 1% presets) and sets the Margin Call Price; if you leave the account balance (Wallet Balance) field empty, the calculator assumes isolated margin equal to the required margin.`,
      `The margin ratio (maintenance margin / equity) triggers a margin call when it exceeds 100%, at that point, the exchange auto-liquidates. Monitor margin ratio in real time as price moves. A 1% adverse move with 10× leverage consumes 10% of your position margin.`
      ],
    },
    ru: {
      quickAnswer: 'Требуемая маржа = Размер позиции / Плечо. Открытие позиции BTC на $50 000 с плечом 10x требует $5 000 маржи. Маржинальное соотношение (капитал/позиция) показывает, насколько вы близки к ликвидации.',
      how: [
      `Калькулятор маржи рассчитывает требуемую начальную маржу, свободную маржу, уровень маржи и цену маржин-колла для любой позиции с кредитным плечом.`,
      `Используйте для планирования позиций, которые задействуют определённую долю маржи счёта — без избыточного использования.`
      ],
      inputs: [
      `Баланс счёта — суммарный капитал маржинального счёта. Размер позиции — номинальная стоимость сделки. Начальная маржа = размер позиции / плечо.`,
      `Маржевое требование выставляется, когда коэффициент маржи превышает 100%. Неблагоприятное движение в 1% при плече 10× потребляет 10% маржи позиции.`
      ],
    },
  },
  'rebalancing-calculator': {
    en: {
      quickAnswer: 'Portfolio rebalancing restores target allocations. If your 60/40 BTC/ETH split drifted to 70/30 after a BTC rally, rebalancing means selling 10% of BTC value into ETH.',
      how: [
      `The Portfolio Rebalancing Calculator shows how to restore your target asset allocation after market movements have caused your actual weights to drift. Enter each asset, its current value, and your target percentage allocation, the calculator shows exactly how much to buy or sell of each asset to return to your desired balance without adding or withdrawing capital.`,
      `Use it quarterly or whenever any asset drifts more than 5% from its target. Rebalancing forces disciplined sell-high/buy-low behavior: assets that have outperformed will be trimmed, and underperformers will be topped up. The plan does not model taxes, so check the tax consequences of each sale yourself to keep taxable events to a minimum.`
      ],
      inputs: [
      `For each asset in your portfolio, enter the current market value and your target allocation percentage. Add Asset adds as many rows as you need (at least two are required), and the Targets total in the result shows whether your percentages add up to 100%; if they do not, the calculator scales them proportionally. Rebalance Mode lets you choose Buy + Sell, which sells overweight assets to buy underweight ones, or Buy Only, which spends the Additional Investment on underweight positions without selling anything.`,
      `There is no deviation threshold, so even a small drift produces a trade in the plan; many investors ignore rebalancing signals for drifts under 2–3% to reduce transaction costs. The plan also leaves out trading fees, spreads, taxes and minimum order sizes, so check those on your exchange before placing each Buy or Sell.`
      ],
    },
    ru: {
      quickAnswer: 'Ребалансировка портфеля восстанавливает целевое распределение. Если ваше распределение 60/40 BTC/ETH сместилось до 70/30 после роста BTC, ребалансировка означает продажу 10% стоимости BTC в ETH.',
      how: [
      `Калькулятор ребалансировки портфеля показывает, как восстановить целевое распределение активов после того, как рыночные движения изменили фактические веса.`,
      `Используйте ежеквартально или когда любой актив отклоняется от цели более чем на 5%.`
      ],
      inputs: [
      `Для каждого актива портфеля введите текущую рыночную стоимость и целевой процент распределения. Кнопкой «Добавить актив» можно добавить сколько угодно строк (минимум две), а «Всего целей» в результате показывает, складываются ли проценты в 100%; если нет, калькулятор пересчитывает их пропорционально.`,
      `Порога отклонения в калькуляторе нет, поэтому даже небольшое отклонение даёт сделку в плане — многие инвесторы игнорируют сигналы при отклонении менее 2–3% для экономии на комиссиях.`
      ],
    },
  },
  'tp-sl-calculator': {
    en: {
      quickAnswer: 'Set take-profit and stop-loss levels based on your risk tolerance. For a BTC long at $50,000 with 2:1 R:R, a $48,000 stop-loss means your take-profit should be at $54,000.',
      how: [
      `The Take Profit / Stop Loss Calculator helps you set precise exit levels for your trades, turning your entry price, stop-loss price and risk:reward ratio into an exact take-profit target. Enter your entry price, a stop-loss price (or tap one of the 1–5% presets), your position size and an R:R ratio, and the calculator returns the take-profit price, the distance of each level from entry in dollars and percent, and the potential profit and loss in US dollars.`,
      `Use it to pre-calculate exit levels before entering a position, then place the orders immediately after opening the trade. Setting both exit orders simultaneously eliminates the emotional decision-making that causes traders to hold losing positions too long or exit winners too early. For multiple take-profit levels, switch Take-Profit Levels to 2 or 3 TPs: the position is split 50/50 or 50/30/20 and each tier gets its own price and potential profit.`
      ],
      inputs: [
      `Entry price is your position open price. Stop-Loss Price is where you exit if the trade goes against you; the 1%, 2%, 3% and 5% buttons place it that far below entry for a long (above it for a short). Risk:Reward Ratio sets the take-profit automatically, e.g., at 1:2 the TP sits twice as far from entry as the stop; typing your own TP price switches to manual mode, and Position Size (in USD) turns the distances into potential profit and loss.`,
      `For short positions, take profit is below the entry price and stop-loss is above it, toggle the Long/Short mode and the percentage directions reverse automatically. The risk/reward ratio is calculated automatically: a 15% TP and 5% SL gives a 3:1 ratio. This calculator pairs perfectly with the Position Size Calculator for complete trade planning.`
      ],
    },
    ru: {
      quickAnswer: 'Установите уровни тейк-профита и стоп-лосса на основе допустимого риска. Для лонга BTC по $50 000 с R:R 2:1 стоп-лосс $48 000 означает, что тейк-профит должен быть на $54 000.',
      how: [
      `Калькулятор тейк-профита и стоп-лосса помогает установить точные уровни выхода из сделки, показывая целевые цены для тейк-профита и стоп-лосса в процентах от цены входа.`,
      `Используйте для предварительного расчёта уровней выхода перед открытием позиции, а затем сразу выставляйте ордера после открытия сделки.`
      ],
      inputs: [
      `Цена входа — цена открытия позиции. Цена стоп-лосса — уровень выхода, если сделка пойдёт против вас; кнопки 1%, 2%, 3% и 5% ставят её на таком расстоянии от входа. Соотношение риск:награда задаёт тейк-профит автоматически (при 1:2 он вдвое дальше от входа, чем стоп), а размер позиции в USD переводит эти расстояния в потенциальную прибыль и убыток.`,
      `Для шорт-позиций тейк-профит ниже цены входа, а стоп-лосс выше — переключите режим и направления автоматически изменятся. Соотношение риска/прибыли рассчитывается автоматически.`
      ],
    },
  },
  'airdrop-calculator': {
    en: {
      quickAnswer: 'Estimate the dollar value of token airdrops based on allocation amount and expected token price. If you qualify for 1,000 tokens worth $2.50 each, your airdrop is valued at $2,500 pre-tax.',
      how: [
      `The Airdrop Calculator values your airdrop token allocation in USD based on the current market price, and estimates the tax you owe on it. Enter the tokens received, the price at receipt and the current token price (or switch Sold? to Yes and enter your sell price), pick a tax jurisdiction, and the calculator shows the value at receipt, the current or sold value, your profit or loss, the income and capital gains tax, and the net value after tax.`,
      `Use it to decide whether an airdrop is worth claiming and holding once tax is counted; gas is not an input, so weigh your claim cost separately. On an ordinary December 2026 day an Ethereum claim costs only a few cents (~0.15 gwei), but during a sell-off gas spike a complex 200,000-gas claim costs about $30 at 100 gwei, so claim small airdrops when gas is calm. A reference table of notable airdrops (UNI, ENS, ARB, OP, JUP, STRK) shows typical allocation sizes and their value at the all-time high.`
      ],
      inputs: [
      `Token quantity is the number of tokens in your airdrop allocation (check the project's claim portal for your exact amount). Current token price is fetched automatically for listed tokens or entered manually for pre-TGE airdrops. Price at Receipt is the token price when the airdrop landed in your wallet; it sets the value taxed as income, while the current token price (or your sell price, if you sold) drives the profit or loss.`,
      `Tax Jurisdiction offers five presets (USA, UK, Germany, Australia, Canada): each applies an approximate income tax rate to the value at receipt and, only if you sold at a profit, a capital gains rate to the gain. The calculator does not include gas fees or the cost of qualifying activities such as liquidity provision or governance votes, so subtract those yourself to judge the real return of an airdrop strategy.`
      ],
    },
    ru: {
      quickAnswer: 'Оцените долларовую стоимость аирдропа на основе количества токенов и ожидаемой цены. Если вы получили 1 000 токенов по $2,50, ваш аирдроп стоит $2 500 до вычета налогов.',
      how: [
      `Калькулятор аирдропа оценивает полученные по аирдропу токены в USD по текущей рыночной цене, считает прибыль или убыток с момента получения и рассчитывает подоходный налог и налог на прирост капитала для выбранной налоговой юрисдикции.`,
      `Используйте, чтобы решить, стоит ли держать или продавать аирдроп с учётом налогов; газ в расчёт не входит, поэтому учитывайте комиссию за получение отдельно.`
      ],
      inputs: [
      `Количество токенов — ваш распределение в рамках аирдропа. Текущая цена токена подставляется автоматически для листинговых токенов или вводится вручную.`,
      `Налоговая юрисдикция предлагает пять вариантов (США, Великобритания, Германия, Австралия, Канада): каждый применяет примерную ставку подоходного налога к стоимости при получении и, только если вы продали с прибылью, ставку налога на прирост капитала к этой прибыли. Затраты на газ и квалифицирующие действия (предоставление ликвидности, голосования и пр.) калькулятор не учитывает, поэтому вычтите их сами, чтобы увидеть реальную доходность.`
      ],
    },
  },
  'asic-mining-calculator': {
    en: {
      quickAnswer: 'Compare ASIC profitability across models and algorithms. With BTC at $50,000 and difficulty at 145T (December 2026), the Antminer S21 Pro (234 TH/s, 3,510W) grosses about $5/day, which only just covers power at $0.06/kWh (about −$0.04/day after a 1% pool fee); at $0.04/kWh it nets about $1.65/day. ROI depends on BTC price and difficulty.',
      how: [
      `The ASIC Mining Calculator estimates profitability for Bitcoin and other ASIC-mineable coins based on your hardware's rated hashrate and power consumption. Enter the ASIC model's hashrate (TH/s for SHA-256), power draw in watts, electricity rate, pool fee, and the current hardware acquisition cost to get daily profit and break-even timeline.`,
      `Use it before purchasing ASIC hardware to see how long a machine takes to pay for itself at today's coin price and network difficulty, which the calculator loads from a live network feed. With BTC at $50,000 (December 2026), a $4,500 S21 Pro no longer covers its electricity at $0.06/kWh, and even at $0.04/kWh it needs about 2,700 days, roughly seven and a half years, to pay for itself. There is no coin-price field, but revenue scales in direct proportion to hashrate while electricity depends only on the power figure, so entering half your hashrate with the same power shows the result at half the coin price. Always check the manufacturer's hashrate versus independently benchmarked community results, which often run 5–10% lower.`
      ],
      inputs: [
      `Hashrate for SHA-256 ASIC miners is measured in TH/s (terahashes per second). Modern top-tier miners range from 100 to 300+ TH/s. Power consumption is the rated TDP from the manufacturer's spec sheet, add 10% for PSU inefficiency. Pool fee is typically 1–2% for major Bitcoin pools (Foundry, Antpool, F2Pool).`,
      `Hardware cost is used to calculate the payback period and ROI. Enter the current used market price for a realistic payback estimate, since new ASIC prices vary significantly during bull and bear markets. The calculator does not model the next halving: network difficulty, block reward and coin price come from the live feed (or a dated snapshot if the feed is down) rather than from your inputs, and the break-even figure assumes they stay at today's level. For Bitcoin, the <a href="/halving-calculator/">halving calculator</a> shows your current and post-halving daily profit side by side. The ASIC Comparison table ranks all 11 preset models by daily profit at your electricity rate.`
      ],
    },
    ru: {
      quickAnswer: 'Сравните прибыльность ASIC по моделям и алгоритмам. При BTC $50 000 и сложности 145T (декабрь 2026) Antminer S21 Pro (234 TH/s, 3 510 Вт) приносит около $5/день брутто, что при $0,06/кВт·ч едва покрывает электричество (около −$0,04/день после 1% пула); при $0,04/кВт·ч — около $1,65/день чистыми. ROI зависит от цены BTC и сложности.',
      how: [
      `Калькулятор майнинга ASIC оценивает прибыльность для Bitcoin и других монет на ASIC на основе хешрейта и энергопотребления вашего оборудования.`,
      `Используйте перед покупкой ASIC, чтобы увидеть, за сколько времени машина окупится при текущей цене монеты и сложности сети — калькулятор берёт их из живого потока сетевых данных. При BTC $50 000 (декабрь 2026) S21 Pro за $4 500 уже не покрывает электричество при $0,06/кВт·ч, а даже при $0,04/кВт·ч окупается примерно за 2 700 дней, то есть около семи с половиной лет. Поля для цены монеты нет, но доход пропорционален хешрейту, а электричество зависит только от мощности: введите половину своего хешрейта при той же мощности — и увидите результат при вдвое меньшей цене.`
      ],
      inputs: [
      `Хешрейт ASIC для SHA-256 измеряется в TH/s. Мощность потребления — номинальный TDP из спецификации производителя плюс 10% на КПД блока питания.`,
      `Стоимость оборудования используется для расчёта срока окупаемости. Следующий халвинг калькулятор не моделирует: сложность сети, награда за блок и цена монеты берутся из живого потока данных (или из датированного снимка, если поток недоступен), а не из ваших вводных, и срок окупаемости считается так, будто они останутся на сегодняшнем уровне. Для Bitcoin <a href="/halving-calculator/">калькулятор халвинга</a> показывает текущую и послехалвинговую дневную прибыль рядом. Таблица «Сравнение ASIC» ранжирует все 11 предустановленных моделей по дневной прибыли при вашем тарифе на электричество.`
      ],
    },
  },
  'leverage-calculator': {
    en: {
      quickAnswer: 'Leveraged P&amp;L = Price Change % × Leverage × Position Size. A 5% price rise with 10x leverage yields 50% return on collateral, but a 10% drop triggers liquidation.',
      how: [
        `The Leverage Calculator shows the amplified profit, loss and liquidation distance for a leveraged crypto trade. Enter your total position size in USD, the leverage (presets from 1x to 125x), the entry price, the direction and a price change in percent to see the magnified outcome next to the same move without leverage. The calculator instantly shows the position value, the initial margin (collateral) it requires, and how far the price can move against you, in percent, before that margin is wiped out.`,
        `Use it before opening any leveraged position on exchanges like Binance, Bybit, or dYdX to understand the true risk. A 10x long that moves 5% against you loses 50% of your collateral, and a 10% adverse move triggers liquidation. The calculator makes these dynamics concrete by showing dollar amounts rather than abstract multipliers, helping you size leverage appropriately for your risk tolerance.`
      ],
      inputs: [
        `Position Size is the full dollar value of the trade, not your deposit; the calculator divides it by the leverage to get the Initial Margin (collateral), which is your maximum possible loss. Leverage multiplier determines how much larger your effective position is versus your collateral: 10x on $1,000 collateral controls a $10,000 position. Entry price is the price at which you open the trade. Direction (long or short) determines which price movement is profitable.`,
        `Liquidation Distance shows how far the price can move against you, in percent, before your margin is gone, roughly where the exchange would forcibly close your position; it equals 100% divided by the leverage, and no liquidation price is shown. Maintenance margin rate varies by exchange and position size, typically 0.4–1% on major platforms. The calculator ignores maintenance margin and trading fees, which consume margin that would otherwise cushion against liquidation, so a real exchange closes you out slightly earlier; the table of price moves from −50% to +50% shows PnL, ROI and balance at each step.`
      ],
    },
    ru: { quickAnswer: 'P&amp;L с плечом = Изменение цены % × Плечо × Размер позиции. Рост цены на 5% при плече 10x даёт 50% доход на залог — но падение на 10% запускает ликвидацию.', how: [`Калькулятор кредитного плеча показывает увеличенную прибыль, убыток и расстояние до ликвидации для маржинальной криптосделки. Введите полный размер позиции в USD, плечо (в пресетах от 1x до 125x), цену входа, направление и изменение цены в процентах, чтобы увидеть усиленный результат рядом с тем же движением без плеча.`, `Используйте перед открытием любой позиции с плечом на Binance, Bybit или dYdX. Лонг 10x при движении на 5% против вас теряет 50% залога, а 10% запускает ликвидацию.`], inputs: [`Размер позиции — полная долларовая стоимость сделки, а не ваш депозит; калькулятор делит его на плечо и получает начальную маржу (залог), которая и есть ваш максимально возможный убыток. Мультипликатор определяет, насколько больше ваша эффективная позиция по сравнению с залогом.`, `Расстояние до ликвидации показывает, на сколько процентов цена может пойти против вас, прежде чем маржа закончится (100%, делённые на плечо); цену ликвидации инструмент не показывает. Ставка поддерживающей маржи варьируется — обычно 0,4–1% на крупных площадках. Поддерживающую маржу и комиссии калькулятор не учитывает, поэтому реальная биржа ликвидирует позицию чуть раньше.`] },
  },
  'yield-farming-calculator': {
    en: {
      quickAnswer: 'Yield farming return = Principal × ((1 + APY)^(days/365) − 1) − Gas Costs, before impermanent loss. Farming $10,000 at 50% APY for 30 days yields ~$339 (APY already includes compounding, so it is not 50% × 30/365 = $411). On an ordinary December 2026 day Ethereum gas for entry, exit and a few harvests is well under $1, leaving ~$338 net, but the same transactions during a 100-gwei sell-off spike could cost ~$150.',
      how: [
      `The Yield Farming Calculator projects the returns from depositing liquidity into DeFi protocols that offer additional token rewards on top of base trading fees. Enter your deposit amount, the pool's rate as APY or APR, gas costs for entry, exit and each harvest, a harvest frequency, the expected impermanent loss and the farming period to see gross yield, total gas, net yield and net ROI, plus the optimal harvest frequency and how many days it takes to cover your gas.`,
      `Use it to compare different farming opportunities across protocols: Uniswap v3 concentrated liquidity positions often offer higher base fee yields than Uniswap v2 but require active management. Factor in gas costs for claiming and compounding rewards, frequent compounding is only optimal above a certain minimum position size where gas doesn't erode gains.`
      ],
      inputs: [
      `Deposit amount is your total capital in the farming position. Pool APY/APR is a single rate covering trading fees and reward incentives together; the APY/APR toggle tells the calculator whether the figure is already compounded (APY) or should be compounded daily (APR). That combined figure is typically shown in the protocol's UI or on DeFiLlama's yield page.`,
      `There is no reward-token price input, so if rewards are paid in a native governance token that may depreciate, enter a lower rate to see the downside; Expected Impermanent Loss is deducted as a percentage of your deposit. Gas cost per compound shows how frequently you should harvest and reinvest rewards based on your position size, with the optimal compounding interval increasing as gas prices rise.`
      ],
    },
    ru: {
      quickAnswer: 'Доход от yield farming = Основная сумма × ((1 + APY)^(дни/365) − 1) − Расходы на газ, без учёта непостоянных потерь. Фарминг $10 000 под 50% APY за 30 дней приносит ~$339 (APY уже включает реинвестирование, поэтому это не 50% × 30/365 = $411). В обычный день декабря 2026 газ Ethereum на вход, выход и несколько сборов стоит заметно меньше $1, так что чистыми остаётся ~$338, но те же транзакции во всплеске до 100 gwei на распродаже могли бы стоить ~$150.',
      how: [
      `Калькулятор yield farming прогнозирует доходность от предоставления ликвидности в DeFi-протоколы, которые предлагают дополнительные токенные вознаграждения сверх базовых торговых комиссий.`,
      `Используйте для сравнения разных возможностей фарминга на разных протоколах.`
      ],
      inputs: [
      `Сумма депозита — ваш общий капитал в позиции. APY/APR пула — одна общая ставка, включающая и торговые комиссии, и токенные вознаграждения; переключатель APY/APR указывает, учтено ли в цифре сложное начисление (APY) или проценты нужно капитализировать ежедневно (APR).`,
      `Отдельного поля для цены наградного токена нет, поэтому если награды платятся в нативном токене управления, который может обесцениться, введите ставку пониже, чтобы увидеть негативный сценарий. Ожидаемые непостоянные потери вычитаются как процент от депозита.`
      ],
    },
  },
  'crypto-loan-calculator': {
    en: {
      quickAnswer: 'Crypto-backed loan interest = Principal × APR × (Term/12). Borrowing $20,000 against BTC collateral at 8% APR for 12 months costs $1,600 in interest. Compare LTV ratios across platforms.',
      how: [
      `The Crypto Loan Calculator computes the interest cost, liquidation price, and LTV (loan-to-value) dynamics for a cryptocurrency-backed loan. Enter your collateral value in USD, the loan-to-value ratio you want, the annual interest rate, the loan term and your platform's margin-call and liquidation LTVs to see the loan amount, monthly and total interest, total repayment, and the collateral value at which a margin call or liquidation would trigger.`,
      `Use it before taking a crypto loan on platforms like Nexo, Aave, or Compound to understand the true cost and risk of leverage. The liquidation price calculation is especially valuable, it shows how much your collateral can drop before the lender liquidates your position to cover the loan, helping you maintain a safe margin of safety.`
      ],
      inputs: [
      `Collateral Value (USD) is the dollar value of the crypto you're pledging as security (e.g., 1 BTC at today's price); you type it in, as no price is fetched. Loan-to-Value sets how much you borrow: the loan amount is the collateral value times the LTV, so 50% on $10,000 gives a $5,000 loan. LTV ratio (loan amount / collateral value) typically must stay below 50–80% depending on the platform, the calculator shows your current LTV and the critical liquidation LTV threshold.`,
      `Annual interest rate varies by platform and collateral type, ranges from 6–18% for major assets on CeFi platforms to 2–5% on DeFi protocols. Loan duration determines total interest. The maintenance LTV field shows at what LTV ratio the lender will liquidate, typically 10–15% above your initial LTV to provide a buffer for market volatility.`
      ],
    },
    ru: {
      quickAnswer: 'Проценты по криптозайму = Основная сумма × APR × (Срок/12). Заём $20 000 под залог BTC при 8% APR на 12 месяцев обойдётся в $1 600 процентов. Сравните коэффициенты LTV на разных платформах.',
      how: [
      `Калькулятор криптозайма рассчитывает стоимость процентов, цену ликвидации и динамику LTV для займа под залог криптовалюты.`,
      `Используйте перед получением криптозайма на платформах Nexo, Aave или Compound для понимания реальной стоимости и рисков.`
      ],
      inputs: [
      `Стоимость залога (USD) — долларовая стоимость криптовалюты, которую вы закладываете; её вводите вы сами. LTV определяет размер займа: сумма займа равна стоимости залога, умноженной на LTV, так что 50% от $10 000 дают заём $5 000. Коэффициент LTV должен оставаться ниже 50–80% в зависимости от платформы.`,
      `Годовая процентная ставка варьируется в зависимости от платформы и типа залога. Поле поддерживающего LTV показывает, при каком LTV кредитор проведёт ликвидацию.`
      ],
    },
  },
  'pip-calculator': {
    en: {
      quickAnswer: 'Pip value = (One Pip / Exchange Rate) × Position Size. For a 100,000 EUR/USD position, one pip (0.0001) = $10. Use pip values to set accurate stop-losses and take-profits.',
      how: [
      `The Pip Calculator determines the monetary value of a price movement (pip) for cryptocurrency trading pairs, translating raw price changes into dollar profit or loss for your position size. Enter the trading pair, lot size or position quantity, and pip size, the calculator returns the exact USD value per pip so you can accurately size your stop-loss distance.`,
      `Use it alongside the Position Size Calculator to convert your stop-loss distance in pips into a dollar risk amount, ensuring your position size aligns with your maximum acceptable loss. Every pair is priced in US dollars (the quick pairs are quoted against USDT), so the pip value is always shown in USD; there is no cross-rate or account-currency conversion.`
      ],
      inputs: [
      `Trading pair picks the coin you trade against the dollar: one of five Quick Pairs (BTC, ETH, SOL, XRP or DOGE against USDT) or any coin from the search, whose current price is then filled in automatically. Position Size can be entered in USD or in coins, using the USD/Coins toggle. Pip size is the minimum price increment for that pair, typically $1 for BTC/USD, $0.01 for ETH/USD, or 0.00001 for pairs with 5 decimal places.`,
      `For perpetual futures, pip value also depends on the contract size and whether it's a linear (USDT-margined) or inverse (coin-margined) contract. Linear contracts calculate P&L in USDT while inverse contracts calculate P&L in the base asset. The calculator has no contract-type setting and values pips as a linear, dollar-denominated position, so convert the result yourself for an inverse contract.`
      ],
    },
    ru: {
      quickAnswer: 'Стоимость пипса = (Один пипс / Обменный курс) × Размер позиции. Для позиции 100 000 EUR/USD один пипс (0,0001) = $10. Используйте значения пипсов для точных стоп-лоссов и тейк-профитов.',

      how: [
      `Калькулятор пипса определяет денежную стоимость движения цены (пипс) для криптовалютных торговых пар, переводя изменения цены в долларовый результат для вашего размера позиции.`,
      `Используйте вместе с калькулятором размера позиции для перевода расстояния стоп-лосса в пипсах в сумму долларового риска.`
      ],
      inputs: [
      `Торговая пара определяет базовую и котируемую валюты. Размер позиции можно ввести в USD или в монетах с помощью переключателя USD/Монеты. Размер пипса — минимальный шаг цены для данной пары.`,
      `Для бессрочных фьючерсов стоимость пипса также зависит от размера контракта и типа: линейный (маржа в USDT) или инверсный (маржа в базовой монете).`
      ],
    },
  },
  'portfolio-calculator': {
    en: {
      quickAnswer: 'Allocate your crypto portfolio across multiple assets with target percentages. A balanced portfolio might be 40% BTC, 25% ETH, 15% SOL, 20% stablecoins, adjust based on your risk tolerance.',
      how: [
        `The Portfolio Calculator plans your crypto allocation in one place by adding up the value of your holdings and comparing each asset's actual share with the target you set. Add each asset with its name, its current value in dollars and a target percentage, or start from the Conservative, Balanced or Aggressive presets. The calculator displays your portfolio's total value, a visual allocation breakdown, each asset's actual and target share, the dollar amount to buy or sell to rebalance, and a diversification score.`,
        `Use it to evaluate portfolio diversification and identify concentration risk. The diversification score rates the mix Poor, Moderate or Good from the number of assets and the size of the largest one: Good needs at least four assets with none at 50% or more. Run "what-if" scenarios by editing an asset's dollar value to see how a 50% drop in your largest position or a 2x gain in an altcoin would affect your total portfolio value and allocation weights.`
      ],
      inputs: [
        `For each holding, enter the asset name or ticker, its current value in US dollars and your target allocation in percent. No prices are fetched: the calculator uses the dollar values you type, so update them when the market moves. You can add unlimited assets, from major coins like BTC and ETH to small-cap altcoins and stablecoins, building a complete picture of your holdings.`,
        `Total Investment sets the dollar amount that the presets and quick scenarios split across assets according to their target percentages. Target percentages should add up to 100%, and the calculator warns you when they do not; there is no purchase price or cost-basis field, so profit and loss are not tracked. The allocation table shows each asset's value, actual %, target % and the dollar amount to add or remove, to help inform rebalancing decisions.`
      ],
    },
    ru: { quickAnswer: 'Распределите криптопортфель между несколькими активами с целевыми процентами. Сбалансированный портфель: 40% BTC, 25% ETH, 15% SOL, 20% стейблкоины — корректируйте по своей толерантности к риску.', how: [`Калькулятор портфеля помогает спланировать распределение криптоактивов: он суммирует стоимость ваших активов и сравнивает фактическую долю каждого с заданной вами целью. Добавьте каждый актив с названием, текущей стоимостью в долларах и целевым процентом или начните с пресетов «Консервативный», «Сбалансированный» или «Агрессивный».`, `Используйте для оценки диверсификации и выявления концентрационного риска. Оценка диверсификации («Слабый», «Умеренно», «Хорошо») зависит от числа активов и доли крупнейшего: для «Хорошо» нужно не меньше четырёх активов, и ни один не должен занимать 50% и более. Тестируйте сценарии, меняя долларовую стоимость отдельных активов.`], inputs: [`Для каждого актива введите название, текущую стоимость в долларах и целевой процент. Цены калькулятор не загружает: он использует введённые вами суммы. Количество активов не ограничено.`, `Общие инвестиции — сумма в долларах, которую пресеты и быстрые сценарии распределяют между активами по целевым процентам; сумма целевых процентов должна составлять 100%. Таблица распределения показывает стоимость, фактический и целевой процент каждого актива и сумму, которую нужно докупить или продать для ребалансировки; поля цены покупки нет, поэтому ROI и прибыль не рассчитываются.`] },
  },
  'difficulty-calculator': {
    en: {
      quickAnswer: 'Bitcoin mining difficulty adjusts every 2,016 blocks (~2 weeks). Difficulty in October 2026: ~133T. A 10% difficulty increase reduces daily mining revenue by approximately 10% for the same hash rate.',
      how: [
      `The Mining Difficulty Calculator shows what a Bitcoin difficulty adjustment of the size you expect does to network difficulty and to your mining revenue. You enter the current difficulty in trillions (T), the expected change in percent and your current daily revenue in USD, and it returns the projected difficulty, the projected daily revenue with its daily change, and the monthly revenue delta; it does not fetch block data or predict the adjustment itself.`,
      `Use it to anticipate revenue changes before the next difficulty adjustment. If blocks are being mined faster than the 10-minute target, difficulty will increase and your share of the block reward will decrease proportionally. During rapid hash rate growth periods, difficulty can jump 5–10% per adjustment, the calculator helps you model this impact on profitability.`
      ],
      inputs: [
      `Current Difficulty (T) is Bitcoin's network difficulty in trillions, typed in or picked from presets between 100T and 170T (default 133T, the October 2026 level); nothing is fetched from the network, so check a block explorer for today's figure. Current Daily Revenue (USD) is what your hardware earns per day at that difficulty. Your Network Share (fraction) is your slice of total hashrate, for example 0.0025 = 0.25%; it is shown back as a percentage and does not change the revenue math.`,
      `Expected Difficulty Change (%) is your own estimate of the next adjustment (presets from -10% to +15%, default +8%); the calculator multiplies difficulty by (1 + change) and divides your daily revenue by the same factor. A positive percentage means difficulty will increase; negative means it will decrease. This directly impacts your hashrate's share of the network and therefore your daily coin earnings.`
      ],
    },
    ru: {
      quickAnswer: 'Сложность майнинга биткоина корректируется каждые 2 016 блоков (~2 недели). Сложность в октябре 2026: ~133T. Рост сложности на 10% снижает дневной доход от майнинга примерно на 10% при том же хешрейте.',

      how: [
      `Калькулятор сложности майнинга показывает, что корректировка сложности Bitcoin ожидаемого вами размера сделает со сложностью сети и с вашим доходом от майнинга: вы вводите текущую сложность, ожидаемое изменение и дневной доход, а получаете прогнозируемую сложность, прогнозируемый дневной доход и дельту дохода за месяц.`,
      `Используйте для прогнозирования изменений дохода до следующей корректировки сложности.`
      ],
      inputs: [
      `Текущая сложность (T) — сложность сети Bitcoin в триллионах: её вводят вручную или выбирают из пресетов от 100T до 170T (по умолчанию 133T — уровень октября 2026); из сети ничего не загружается, поэтому сверьте актуальное значение в блок-эксплорере. Текущий дневной доход (USD) — сколько ваше оборудование зарабатывает в день при этой сложности, а ваша доля в сети (дробь), например 0,0025 = 0,25%, лишь показывается в процентах и на расчёт не влияет.`,
      `Ожидаемое изменение сложности (%) — ваша собственная оценка следующей корректировки (пресеты от −10% до +15%, по умолчанию +8%): калькулятор умножает сложность на (1 + изменение) и делит ваш дневной доход на тот же множитель.`
      ],
    },
  },
  'hashrate-converter': {
    en: {
      quickAnswer: 'Convert mining speed units between H/s, KH/s, MH/s, GH/s, TH/s, PH/s, and EH/s. Each tier is exactly 1,000× the previous. The Bitcoin network runs at ~856 EH/s as of April 2026.',
      how: [
      `The Hashrate Converter translates mining speed units between H/s, KH/s, MH/s, GH/s, TH/s, PH/s, and EH/s, eliminating confusion when comparing hardware that reports in different units. Enter a value in any unit and all other units update instantly, making it easy to convert a GPU rig's MH/s into the TH/s used by ASIC miners or network-level statistics.`,
      `Use it when reading pool statistics, block explorer data, or mining calculator inputs that use different units than your hardware reports. Bitcoin network hashrate is reported in EH/s (exahashes per second), while individual miners work in TH/s, knowing the conversion is essential for understanding your share of the network.`
      ],
      inputs: [
      `Enter a hashrate value in any unit — H/s (hashes/sec), KH/s (kilohashes), MH/s (megahashes), GH/s (gigahashes), TH/s (terahashes), PH/s (petahashes), EH/s (exahashes), and all others fill automatically. The multiplier between each tier is exactly 1,000.`,
      `Different mining algorithms report hashrate in different units: Ethereum used MH/s, Bitcoin uses TH/s, Kaspa uses GH/s or TH/s, Monero uses KH/s or MH/s. Always verify the algorithm-specific unit to avoid entering a value that is 1,000× off from your actual hardware performance.`
      ],
    },
    ru: {
      quickAnswer: 'Конвертируйте единицы скорости майнинга: H/s, KH/s, MH/s, GH/s, TH/s, PH/s и EH/s. Каждый уровень ровно в 1 000× больше предыдущего. Сеть биткоина работает на ~856 EH/s по состоянию на март 2026.',

      how: [
      `Конвертер хешрейта переводит единицы скорости майнинга между H/s, KH/s, MH/s, GH/s, TH/s, PH/s и EH/s.`,
      `Используйте при чтении статистики пула, данных блок-эксплорера или входных данных калькуляторов майнинга, использующих единицы, отличные от тех, что выдаёт ваше оборудование.`
      ],
      inputs: [
      `Введите значение хешрейта в любой единице — остальные заполнятся автоматически. Множитель между каждым уровнем ровно 1 000.`,
      `Разные алгоритмы майнинга используют разные единицы. Всегда уточняйте единицу измерения для конкретного алгоритма во избежание ошибки в 1 000 раз.`
      ],
    },
  },
  'uniswap-calculator': {
    en: {
      quickAnswer: 'Estimate Uniswap LP returns including fees and impermanent loss. Providing $10,000 to a 50/50 ETH/USDC pool earning 20% APR in fees might net 12–15% after impermanent loss.',
      how: [
      `The Uniswap Calculator estimates what a liquidity position in a Uniswap pool earns in trading fees and loses to impermanent loss over a chosen period. Enter your deposit, the pool's TVL and daily volume, the fee tier (0.01%, 0.05%, 0.3%, or 1%), an expected price move and the farming period in days to see your share of the pool, daily and total fee income, the estimated impermanent loss, the net result and the break-even time.`,
      `Use it to compare different fee tiers for the same pair, a 0.05% fee tier may have deeper liquidity and lower slippage for stablecoin pairs, while a 1% tier may be the only pool available for exotic pairs. Then vary the price move to see how much of it the fees earned over the period can absorb: the Break-even time row shows how many days of fees it takes to cover the impermanent loss.`
      ],
      inputs: [
      `Deposit Amount (USD) is the value you add to the pool. Pool TVL (USD) is the pool's total value locked and Pool Daily Volume (USD) its trading volume per day; you type both in or pick a preset, and your deposit divided by the TVL is your LP share of the pool. Fee Tier is the fee charged on that volume: 0.05% for stable pairs, 0.3% for standard pairs, and 1% for illiquid or exotic pairs, with 0.01% also available.`,
      `Price Move (%) is how far one token's price moves against the other by the end of the period (presets from -30% to +50%); the impermanent loss estimate depends only on this move and your deposit. Daily fee income is multiplied by the Farming Period (days) to give gross fees for the period. The net result is gross fees minus impermanent loss; gas costs and the price path in between are not modelled.`
      ],
    },
    ru: {
      quickAnswer: 'Оценивайте доходность LP на Uniswap с учётом комиссий и непостоянных потерь. $10 000 в пуле 50/50 ETH/USDC с 20% APR на комиссиях могут дать 12–15% чистыми после непостоянных потерь.',

      how: [
      `Калькулятор Uniswap оценивает, сколько позиция ликвидности в пуле Uniswap зарабатывает на комиссиях и сколько теряет на непостоянных потерях: вы вводите сумму депозита, TVL и дневной объём пула, уровень комиссии, ожидаемое движение цены и период фарминга, а получаете долю в пуле, доход от комиссий, расчётную непостоянную потерю, чистый результат и срок окупаемости.`,
      `Используйте для сравнения разных уровней комиссии для одной пары — уровень 0,05% может иметь более глубокую ликвидность и меньшее проскальзывание для стейблкоин-пар.`
      ],
      inputs: [
      `Сумма депозита (USD) — то, что вы вносите в пул; разделив её на TVL пула (USD), калькулятор получает вашу долю. Дневной объём пула (USD) вы вводите сами или выбираете из пресетов, а уровень комиссии (0,01%, 0,05%, 0,3% или 1%) — это комиссия, которая взимается с этого объёма.`,
      `Движение цены (%) — насколько цена одного токена меняется относительно другого за период, и именно от него зависит расчётная непостоянная потеря; дневной доход от комиссий умножается на период фарминга (дни) — так получаются валовые комиссии за период.`
      ],
    },
  },
  'bridge-comparator': {
    en: {
      quickAnswer: 'Estimate cross-chain bridge fees and slippage before moving assets. Bridging 1 ETH from Ethereum to Arbitrum costs only cents in gas at October 2026\'s ~0.1 Gwei (several dollars during congestion) plus a 0.04–0.3% bridge fee.',
      how: [
      `The Bridge Comparator calculates and compares the total cost of moving assets between blockchain networks across multiple bridge protocols, helping you identify the cheapest and fastest cross-chain transfer option. Enter your source network, destination network, asset, and amount to see a side-by-side comparison of bridge fees, estimated transfer times, and net amounts received.`,
      `Use it before every cross-chain move to avoid overpaying on bridge fees, which can range from under 0.05% to over 1% depending on the bridge and network congestion. For large transfers ($10,000+), even a 0.3% fee difference between bridges represents $30 in direct savings, always compare before bridging.`
      ],
      inputs: [
      `Source network and destination network define the bridge direction (e.g., Ethereum → Arbitrum, Polygon → Optimism). Token is the asset being transferred: USDC, USDT, ETH or DAI. Amount is how much you send; each bridge's protocol fee is modelled as a flat percentage of it plus a small fixed fee, so minimum amounts and tiered fee structures for larger transfers are not applied.`,
      `The five bridges listed are Across, Stargate, Hop, Synapse and LayerZero OFT, ranked from cheapest to most expensive. Each shows the amount received, the protocol fee, a network fee covering gas on both the source and destination chains, the estimated transfer time and a security score out of 5. Some bridges use liquidity pools with variable fees while others use canonical bridges with fixed fees; the calculator does not distinguish between these types and applies the same percentage-plus-fixed-fee estimate to every route.`
      ],
    },
    ru: {
      quickAnswer: 'Оценивайте комиссии и проскальзывание кросс-чейн мостов перед переводом активов. Перевод 1 ETH из Ethereum в Arbitrum при ~0,1 Gwei (октябрь 2026) стоит считанные центы за газ (несколько долларов при загрузке сети) плюс 0,04–0,3% комиссии моста.',

      how: [
      `Сравнитель мостов рассчитывает и сравнивает общую стоимость перевода активов между блокчейн-сетями через несколько протоколов мостов, помогая найти самый дешёвый и быстрый вариант кросс-чейн перевода.`,
      `Используйте перед каждым кросс-чейн перемещением, чтобы не переплачивать комиссии моста.`
      ],
      inputs: [
      `Исходная и целевая сети определяют направление моста. Актив — передаваемый токен. Комиссия каждого моста считается от суммы как фиксированный процент плюс небольшой фиксированный сбор, без минимумов и ступенчатых тарифов.`,
      `Сравниваются пять мостов: Across, Stargate, Hop, Synapse и LayerZero OFT; для каждого показаны получаемая сумма, комиссия протокола, комиссия сети (газ на обеих сторонах), ожидаемое время и оценка безопасности по пятибалльной шкале.`
      ],
    },
  },
  'sharpe-calculator': {
    en: {
      quickAnswer: 'Sharpe Ratio = (Return − Risk-Free Rate) / Standard Deviation. A Sharpe above 1.0 is good, above 2.0 is very good, and above 3.0 is excellent. Compare your portfolio against benchmarks.',
      how: [
        `The Sharpe Ratio Calculator measures how much excess return you earn per unit of volatility. Enter your portfolio or strategy returns, the risk-free rate (typically a Treasury yield or stablecoin lending rate), and the observation period. The calculator outputs a single number: positive means your returns exceeded the risk-free benchmark after adjusting for volatility; negative means you took on risk for sub-benchmark results. In crypto, a Sharpe above 1.0 is considered solid, above 2.0 is excellent, and below 0.5 suggests the strategy does not compensate adequately for its risk.`,
        `Use this calculator to compare strategies on an apples-to-apples basis. A 200% annual return with extreme drawdowns may have a lower Sharpe than a steady 40% return with minimal volatility. The Sharpe Ratio penalizes both upside and downside volatility equally, which is why pairing it with the Sortino Ratio, which only penalizes downside, gives a more complete picture of risk-adjusted performance.`
      ],
      inputs: [
        `Expected Annual Return (%) is your average yearly return, not the total gain over a multi-year period. Risk-Free Rate (%) is an annual rate too, so use an annualized yield. Standard deviation of returns captures the volatility of your strategy; if you track daily returns, use daily standard deviation and annualize by multiplying by the square root of 365.`,
        `For crypto-specific analysis, consider using a stablecoin lending rate (3-8% APY) as the risk-free proxy rather than traditional Treasury rates. The observation window matters: a 30-day Sharpe during a bull run will differ dramatically from a 12-month figure that spans a full cycle. Longer windows produce more reliable estimates.`
      ],
    },
    ru: { quickAnswer: 'Коэффициент Шарпа = (Доходность − Безрисковая ставка) / Стандартное отклонение. Шарп выше 1,0 — хорошо, выше 2,0 — очень хорошо, выше 3,0 — отлично. Сравнивайте портфель с бенчмарками.', how: [`Калькулятор коэффициента Шарпа измеряет, сколько избыточной доходности вы получаете на единицу волатильности. Введите доходность, безрисковую ставку и период. В крипто Шарп выше 1.0 — хорошо, выше 2.0 — отлично.`, `Используйте для сравнения стратегий на равных условиях. Сочетайте с Сортино для полной картины.`], inputs: [`Ожидаемая годовая доходность (%) — средняя доходность вашей стратегии за год, а не общий прирост за многолетний период. Безрисковая ставка должна соответствовать тому же периоду.`, `Для крипто используйте ставки кредитования стейблкоинов как безрисковый ориентир.`] },
  },
  'var-calculator': {
    en: {
      quickAnswer: 'Value at Risk (95%) estimates your maximum expected loss in normal markets. A $100,000 portfolio with 5% daily VaR means a 95% chance of losing no more than $5,000 in a single day.',
      how: [
        `The Value at Risk (VaR) Calculator estimates the maximum expected loss over a specific time period at a given confidence level. For example, a 1-day 95% VaR of $5,000 means there is a 95% probability that your portfolio will not lose more than $5,000 in a single day. The remaining 5% of the time, losses could exceed this threshold — VaR does not tell you how bad things can get in that tail.`,
        `This calculator supports parametric (variance-covariance) VaR, which assumes returns are normally distributed. In crypto, returns are fat-tailed and often non-normal, so VaR tends to underestimate extreme loss scenarios. Use it as a floor estimate, not a ceiling, and complement it with the Drawdown Calculator and Risk of Ruin Calculator for a complete risk assessment.`
      ],
      inputs: [
        `Portfolio value is your total position size in USD. Daily volatility (the standard deviation of daily returns, in %) should be based on historical data for the same asset over a representative period; there is no expected-return input, the model assumes a zero mean. The confidence level, typically 95% or 99%, determines how extreme the loss scenario you are modeling.`,
        `Holding period defines the time horizon: 1-day VaR for active traders, 10-day for swing traders, 30-day for position holders. Longer periods amplify VaR proportionally to the square root of time. The calculator takes a single daily volatility for the whole portfolio, so for a multi-asset portfolio enter the portfolio's combined volatility; next to VaR it also reports Expected Shortfall (CVaR), the average loss beyond the VaR threshold.`
      ],
    },
    ru: { quickAnswer: 'Стоимость под риском (95%) оценивает максимальный ожидаемый убыток в нормальных условиях. Портфель $100 000 с дневным VaR 5% означает 95% вероятность потерять не более $5 000 за один день.', how: [`VaR оценивает максимальный ожидаемый убыток за определённый период при заданном уровне доверия.`, `В крипто доходности имеют толстые хвосты, поэтому VaR склонен занижать экстремальные сценарии.`], inputs: [`Стоимость портфеля — ваша общая позиция в USD.`, `Период определяет горизонт: 1 день для активных трейдеров, 30 дней для холдеров.`] },
  },
  'slippage-calculator': {
    en: {
      quickAnswer: 'Slippage = (Executed Price − Expected Price) / Expected Price × 100%. A $50,000 market order on a thin order book might slip 0.5–2%. Use limit orders to eliminate slippage entirely.',
      how: [
        `The DEX Slippage Calculator estimates the price impact of your trade based on pool liquidity depth, trade size, and fee tier. On automated market makers like Uniswap, every trade moves the price along a bonding curve, larger trades relative to pool liquidity cause greater slippage. A $10,000 swap in a $50M pool has negligible impact, but the same swap in a $500K pool can cost 2%+ in price impact alone.`,
        `This calculator helps you decide whether to split a large trade into smaller chunks, use a DEX aggregator, or wait for deeper liquidity. It also shows the difference between your slippage tolerance setting and actual expected slippage, preventing costly situations where your tolerance is set too wide and you pay more than necessary.`
      ],
      inputs: [
        `Trade size is the USD value of your swap. Pool liquidity is the total value locked in the trading pair's pool, check the DEX interface or DeFi Llama for current figures. Fee tier (0.01%, 0.05%, 0.3%, 1%) affects the minimum cost floor of the trade.`,
        `Slippage tolerance is the maximum acceptable price deviation from the quoted price. Setting it too low causes failed transactions during volatile periods; setting it too high exposes you to sandwich attacks. The calculator does not recommend a tolerance or read live pool data; it compares the tolerance you set with the estimated slippage, labels the trade within or above tolerance, and shows the minimum amount you would receive at that setting.`
      ],
    },
    ru: { quickAnswer: 'Проскальзывание = (Цена исполнения − Ожидаемая цена) / Ожидаемая цена × 100%. Рыночный ордер на $50 000 при малой ликвидности может проскользнуть на 0,5–2%. Лимитные ордера полностью устраняют проскальзывание.', how: [`Калькулятор оценивает ценовое влияние вашей сделки на основе ликвидности пула, размера сделки и тарифа.`, `Помогает решить, разбивать ли крупную сделку или использовать DEX-агрегатор.`], inputs: [`Размер сделки — USD-стоимость свопа. Ликвидность пула — TVL пары.`, `Допуск проскальзывания — максимальное отклонение от котируемой цены.`] },
  },
  'trade-expectancy-calculator': {
    en: {
      quickAnswer: 'Trade expectancy = (Win Rate × Avg Win) − (Loss Rate × Avg Loss). Positive expectancy means profitability over time. A 45% win rate with 2:1 R:R gives expectancy of $0.35 per dollar risked.',
      how: [
        `The Trade Expectancy Calculator computes the expected return per trade, in R and in dollars, from your historical win rate, your average win and average loss expressed in R (multiples of the amount risked), your risk per trade and your account size. The formula — Expectancy = (Win Rate × Average Win) - (Loss Rate × Average Loss), produces a single number that tells you whether your trading system is profitable on a per-trade basis and by how much.`,
        `A positive expectancy means every trade has a statistical edge; a negative one means you are guaranteed to lose money over a large enough sample. For example, a 40% win rate with $300 average wins and $100 average losses yields: (0.4 × 300) - (0.6 × 100) = $60 per trade. Despite losing more often than winning, the system is profitable because wins are 3x larger than losses.`
      ],
      inputs: [
        `Win rate is determined from at least 50-100 historical trades, smaller samples produce unreliable estimates. Average winning trade and average losing trade are computed separately from your trade journal.`,
        `The calculator also shows the dollar risk per trade, the expected P/L per trade, per month and per quarter given your Trades per Month, the break-even win rate and the profit factor. Combine with the Kelly Criterion Calculator to determine optimal position sizing once your expectancy is established, and with the Risk of Ruin Calculator to verify your risk per trade keeps ruin probability acceptably low.`
      ],
    },
    ru: { quickAnswer: 'Ожидание сделки = (Процент побед × Средний выигрыш) − (Процент проигрышей × Средний проигрыш). Положительное ожидание означает прибыльность со временем. 45% винрейт с R:R 2:1 даёт $0,35 на каждый рискнутый доллар.', how: [`Вычисляет ожидаемый доход на сделку в R и в долларах на основе винрейта, среднего выигрыша и среднего убытка в R (кратных сумме риска), риска на сделку и размера аккаунта.`, `40% винрейт с $300 средним выигрышем и $100 средним проигрышем даёт $60 на сделку.`], inputs: [`Винрейт определяется минимум по 50-100 сделкам.`, `Комбинируйте с Келли для сайзинга и Risk of Ruin для проверки выживаемости.`] },
  },

  'crypto-correlation-calculator': {
    en: {
      quickAnswer: 'Correlation measures how two assets move together (−1 to +1). BTC and ETH historically show ~0.85 correlation. Diversifying into assets with low correlation reduces overall portfolio risk.',
      how: [
        `The Crypto Correlation Calculator measures how closely two cryptocurrency prices move together over a chosen time period. Paste a comma-separated list of returns in percent for each asset (for example 12 monthly returns for BTC and for ETH), or load one of three sample pairs, and the tool returns a Pearson correlation coefficient from -1.0 (perfect inverse) to +1.0 (perfect lockstep). A score above +0.7 means the pair tends to rise and fall together; below -0.3 suggests meaningful diversification benefit.`,
        `Use correlation data to build a portfolio where assets don't all crash simultaneously. For example, BTC-ETH correlation typically hovers around +0.85, meaning they offer minimal diversification from each other. Pairing crypto with stablecoins (correlation near 0) or certain DeFi tokens that track protocol revenue rather than market sentiment can lower overall portfolio volatility.`
      ],
      inputs: [
        `The two fields, Asset A Returns and Asset B Returns, accept comma-separated return percentages rather than tickers, and no prices are downloaded. The period covered is set by the data you paste: the calculator pairs the two lists in order, uses as many points as the shorter list holds (shown as Data Points) and needs at least two. Shorter windows (7-30 days) capture recent regime changes; longer windows (90-365 days) provide more stable, statistically significant results.`,
        `The output includes the correlation coefficient, R-squared, a strength label from strong positive to strong negative, and a short note on the diversification benefit; there are no charts. When the rolling correlation diverges sharply from its historical average, it may signal a structural market shift, such as a sector rotation where altcoins decouple from Bitcoin's trend.`
      ],
    },
    ru: {
      quickAnswer: 'Корреляция измеряет, как два актива движутся вместе (от −1 до +1). BTC и ETH исторически показывают ~0,85 корреляции. Диверсификация в активы с низкой корреляцией снижает общий риск портфеля.',

      how: [
        `Калькулятор корреляции криптовалют измеряет, насколько синхронно движутся цены двух активов за выбранный период. Вставьте для каждого актива список доходностей в процентах через запятую (например, 12 месячных доходностей BTC и ETH) или загрузите одну из трёх примерных пар — инструмент вернёт коэффициент Пирсона от -1,0 до +1,0. Значение выше +0,7 означает, что пара растёт и падает синхронно.`,
        `Используйте данные корреляции для построения портфеля, где активы не обваливаются одновременно. BTC-ETH обычно около +0,85 — минимальная диверсификация. Сочетание крипто со стейблкоинами может снизить общую волатильность портфеля.`
      ],
      inputs: [
        `Поля «Доходность актива A» и «Доходность актива B» принимают не тикеры, а доходности в процентах через запятую; цены автоматически не подгружаются. Период задают сами данные: калькулятор сопоставляет списки по порядку, берёт столько точек, сколько в более коротком списке (их число видно в строке «Точки данных»), и требует минимум две. Короткие окна (7-30 дней) улавливают свежие сдвиги; длинные (90-365 дней) дают статистически устойчивые результаты.`,
        `На выходе — коэффициент корреляции, R-квадрат, оценка силы связи (от сильной положительной до сильной отрицательной) и комментарий о пользе диверсификации; графиков нет. Резкие отклонения от исторического среднего могут сигнализировать о структурном сдвиге рынка.`
      ],
    },
  },

  'flash-loan-calculator': {
    en: {
      quickAnswer: 'Model flash loan arbitrage profitability. Flash loans let you borrow without collateral in a single transaction. A 0.09% Aave fee on a $1M flash loan costs $900, profit must exceed this plus gas.',
      how: [
        `The Flash Loan Calculator estimates the profitability of atomic flash loan arbitrage opportunities across DeFi protocols. Enter the loan amount, the price spread between two DEXes (e.g., Uniswap vs. SushiSwap), and the gas cost, the tool calculates whether the arbitrage profit exceeds the flash loan fee (typically 0.05-0.09% on Aave) plus gas costs.`,
        `A flash loan borrows and repays within a single transaction, requiring zero collateral. For example, borrowing $100,000 USDC to exploit a 0.3% price difference on ETH between two DEXes yields $300 gross profit minus a $90 flash loan fee (0.09%) minus ~$0.20 of gas on an ordinary December 2026 day = ~$210 net. The calculator helps you determine the minimum spread needed for profitability at different loan sizes.`
      ],
      inputs: [
        `Loan amount sets the borrowed capital, flash loans on Aave V3 support up to the full liquidity pool size, often $100M+. The price spread percentage is the difference between buy and sell prices across the two venues. Gas Cost per Hop is entered directly in dollars and multiplied by the Number of Hops in your route to give the Total Gas Cost, so convert your gas estimate to USD before typing it in.`,
        `Protocol Fee (%) is an editable field for the lender's fee (Aave: 0.05%, dYdX: 0%); the Quick Scenarios fill it in together with the other fields, so check it against your protocol's current rate. The output shows gross revenue, total costs (fee + gas), net profit, and the breakeven spread. It also shows the Break-Even Loan Amount at your current spread and the ROI on Gas, since gas is the only money you lose if the transaction reverts.`
      ],
    },
    ru: {
      quickAnswer: 'Моделируйте прибыльность арбитража через флеш-займы. Флеш-займы позволяют заимствовать без залога в одной транзакции. Комиссия Aave 0,09% на флеш-займ $1M = $900 — прибыль должна превышать это плюс газ.',

      how: [
        `Калькулятор флеш-займа оценивает прибыльность атомарного арбитража через флеш-займы между DeFi-протоколами. Введите сумму займа, ценовой спред между двумя DEX и стоимость газа — инструмент рассчитает, превышает ли прибыль комиссию флеш-займа (0,05-0,09% на Aave) плюс расходы на газ.`,
        `Флеш-займ берётся и возвращается в одной транзакции без залога. Например, заём $100 000 USDC для использования 0,3% разницы в цене ETH даёт $300 валовой прибыли минус $90 комиссии (0,09%) минус ~$0,20 газа в обычный день декабря 2026 = ~$210 чистыми.`
      ],
      inputs: [
        `Сумма займа определяет капитал — Aave V3 поддерживает до полного размера пула ликвидности. Ценовой спред — разница между ценами на двух площадках. Стоимость газа за хоп вводится сразу в долларах и умножается на количество хопов в маршруте — так получается общая стоимость газа, поэтому заранее переведите оценку газа в USD.`,
        `Комиссия протокола (%) — редактируемое поле для ставки кредитора (Aave: 0,05%, dYdX: 0%); быстрые сценарии заполняют его вместе с остальными полями, поэтому сверьте значение с текущей ставкой вашего протокола. На выходе — валовой доход, общие затраты, чистая прибыль и безубыточный спред. Также показываются безубыточная сумма займа при текущем спреде и ROI на газ — ведь при откате транзакции теряется только газ.`
      ],
    },
  },

  'nft-rarity-calculator': {
    en: {
      quickAnswer: 'Estimate NFT rarity score based on trait frequency. A trait found in only 1% of a 10,000-item collection contributes a rarity score of 100, rarer traits correlate with higher floor prices.',
      how: [
        `The NFT Rarity Calculator scores individual NFTs based on the statistical rarity of their combined traits within a collection. Enter the collection size and, for each trait of the NFT, how many items in the collection share it; the tool computes a rarity score by analyzing how uncommon each trait is relative to the total supply. A CryptoPunk with the "Alien" skin type (9 out of 10,000) scores far higher than one with "Male" skin (6,039 out of 10,000).`,
        `Rarity scoring uses the inverse-frequency method: each trait's rarity contribution = 1 / trait frequency, so a trait held by 1% of the collection adds 100 points. The total rarity score is the sum across all trait categories. This penalizes common traits more heavily than simple percentage ranking. Use it before bidding on NFTs to verify that the listed "rare" traits genuinely make the item uncommon within its collection.`
      ],
      inputs: [
        `Collection Size is the total number of items in the collection (10,000 by default). Under Traits, add one row per trait of the NFT you are checking, with its Trait Name and Items with trait (how many items in the collection share it); Add Trait and the remove button edit the list, and three Quick Scenarios (Common, Rare, Legendary) load example trait sets. Nothing is fetched automatically, so copy the trait counts from the collection's marketplace page; a row whose count is zero or larger than the collection size is ignored. For collections with unrevealed metadata, there are no trait counts to enter until the reveal.`,
        `The output shows the total Rarity Score with a Rarity Tier (Common, Uncommon, Rare, Epic or Legendary), an Estimated Rank such as #200 / 10,000, the Statistical Rarity (all trait frequencies multiplied together) and a Trait Breakdown with each trait's frequency and points. The rank is estimated from score bands rather than looked up in the real collection, so compare it yourself with the floor price and recent sales of similarly-ranked items to judge whether the rarity premium is priced in or represents an opportunity.`
      ],
    },
    ru: {
      quickAnswer: 'Оценивайте редкость NFT по частоте свойств. Свойство, встречающееся только у 1% коллекции из 10 000 предметов, даёт 100 очков редкости — более редкие свойства коррелируют с более высоким минимальным ценником.',

      how: [
        `Калькулятор редкости NFT оценивает отдельные токены по статистической редкости их комбинированных свойств внутри коллекции. Введите размер коллекции и для каждого свойства NFT — сколько предметов коллекции им обладают; инструмент рассчитает балл, анализируя частоту каждого свойства относительно общего выпуска.`,
        `Используется метод обратной частоты: вклад каждого свойства = 1 / частота, так что свойство, которое есть у 1% коллекции, добавляет 100 очков. Итоговый балл — сумма по всем категориям. Используйте перед ставкой, чтобы убедиться, что указанные «редкие» свойства действительно необычны в коллекции.`
      ],
      inputs: [
        `Размер коллекции — общее число предметов в ней (по умолчанию 10 000). В блоке «Свойства» добавьте по строке на каждое свойство проверяемого NFT: название и число элементов со свойством, то есть сколько предметов коллекции его имеют; кнопка «Добавить свойство» и кнопка удаления меняют список, а три быстрых сценария (обычный, редкий, легендарный) загружают примеры наборов свойств. Автоматически ничего не загружается, поэтому переносите счётчики со страницы коллекции на маркетплейсе; строки с нулём или числом больше размера коллекции не учитываются. У нераскрытых коллекций до reveal просто нет счётчиков свойств, которые можно ввести.`,
        `На выходе: общая оценка редкости с уровнем редкости (от Common до Legendary), оценочный ранг вроде #200 / 10 000, статистическая редкость (произведение частот всех свойств) и разбивка свойств с частотой и баллами каждого. Ранг не ищется в реальной коллекции, а оценивается по диапазонам балла, поэтому сами сравните его с ценой пола и недавними продажами аналогичных по рангу предметов, чтобы понять, заложена ли премия за редкость в цену.`
      ],
    },
  },

  'arbitrage-calculator': {
    en: {
      quickAnswer: 'Enter the same asset\'s price on two exchanges to calculate the arbitrage spread, net profit after fees, and ROI. A 0.5% price gap on a $10,000 position (~$50 gross) nets about $29 after 0.1% taker fees on both legs and a ~$1 Bitcoin withdrawal (December 2026). At entry-level taker fees of 0.8–0.9% the same trade loses about $120, so the spread must clear your break-even first.',
      how: [
        `The Arbitrage Calculator identifies profit opportunities from price discrepancies of the same cryptocurrency across different exchanges. Enter the buy price on one exchange and the sell price on another, along with trading fees and transfer costs, to see the net profit and percentage return. The tool accounts for maker/taker fees on both legs plus network withdrawal fees.`,
        `Real arbitrage windows typically last seconds to minutes. Use this calculator to determine your minimum profitable spread, the price gap needed to cover all fees and still make money. Compare multiple exchange pairs to find the most consistent opportunities, and factor in transfer times: a 30-minute BTC confirmation window means the price gap must be wide enough to survive volatility during the transfer.`
      ],
      inputs: [
        `The two required prices are the buy price (lower exchange) and sell price (higher exchange). Fee fields accept separate percentages for each exchange's trading fee plus a flat withdrawal/network fee in USD. Position size determines the dollar amount you plan to move.`,
        `Trade Amount ($) can also be set with the $1,000, $2,500, $5,000 and $10,000 buttons, and three Quick Scenarios (BTC Binance→Coinbase, ETH OKX→Kraken, SOL Bybit→KuCoin) fill in every field at once. The calculator outputs net profit, ROI percentage, break-even spread, the gross spread and each fee separately (Exchange A Fee, Exchange B Fee, Withdrawal Fee and Total Fees); transfer time and slippage are not modelled, so leave a margin above the break-even spread.`
      ],
    },
    ru: {
      quickAnswer: 'Введите цену одного и того же актива на двух биржах для расчёта арбитражного спреда, чистой прибыли после комиссий и ROI. Разрыв цен в 0,5% на позиции $10 000 (~$50 валовой прибыли) оставляет около $29 после taker-комиссий 0,1% на обеих сторонах и вывода биткоина за ~$1 (декабрь 2026). На стартовых taker-тарифах 0,8–0,9% та же сделка теряет около $120 — поэтому спред должен сначала превысить точку безубыточности.',
      how: [
        `Арбитражный калькулятор выявляет возможности заработка на разнице цен одной криптовалюты на разных биржах. Введите цену покупки на одной бирже и цену продажи на другой вместе с комиссиями и стоимостью перевода, чтобы увидеть чистую прибыль и процент доходности.`,
        `Реальные арбитражные окна длятся от секунд до минут. Используйте калькулятор для определения минимально прибыльного спреда — ценового разрыва, покрывающего все комиссии. Учитывайте время перевода: 30-минутное подтверждение BTC означает, что разрыв должен быть достаточным, чтобы пережить волатильность за время трансфера.`
      ],
      inputs: [
        `Два обязательных поля — цена покупки (на бирже с низкой ценой) и цена продажи (на бирже с высокой ценой). Поля комиссий принимают отдельные проценты для каждой биржи плюс фиксированную комиссию за вывод в USD. Размер позиции определяет сумму, которую вы переводите.`,
        `Сумму сделки ($) можно задать и кнопками $1 000, $2 500, $5 000 и $10 000, а три быстрых сценария (BTC Binance→Coinbase, ETH OKX→Kraken, SOL Bybit→KuCoin) заполняют все поля сразу. Калькулятор выдаёт чистую прибыль, процент ROI, безубыточный спред, валовый спред и каждую комиссию отдельно (биржи A, биржи B, за вывод и итог); время перевода и проскальзывание не моделируются, поэтому оставляйте запас над безубыточным спредом.`
      ],
    },
  },
  'stock-to-flow-calculator': {
    en: {
      quickAnswer: 'The Stock-to-Flow model divides existing supply (stock) by annual production (flow) to quantify scarcity. Bitcoin\'s S2F ratio after the 2024 halving is ~120, comparable to gold (~62), projecting higher value as new issuance falls.',
      how: [
        `The Stock-to-Flow Calculator applies PlanB's scarcity model to Bitcoin. Enter the circulating supply and the annual new issuance (flow), the calculator computes the S2F ratio, derives a model price from a power-law fit, and shows the percentage by which the live market price sits above or below that model line. It also projects the next halving's effect by halving the flow and recomputing the ratio and model price.`,
        `S2F quantifies how many years of current production it would take to double the existing supply. Higher ratios mean greater scarcity. After each Bitcoin halving, the flow is cut in half while stock continues to grow, mechanically doubling the ratio. The model has historically tracked BTC's macro price trajectory, though short-term deviations are common and expected.`
      ],
      inputs: [
        `Circulating supply is the total number of tokens currently in existence, for Bitcoin this is approximately 20.1 million as of November 2026. Annual production (flow) is the number of new coins mined per year: at 3.125 BTC per block and ~144 blocks/day, flow is approximately 164,250 BTC/year post-halving.`,
        `The calculator auto-fills Bitcoin's parameters but allows custom overrides for modeling other scarce assets (e.g., Litecoin, gold). The output includes the raw S2F ratio, the model price derived from the regression formula, the current market price, and the deviation percentage showing whether the asset trades above or below the model prediction.`
      ],
    },
    ru: {
      quickAnswer: 'Модель Stock-to-Flow делит существующее предложение (запас) на годовое производство (поток) для оценки дефицитности. После халвинга 2024 коэффициент S2F биткоина составляет ~120, сопоставимо с золотом (~62), прогнозируя рост стоимости при снижении эмиссии.',
      how: [
        `Калькулятор Stock-to-Flow применяет модель дефицитности PlanB к биткоину. Введите циркулирующее предложение и годовую эмиссию (поток) — калькулятор вычисляет коэффициент S2F, выводит модельную цену по степенной аппроксимации и показывает, на сколько процентов текущая рыночная цена выше или ниже этой модельной линии. Он также прогнозирует эффект следующего халвинга, уменьшая поток вдвое и пересчитывая.`,
        `S2F показывает, сколько лет текущего производства потребуется для удвоения существующего предложения. Чем выше коэффициент, тем больше дефицитность. После каждого халвинга поток сокращается вдвое, а запас продолжает расти, механически удваивая коэффициент.`
      ],
      inputs: [
        `Циркулирующее предложение — общее число существующих токенов: для биткоина это примерно 20,1 млн по состоянию на ноябрь 2026 года. Годовое производство (поток) — количество новых монет в год: при 3,125 BTC за блок и ~144 блоках в сутки поток после халвинга составляет ~164 250 BTC/год.`,
        `Калькулятор автоматически заполняет параметры биткоина, но допускает настройку для моделирования других дефицитных активов (Litecoin, золото). Результат включает коэффициент S2F, модельную цену по регрессии, текущую рыночную цену и процент отклонения.`
      ],
    },
  },
  'options-calculator': {
    en: {
      quickAnswer: 'Enter the option you actually bought or sold — spot, strike, the premium you paid, contracts and days to expiry — to see break-even, maximum loss and P&L at expiry across price levels. A $50,000 BTC call bought for $2,000 breaks even at $52,000; below the strike it expires worthless and you lose the $2,000 premium.',
      how: [
        `The Options Calculator works out what a crypto call or put actually pays you. You enter the trade you are looking at — spot price, strike, the premium quoted or paid, number of contracts and days to expiry — and it returns break-even, maximum loss, and profit or loss at expiry across a range of underlying prices. It does not price the option for you: the premium is an input, taken from the exchange's order book.`,
        `Use it before committing capital to a Deribit or OKX position: check how far the underlying has to move before the trade breaks even, what the worst case costs you, and how the payoff changes if you buy a different strike or a longer expiry. Because the premium is your input, you can also compare two live quotes side by side and see which one needs the smaller move to pay off.`
      ],
      inputs: [
        `Spot price is the current market price of the underlying asset (e.g., BTC at $50,000). Strike price is the level at which the option can be exercised. Premium Paid is what you pay per contract (the tool models a bought option, not a written one) — copy it from the exchange quote. Days to expiration accepts any value from 1 to 365+. Implied volatility is entered as a percentage — BTC's 30-day IV typically ranges from 40% to 90%.`,
        `Implied volatility is recorded alongside the trade for context — it is what the market is charging for the option, not something the calculator re-derives. The output shows break-even price, maximum loss (the premium paid, for a long option), maximum profit (unlimited for a call), intrinsic and time value per contract, P&L at expiry for the spot level you enter across all your contracts, and a payoff table for spot moves from -50% to +50%.`
      ],
    },
    ru: {
      quickAnswer: 'Введите опцион, который реально покупаете или продаёте — спот, страйк, уплаченную премию, число контрактов и дни до экспирации — и получите точку безубыточности, максимальный убыток и P&L на экспирации по разным ценам. Колл на BTC со страйком $50 000, купленный за $2 000, окупается при $52 000; ниже страйка он сгорает, и вы теряете премию.',
      how: [
        `Опционный калькулятор показывает, что реально принесёт крипто-колл или пут. Вы вводите сделку, которую рассматриваете: спот-цену, страйк, премию из стакана биржи, число контрактов и дни до экспирации — и получаете точку безубыточности, максимальный убыток и прибыль или убыток на экспирации при разных ценах базового актива. Он не оценивает справедливую стоимость опциона: премия — это ваш ввод, взятый из котировок биржи.`,
        `Используйте до входа в позицию на Deribit или OKX: насколько должен сдвинуться базовый актив, чтобы сделка вышла в ноль, во что обойдётся худший сценарий и как изменится выплата при другом страйке или более длинном сроке. Поскольку премия — ваш ввод, можно сравнить две живые котировки и увидеть, какой из них нужен меньший ход цены.`
      ],
      inputs: [
        `Спот-цена — текущая рыночная цена базового актива (напр., BTC по $50 000). Цена страйка — уровень исполнения опциона. Премия — сколько вы платите за контракт (калькулятор считает купленный опцион, а не проданный); возьмите её из котировки биржи. Дни до экспирации — от 1 до 365+. Подразумеваемая волатильность вводится в процентах — 30-дневная IV биткоина обычно в диапазоне 40–90%.`,
        `Подразумеваемая волатильность записывается рядом со сделкой как контекст — это то, сколько рынок берёт за опцион, а не величина, которую калькулятор пересчитывает. Результат: цена безубыточности, максимальный убыток (для купленного опциона — уплаченная премия), максимальная прибыль (у колла не ограничена), внутренняя и временная стоимость на контракт, P&L на экспирации для указанной вами цены по всем контрактам и таблица выплат при движении спота от −50% до +50%.`
      ],
    },
  },
  'tax-loss-harvesting-calculator': {
    en: {
      quickAnswer: 'Estimate tax savings by strategically selling crypto at a loss to offset gains. If you have $15,000 in realized gains and harvest $8,000 in losses, you reduce taxable income by $8,000, saving $1,760–$2,960 depending on your tax bracket.',
      how: [
        `The Tax-Loss Harvesting Calculator quantifies how much you can save on taxes by selling underperforming crypto positions at a loss to offset realized gains. Enter up to five positions (coin, buy price, current price and quantity), your filing status and your tax bracket, and the tool works out each position's unrealized gain or loss, your total harvestable losses and the estimated tax saved.`,
        `In the US, you can deduct crypto losses against capital gains dollar-for-dollar, plus up to $3,000 against ordinary income annually. The calculator applies this with the single tax bracket you choose: losses first offset the unrealized gains in your other positions, then up to $3,000 more is counted, all at one rate, so it does not separate short-term gains (taxed at up to 37%) from long-term gains (taxed at 15–20%). Unlike stocks, crypto is not subject to the wash-sale rule in most jurisdictions as of 2026, so you can repurchase the same token immediately after harvesting.`
      ],
      inputs: [
        `Each position takes a coin name, buy price, current price and quantity, and the tool turns them into cost basis, current value and an unrealized gain or loss; Add Position takes you up to five positions. Gains are taken only from the positions you enter, so include your winning positions as well as the ones underwater; the optional wash sale check takes a sell date and a re-buy date and disallows the loss if they are 30 days or less apart. Your marginal tax bracket determines the actual dollar savings.`,
        `The Tax Bracket buttons (12% to 37%) or a typed rate set the savings rate, the $3,000 limit on losses against ordinary income is built in, and Filing Status (Single or Married) does not change the result because that limit is the same for both. The output shows the Estimated Tax Savings, a Position Breakdown with each coin's gain or loss, cost basis, current value and harvestable loss, the Total Harvestable Losses, Total Unrealized Gains and Net Portfolio Value; three Quick Scenarios (Bear Market Portfolio, Mixed Bag, Recovery Dip) load sample portfolios.`
      ],
    },
    ru: {
      quickAnswer: 'Оцените налоговую экономию за счёт стратегической продажи криптовалюты в убыток для зачёта прибыли. При $15 000 прибыли и $8 000 зафиксированных убытков налогооблагаемый доход снижается на $8 000 — экономия $1 760–$2 960 в зависимости от ставки.',
      how: [
        `Калькулятор сбора налоговых убытков показывает, сколько можно сэкономить на налогах, продавая убыточные криптопозиции для зачёта реализованной прибыли. Введите до пяти позиций (монета, цена покупки, текущая цена и количество), статус подачи и налоговую ставку — инструмент рассчитает нереализованную прибыль или убыток по каждой позиции, общую сумму убытков для списания и расчётную налоговую экономию.`,
        `В США криптоубытки можно вычитать из прироста капитала доллар за доллар, плюс до $3 000 из обычного дохода ежегодно. Калькулятор применяет это правило по одной выбранной вами ставке: убытки сначала гасят нереализованную прибыль ваших других позиций, затем учитывается ещё до $3 000, и всё считается по одной ставке, без разделения краткосрочной (до 37%) и долгосрочной (15–20%) прибыли. В отличие от акций, криптовалюта в большинстве юрисдикций не подпадает под правило wash-sale.`
      ],
      inputs: [
        `Для каждой позиции укажите монету, цену покупки, текущую цену и количество — инструмент посчитает базовую стоимость, текущую стоимость и нереализованную прибыль или убыток; кнопкой «Добавить позицию» их число можно довести до пяти. Прибыль берётся только из введённых позиций, поэтому добавляйте не только убыточные, но и прибыльные; необязательная проверка wash sale принимает дату продажи и дату повторной покупки и не засчитывает убыток, если между ними 30 дней или меньше. Ваша маржинальная налоговая ставка определяет фактическую экономию в долларах.`,
        `Кнопки налоговой ставки (от 12% до 37%) или введённое вручную значение задают ставку экономии, лимит $3 000 против обычного дохода уже встроен, а статус подачи («Холост/Не замужем» или «В браке») на результат не влияет, потому что лимит для обоих одинаков. Результат: расчётная налоговая экономия, разбивка позиций с прибылью или убытком, базовой и текущей стоимостью и собираемым убытком по каждой монете, общая сумма убытков для списания, вся нереализованная прибыль и чистая стоимость портфеля; три быстрых сценария («Портфель медвежьего рынка», «Смешанный портфель», «Просадка восстановления») загружают примеры портфелей.`
      ],
    },
  },
  'perpetual-futures-calculator': {
    en: {
      quickAnswer: 'Calculate P&L, liquidation price, and funding costs for perpetual futures positions. A 10x long BTC at $50,000 with $5,000 margin has a liquidation at ~$45,035 and pays/receives funding every 8 hours based on the current rate.',
      how: [
        `The Perpetual Futures Calculator models the complete economics of a perp position including entry, leverage, liquidation price, and cumulative funding rate costs. Enter the direction, entry and exit price, position size in dollars, leverage, funding rate, holding period and maker/taker fees, and the tool computes your net P&L and return on equity, the liquidation price and the total funding cost over your expected holding period.`,
        `Perps have no expiry date but charge a funding rate every 8 hours that can significantly erode profits on longer holds. The calculator shows the total funding cost over your holding period and, for holds longer than a day, a Funding Cost by Day table with a running total, so you can see how fast funding eats into your margin.`
      ],
      inputs: [
        `Position Size ($) is the notional value of the trade, not your collateral: the margin is position size divided by leverage, and ROE is measured against that margin. Leverage ranges from 1x to 125x depending on the exchange and asset. Entry price is where you open the position. Direction (long/short) sets which price move makes money; longs pay shorts when funding is positive, and vice versa, but the calculator always counts funding as a cost to you, which is the worst case for either side.`,
        `The funding rate field accepts a percentage per 8-hour period (typically 0.01% in neutral markets, but can spike to 0.1%+ during volatile moves). Holding period in hours (with 8h, 24h, 72h and 168h buttons) lets the calculator project cumulative funding costs. The output shows net P&L and ROE at your exit price, unrealized P&L before costs, total funding paid, total trading fees (the taker fee on both entry and exit), the liquidation price and effective leverage.`
      ],
    },
    ru: {
      quickAnswer: 'Рассчитайте P&L, цену ликвидации и затраты на фандинг для бессрочных фьючерсных позиций. Лонг 10x BTC по $50 000 с маржой $5 000 ликвидируется при ~$45 035 и платит/получает фандинг каждые 8 часов по текущей ставке.',
      how: [
        `Калькулятор бессрочных фьючерсов моделирует полную экономику перп-позиции: вход, плечо, цену ликвидации и кумулятивные затраты на ставку фандинга. Введите направление, цены входа и выхода, размер позиции в долларах, плечо, ставку фандинга, период удержания и комиссии мейкера/тейкера — инструмент рассчитает чистый P&L и ROE, цену ликвидации и спрогнозирует суммарные затраты на фандинг за период удержания.`,
        `Бессрочные фьючерсы не имеют даты экспирации, но каждые 8 часов взимают ставку фандинга, которая может существенно съесть прибыль при длительном удержании. Калькулятор показывает общие затраты на фандинг за период удержания, а при удержании дольше суток — таблицу стоимости фандинга по дням с накопленным итогом, чтобы было видно, как быстро фандинг съедает маржу.`
      ],
      inputs: [
        `Размер позиции ($) — номинальная стоимость сделки, а не ваш залог: маржа равна размеру позиции, делённому на плечо, и ROE считается именно от неё. Плечо от 1x до 125x. Цена входа — уровень открытия позиции. Направление (лонг/шорт) определяет, какое движение цены приносит прибыль; при положительной ставке лонги платят шортам, и наоборот, но калькулятор всегда считает фандинг вашим расходом — это худший случай для любой стороны.`,
        `Поле ставки фандинга принимает процент за 8-часовой период (обычно 0,01% в нейтральных рынках, может достигать 0,1%+ при волатильности). Период удержания в часах (с кнопками 8, 24, 72 и 168 ч) проецирует кумулятивные затраты. Результат: чистый P&L и ROE при вашей цене выхода, нереализованный P&L до затрат, весь уплаченный фандинг, все торговые комиссии (комиссия тейкера на входе и на выходе), цена ликвидации и эффективное плечо.`
      ],
    },
  },
  'grid-trading-calculator': {
    en: {
      quickAnswer: 'Configure grid trading bot parameters: price range, grid count, and investment amount. A 20-grid bot on BTC between $45,000 and $55,000 (around the December 2026 price of ~$50,000) with $10,000 capital places orders $500 apart; each completed grid earns about $4.99 after 0.1% fees, or about 1% of the $500 behind it, and all 20 grids together about $100.',
      how: [
        `The Grid Trading Calculator helps you configure an automated grid bot by computing order spacing, capital per grid level, and projected returns in a range-bound market. Enter the upper and lower price bounds, number of grid levels, and total capital, the tool lists the grid price levels (the first ten, plus a count of the rest), the investment per grid and the profit per grid when a buy-then-sell cycle completes.`,
        `Grid trading profits from sideways volatility by placing staggered buy and sell orders across a price range. Each completed grid cycle captures the price difference as profit. The calculator models arithmetic (equal spacing) and geometric (percentage spacing) grids, and projects annualized returns based on historical volatility and fill frequency estimates.`
      ],
      inputs: [
        `Upper price and lower price define the trading range, set these around the expected support and resistance levels. Grid count determines how many orders are placed (more grids = smaller profit per fill but higher fill frequency). Total investment is split equally across all grid levels.`,
        `Grid type (arithmetic vs. geometric) affects spacing: arithmetic places equal dollar gaps, geometric places equal percentage gaps (better for volatile assets). The output shows the Estimated Annual Return and Max Profit, then Price per Grid, Profit per Grid, Investment per Grid, Required Movement (1 grid), Estimated Daily Grid Fills (projected from the Historical Volatility you enter) and Total Fee Cost (round-trip) at your Trading Fee, followed by the first ten Grid Levels.`
      ],
    },
    ru: {
      quickAnswer: 'Настройте параметры грид-бота: ценовой диапазон, количество уровней и сумму инвестиции. 20-уровневый бот на BTC от $45 000 до $55 000 (вокруг цены ~$50 000 в декабре 2026) с капиталом $10 000 размещает ордера каждые $500; каждый отработавший грид приносит около $4,99 после комиссий 0,1%, то есть около 1% от выделенных на него $500, а все 20 гридов вместе — около $100.',
      how: [
        `Калькулятор грид-трейдинга помогает настроить автоматического бота, рассчитывая интервал ордеров, капитал на каждый уровень и прогнозируемую доходность в боковом рынке. Введите верхнюю и нижнюю границы цены, количество уровней и общий капитал — инструмент покажет ценовые уровни сетки (первые десять и сколько осталось), инвестицию на сетку и прибыль за завершённый цикл.`,
        `Грид-трейдинг извлекает прибыль из бокового движения, размещая ступенчатые ордера на покупку и продажу. Каждый завершённый цикл фиксирует ценовую разницу как прибыль. Калькулятор моделирует арифметические и геометрические сетки и проецирует годовую доходность на основе исторической волатильности.`
      ],
      inputs: [
        `Верхняя и нижняя цена определяют торговый диапазон — задайте их на уровнях ожидаемых поддержки и сопротивления. Количество уровней определяет число ордеров. Общий капитал делится поровну между всеми уровнями.`,
        `Тип сетки (арифметический vs. геометрический) влияет на расстояние между ордерами. Результат: ожидаемая годовая доходность и максимальная прибыль, затем цена за сетку, прибыль на сетку, инвестиция на сетку, необходимое движение (1 сетка), расчётное число исполнений в день (по введённой исторической волатильности) и общая стоимость комиссий в обе стороны при вашей торговой комиссии, а ниже — первые десять уровней сетки.`
      ],
    },
  },
  'inheritance-tax-calculator': {
    en: {
      quickAnswer: 'Estimate inheritance and estate tax liability on cryptocurrency holdings. In the US, estates above $15M (the 2026 exemption, made permanent by the One Big Beautiful Bill Act) face a 40% federal estate tax: a $20M crypto estate could owe ~$2M in federal taxes alone.',
      how: [
        `The Inheritance Tax Calculator estimates the tax impact of passing cryptocurrency to heirs. Enter the portfolio value, pick one of eight countries (US, UK, Germany, Japan, Australia, Canada, India, Brazil) and the heir's relationship to the decedent; the tool applies that country's exemption for the relationship, taxes the remainder at the country's rate, and shows the step-up in cost basis where one applies.`,
        `Cryptocurrency inherits a "stepped-up" cost basis equal to the fair market value at the date of death. This means unrealized gains accumulated over years are wiped out for tax purposes. The calculator quantifies this tax benefit: if you bought BTC at $5,000 and it's worth $77,000 at death, your heirs' cost basis resets to $77,000, eliminating $72,000 of taxable gains per coin.`
      ],
      inputs: [
        `Portfolio Value (USD) is the crypto you expect to pass on, at date-of-death value. Country selects the decedent's tax residence; Relationship (spouse, child or other) picks the exemption tier, which matters most in Germany (€500K / €400K / €20K) and the UK (spouses fully exempt).`,
        `Cost Basis drives the Unrealized Gain row and, where a basis reset applies (US, Germany), the Step-Up Benefit. Holding Period is context only and does not change the rate. The US exemption is $15M for 2026, made permanent by the One Big Beautiful Bill Act; the UK nil-rate band is £325,000. Thresholds are applied in each country's own currency, so convert first if you are near one.`
      ],
    },
    ru: {
      quickAnswer: 'Оцените налог на наследство криптовалютных активов. В США имущество свыше $15 млн (освобождение 2026, закреплено One Big Beautiful Bill Act) облагается 40% федеральным налогом — криптоимущество на $20 млн может задолжать ~$2 млн только федеральных налогов.',
      how: [
        `Калькулятор налога на наследство оценивает налоговые последствия передачи криптовалюты наследникам. Введите стоимость портфеля, выберите одну из восьми стран (США, Великобритания, Германия, Япония, Австралия, Канада, Индия, Бразилия) и степень родства наследника — инструмент применит освобождение этой страны для данной степени родства, обложит остаток по ставке страны и покажет повышение базы стоимости там, где оно применяется.`,
        `Криптовалюта наследует "повышенную" базу стоимости, равную справедливой рыночной цене на дату смерти. Нереализованная прибыль за годы обнуляется для налоговых целей. Калькулятор количественно оценивает эту выгоду: если BTC куплен за $5 000, а на момент смерти стоит $77 000, база наследников сбрасывается до $77 000.`
      ],
      inputs: [
        `Стоимость портфеля (USD) — криптовалюта, которую вы рассчитываете передать, по стоимости на дату смерти. Страна задаёт налоговое резидентство наследодателя; Родство (супруг, ребёнок или другое) выбирает уровень освобождения — решающий в Германии (€500K / €400K / €20K) и в Великобритании (супруги полностью освобождены).`,
        `Себестоимость определяет строку «Нереализованная прибыль» и — там, где база пересчитывается (США, Германия), — «Выгоду от повышения базы». Срок владения носит справочный характер и не меняет ставку. Освобождение в США на 2026 год — $15 млн, закреплено One Big Beautiful Bill Act; необлагаемая полоса Великобритании — £325 000. Пороги применяются в валюте каждой страны, поэтому рядом с порогом сначала пересчитайте сумму.`
      ],
    },
  },
  'validator-calculator': {
    en: {
      quickAnswer: 'Estimate validator node rewards, costs, and ROI for Ethereum and other PoS networks. Running a solo Ethereum validator with 32 ETH earns ~2.7% APY including MEV (about 0.86 ETH, ~$1,290/year at ~$1,500/ETH, December 2026) minus ~$50–100/month in server costs.',
      how: [
        `The Validator Calculator models the economics of running a proof-of-stake validator node. Pick one of five networks (Ethereum, Solana, Polkadot, Cosmos, Avalanche), enter your stake, the token price, the reward APY and your monthly hardware cost, and the tool computes gross annual rewards, net profit after hosting expenses, ROI on the stake value and a break-even period in months.`,
        `On every network, including Ethereum, rewards come from the single APY you enter (pre-filled with a reference yield for the network), scaled by your uptime and reduced by the commission rate; consensus rewards, MEV tips and the size of the validator set are not modelled separately, so build them into that APY. The tool also shows the network's slashing risk level, a one-year slashing probability and the expected slash loss. Compare running a solo validator versus delegating to a staking pool to see when the infrastructure overhead is justified.`
      ],
      inputs: [
        `Network selection pre-fills the token price, reward APY and hardware cost and sets the stake to that network's minimum (Ethereum: 32 ETH, Avalanche: 2,000 AVAX); the reward formula is the same for every network. Staked amount is the token quantity locked in the validator. Monthly hosting cost covers cloud VPS or dedicated server expenses ($50–200/month typical).`,
        `Uptime (%) scales rewards down in proportion to downtime, and Commission Rate (%) is the share of rewards the operator keeps (set 0% for solo staking); fold any MEV income into the APY and electricity into the monthly hardware cost. The output shows Annual Net Profit with ROI, Gross Rewards, Net Rewards (after commission), Operating Costs (annual), Stake Value, Break-Even in months, the slashing rows and a Self-Stake vs Delegate comparison that assumes a 10% pool fee.`
      ],
    },
    ru: {
      quickAnswer: 'Оцените вознаграждение, затраты и ROI ноды валидатора для Ethereum и других PoS-сетей. Соло-валидатор Ethereum с 32 ETH приносит ~2,7% APY с учётом MEV (около 0,86 ETH, ~$1 290/год при ~$1 500/ETH, декабрь 2026) минус ~$50–100/мес. на серверные расходы.',
      how: [
        `Калькулятор валидатора моделирует экономику запуска PoS-ноды. Выберите одну из пяти сетей (Ethereum, Solana, Polkadot, Cosmos, Avalanche), введите сумму стейка, цену токена, APY вознаграждений и ежемесячную стоимость оборудования — инструмент рассчитает валовое годовое вознаграждение, чистую прибыль после хостинга, ROI от стоимости стейка и срок безубыточности в месяцах.`,
        `Во всех сетях, включая Ethereum, вознаграждение считается из одной APY, которую вы вводите (для каждой сети подставлена справочная доходность), с поправкой на аптайм и за вычетом комиссии; вознаграждения консенсуса, чаевые MEV и число валидаторов отдельно не моделируются, поэтому заложите их в эту APY. Инструмент также показывает уровень риска слэшинга сети, вероятность слэшинга за год и ожидаемый убыток от него. Сравните соло-валидатор с делегированием в стейкинг-пул.`
      ],
      inputs: [
        `Выбор сети подставляет цену токена, APY и стоимость оборудования и выставляет сумму стейка на минимум этой сети (Ethereum: 32 ETH); формула вознаграждения для всех сетей одна. Сумма стейка — количество заблокированных токенов. Ежемесячный хостинг покрывает VPS или выделенный сервер ($50–200/мес.).`,
        `Аптайм (%) уменьшает вознаграждение пропорционально простою, а ставка комиссии (%) — доля, которую забирает оператор (для соло-стейкинга поставьте 0%); доход от MEV заложите в APY, а электричество — в ежемесячную стоимость оборудования. Результат: годовая чистая прибыль с ROI, валовые вознаграждения, чистые вознаграждения после комиссии, годовые операционные расходы, стоимость стейкинга, безубыточность в месяцах, строки по слэшингу и сравнение «Собственный стейкинг vs делегирование» с комиссией пула 10%.`
      ],
    },
  },
  'polymarket-odds-calculator': {
      en: {
        quickAnswer: `Enter a Polymarket YES price (0–1), your bet size, and your own probability estimate to see payout, expected value, and edge. Example: $500 on YES at $0.65 buys 769.23 shares paying $769.23 if it resolves YES, a +$269.23 profit. If you think YES is truly 70%, your EV is +$38.46 (+7.69%), a +5% edge over the market.`,
        how: [
          `This Polymarket Odds Calculator turns a prediction-market share price into the numbers you actually need to bet. Because each winning YES or NO share redeems for exactly $1 in USDC, the YES price doubles as the implied probability — $0.65 means the market prices the event at 65%, and the NO price is simply 1 − YES. From your bet size and the side price it computes shares purchased (bet ÷ price), payout if win, profit if win, and loss if lose, then restates the same price as decimal, American, and fractional odds.`,
          `The edge analysis is where it earns its keep. You supply your own YES probability estimate, and the tool compares it to the market's implied probability to compute expected value = (true prob × profit) − (loss prob × stake), plus your percentage edge and a +EV / Negative-EV rating. It also runs the Kelly criterion, f = (b·p − q) ÷ b, to suggest the bankroll fraction to stake, and an optional hedge calculation that buys the opposite side at a later price to lock profit across both outcomes.`
        ],
        inputs: [
          `Bet Side toggles YES or NO; YES Market Price (USD, 0–1) is the share price you pay; Bet Size (USD) is your stake. Your YES Probability Estimate (%) feeds the EV, edge, and Kelly math, this is your forecast, not the market's. The optional Hedge at Future YES Price field models laying off the bet on the opposite side later: leave it blank to skip hedging entirely. Built for binary Polymarket-style markets where YES and NO shares each settle at $1.`,
          `The YES price must sit strictly between 0 and 1, the bet size must be above zero and probabilities between 0 and 100%, values outside that show an "enter valid inputs" message. The tool models a single binary market and assumes shares redeem at exactly $1; it does not deduct the taker fee Polymarket charges on most market categories when you buy (there is no fee on winnings), gas, or slippage, so treat profit and EV as gross. For sizing discipline check the suggested stake against our <a href="/trade-expectancy-calculator/#kelly-calculator">Kelly criterion calculator</a>, and spot cross-market mispricings with the <a href="/arbitrage-calculator/">arbitrage calculator</a>.`
        ],
      },
      ru: {
        quickAnswer: `Введите цену YES на Polymarket (0–1), размер ставки и свою оценку вероятности, чтобы увидеть выплату, ожидаемую ценность и преимущество. Пример: $500 на YES по $0,65 покупают 769,23 акции, дающие $769,23 при исходе YES, то есть прибыль +$269,23. Если вы считаете, что YES на самом деле 70%, ваш EV равен +$38,46 (+7,69%) — преимущество +5% над рынком.`,
        how: [
          `Этот калькулятор шансов Polymarket превращает цену акции рынка предсказаний в цифры, которые действительно нужны для ставки. Поскольку каждая выигрышная акция YES или NO погашается ровно за $1 в USDC, цена YES одновременно служит подразумеваемой вероятностью: $0,65 означает, что рынок оценивает событие в 65%, а цена NO — это просто 1 − YES. Из размера ставки и цены стороны он вычисляет купленные акции (ставка ÷ цена), выплату при выигрыше, прибыль при выигрыше и убыток при проигрыше, а затем переводит ту же цену в десятичные, американские и дробные коэффициенты.`,
          `Анализ преимущества — главная ценность инструмента. Вы вводите собственную оценку вероятности YES, и он сравнивает её с подразумеваемой вероятностью рынка, чтобы вычислить ожидаемую ценность = (истинная вероятность × прибыль) − (вероятность проигрыша × ставка), плюс ваше преимущество в процентах и рейтинг +EV / отрицательный EV. Он также применяет критерий Келли, f = (b·p − q) ÷ b, чтобы предложить долю банкролла для ставки, и опциональный расчёт хеджа, который покупает противоположную сторону по более поздней цене, фиксируя прибыль при обоих исходах.`
        ],
        inputs: [
          `Сторона ставки переключает YES или NO; Рыночная цена YES (USD, 0–1) — это цена акции, которую вы платите; Размер ставки (USD) — ваш капитал. Ваша оценка вероятности YES (%) питает расчёт EV, преимущества и Келли; это ваш прогноз, а не рыночный. Необязательное поле Хедж по будущей цене YES моделирует закрытие ставки на противоположной стороне позже: оставьте его пустым, чтобы пропустить хедж. Создан для бинарных рынков в стиле Polymarket, где акции YES и NO погашаются по $1.`,
          `Цена YES должна быть строго между 0 и 1, размер ставки — больше нуля, а вероятности — между 0 и 100%; значения вне этого диапазона показывают сообщение «введите корректные данные». Инструмент моделирует один бинарный рынок и предполагает погашение акций ровно по $1; он не вычитает тейкерскую комиссию, которую Polymarket берёт при покупке в большинстве категорий (с выигрыша комиссии нет), газ или проскальзывание, поэтому считайте прибыль и EV валовыми. Для дисциплины размера сверьте предложенную ставку с нашим <a href="/trade-expectancy-calculator/#kelly-calculator">калькулятором критерия Келли</a>, а расхождения цен между рынками ловите <a href="/arbitrage-calculator/">калькулятором арбитража</a>.`
        ],
      },
  },
  'lightning-network-fee-calculator': {
      en: {
        quickAnswer: `Enter the payment size in sats, a channel's base fee, ppm rate, and the number of hops to size a Lightning routing fee. Example: a 100,000-sat payment over 3 hops at 1 sat base + 100 ppm costs 11 sat per hop = 33 sat total (~$0.02 at $50,000/BTC), just 0.033% of the payment and ~94.1% cheaper than a typical 560-sat on-chain fee (4 sat/vB, the top of the 1–4 sat/vB range that was ordinary in December 2026).`,
        how: [
          `This Lightning Network Fee Calculator estimates what a Bitcoin payment costs to route across the Lightning Network instead of settling on-chain. Each forwarding node charges a fixed base fee plus a proportional rate, so the per-hop cost is base_fee + (amount times ppm divided by 1,000,000). It converts the base fee you enter in millisatoshis to sats (msat / 1000), adds the proportional part, then multiplies the per-hop fee by your number of hops to get the total routing fee in sats and in USD.`,
          `Alongside the total it shows the fee per hop, the fee as a percentage of the payment, and a rating from Negligible to High fee %. It then benchmarks against a typical on-chain transaction (assumed 560 sats: 4 sats/vB on a 140-vB spend, the top of the 1–4 sats/vB range that was ordinary in December 2026; when the mempool fills, rates can jump to 50 sats/vB or more, about 7,000 sats or $3.50 at $50,000/BTC) and reports your percentage savings versus settling on layer 1. For converting any sat figure to dollars or another currency, pair it with our <a href="/converter/">crypto converter</a>.`
        ],
        inputs: [
          `Payment Amount (sats) is the value you are sending; Base Fee is entered in millisatoshis (1,000 msat = 1 sat) and represents the flat charge per channel; PPM Rate is the proportional fee in parts per million, so 100 ppm equals 0.01% of the amount; Number of Hops is how many forwarding nodes sit along the route; and BTC Price (USD) converts the sat fee into dollars. Quick-scenario presets cover Strike, Wallet of Satoshi, Phoenix, and a tiny tip.`,
          `The model assumes every hop charges the same base fee and ppm you entered, which is a simplification, real routes blend different node policies, and pathfinding may pick cheaper or more expensive channels. The on-chain comparison uses a fixed 560-sat estimate, so actual mempool fees vary with congestion. Self-hosted nodes can route at near-zero cost, while custodial wallets often add a 0.1–1% spread on top of the raw routing fee, which this tool does not include.`
        ],
      },
      ru: {
        quickAnswer: `Введите сумму платежа в сатоши, базовую комиссию канала, ставку ppm и число хопов, чтобы оценить комиссию маршрутизации в Lightning. Пример: платёж 100 000 сат через 3 хопа при базе 1 сат + 100 ppm стоит 11 сат за хоп = 33 сат всего (~$0,02 при $50 000/BTC), всего 0,033% от платежа и на ~94,1% дешевле типичной ончейн-комиссии в 560 сат (4 сат/vB — верх обычного для декабря 2026 года диапазона 1–4 сат/vB).`,
        how: [
          `Этот калькулятор оценивает, во сколько обойдётся маршрутизация платежа Bitcoin через Lightning Network вместо расчёта в ончейне. Каждый пересылающий узел берёт фиксированную базовую комиссию плюс пропорциональную ставку, поэтому стоимость за хоп равна базовая_комиссия + (сумма умножить на ppm разделить на 1 000 000). Он переводит введённую вами базовую комиссию из миллисатоши в сат (msat / 1000), прибавляет пропорциональную часть и умножает комиссию за хоп на число хопов, давая полную комиссию маршрутизации в сат и в USD.`,
          `Рядом с итогом он показывает комиссию за хоп, комиссию как процент от платежа и оценку от Незначительной до Высокий процент комиссии. Затем он сравнивает с типичной ончейн-транзакцией (принято 560 сат: 4 сат/vB при расходе 140 vB — верх обычного для декабря 2026 года диапазона 1–4 сат/vB; когда mempool переполняется, ставка может подскочить до 50 сат/vB и выше — около 7 000 сат, или $3,50 при $50 000/BTC) и сообщает вашу процентную экономию по сравнению с расчётом на уровне 1. Чтобы перевести любую сумму в сат в доллары или другую валюту, используйте вместе с нашим <a href="/converter/">крипто-конвертером</a>.`
        ],
        inputs: [
          `Сумма платежа (сат) — это переводимое значение; Базовая комиссия вводится в миллисатоши (1 000 msat = 1 сат) и означает фиксированную плату за канал; Ставка PPM — пропорциональная комиссия в частях на миллион, так что 100 ppm равны 0,01% суммы; Число хопов — сколько пересылающих узлов на маршруте; а Цена BTC (USD) переводит комиссию в сат в доллары. Быстрые сценарии охватывают Strike, Wallet of Satoshi, Phoenix и крошечные чаевые.`,
          `Модель предполагает, что каждый хоп берёт ту же базовую комиссию и ppm, что вы ввели, — это упрощение, ведь реальные маршруты смешивают политики разных узлов, а поиск пути может выбрать более дешёвые или дорогие каналы. Ончейн-сравнение использует фиксированную оценку в 560 сат, поэтому реальные комиссии mempool меняются с загруженностью. Собственные узлы могут маршрутизировать почти бесплатно, тогда как кастодиальные кошельки часто добавляют спред 0,1–1% сверх чистой комиссии маршрутизации, который этот инструмент не учитывает.`
        ],
      },
  },
  'looping-yield-calculator': {
      en: {
        quickAnswer: `Enter a deposit, supply APY, borrow APR, target LTV, liquidation LTV and a loop count to see amplified DeFi yield. Example: $10,000 at 6% supply, 4% borrow, 60% LTV over 3 loops builds 2.18× leverage ($21,760 collateral, $11,760 borrowed), lifting net APR from 6% to about +8.35%, with liquidation only if collateral drops ~36%.`,
        how: [
          `This Looping / Recursive Lending Calculator models the DeFi strategy of depositing collateral, borrowing against it at a target LTV, re-depositing the borrowed funds, and repeating to amplify yield. From your initial deposit and the LTV per loop it sums a geometric series, total collateral = deposit × (1 − LTV^(loops+1)) / (1 − LTV), to derive effective leverage, total collateral, total borrowed, and net equity. Theoretical max leverage at any LTV is 1 / (1 − LTV), so 80% LTV caps near 5×.`,
          `The headline figure is net APR: gross supply yield (total collateral × supply APY) minus borrow cost (total borrowed × borrow APR), divided by your deposit. It also shows the yield multiplier versus a plain unleveraged supply, one-time gas across all loops (gas per loop times the number of loops), and a full liquidation panel, current LTV, health factor (liquidation LTV ÷ current LTV) and the collateral drop that triggers liquidation. Compare a single-position alternative with our <a href="/leverage-calculator/">leverage calculator</a>.`
        ],
        inputs: [
          `Initial deposit (USD) seeds the loop; supply APY is what your collateral earns and borrow APR is what the debt costs, the spread between them is what makes looping profitable or a negative carry. Target LTV per loop sets how much you borrow each round (preset chips 30–80%), liquidation LTV is the protocol's danger threshold, and number of loops (0–20) controls how many times you recurse. Gas cost per loop is the full one-time transaction cost of one loop (borrow plus re-deposit) and is multiplied by the number of loops.`,
          `The calculator assumes a constant LTV and flat rates across every loop, so it is a steady-state estimate, not a live position tracker. Liquidation LTV must exceed target LTV or no result is returned, and target LTV must sit between 0 and 95%. It does not model rate changes, oracle lag, or asset depeg, so use it for stable→stable or tightly correlated pairs and verify with our <a href="/liquidation-calculator/">liquidation calculator</a> before deploying capital.`
        ],
      },
      ru: {
        quickAnswer: `Введите депозит, APY поставки, APR займа, целевой LTV, LTV ликвидации и число циклов, чтобы увидеть усиленную доходность DeFi. Пример: $10 000 при 6% поставки, 4% займа, 60% LTV за 3 цикла создают плечо 2,18× ($21 760 залога, $11 760 займа), поднимая чистый APR с 6% до примерно +8,35% — ликвидация лишь при падении залога на ~36%.`,
        how: [
          `Этот калькулятор моделирует DeFi-стратегию: внести залог, занять под него на целевом LTV, повторно внести заёмные средства и повторять для усиления доходности. Из вашего начального депозита и LTV за цикл он суммирует геометрическую прогрессию — общий залог = депозит × (1 − LTV^(циклы+1)) / (1 − LTV) — и выводит эффективное плечо, общий залог, общий заём и чистый капитал. Теоретическое максимальное плечо при любом LTV равно 1 / (1 − LTV), поэтому 80% LTV ограничено почти 5×.`,
          `Главная цифра — чистый APR: валовая доходность поставки (общий залог × APY поставки) минус стоимость займа (общий заём × APR займа), делённая на ваш депозит. Он также показывает множитель доходности против простой поставки без плеча, разовый газ по всем циклам (стоимость газа за цикл, умноженная на число циклов) и полную панель ликвидации — текущий LTV, фактор здоровья (LTV ликвидации ÷ текущий LTV) и падение залога, запускающее ликвидацию. Сравните одиночную позицию с нашим <a href="/leverage-calculator/">калькулятором плеча</a>.`
        ],
        inputs: [
          `Начальный депозит (USD) запускает цикл; APY поставки — это то, что зарабатывает ваш залог, а APR займа — стоимость долга; спред между ними делает looping прибыльным или отрицательным carry. Целевой LTV за цикл задаёт, сколько вы занимаете в каждом раунде (кнопки 30–80%), LTV ликвидации — это порог опасности протокола, а число циклов (0–20) управляет тем, сколько раз вы рекурсируете. Стоимость газа за цикл — это полный разовый расход на транзакции одного цикла (заём плюс повторный депозит), который умножается на число циклов.`,
          `Калькулятор предполагает постоянный LTV и фиксированные ставки в каждом цикле, поэтому это оценка устойчивого состояния, а не трекер живой позиции. LTV ликвидации должен превышать целевой LTV, иначе результат не возвращается, а целевой LTV должен быть от 0 до 95%. Он не моделирует изменения ставок, задержку оракула или депег актива, поэтому используйте его для пар стейбл→стейбл или сильно коррелированных и проверяйте нашим <a href="/liquidation-calculator/">калькулятором ликвидации</a> перед вводом капитала.`
        ],
      },
  },
};