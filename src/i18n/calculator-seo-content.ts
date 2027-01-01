import type { Lang } from './utils';
import type { SeoBodyContent } from './seo-body-text';

type CalcOverride = Pick<SeoBodyContent, 'how' | 'inputs'> & { quickAnswer?: string };
type CalcContent = Partial<Record<Lang, CalcOverride>>;

export const calculatorSeoContent: Partial<Record<string, CalcContent>> = {
  'converter': {
    ru: {
      quickAnswer: 'Введите любое количество криптовалюты для мгновенной конвертации между монетами и фиатными валютами по ценам CoinGecko в реальном времени. Например, 1 BTC ≈ {{btc|rusd}} USD ({{asof_ru}}).',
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
    ru: {
      quickAnswer: 'Введите хешрейт, энергопотребление и стоимость электричества для оценки суточного дохода от майнинга Bitcoin. При 140 TH/s (Antminer S19 XP, 3010 Вт) и $0,06/кВт·ч выручка — около {{140e12/(btcDifficultyT*1e12*4294967296)*86400*3.125*btc|rusd:2}} в день, заметно меньше примерно $4,33 в день за электричество (убыток около {{3010/1000*24*0.06-140e12/(btcDifficultyT*1e12*4294967296)*86400*3.125*btc|rusd:2}} в день; сложность и цена {{asof_ru_gen}}, BTC ~{{btc|rusd}}).',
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
    ru: {
      quickAnswer: 'Усреднение долларовой стоимости распределяет криптоинвестиции равными частями через регулярные промежутки. Так вы не вложите все деньги на пике, но на растущем рынке заплатите больше: с 2013 года разовая покупка биткоина обыграла покупки частями за 12 месяцев в 65% случаев.',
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
    ru: {
      quickAnswer: 'В России с прибыли от криптовалюты платят 13%, а с части свыше 2,4 млн ₽ за год — 15%. В Казахстане ставки 10% и 15%, в США 10–37% при продаже в течение года и 0–20% позже. Выберите страну, введите цены покупки и продажи, и калькулятор посчитает налог.',
      how: [
      `Калькулятор налогов на криптовалюту оценивает налог с одной продажи криптовалюты по правилам 19 стран. Выберите страну, налоговую категорию и срок владения, затем введите цену покупки и цену продажи за монету и количество — калькулятор покажет прирост или убыток капитала, расчётный налог с учётом необлагаемых лимитов страны, применимую и эффективную ставки и доход после налогов. Для США, Канады, Казахстана и Нидерландов можно выбрать 2026 или 2027 год: в остальных странах цифры на эти годы совпадают или ещё не утверждены.`,
      `Используйте для подготовки к налоговому сезону: введите по очереди свои крупные продажи и посмотрите, какая из них создаёт наибольшую налоговую нагрузку. Если у выбранной категории краткосрочная и долгосрочная ставки различаются, блок «Краткосрочный vs Долгосрочный» покажет, сколько можно сэкономить, удерживая монеты дольше.`
      ],
      inputs: [
      `Для расчёта нужны только цена покупки за монету, цена продажи за монету и количество — в валюте выбранной страны. Полей для налоговых ставок и дат нет: ставка берётся из выбранной страны и налоговой категории, а срок владения вы указываете сами — переключатель выбирает краткосрочную или долгосрочную ставку этой категории.`,
      `Отдельного поля для комиссий нет, поэтому для точности прибавьте комиссию за покупку к цене покупки, а комиссию за продажу вычтите из цены продажи — они уменьшают налогооблагаемую прибыль. Если монеты куплены в несколько заходов, добавьте покупки по отдельности и укажите, сколько продали: калькулятор сравнит налог по FIFO, LIFO, HIFO и средней стоимости. С одной покупкой метод ничего не меняет, поэтому выбор появляется только со второй. Какой метод разрешён, зависит от страны: в Великобритании и Канаде — средняя стоимость, в Испании — FIFO.`
      ],
    },
  },
  'what-if': {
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
    ru: {
      quickAnswer: 'Размер позиции = (Баланс × % риска) / (Вход − Стоп-лосс). Рискуя 2% от счёта $10 000 при стопе в $500, размер позиции составит 0,4 BTC ($200 ÷ $500), то есть {{10000*0.02/500*btc|rusd}} при входе по {{btc|rusd}} — это сохраняет вас в игре надолго.',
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
    ru: {
      quickAnswer: 'Цена ликвидации = Цена входа × (1 − 1/Плечо) для лонга или Цена входа × (1 + 1/Плечо) для шорта. При 10x плече на лонг BTC по {{btc|rusd}} ликвидация наступает при ~{{btc*(1-1/10)|rusd}}.',
      how: [
      `Калькулятор ликвидации показывает точную цену, при которой биржа принудительно закроет вашу позицию с плечом. Введите цену входа, кратность плеча и направление позиции (лонг или шорт).`,
      `Используйте перед открытием любой позиции с плечом для установки стоп-лоссов выше уровня ликвидации. Если цена ликвидации слишком близка к текущей рыночной цене — снизьте плечо или увеличьте маржу.`
      ],
      inputs: [
      `Цена входа — это цена открытия позиции. Кратность плеча определяет степень усиления вашей экспозиции. При кросс-марже цена ликвидации рассчитывается от всего баланса счёта, при изолированной марже — только от маржи, выделенной на эту позицию.`,
      "Поддерживающая маржа зависит от биржи, монеты и размера позиции. Калькулятор берёт ставки контракта BTC, прочитанные у бирж 28 декабря 2026: при позиции $10 000 это 0,40% на Binance и OKX и 0,33% на Bybit, при $2 млн — 0,57%, 0,50% и 0,47%. У большинства других монет ставка выше."
      ],
    },
  },
  'funding-rate-calculator': {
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
      quickAnswer: 'Estimate your staking rewards based on APY, duration, and validator fees. In December 2026 ETH staking yields about 2.8% APY (about 2.3% through Lido after its fee), SOL about 5% and ATOM about 14–15%. At these rates compounding adds little: 2.8% APR compounded daily is 2.84% APY.',
      how: [
      "The Staking Rewards Calculator shows how much your staked coins will earn over time. Enter the amount, the yearly reward rate of your validator or pool, the commission and the number of days to see the projected rewards in coins and in dollars.",
      `Use it to compare different staking options: enter the same amount with different APY rates from various validators or platforms to find the most rewarding option. Run scenarios with a higher APY that compounds daily versus a simpler annual reward structure to understand how compounding frequency affects your final return.`
      ],
      inputs: [
        "Staking Amount is entered in US dollars, not tokens; pick a coin from Quick Select or the search and its live price fills the Token Price field, so the amount and the rewards are also shown in tokens. The rate is an APR, a yearly rate without compounding, which is what networks and most validators quote. If your platform shows an APY, convert it first with the <a href=\"/apy-apr-calculator/\">APY/APR calculator</a>, otherwise compounding is counted twice. Staking Period is entered in days, with quick buttons from 30 days to 3 years.",
        "There is no end-of-period price field: rewards are projected in US dollars at today's value, and the Token Price only converts them into a token count. Validator Commission is taken from the rate to give the Rate After Commission; with auto-compounding on, the APY line shows what that rate becomes when rewards are re-staked every day. What the commission costs you appears as Fees Paid to Validator.",
      ],
    },
    ru: {
      quickAnswer: 'Рассчитайте награды за стейкинг по APY, сроку и комиссии валидатора. В декабре 2026 ETH даёт около 2,8% APY (около 2,3% через Lido после комиссии), SOL — около 5%, ATOM — около 14–15%. При таких ставках реинвестирование добавляет немного: 2,8% APR с ежедневной капитализацией — это 2,84% APY.',
      how: [
      "Калькулятор показывает, сколько принесут ваши застейканные монеты за выбранный срок. Введите сумму, годовую ставку валидатора или пула, комиссию и число дней — награды будут показаны в монетах и в долларах.",
      `Используйте для сравнения различных вариантов стейкинга: введите одинаковую сумму с разными APY от различных валидаторов, чтобы найти наиболее выгодный вариант.`
      ],
      inputs: [
      "Сумма стейкинга вводится в долларах, а не в токенах; если выбрать монету в «Быстром выборе» или через поиск, её текущая цена подставится в поле «Цена токена», и сумма с наградами будут показаны ещё и в токенах. Ставка — это APR, годовая ставка без реинвестирования: именно её указывают сети и большинство валидаторов. Если платформа показывает APY, сначала переведите его через <a href=\"/apy-apr-calculator/\">калькулятор APY и APR</a>, иначе реинвестирование будет учтено дважды.",
      `Поля «цена на конец периода» нет: награды прогнозируются в долларах по сегодняшней стоимости, а «Цена токена» лишь пересчитывает их в токены, так что рост или падение цены не моделируется.`
      ],
    },
  },
  'break-even-calculator': {
    ru: {
      quickAnswer: 'Цена безубыточности = Цена покупки × (1 + % общей комиссии). Купив BTC по {{btc|rusd}} при комиссии 0,2%, для выхода в ноль цена должна достичь {{btc*(1+0.2/100)|rusd}}.',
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
    ru: {
      quickAnswer: 'Мгновенная конвертация между Bitcoin и сатоши. 1 BTC = 100 000 000 сатоши. При цене {{btc|rusd}}/BTC ({{asof_ru}}) один сатоши равен {{1/1e8*btc|rusd:4}} — удобно для микроплатежей и Lightning Network.',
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
      quickAnswer: 'Convert between ETH, Gwei, and Wei instantly. 1 ETH = 1,000,000,000 Gwei = 10^18 Wei. At 0.15 Gwei, a typical gas price in December 2026, and {{eth|usd}}/ETH, a standard 21,000-gas transfer costs about {{21000*0.15/1e9*eth|usd:3}}; during a 100-Gwei spike in a sell-off it costs about {{21000*100/1e9*eth|usd:2}}.',
      how: [
      `The Gwei Converter translates Ethereum gas price units between wei, gwei, and ETH, shows the amount's current USD value, and adds a reference table of what typical transactions cost at 0.05 to 100 gwei. Understanding gwei is essential for Ethereum users, when you set a gas price of 20 gwei, you're specifying 20 × 10⁻⁹ ETH per unit of gas consumed.`,
      `Use it when MetaMask or your wallet shows a gas price in gwei and you want to understand the actual dollar cost. For EIP-1559 transactions, add your priority fee (tip) to the base fee yourself and enter the total as one gwei amount. The calculator also shows the total transaction cost for standard ETH transfers (21,000 gas) and ERC-20 token transfers (≈65,000 gas).`
      ],
      inputs: [
      `Enter a gas price in gwei to see the wei and ETH equivalents (plus Kwei, Mwei, Microether and Milliether) and the amount's USD value; the Gas Cost Reference table shows what a 21,000-gas ETH transfer and six other operations cost at 0.05, 0.15, 1, 10, 50 and 100 gwei (0.05–0.15 is an ordinary day in December 2026; 10–100 is a sell-off spike). Alternatively, enter an ETH amount and get the gwei conversion. The current ETH price is loaded automatically and used for all USD calculations.`,
      `The converter has no gas limit field: total fee = gas price × gas limit (units of computation), so multiply the two yourself or use the Gas Cost Reference table, which applies a typical limit to each operation. A standard ETH transfer uses exactly 21,000 gas. A Uniswap swap typically uses 100,000–200,000 gas depending on complexity.`
      ],
    },
    ru: {
      quickAnswer: 'Мгновенная конвертация между ETH, Gwei и Wei. 1 ETH = 1 000 000 000 Gwei = 10^18 Wei. При цене газа 0,15 Gwei (типичный уровень в декабре 2026 года) и {{eth|rusd}}/ETH стандартный перевод (21 000 газа) стоит около {{21000*0.15/1e9*eth|rusd:3}}; при всплеске до 100 Gwei во время распродажи — около {{21000*100/1e9*eth|rusd:2}}.',
      how: [
      `Конвертер Gwei переводит единицы цены газа Ethereum между wei, gwei и ETH, показывает текущую стоимость суммы в USD и приводит справочную таблицу стоимости типичных транзакций при цене газа от 0,05 до 100 gwei.`,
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
      quickAnswer: 'Ethereum gas fee = Gas Price (Gwei) × Gas Limit × ETH Price. A standard ETH transfer (21,000 gas) at 0.15 Gwei and ETH at {{eth|usd}} costs about {{21000*0.15/1e9*eth|usd:3}}. At the ~0.05–0.2 Gwei base fee of an ordinary day in December 2026 a DeFi swap costs only a few cents; it takes a spike to 10–20 Gwei to push a complex swap to {{150000*10/1e9*eth|usd}}–{{300000*20/1e9*eth|num}}, and during sell-offs the base fee has briefly jumped to tens or hundreds of Gwei (367 Gwei on 5 December 2026).',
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
      quickAnswer: 'Комиссия газа Ethereum = Цена газа (Gwei) × Лимит газа × Цена ETH. Стандартный перевод ETH (21 000 газа) при 0,15 Gwei и ETH {{eth|rusd}} стоит около {{21000*0.15/1e9*eth|rusd:3}}. При базовой плате ~0,05–0,2 Gwei, как в обычный день декабря 2026, DeFi-своп стоит считанные центы; чтобы сложный своп обошёлся в {{150000*10/1e9*eth|rusd}}–{{300000*20/1e9*eth|rnum}}, нужен всплеск до 10–20 Gwei, а при резких распродажах базовая плата на час-два подскакивала до десятков и сотен Gwei (367 Gwei 5 декабря 2026).',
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
    ru: {
      quickAnswer: 'Прибыль NFT = цена продажи − цена покупки − газ − комиссия маркетплейса − роялти. Продажа за 2 ETH того, что куплено за 1,2 ETH, при комиссии OpenSea 1% и без роялти приносит 0,78 ETH.',
      how: [
      `Калькулятор прибыли NFT вычисляет чистый доход или убыток от покупки и продажи NFT с учётом комиссий маркетплейса, стоимости газа и роялти.`,
      `Используйте перед выставлением NFT, чтобы определить минимальную цену продажи для выхода в ноль или достижения целевой прибыли.`
      ],
      inputs: [
      `Цена покупки — сумма, уплаченная за NFT в ETH, без газа: газ за покупку и за продажу вводится в долларах в два отдельных поля «Стоимость газа». Комиссия маркетплейса на Ethereum: 1% на OpenSea, 2% на Rarible (декабрь 2026 года). Роялти — установлено создателем коллекции.`,
      `Стоимость газа при продаже зависит от сети. Для коллекций, торгующихся на нескольких маркетплейсах, сравните структуру комиссий, вводя разные процентные значения.`
      ],
    },
  },
  'gpu-mining-calculator': {
    en: {
      quickAnswer: 'GPU mining profit = coin reward per day × price − electricity − pool fee. At December 2026 network conditions an RTX 4090 grosses about $0.28/day on Ergo, $0.19 on Ravencoin, about $0.04/day on Ethereum Classic and under a cent on Kaspa, while its power costs $0.84–1.08/day at $0.10/kWh, so every coin runs at a loss; break-even needs electricity below about $0.025/kWh.',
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
      quickAnswer: 'Прибыль GPU-майнинга = доход в монетах за день × цена − электричество − комиссия пула. При состоянии сетей на декабрь 2026 года RTX 4090 приносит около $0,28/день брутто на Ergo, $0,19 на Ravencoin, около $0,04/день на Ethereum Classic и меньше цента на Kaspa, а электричество при $0,10/кВт·ч стоит $0,84–1,08/день, так что в минусе любая монета; безубыточность — только при тарифе ниже примерно $0,025/кВт·ч.',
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
    ru: {
      quickAnswer: 'Сравните торговые комиссии на ведущих биржах для вашего объёма сделки. Разница в 0,1% при сделке на $100 000 экономит $100. Binance берёт 0,1% базовых; Coinbase Advanced — 0,5–0,9% по начальному тарифу в США, а в простом интерфейсе покупки ещё дороже.',
      how: [
      `Калькулятор комиссий биржи сравнивает стоимость торговых комиссий на нескольких криптовалютных биржах для заданного объёма сделки.`,
      `Используйте при выборе биржи для крупной сделки: разница в 0,1% комиссии при сделке на $100 000 — это $100 прямых затрат.`
      ],
      inputs: [
      `Объём сделки — общая стоимость ордера в USD. Выберите комиссии мейкера для лимитных ордеров, добавляющих ликвидность, и комиссии тейкера для рыночных ордеров.`,
      "Комиссия зависит от оборота за 30 дней: калькулятор берёт опубликованные ставки Kraken, Bybit и HTX, а остальные биржи показывает по начальному тарифу. Отдельный столбец показывает скидку при оплате токеном биржи, например BNB: 25% на споте Binance."
      ],
    },
  },
  'vesting-calculator': {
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
    ru: {
      quickAnswer: 'Требуемая маржа = Размер позиции / Плечо. Открытие позиции BTC на $50 000 с плечом 10x требует $5 000 маржи. Капитал / Позиция минус ставка поддерживающей маржи показывает, сколько цена может пройти до маржин-колла: 10% − 0,5% = 9,5%.',
      how: [
      `Калькулятор маржи рассчитывает требуемую начальную маржу, свободную маржу, уровень маржи и цену маржин-колла для любой позиции с кредитным плечом.`,
      `Используйте для планирования позиций, которые задействуют определённую долю маржи счёта — без избыточного использования.`
      ],
      inputs: [
      `Баланс счёта — суммарный капитал маржинального счёта. Размер позиции — номинальная стоимость сделки. Начальная маржа = размер позиции / плечо.`,
      `Уровень маржи 100% означает только то, что в позиции занят весь баланс: так бывает у любой новой изолированной позиции. Маржин-колл наступает позже, когда от маржи остаётся поддерживающая. При плече 10× и ставке 0,5% это падение на 9,5%, а каждый 1% против вас съедает 10% маржи.`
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
    ru: {
      quickAnswer: 'Установите уровни тейк-профита и стоп-лосса на основе допустимого риска. Для лонга BTC по {{btc|rusd}} с R:R 2:1 стоп-лосс {{btc*(1-0.04)|rusd}} означает, что тейк-профит должен быть на {{btc+2*(btc-btc*(1-0.04))|rusd}}.',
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
      quickAnswer: 'Compare ASIC profitability across models and algorithms. With BTC at {{btc|usd}} and difficulty at {{btcDifficultyT|num}}T ({{asof}}), the Antminer S21 Pro (234 TH/s, 3,510W) grosses about {{234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc|usd}}/day; after power and a 1% pool fee that is about {{234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.06|susd:2}}/day at $0.06/kWh and {{234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.04|susd:2}}/day at $0.04/kWh. ROI depends on BTC price and difficulty.',
      how: [
      `The ASIC Mining Calculator estimates profitability for Bitcoin and other ASIC-mineable coins based on your hardware's rated hashrate and power consumption. Enter the ASIC model's hashrate (TH/s for SHA-256), power draw in watts, electricity rate, pool fee, and the current hardware acquisition cost to get daily profit and break-even timeline.`,
      `Use it before purchasing ASIC hardware to see how long a machine takes to pay for itself at today's coin price and network difficulty, which the calculator loads from a live network feed. With BTC at {{btc|usd}} ({{asof}}), a $4,500 S21 Pro nets about {{234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.06|susd:2}}/day at $0.06/kWh; at $0.04/kWh it nets {{234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.04|susd:2}}/day and needs about {{4500/(234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.04)|num!}} days, roughly {{4500/(234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.04)/365|num!:1}} years, to pay for itself. There is no coin-price field, but revenue scales in direct proportion to hashrate while electricity depends only on the power figure, so entering half your hashrate with the same power shows the result at half the coin price. Always check the manufacturer's hashrate versus independently benchmarked community results, which often run 5–10% lower.`
      ],
      inputs: [
      `Hashrate for SHA-256 ASIC miners is measured in TH/s (terahashes per second). Modern top-tier miners range from 100 to 300+ TH/s. Power consumption is the rated TDP from the manufacturer's spec sheet, add 10% for PSU inefficiency. Pool fee is typically 1–2% for major Bitcoin pools (Foundry, Antpool, F2Pool).`,
      `Hardware cost is used to calculate the payback period and ROI. Enter the current used market price for a realistic payback estimate, since new ASIC prices vary significantly during bull and bear markets. The calculator does not model the next halving: network difficulty, block reward and coin price come from the live feed (or a dated snapshot if the feed is down) rather than from your inputs, and the break-even figure assumes they stay at today's level. For Bitcoin, the <a href="/halving-calculator/">halving calculator</a> shows your current and post-halving daily profit side by side. The ASIC Comparison table ranks all 11 preset models by daily profit at your electricity rate.`
      ],
    },
    ru: {
      quickAnswer: 'Сравните прибыльность ASIC по моделям и алгоритмам. При BTC {{btc|rusd}} и сложности {{btcDifficultyT|rnum}}T ({{asof_ru}}) Antminer S21 Pro (234 TH/s, 3 510 Вт) приносит около {{234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc|rusd}}/день брутто; после электричества и 1% пула это около {{234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.06|rsusd:2}}/день при $0,06/кВт·ч и {{234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.04|rsusd:2}}/день при $0,04/кВт·ч. ROI зависит от цены BTC и сложности.',
      how: [
      `Калькулятор майнинга ASIC оценивает прибыльность для Bitcoin и других монет на ASIC на основе хешрейта и энергопотребления вашего оборудования.`,
      `Используйте перед покупкой ASIC, чтобы увидеть, за сколько времени машина окупится при текущей цене монеты и сложности сети — калькулятор берёт их из живого потока сетевых данных. При BTC {{btc|rusd}} ({{asof_ru}}) S21 Pro за $4 500 приносит около {{234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.06|rsusd:2}}/день при $0,06/кВт·ч; при $0,04/кВт·ч — {{234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.04|rsusd:2}}/день, и окупается он примерно за {{4500/(234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.04)/365|rnum!:1}} года (около {{4500/(234e12*86400*3.125/(btcDifficultyT*1e12*4294967296)*btc*0.99-3.51*24*0.04)|rnum!}} дн.). Поля для цены монеты нет, но доход пропорционален хешрейту, а электричество зависит только от мощности: введите половину своего хешрейта при той же мощности — и увидите результат при вдвое меньшей цене.`
      ],
      inputs: [
      `Хешрейт ASIC для SHA-256 измеряется в TH/s. Мощность потребления — номинальный TDP из спецификации производителя плюс 10% на КПД блока питания.`,
      `Стоимость оборудования используется для расчёта срока окупаемости. Следующий халвинг калькулятор не моделирует: сложность сети, награда за блок и цена монеты берутся из живого потока данных (или из датированного снимка, если поток недоступен), а не из ваших вводных, и срок окупаемости считается так, будто они останутся на сегодняшнем уровне. Для Bitcoin <a href="/halving-calculator/">калькулятор халвинга</a> показывает текущую и послехалвинговую дневную прибыль рядом. Таблица «Сравнение ASIC» ранжирует все 11 предустановленных моделей по дневной прибыли при вашем тарифе на электричество.`
      ],
    },
  },
  'leverage-calculator': {
    ru: { quickAnswer: 'P&amp;L с плечом = Изменение цены % × Плечо × Залог. Рост цены на 5% при плече 10x даёт 50% доход на залог — но падение на 10% запускает ликвидацию.', how: [`Калькулятор кредитного плеча показывает увеличенную прибыль, убыток и расстояние до ликвидации для маржинальной криптосделки. Введите полный размер позиции в USD, плечо (в пресетах от 1x до 125x), цену входа, направление и изменение цены в процентах, чтобы увидеть усиленный результат рядом с тем же движением без плеча.`, `Используйте перед открытием любой позиции с плечом на Binance, Bybit или dYdX. Лонг 10x при движении на 5% против вас теряет 50% залога, а 10% запускает ликвидацию.`], inputs: [`Размер позиции — полная долларовая стоимость сделки, а не ваш депозит; калькулятор делит его на плечо и получает начальную маржу (залог), которая и есть ваш максимально возможный убыток. Мультипликатор определяет, насколько больше ваша эффективная позиция по сравнению с залогом.`, `Расстояние до ликвидации показывает, на сколько процентов цена может пойти против вас, прежде чем маржа закончится (100%, делённые на плечо); цену ликвидации инструмент не показывает. Ставка поддерживающей маржи варьируется — обычно 0,4–1% на крупных площадках. Поддерживающую маржу и комиссии калькулятор не учитывает, поэтому реальная биржа ликвидирует позицию чуть раньше.`] },
  },
  'yield-farming-calculator': {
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
      quickAnswer: 'Interest = loan × annual rate × months ÷ 12. Borrowing $20,000 for a year costs $900 at 4.5%, about what USDC cost on Aave in December 2026, and $2,198 at 10.99%, the rate of the lender Ledn.',
      how: [
      `The Crypto Loan Calculator computes the interest cost, liquidation price, and LTV (loan-to-value) dynamics for a cryptocurrency-backed loan. Enter your collateral value in USD, the loan-to-value ratio you want, the annual interest rate, the loan term and your platform's margin-call and liquidation LTVs to see the loan amount, monthly and total interest, total repayment, and the collateral value at which a margin call or liquidation would trigger.`,
      `Use it before you borrow on Aave, Binance, Ledn or a similar platform. The liquidation figure matters most: it shows how far your collateral can fall before the lender sells it to cover the loan.`
      ],
      inputs: [
      `Collateral Value (USD) is the dollar value of the crypto you're pledging as security (e.g., 1 BTC at today's price); you type it in, as no price is fetched. Loan-to-Value sets how much you borrow: the loan amount is the collateral value times the LTV, so 50% on $10,000 gives a $5,000 loan. LTV ratio (loan amount / collateral value) typically must stay below 50–80% depending on the platform, the calculator shows your current LTV and the critical liquidation LTV threshold.`,
      `The annual rate differs a lot between lenders. On 29 December 2026 USDC cost 4.5% on Aave, Binance asked 3.9% for USDT, and Ledn 10.99% for loans under $250,000. The platform buttons fill in these rates together with the LTV at which each lender warns you and the LTV at which it sells the collateral. Aave sends no warning, so its first threshold here is only a suggestion for your own alert.`
      ],
    },
    ru: {
      quickAnswer: 'Проценты = заём × годовая ставка × месяцы ÷ 12. Заём $20 000 на год стоит $900 при 4,5% — примерно столько стоил USDC на Aave в декабре 2026 года — и $2 198 при 10,99%, ставке кредитора Ledn.',
      how: [
      `Калькулятор криптозайма рассчитывает стоимость процентов, цену ликвидации и динамику LTV для займа под залог криптовалюты.`,
      `Используйте его до того, как занять на Aave, Binance, Ledn или похожей платформе. Важнее всего цифра ликвидации: она показывает, насколько может упасть залог, прежде чем кредитор продаст его в счёт долга.`
      ],
      inputs: [
      `Стоимость залога (USD) — долларовая стоимость криптовалюты, которую вы закладываете; её вводите вы сами. LTV определяет размер займа: сумма займа равна стоимости залога, умноженной на LTV, так что 50% от $10 000 дают заём $5 000. Коэффициент LTV должен оставаться ниже 50–80% в зависимости от платформы.`,
      `Годовые ставки у кредиторов сильно различаются. 29 декабря 2026 года USDC на Aave стоил 4,5%, Binance просил 3,9% за USDT, Ledn — 10,99% за заём меньше $250 000. Кнопки платформ подставляют эти ставки вместе с LTV, при котором кредитор предупреждает, и LTV, при котором он продаёт залог. Aave не предупреждает, поэтому первый порог для него — лишь подсказка для вашего собственного оповещения.`
      ],
    },
  },
  'pip-calculator': {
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
    ru: { quickAnswer: 'Распределите криптопортфель между несколькими активами с целевыми процентами. Сбалансированный портфель: 40% BTC, 25% ETH, 15% SOL, 20% стейблкоины — корректируйте по своей толерантности к риску.', how: [`Калькулятор портфеля помогает спланировать распределение криптоактивов: он суммирует стоимость ваших активов и сравнивает фактическую долю каждого с заданной вами целью. Добавьте каждый актив с названием, текущей стоимостью в долларах и целевым процентом или начните с пресетов «Консервативный», «Сбалансированный» или «Агрессивный».`, `Используйте для оценки диверсификации и выявления концентрационного риска. Оценка диверсификации («Слабый», «Умеренно», «Хорошо») зависит от числа активов и доли крупнейшего: для «Хорошо» нужно не меньше четырёх активов, и ни один не должен занимать 50% и более. Тестируйте сценарии, меняя долларовую стоимость отдельных активов.`], inputs: [`Для каждого актива введите название, текущую стоимость в долларах и целевой процент. Цены калькулятор не загружает: он использует введённые вами суммы. Количество активов не ограничено.`, `Общие инвестиции — сумма в долларах, которую пресеты и быстрые сценарии распределяют между активами по целевым процентам; сумма целевых процентов должна составлять 100%. Таблица распределения показывает стоимость, фактический и целевой процент каждого актива и сумму, которую нужно докупить или продать для ребалансировки; поля цены покупки нет, поэтому ROI и прибыль не рассчитываются.`] },
  },
  'difficulty-calculator': {
    en: {
      quickAnswer: 'Bitcoin mining difficulty adjusts every 2,016 blocks (~2 weeks). Difficulty in {{asof}}: ~{{btcDifficultyT|num}}T. A 10% difficulty increase reduces daily mining revenue by approximately 10% for the same hash rate.',
      how: [
      `The Mining Difficulty Calculator shows what a Bitcoin difficulty adjustment of the size you expect does to network difficulty and to your mining revenue. You enter the current difficulty in trillions (T), the expected change in percent and your current daily revenue in USD, and it returns the projected difficulty, the projected daily revenue with its daily change, and the monthly revenue delta; it does not fetch block data or predict the adjustment itself.`,
      `Use it to anticipate revenue changes before the next difficulty adjustment. If blocks are being mined faster than the 10-minute target, difficulty will increase and your share of the block reward will decrease proportionally. During rapid hash rate growth periods, difficulty can jump 5–10% per adjustment, the calculator helps you model this impact on profitability.`
      ],
      inputs: [
      `Current Difficulty (T) is Bitcoin's network difficulty in trillions, typed in or picked from presets between 100T and 170T (default {{btcDifficultyT|num}}T, the {{asof}} level); nothing is fetched from the network, so check a block explorer for today's figure. Current Daily Revenue (USD) is what your hardware earns per day at that difficulty. Your Network Share (fraction) is your slice of total hashrate, for example 0.0025 = 0.25%; it is shown back as a percentage and does not change the revenue math.`,
      `Expected Difficulty Change (%) is your own estimate of the next adjustment (presets from -10% to +15%, default +8%); the calculator multiplies difficulty by (1 + change) and divides your daily revenue by the same factor. A positive percentage means difficulty will increase; negative means it will decrease. This directly impacts your hashrate's share of the network and therefore your daily coin earnings.`
      ],
    },
    ru: {
      quickAnswer: 'Сложность майнинга биткоина корректируется каждые 2 016 блоков (~2 недели). Сложность в {{asof_ru_prep}}: ~{{btcDifficultyT|rnum}}T. Рост сложности на 10% снижает дневной доход от майнинга примерно на 10% при том же хешрейте.',

      how: [
      `Калькулятор сложности майнинга показывает, что корректировка сложности Bitcoin ожидаемого вами размера сделает со сложностью сети и с вашим доходом от майнинга: вы вводите текущую сложность, ожидаемое изменение и дневной доход, а получаете прогнозируемую сложность, прогнозируемый дневной доход и дельту дохода за месяц.`,
      `Используйте для прогнозирования изменений дохода до следующей корректировки сложности.`
      ],
      inputs: [
      `Текущая сложность (T) — сложность сети Bitcoin в триллионах: её вводят вручную или выбирают из пресетов от 100T до 170T (по умолчанию {{btcDifficultyT|rnum}}T — уровень {{asof_ru_gen}}); из сети ничего не загружается, поэтому сверьте актуальное значение в блок-эксплорере. Текущий дневной доход (USD) — сколько ваше оборудование зарабатывает в день при этой сложности, а ваша доля в сети (дробь), например 0,0025 = 0,25%, лишь показывается в процентах и на расчёт не влияет.`,
      `Ожидаемое изменение сложности (%) — ваша собственная оценка следующей корректировки (пресеты от −10% до +15%, по умолчанию +8%): калькулятор умножает сложность на (1 + изменение) и делит ваш дневной доход на тот же множитель.`
      ],
    },
  },
  'hashrate-converter': {
    en: {
      quickAnswer: 'Convert mining speed units between H/s, KH/s, MH/s, GH/s, TH/s, PH/s, and EH/s. Each tier is exactly 1,000× the previous. The Bitcoin network runs at ~{{btcDifficultyT*1e12*4294967296/600/1e18|num}} EH/s as of {{asof}}.',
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
      quickAnswer: 'Конвертируйте единицы скорости майнинга: H/s, KH/s, MH/s, GH/s, TH/s, PH/s и EH/s. Каждый уровень ровно в 1 000× больше предыдущего. Сеть биткоина работает на ~{{btcDifficultyT*1e12*4294967296/600/1e18|rnum}} EH/s по состоянию на {{asof_ru}}.',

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
      quickAnswer: 'Fee income = your share of the pool × daily volume × fee tier, minus the part Uniswap keeps. $10,000 in a $5M pool with $2M of daily volume and a 0.3% fee earns $10 a day, or $300 in 30 days. If one token gains 20% against the other meanwhile, impermanent loss takes about $41 and leaves about $259.',
      how: [
      `The Uniswap Calculator estimates what a liquidity position in a Uniswap pool earns in trading fees and loses to impermanent loss over a chosen period. Enter your deposit, the pool's TVL and daily volume, the fee tier (0.01%, 0.05%, 0.3%, or 1%), an expected price move and the farming period in days to see your share of the pool, daily and total fee income, the estimated impermanent loss, the net result and the break-even time.`,
      `Use it to compare different fee tiers for the same pair, a 0.05% fee tier may have deeper liquidity and lower slippage for stablecoin pairs, while a 1% tier may be the only pool available for exotic pairs. Then vary the price move to see how much of it the fees earned over the period can absorb: the Break-even time row shows how many days of fees it takes to cover the impermanent loss.`
      ],
      inputs: [
      `Deposit Amount (USD) is the value you add to the pool. Pool TVL (USD) is the pool's total value locked and Pool Daily Volume (USD) its trading volume per day; you type both in or pick a preset, and your deposit divided by the TVL is your LP share of the pool. Fee Tier is the fee charged on that volume: 0.05% for stable pairs, 0.3% for standard pairs, and 1% for illiquid or exotic pairs, with 0.01% also available. Part of that fee goes to Uniswap, not to you, and the calculator subtracts it unless you clear the box.`,
      `Price Move (%) is how far one token's price moves against the other by the end of the period (presets from -30% to +50%); the impermanent loss estimate depends only on this move and your deposit. Daily fee income is multiplied by the Farming Period (days) to give gross fees for the period. The net result is gross fees minus the protocol fee and impermanent loss; gas costs and the price path in between are not modelled.`
      ],
    },
    ru: {
      quickAnswer: 'Доход от комиссий = ваша доля пула × дневной объём × ставка комиссии минус часть, которую оставляет себе Uniswap. $10 000 в пуле на $5 млн с дневным объёмом $2 млн и комиссией 0,3% приносят $10 в день, или $300 за 30 дней. Если за это время один токен подорожает на 20% к другому, непостоянные потери составят около $41 и останется около $259.',

      how: [
      `Калькулятор Uniswap оценивает, сколько позиция ликвидности в пуле Uniswap зарабатывает на комиссиях и сколько теряет на непостоянных потерях: вы вводите сумму депозита, TVL и дневной объём пула, уровень комиссии, ожидаемое движение цены и период фарминга, а получаете долю в пуле, доход от комиссий, расчётную непостоянную потерю, чистый результат и срок окупаемости.`,
      `Используйте для сравнения разных уровней комиссии для одной пары — уровень 0,05% может иметь более глубокую ликвидность и меньшее проскальзывание для стейблкоин-пар.`
      ],
      inputs: [
      `Сумма депозита (USD) — то, что вы вносите в пул; разделив её на TVL пула (USD), калькулятор получает вашу долю. Дневной объём пула (USD) вы вводите сами или выбираете из пресетов, а уровень комиссии (0,01%, 0,05%, 0,3% или 1%) — это комиссия, которая взимается с этого объёма. Часть её забирает Uniswap, и калькулятор её вычитает, если не снять галочку.`,
      `Движение цены (%) — насколько цена одного токена меняется относительно другого за период, и именно от него зависит расчётная непостоянная потеря; дневной доход от комиссий умножается на период фарминга (дни) — так получаются валовые комиссии за период.`
      ],
    },
  },
  'bridge-comparator': {
    en: {
      quickAnswer: 'Moving $1,000 of USDC from Ethereum to Arbitrum cost from $0.14 to $1.37 on 29 December 2026, gas included. Circle\'s own bridge was the cheapest, but it takes about 18 minutes; Across delivered in seconds for $0.19. For $10,000 the same bridges cost from $0.14 to $6.76.',
      how: [
      `Choose the source network, the destination network and the amount in USDC. The calculator lists the bridges that serve this direction, cheapest first, with the fee, the gas, the total and the time.`,
      `The prices are real quotes that we collected on 29 December 2026 for transfers of $1,000 and $10,000 between seven networks. They show which bridge tends to be cheap in your direction; the exact price changes by the minute, so look at the quote on the bridge before you send.`
      ],
      inputs: [
      `The amount is a transfer of USDC. For $1,000 and $10,000 you see the measured prices. For other amounts the calculator draws a straight line between the two, because a bridge fee is mostly a share of the transfer with a small fixed part.`,
      `Six bridges are compared: Across, Relay, Stargate, Mayan, NEAR Intents and Circle CCTP. The fee is what the bridge keeps from the amount. Gas and messages are what you pay separately, in the coin of the source network. Below the table you can read how each bridge works and what losses it has had.`
      ],
    },
    ru: {
      quickAnswer: 'Перевод $1 000 в USDC из Ethereum в Arbitrum стоил 29 декабря 2026 года от $0,14 до $1,37 вместе с газом. Дешевле всего собственный мост Circle, но он идёт около 18 минут; Across доставил за несколько секунд за $0,19. Для $10 000 те же мосты стоили от $0,14 до $6,76.',

      how: [
      `Выберите исходную сеть, сеть назначения и сумму в USDC. Калькулятор покажет мосты, которые работают в этом направлении, начиная с самого дешёвого: комиссию, газ, полную стоимость и время.`,
      `Цены — это настоящие котировки, полученные 29 декабря 2026 года для переводов $1 000 и $10 000 между семью сетями. По ним видно, какой мост обычно дешевле в вашем направлении. Точная цена меняется каждую минуту, поэтому перед отправкой посмотрите котировку на самом мосте.`
      ],
      inputs: [
      `Сумма — это перевод в USDC. Для $1 000 и $10 000 показаны измеренные цены. Для других сумм калькулятор проводит между ними прямую, потому что комиссия моста — это в основном доля перевода с небольшой фиксированной частью.`,
      `Сравниваются шесть мостов: Across, Relay, Stargate, Mayan, NEAR Intents и Circle CCTP. Комиссия — то, что мост удерживает из суммы. Газ и сообщения вы оплачиваете отдельно, в монете исходной сети. Под таблицей написано, как устроен каждый мост и какие у него были потери.`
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
        `For crypto-specific analysis, you can use a stablecoin lending rate as the risk-free rate (USDC on Aave averaged 3.6% in 2026) or the yield of US Treasury bills (4.4% at the end of 2026). The observation window matters: a 30-day Sharpe during a bull run will differ dramatically from a 12-month figure that spans a full cycle. Longer windows produce more reliable estimates.`
      ],
    },
    ru: { quickAnswer: 'Коэффициент Шарпа = (Доходность − Безрисковая ставка) / Стандартное отклонение. Шарп выше 1,0 — хорошо, выше 2,0 — очень хорошо, выше 3,0 — отлично. Сравнивайте портфель с бенчмарками.', how: [`Калькулятор коэффициента Шарпа измеряет, сколько избыточной доходности вы получаете на единицу волатильности. Введите доходность, безрисковую ставку и период. В крипто Шарп выше 1,0 — хорошо, выше 2,0 — отлично.`, `Используйте для сравнения стратегий на равных условиях. Сочетайте с Сортино для полной картины.`], inputs: [`Ожидаемая годовая доходность (%) — средняя доходность вашей стратегии за год, а не общий прирост за многолетний период. Безрисковая ставка должна соответствовать тому же периоду.`, `Для крипто используйте ставки кредитования стейблкоинов как безрисковый ориентир.`] },
  },
  'var-calculator': {
    en: {
      quickAnswer: 'Value at Risk (95%) estimates your maximum expected loss in normal markets. A $100,000 portfolio with 5% daily VaR means a 95% chance of losing no more than $5,000 in a single day.',
      how: [
        `The Value at Risk (VaR) Calculator estimates the maximum expected loss over a specific time period at a given confidence level. For example, a 1-day 95% VaR of $5,000 means there is a 95% probability that your portfolio will not lose more than $5,000 in a single day. The remaining 5% of the time, losses could exceed this threshold — VaR does not tell you how bad things can get in that tail.`,
        "The calculation is parametric: it assumes that daily percentage moves follow a normal distribution in log returns, with no trend. The loss therefore never passes 100% of the portfolio, even over long periods. Real crypto returns have more extreme days than this model, so treat the 99% figure and the Expected Shortfall as a floor. The <a href=\"/sharpe-calculator/#drawdown-calculator\">drawdown calculator</a> shows how hard a deep loss is to recover from."
      ],
      inputs: [
        `Portfolio value is your total position size in USD. Daily volatility (the standard deviation of daily returns, in %) should be based on historical data for the same asset over a representative period; there is no expected-return input, the model assumes a zero mean. The confidence level, typically 95% or 99%, determines how extreme the loss scenario you are modeling.`,
        "Holding period is the time you cannot or will not react: 1 day for active traders, 7 or 30 days for holders. Crypto trades every day, so the risk grows with the square root of calendar days. The calculator takes one daily volatility for the whole portfolio; for several coins enter the volatility of the portfolio as a whole. Next to VaR it reports the Expected Shortfall (CVaR), the average loss on the days that break the VaR limit."
      ],
    },
    ru: { quickAnswer: 'Стоимость под риском (95%) оценивает максимальный ожидаемый убыток в нормальных условиях. Портфель $100 000 с дневным VaR 5% означает 95% вероятность потерять не более $5 000 за один день.', how: [
      "VaR показывает убыток, который за выбранный срок не должен быть превышен с заданной вероятностью. Дневной VaR 95% в $5 000 значит, что примерно в один день из двадцати портфель теряет больше $5 000.",
      "Расчёт параметрический: дневные изменения считаются нормально распределёнными (в логарифмах) и без тренда. Поэтому убыток никогда не превышает 100% портфеля, даже на длинном сроке. В крипте резких дней больше, чем в этой модели, так что цифру для 99% и ожидаемый дефицит воспринимайте как нижнюю границу.",
    ], inputs: [
      "Стоимость портфеля — вся позиция в долларах. Дневная волатильность — стандартное отклонение дневных изменений в процентах; для нескольких монет нужна волатильность портфеля целиком. Ожидаемой доходности в расчёте нет.",
      "Срок — время, в течение которого вы не сможете или не станете реагировать: 1 день для активной торговли, 7 или 30 дней для держателей. Крипта торгуется без выходных, поэтому риск растёт как корень из календарных дней. Рядом с VaR калькулятор показывает ожидаемый дефицит (CVaR) — средний убыток в те дни, когда граница VaR пробита.",
    ] },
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
      quickAnswer: "A flash loan borrows without collateral and repays in the same transaction. Aave V3 charges 0.05%, so $1M costs $500; Balancer charges nothing. An arbitrage pays only if the price difference between two exchanges covers that fee, the trading fees of the pools and the gas.",
      how: [
        "The Flash Loan Calculator estimates the profit of a flash-loan arbitrage. Enter the loan amount, the price spread between two DEXes, the lender's fee and the gas cost, and it shows whether the spread covers the costs, the smallest spread that would, and the smallest loan at which the trade pays.",
        "Example: you borrow $100,000 USDC to use a 0.3% price difference on ETH between two DEXes. That is $300 gross, minus a $50 loan fee (0.05%) and about $0.20 of gas on an ordinary December 2026 day, so about $250 is left. Two swaps in 0.05% pools would take another $100, which you have to subtract from the spread yourself.",
      ],
      inputs: [
        `Loan amount sets the borrowed capital, flash loans on Aave V3 support up to the full liquidity pool size, often $100M+. The price spread percentage is the difference between buy and sell prices across the two venues. Gas Cost per Hop is entered directly in dollars and multiplied by the Number of Hops in your route to give the Total Gas Cost, so convert your gas estimate to USD before typing it in.`,
        `Protocol Fee (%) is an editable field for the lender's fee (Aave: 0.05%, Balancer: 0%); the Quick Scenarios fill it in together with the other fields, so check it against your protocol's current rate. The output shows gross revenue, total costs (fee + gas), net profit, and the breakeven spread. It also shows the Break-Even Loan Amount at your current spread and the ROI on Gas, since gas is the only money you lose if the transaction reverts.`
      ],
    },
    ru: {
      quickAnswer: "Флеш-займ берут без залога и возвращают в той же транзакции. Aave V3 берёт 0,05%, то есть $500 за $1 млн, Balancer не берёт ничего. Арбитраж окупается, только если разница цен на двух биржах покрывает эту комиссию, торговые комиссии пулов и газ.",

      how: [
        "Калькулятор оценивает прибыль арбитража на флеш-займе. Введите сумму займа, разницу цен между двумя DEX, комиссию кредитора и стоимость газа — он покажет, покрывает ли спред расходы, какой спред нужен как минимум и с какой суммы займа сделка окупается.",
        "Пример: вы занимаете $100 000 USDC, чтобы использовать разницу цен ETH в 0,3% между двумя DEX. Это $300 до расходов, минус $50 комиссии за займ (0,05%) и около $0,20 газа в обычный день декабря 2026, остаётся около $250. Два обмена в пулах с комиссией 0,05% заберут ещё $100 — их нужно вычесть из спреда самостоятельно.",
      ],
      inputs: [
        `Сумма займа определяет капитал — Aave V3 поддерживает до полного размера пула ликвидности. Ценовой спред — разница между ценами на двух площадках. Стоимость газа за хоп вводится сразу в долларах и умножается на количество хопов в маршруте — так получается общая стоимость газа, поэтому заранее переведите оценку газа в USD.`,
        `Комиссия протокола (%) — редактируемое поле для ставки кредитора (Aave: 0,05%, Balancer: 0%); быстрые сценарии заполняют его вместе с остальными полями, поэтому сверьте значение с текущей ставкой вашего протокола. На выходе — валовой доход, общие затраты, чистая прибыль и безубыточный спред. Также показываются безубыточная сумма займа при текущем спреде и ROI на газ — ведь при откате транзакции теряется только газ.`
      ],
    },
  },

  'nft-rarity-calculator': {
    en: {
      quickAnswer: "The rarity score adds up 1 ÷ frequency for every trait of the NFT. A trait found on 1% of a 10,000-item collection adds 100 points, one found on half of it adds 2.",
      how: [
        "The NFT Rarity Calculator scores one NFT by how uncommon each of its traits is inside the collection. Enter the collection size and, for each trait, how many items share it. In CryptoPunks, for example, the Alien type is on 9 of 10,000 items and scores 1,111 points, while the Male type is on 6,039 and scores 1.7.",
        "The score is the sum of 1 ÷ frequency over all traits. It is dominated by the rarest trait: one trait at 1% (100 points) outweighs ten traits at 20% (5 points each). The calculator also shows the information content in bits, the measure behind the OpenRarity standard, which spreads the weight more evenly. Use both before bidding on an NFT that is advertised as rare."
      ],
      inputs: [
        `Collection Size is the total number of items in the collection (10,000 by default). Under Traits, add one row per trait of the NFT you are checking, with its Trait Name and Items with trait (how many items in the collection share it); Add Trait and the remove button edit the list, and three Quick Scenarios (Common, Rare, Legendary) load example trait sets. Nothing is fetched automatically, so copy the trait counts from the collection's marketplace page; a row whose count is zero or larger than the collection size is ignored. For collections with unrevealed metadata, there are no trait counts to enter until the reveal.`,
        "The output shows the total Rarity Score with a Rarity Tier, the Information Content in bits (the sum of −log2 of each frequency), the Statistical Rarity (all frequencies multiplied together), how many items of the collection would be expected to carry the same set of traits, and a Trait Breakdown with each trait's frequency and points. The exact rank is not shown, because it depends on the traits of every other item: look it up on the marketplace."
      ],
    },
    ru: {
      quickAnswer: "Оценка редкости складывает 1 ÷ частота по всем свойствам NFT. Свойство, которое есть у 1% коллекции из 10 000 предметов, добавляет 100 баллов, а свойство у половины коллекции — 2.",

      how: [
        "Калькулятор оценивает один NFT по тому, насколько редко каждое его свойство встречается внутри коллекции. Введите размер коллекции и для каждого свойства — сколько предметов им обладают. Например, в CryptoPunks тип Alien есть у 9 из 10 000 предметов и даёт 1 111 баллов, а тип Male — у 6 039 и даёт 1,7.",
        "Балл — это сумма 1 ÷ частота по всем свойствам. Решает самое редкое из них: одно свойство с частотой 1% (100 баллов) перевешивает десять свойств по 20% (по 5 баллов). Калькулятор показывает и информационное содержание в битах — меру, на которой построен стандарт OpenRarity: она распределяет вес ровнее. Посмотрите на оба числа, прежде чем делать ставку на «редкий» NFT."
      ],
      inputs: [
        `Размер коллекции — общее число предметов в ней (по умолчанию 10 000). В блоке «Свойства» добавьте по строке на каждое свойство проверяемого NFT: название и число элементов со свойством, то есть сколько предметов коллекции его имеют; кнопка «Добавить свойство» и кнопка удаления меняют список, а три быстрых сценария (обычный, редкий, легендарный) загружают примеры наборов свойств. Автоматически ничего не загружается, поэтому переносите счётчики со страницы коллекции на маркетплейсе; строки с нулём или числом больше размера коллекции не учитываются. У нераскрытых коллекций до reveal просто нет счётчиков свойств, которые можно ввести.`,
        "На выходе: общая оценка редкости с уровнем, информационное содержание в битах (сумма −log2 каждой частоты), статистическая редкость (произведение всех частот), ожидаемое число предметов коллекции с тем же набором свойств и разбивка по свойствам с частотой и баллами. Точного места в коллекции здесь нет: оно зависит от свойств всех остальных предметов, его показывает маркетплейс."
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
      quickAnswer: "The Stock-to-Flow model divides the existing supply (stock) by yearly production (flow). Bitcoin's ratio is about 122 after the 2024 halving, twice that of gold (about 60). PlanB's published formula turns that into a price of about $1.65 million, while Bitcoin trades at {{btc|usd}} ({{asof}}): the model has stopped describing the market.",
      how: [
        `The Stock-to-Flow Calculator applies PlanB's scarcity model to Bitcoin. Enter the circulating supply and the annual new issuance (flow), the calculator computes the S2F ratio, derives a model price from a power-law fit, and shows the percentage by which the live market price sits above or below that model line. It also projects the next halving's effect by halving the flow and recomputing the ratio and model price.`,
        `S2F quantifies how many years of current production it would take to double the existing supply. Higher ratios mean greater scarcity. After each Bitcoin halving, the flow is cut in half while stock continues to grow, mechanically doubling the ratio. The model has historically tracked BTC's macro price trajectory, though short-term deviations are common and expected.`
      ],
      inputs: [
        "Circulating supply is the number of coins that exist: about 20.13 million BTC in late December 2026. Annual production (flow) is the number of new coins mined per year: at 3.125 BTC per block and about 144 blocks a day it is roughly 164,250 BTC. The 2028 and 2032 scenarios use the supply and the reward that follow from the block schedule.",
        `The calculator auto-fills Bitcoin's parameters but allows custom overrides for modeling other scarce assets (e.g., Litecoin, gold). The output includes the raw S2F ratio, the model price derived from the regression formula, the current market price, and the deviation percentage showing whether the asset trades above or below the model prediction.`
      ],
    },
    ru: {
      quickAnswer: "Модель Stock-to-Flow делит существующее предложение (запас) на добычу за год (поток). После халвинга 2024 у биткоина это около 122 — вдвое больше, чем у золота (около 60). Опубликованная формула PlanB превращает это в цену около $1,65 млн, а биткоин стоит {{btc|rusd}} ({{asof_ru}}): модель перестала описывать рынок.",
      how: [
        `Калькулятор Stock-to-Flow применяет модель дефицитности PlanB к биткоину. Введите циркулирующее предложение и годовую эмиссию (поток) — калькулятор вычисляет коэффициент S2F, выводит модельную цену по степенной аппроксимации и показывает, на сколько процентов текущая рыночная цена выше или ниже этой модельной линии. Он также прогнозирует эффект следующего халвинга, уменьшая поток вдвое и пересчитывая.`,
        `S2F показывает, сколько лет текущего производства потребуется для удвоения существующего предложения. Чем выше коэффициент, тем больше дефицитность. После каждого халвинга поток сокращается вдвое, а запас продолжает расти, механически удваивая коэффициент.`
      ],
      inputs: [
        "Предложение в обращении — число существующих монет: в конце декабря 2026 это около 20,13 млн BTC. Добыча за год (поток) — число новых монет: при 3,125 BTC за блок и примерно 144 блоках в день это около 164 250 BTC. Сценарии 2028 и 2032 берут предложение и награду, которые следуют из расписания блоков.",
        `Калькулятор автоматически заполняет параметры биткоина, но допускает настройку для моделирования других дефицитных активов (Litecoin, золото). Результат включает коэффициент S2F, модельную цену по регрессии, текущую рыночную цену и процент отклонения.`
      ],
    },
  },
  'options-calculator': {
    en: {
      quickAnswer: 'Enter the option you actually bought or sold — spot, strike, the premium you paid, contracts and days to expiry — to see break-even, maximum loss and P&L at expiry across price levels. A {{btc|usd}} BTC call bought for $2,000 breaks even at {{btc+2000|usd}}; below the strike it expires worthless and you lose the $2,000 premium.',
      how: [
        `The Options Calculator works out what a crypto call or put actually pays you. You enter the trade you are looking at — spot price, strike, the premium quoted or paid, number of contracts and days to expiry — and it returns break-even, maximum loss, and profit or loss at expiry across a range of underlying prices. The premium is your input, taken from the exchange's order book; next to it the calculator shows a Black-Scholes fair value for the days and volatility you enter, so you can see whether the quote looks rich or cheap.`,
        `Use it before committing capital to a Deribit or OKX position: check how far the underlying has to move before the trade breaks even, what the worst case costs you, and how the payoff changes if you buy a different strike or a longer expiry. Because the premium is your input, you can also compare two live quotes side by side and see which one needs the smaller move to pay off.`
      ],
      inputs: [
        `Spot price is the current market price of the underlying asset (e.g., BTC at {{btc|usd}}). Strike price is the level at which the option can be exercised. Premium Paid is what you pay per contract (the tool models a bought option, not a written one) — copy it from the exchange quote. Days to expiration accepts any value from 1 to 365+. Implied volatility is entered as a percentage — BTC's 30-day IV typically ranges from 40% to 90%.`,
        `Implied volatility and days to expiry drive the Black-Scholes fair value and the delta; they do not change the payoff at expiry, which depends only on where the price ends up. The output shows break-even price, maximum loss (the premium paid, for a long option), maximum profit (unlimited for a call), intrinsic and time value per contract, the fair value with your premium's gap to it, delta, P&L at expiry for the spot level you enter across all your contracts, and a payoff table for spot moves from -50% to +50%. The fair value assumes a zero interest rate, which matters little for terms of a few months.`
      ],
    },
    ru: {
      quickAnswer: 'Введите опцион, который реально покупаете или продаёте — спот, страйк, уплаченную премию, число контрактов и дни до экспирации — и получите точку безубыточности, максимальный убыток и P&L на экспирации по разным ценам. Колл на BTC со страйком {{btc|rusd}}, купленный за $2 000, окупается при {{btc+2000|rusd}}; ниже страйка он сгорает, и вы теряете премию.',
      how: [
        `Опционный калькулятор показывает, что реально принесёт крипто-колл или пут. Вы вводите сделку, которую рассматриваете: спот-цену, страйк, премию из стакана биржи, число контрактов и дни до экспирации — и получаете точку безубыточности, максимальный убыток и прибыль или убыток на экспирации при разных ценах базового актива. Премия — это ваш ввод из котировок биржи, а рядом калькулятор показывает справедливую стоимость по Блэку-Шоулзу для введённых дней и волатильности: видно, дорого или дёшево просят за опцион.`,
        `Используйте до входа в позицию на Deribit или OKX: насколько должен сдвинуться базовый актив, чтобы сделка вышла в ноль, во что обойдётся худший сценарий и как изменится выплата при другом страйке или более длинном сроке. Поскольку премия — ваш ввод, можно сравнить две живые котировки и увидеть, какой из них нужен меньший ход цены.`
      ],
      inputs: [
        `Спот-цена — текущая рыночная цена базового актива (напр., BTC по {{btc|rusd}}). Цена страйка — уровень исполнения опциона. Премия — сколько вы платите за контракт (калькулятор считает купленный опцион, а не проданный); возьмите её из котировки биржи. Дни до экспирации — от 1 до 365+. Подразумеваемая волатильность вводится в процентах — 30-дневная IV биткоина обычно в диапазоне 40–90%.`,
        `Подразумеваемая волатильность и дни до экспирации определяют справедливую стоимость по Блэку-Шоулзу и дельту; на выплату при экспирации они не влияют — та зависит только от конечной цены. Результат: цена безубыточности, максимальный убыток (для купленного опциона — уплаченная премия), максимальная прибыль (у колла не ограничена), внутренняя и временная стоимость на контракт, справедливая стоимость и отклонение вашей премии от неё, дельта, P&L на экспирации для указанной цены по всем контрактам и таблица выплат при движении спота от −50% до +50%. Справедливая стоимость считается при нулевой процентной ставке — на сроках в несколько месяцев это почти не меняет ответ.`
      ],
    },
  },
  'tax-loss-harvesting-calculator': {
    en: {
      quickAnswer: 'Estimate tax savings by strategically selling crypto at a loss to offset gains. If you have $15,000 in realized gains and harvest $8,000 in losses, you reduce taxable income by $8,000, saving $1,760–$2,960 depending on your tax bracket.',
      how: [
        `The Tax-Loss Harvesting Calculator quantifies how much US tax you can save by selling underwater crypto positions before the year ends. Enter up to five positions (coin, buy price, current price and quantity), the gains you have already realized this year, your filing status and your tax bracket, and the tool works out each position's unrealized gain or loss, your total harvestable losses and the estimated tax saved.`,
        `In the US, losses cancel capital gains dollar-for-dollar, and up to $3,000 of what is left comes off ordinary income each year ($1,500 if you are married and file separately). Anything beyond that carries forward. The calculator applies this order with the single tax bracket you choose, so it does not separate short-term gains (taxed at up to 37%) from long-term gains (taxed at 15–20%). The US wash-sale rule covers stocks and securities, not coins you hold directly, so as of January 2027 you can repurchase the same token right after harvesting.`
      ],
      inputs: [
        `Each position takes a coin name, buy price, current price and quantity, and the tool turns them into cost basis, current value and an unrealized gain or loss; Add Position takes you up to five positions. Gains Already Realized This Year is the profit from sales you have already made: harvested losses go against it first. If a position is shares of a crypto ETF rather than coins, open the 30-day rule check, tick the box and add the sell and re-buy dates: the loss is disallowed when they are 30 days or less apart.`,
        `The Tax Bracket buttons (10% to 37%) or a typed rate set the savings rate. Filing Status sets the yearly limit against ordinary income: $3,000 for a single or joint return, $1,500 for married people filing separately. The output shows the Estimated Tax Savings, a Position Breakdown, the Total Harvestable Losses, how much of them went against gains, against income and into next year, and the current value of the portfolio; three Quick Scenarios (Bear Market Portfolio, Mixed Bag, Recovery Dip) load sample portfolios.`
      ],
    },
    ru: {
      quickAnswer: 'Оцените налоговую экономию за счёт стратегической продажи криптовалюты в убыток для зачёта прибыли. При $15 000 прибыли и $8 000 зафиксированных убытков налогооблагаемый доход снижается на $8 000 — экономия $1 760–$2 960 в зависимости от ставки.',
      how: [
        `Калькулятор сбора налоговых убытков показывает, сколько налога в США можно сэкономить, продав убыточные криптопозиции до конца года. Введите до пяти позиций (монета, цена покупки, текущая цена и количество), уже зафиксированную за год прибыль, статус подачи и налоговую ставку — инструмент рассчитает нереализованную прибыль или убыток по каждой позиции, общую сумму убытков для списания и расчётную налоговую экономию.`,
        `В США убытки гасят прирост капитала доллар за доллар, а из остатка до $3 000 в год вычитается из обычного дохода ($1 500, если супруги подают декларации раздельно). Всё сверх этого переносится на следующие годы. Калькулятор применяет этот порядок по одной выбранной ставке, без разделения краткосрочной (до 37%) и долгосрочной (15–20%) прибыли. Американское правило wash sale касается акций и ценных бумаг, а не монет, которыми вы владеете напрямую, поэтому на январь 2027 года тот же токен можно выкупить сразу после продажи.`
      ],
      inputs: [
        `Для каждой позиции укажите монету, цену покупки, текущую цену и количество — инструмент посчитает базовую стоимость, текущую стоимость и нереализованную прибыль или убыток; кнопкой «Добавить позицию» их число можно довести до пяти. «Прибыль, уже зафиксированная в этом году» — это прибыль от совершённых продаж: собранные убытки сначала идут против неё. Если позиция — акции крипто-ETF, а не монеты, откройте проверку правила 30 дней, поставьте галочку и укажите даты продажи и обратной покупки: убыток не засчитывается, если между ними 30 дней или меньше.`,
        `Кнопки налоговой ставки (от 10% до 37%) или введённое вручную значение задают ставку экономии. Статус подачи задаёт годовой лимит против обычного дохода: $3 000 при одиночной или совместной декларации, $1 500 при раздельной подаче супругами. Результат: расчётная налоговая экономия, разбивка позиций, общая сумма убытков для списания, сколько из них ушло против прибыли, против дохода и на следующий год, и текущая стоимость портфеля; три быстрых сценария («Портфель медвежьего рынка», «Смешанный портфель», «Просадка восстановления») загружают примеры портфелей.`
      ],
    },
  },
  'perpetual-futures-calculator': {
    en: {
      quickAnswer: "A perpetual future's result is the price move times the position size, minus funding and fees. A 10x long on BTC at {{btc|usd}} with $5,000 of margin controls $50,000 and is liquidated near {{btc*(1-1/10+0.005)|usd}} at a 0.5% maintenance margin. Funding changes hands every 8 hours on most exchanges: longs pay shorts when the rate is positive.",
      how: [
        "Enter the direction, entry and exit price, position size in dollars, leverage, funding rate, holding time and the fees for entry and exit. The calculator shows the net result, the return on your margin (ROE), the liquidation price and what funding costs you or brings you over the holding time.",
        "Perpetuals never expire. To keep their price close to the spot market, traders pay each other funding, usually every 8 hours. On a position held for days this can matter more than the trading fees, so for holds longer than a day a table shows funding day by day with a running total.",
      ],
      inputs: [
        "Position size is the full value of the trade, not your collateral. The margin is the size divided by the leverage, and ROE is measured against that margin. The funding rate is a percentage for 8 hours. If it is positive, a long pays it and a short receives it; if it is negative, the other way round. For exchanges that settle every hour or every 4 hours, enter the total for 8 hours.",
        "The entry fee is charged on the value at entry and the exit fee on the value at exit. Use the taker fee for market orders and the maker fee for limit orders that wait in the book. The maintenance margin moves the liquidation price: the higher it is, the earlier the exchange closes the position.",
      ],
    },
    ru: {
      quickAnswer: "Результат бессрочного фьючерса — движение цены, умноженное на размер позиции, минус финансирование и комиссии. Лонг BTC по {{btc|rusd}} с плечом 10x и маржой $5 000 управляет позицией $50 000 и ликвидируется около {{btc*(1-1/10+0.005)|rusd}} при поддерживающей марже 0,5%. Финансирование на большинстве бирж платится каждые 8 часов: при положительной ставке лонги платят шортам.",
      how: [
        "Введите направление, цены входа и выхода, размер позиции в долларах, плечо, ставку финансирования, срок удержания и комиссии на входе и выходе. Калькулятор покажет чистый результат, доходность на маржу (ROE), цену ликвидации и сколько вы заплатите или получите финансирования за это время.",
        "У бессрочных фьючерсов нет даты экспирации. Чтобы их цена держалась около спота, трейдеры платят друг другу финансирование, обычно каждые 8 часов. Если держать позицию несколько дней, оно может весить больше торговых комиссий, поэтому для срока длиннее суток есть таблица по дням с накопленным итогом.",
      ],
      inputs: [
        "Размер позиции — полная стоимость сделки, а не ваш залог. Маржа равна размеру, делённому на плечо, и ROE считается от неё. Ставка финансирования — процент за 8 часов. Если она положительная, лонг платит, а шорт получает; если отрицательная — наоборот. Для бирж, где расчёт каждый час или каждые 4 часа, введите сумму за 8 часов.",
        "Комиссия на входе берётся со стоимости при входе, комиссия на выходе — со стоимости при выходе. Для рыночных ордеров указывайте ставку тейкера, для лимитных, которые ждут в стакане, — мейкера. Поддерживающая маржа сдвигает цену ликвидации: чем она выше, тем раньше биржа закроет позицию.",
      ],
    },
  },
  'grid-trading-calculator': {
    en: {
      quickAnswer: "A 20-grid bot on BTC between {{btc*0.9|usd}} and {{btc*1.1|usd}} (around the {{asof}} price of ~{{btc|usd}}) with $10,000 places its lines {{gridStep|usd}} apart. Each completed buy and sell earns about {{gridNet|usd:2}} after 0.1% fees, roughly 0.8% of the $500 behind it. If the price instead falls straight to {{btc*0.9|usd}}, the bot is down about {{gridFall|usd}}, as much as {{gridCover|num}} completed grids earn.",
      how: [
        "Enter the lower and upper price, the number of grids, the money you put in and your trading fee. The calculator splits the range into equal steps, works out how many coins one grid can buy and shows what one completed grid earns: the price difference between two neighbouring lines minus the fee for the purchase and the fee for the sale.",
        "It then answers the two questions a bot screen usually leaves out: how often the grids should complete at the volatility you enter, and what happens when the price leaves the range. Both an arithmetic grid (equal distance in dollars) and a geometric one (equal distance in percent) are supported; every grid trades the same number of coins.",
      ],
      inputs: [
        "Lower and upper price are the borders of the range. The number of grids sets the step: more grids mean more frequent but smaller trades, while the two fees per grid stay the same percentage. The current price decides how the money is divided at the start: grids above it are filled with coins bought right away, grids below it wait with cash.",
        "The trading fee is charged twice per completed grid, on the full amount bought and sold and not on the profit. Volatility is yearly, in percent: about 40–60% for BTC and 60–80% for ETH in ordinary years. It only affects the pace estimate; the profit per grid and the result at the borders do not depend on it.",
      ],
    },
    ru: {
      quickAnswer: "Бот на 20 сеток по BTC от {{btc*0.9|rusd}} до {{btc*1.1|rusd}} (вокруг цены ~{{btc|rusd}} в {{asof_ru_prep}}) с суммой $10 000 ставит линии через {{gridStep|rusd}}. Один цикл «купил — продал» приносит около {{gridNet|rusd:2}} после комиссий 0,1%, примерно 0,8% от вложенных в эту сетку $500. Если же цена без отката упадёт до {{btc*0.9|rusd}}, бот окажется в минусе примерно на {{gridFall|rusd}}: столько приносят {{gridCover|rnum}} завершённых циклов.",
      how: [
        "Введите нижнюю и верхнюю цену, число сеток, сумму и торговую комиссию. Калькулятор разделит диапазон на шаги, посчитает, сколько монет приходится на одну сетку, и покажет, что даёт один завершённый цикл: разница цен между соседними линиями минус комиссия за покупку и комиссия за продажу.",
        "Затем он отвечает на два вопроса, которых обычно нет на экране бота: как часто циклы будут завершаться при введённой волатильности и что произойдёт, когда цена выйдет из диапазона. Поддерживаются арифметическая сетка (равный шаг в долларах) и геометрическая (равный шаг в процентах); в каждой сетке торгуется одинаковое количество монет.",
      ],
      inputs: [
        "Нижняя и верхняя цена — границы диапазона. Число сеток задаёт шаг: чем их больше, тем чаще и мельче сделки, а две комиссии за цикл остаются тем же процентом. Текущая цена определяет, как деньги распределены на старте: для сеток выше неё монеты покупаются сразу, для сеток ниже остаются доллары.",
        "Торговая комиссия берётся дважды за цикл, причём со всей суммы покупки и продажи, а не с прибыли. Волатильность — годовая, в процентах: в обычные годы около 40–60% у BTC и 60–80% у ETH. Она влияет только на оценку темпа; прибыль за цикл и результат на границах от неё не зависят.",
      ],
    },
  },
  'inheritance-tax-calculator': {
    en: {
      quickAnswer: 'Estimate inheritance and estate tax liability on cryptocurrency holdings. In the US, estates above $15M (the exemption for deaths in 2026; $15.48M in 2027) face a 40% federal estate tax: a $20M crypto estate could owe ~$2M in federal taxes alone.',
      how: [
        `The Inheritance Tax Calculator estimates the tax impact of passing cryptocurrency to heirs. Enter the portfolio value, pick one of eight countries (US, UK, Germany, Japan, Australia, Canada, India, Brazil) and the heir's relationship to the decedent; the tool applies that country's exemption for the relationship, taxes the remainder at the country's rate, and shows the step-up in cost basis where one applies.`,
        `What happens to the cost basis differs by country. In the US and the UK the heir starts from the market value on the date of death, so gains built up before it are never taxed: if BTC was bought at $5,000 and is worth {{btc|usd}} at death, the heir's basis becomes {{btc|usd}} and {{btc-5000|usd}} of gain per coin drops out. In Germany the heir takes over the original price and purchase date instead. In Canada the gain is taxed on the deceased's final return, and the heir then starts from the market value.`
      ],
      inputs: [
        `Portfolio Value is the crypto you expect to pass on, at date-of-death value, in the currency of the country you pick: dollars for the US, pounds for the UK, euros for Germany, yen for Japan. Nothing is converted, so enter the amount in that currency. Country selects the decedent's tax residence; Relationship (spouse, child or other) picks the exemption tier, which matters most in Germany (€500K / €400K / €20K), the US and the UK (spouses exempt).`,
        `Cost Basis drives the Unrealized Gain row and, where the basis resets at death (US, UK), the Step-Up Benefit. For the US, Year of Death switches the exemption between $15M (2026) and $15.48M (2027). For Japan you enter the number of statutory heirs, which raises the exemption and splits the estate. The UK nil-rate band is £325,000 and stays frozen until April 2031.`
      ],
    },
    ru: {
      quickAnswer: 'Оцените налог на наследство криптовалютных активов. В США имущество свыше $15 млн (порог для смертей в 2026 году; $15,48 млн в 2027-м) облагается 40% федеральным налогом — криптоимущество на $20 млн может задолжать ~$2 млн только федеральных налогов.',
      how: [
        `Калькулятор налога на наследство оценивает налоговые последствия передачи криптовалюты наследникам. Введите стоимость портфеля, выберите одну из восьми стран (США, Великобритания, Германия, Япония, Австралия, Канада, Индия, Бразилия) и степень родства наследника — инструмент применит освобождение этой страны для данной степени родства, обложит остаток по ставке страны и покажет повышение базы стоимости там, где оно применяется.`,
        `Что происходит с себестоимостью, зависит от страны. В США и Великобритании наследник начинает с рыночной стоимости на дату смерти, и накопленный до неё прирост не облагается никогда: если BTC куплен за $5 000, а на момент смерти стоит {{btc|rusd}}, база наследника становится {{btc|rusd}}, и {{btc-5000|rusd}} прироста с монеты выпадают из налога. В Германии наследник, наоборот, принимает исходную цену и дату покупки. В Канаде прирост облагается в последней декларации умершего, а наследник начинает с рыночной стоимости.`
      ],
      inputs: [
        `Стоимость портфеля — криптовалюта, которую вы рассчитываете передать, по стоимости на дату смерти, в валюте выбранной страны: доллары для США, фунты для Великобритании, евро для Германии, иены для Японии. Пересчёта валют нет, вводите сумму сразу в нужной. Страна задаёт налоговое резидентство наследодателя; родство (супруг, ребёнок или другое) выбирает освобождение — важнее всего в Германии (€500K / €400K / €20K), США и Великобритании (супруги освобождены).`,
        `Себестоимость определяет строку «Нереализованная прибыль» и — там, где база пересчитывается на дату смерти (США, Великобритания), — «Выгоду от переоценки базы». Для США год смерти переключает порог между $15 млн (2026) и $15,48 млн (2027). Для Японии указывается число законных наследников: оно повышает вычет и делит наследство на доли. Необлагаемая полоса Великобритании — £325 000, она заморожена до апреля 2031 года.`
      ],
    },
  },
  'validator-calculator': {
    en: {
      quickAnswer: "A solo Ethereum validator with 32 ETH earns about 2.8% a year including MEV: roughly 0.89 ETH, or {{32*0.028*0.995*eth|usd}} at {{eth|usd}} per ETH ({{asof}}). After a server at $50 a month about {{32*0.028*0.995*eth-600|usd!}} is left, so close to 13.5 ETH of the stake works only to pay for the server.",
      how: [
        "The calculator works out what a proof-of-stake validator leaves you after a year. Pick one of five networks (Ethereum, Solana, Polkadot, Cosmos, Avalanche), enter your own stake, the token price, the yearly reward rate and the monthly server cost. If other people delegate to you, add their stake and your commission.",
        "Rewards on your own stake are yours in full. From the delegated stake you keep only the commission. The server and the network charge are the same whatever the stake is, so the result also shows how much of the income they eat and the own stake at which the validator just pays for itself. MEV and tips are not modelled separately; include them in the reward rate.",
      ],
      inputs: [
        "Choosing a network fills in the token price, the reward rate, the server cost and the network charge, and sets your stake to that network's minimum (32 ETH on Ethereum, 2,000 AVAX on Avalanche). The reward rate is the network's rate before any commission. Uptime reduces rewards in proportion to the time you are offline.",
        "Commission is what you take from the rewards of the people who delegate to you. With no delegated stake it changes nothing, so solo stakers can leave both fields at 0. The network charge is filled in for Solana, where every validator pays an admission ticket of about 0.8 SOL a day, close to 290 SOL a year.",
      ],
    },
    ru: {
      quickAnswer: "Соло-валидатор Ethereum с 32 ETH зарабатывает около 2,8% в год вместе с MEV: примерно 0,89 ETH, или {{32*0.028*0.995*eth|rusd}} при {{eth|rusd}} за ETH ({{asof_ru}}). После сервера за $50 в месяц остаётся около {{32*0.028*0.995*eth-600|rusd!}}, то есть почти 13,5 ETH стейка работают только на оплату сервера.",
      how: [
        "Калькулятор показывает, сколько остаётся валидатору после года работы. Выберите одну из пяти сетей (Ethereum, Solana, Polkadot, Cosmos, Avalanche), введите свой стейк, цену токена, доходность в год и стоимость сервера в месяц. Если вам делегируют другие, добавьте их стейк и свою комиссию.",
        "Награда за собственный стейк целиком ваша. С делегированного стейка вам достаётся только комиссия. Сервер и плата сети не зависят от размера стейка, поэтому калькулятор показывает, какую долю дохода они съедают и при каком собственном стейке валидатор только окупает себя. MEV и чаевые отдельно не считаются: заложите их в доходность.",
      ],
      inputs: [
        "Выбор сети подставляет цену токена, доходность, стоимость сервера и плату сети и ставит минимальный для этой сети стейк (32 ETH в Ethereum, 2 000 AVAX в Avalanche). Доходность — ставка сети до любых комиссий. Аптайм уменьшает награду пропорционально времени простоя.",
        "Комиссия — это то, что вы берёте с награды тех, кто вам делегирует. Без делегированного стейка она ничего не меняет, поэтому соло-стейкер может оставить оба поля равными 0. Плата сети заполнена для Solana: каждый валидатор там платит входной билет, около 0,8 SOL в день, почти 290 SOL в год.",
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
          `The YES price must sit strictly between 0 and 1, the bet size must be above zero and probabilities between 0 and 100%, values outside that show an "enter valid inputs" message. The tool models a single binary market and assumes shares redeem at exactly $1; choose Order and Taker Fee to deduct what Polymarket charges for a market order (shares × rate × price × (1 − price), nothing on winnings). Gas and slippage are not included. For sizing discipline check the suggested stake against our <a href="/trade-expectancy-calculator/#kelly-calculator">Kelly criterion calculator</a>, and spot cross-market mispricings with the <a href="/arbitrage-calculator/">arbitrage calculator</a>.`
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
          `Цена YES должна быть строго между 0 и 1, размер ставки — больше нуля, а вероятности — между 0 и 100%; значения вне этого диапазона показывают сообщение «введите корректные данные». Инструмент моделирует один бинарный рынок и предполагает погашение акций ровно по $1; чтобы вычесть комиссию Polymarket за рыночный ордер, выберите ставку в поле «Ордер и комиссия тейкера» (акции × ставка × цена × (1 − цена); с выигрыша комиссии нет). Газ и проскальзывание не учитываются. Для дисциплины размера сверьте предложенную ставку с нашим <a href="/trade-expectancy-calculator/#kelly-calculator">калькулятором критерия Келли</a>, а расхождения цен между рынками ловите <a href="/arbitrage-calculator/">калькулятором арбитража</a>.`
        ],
      },
  },
  'lightning-network-fee-calculator': {
      en: {
        quickAnswer: `Enter the payment size in sats, a channel's base fee, ppm rate, and the number of hops to size a Lightning routing fee. Example: a 100,000-sat payment over 3 hops at 1 sat base + 100 ppm costs 11 sat per hop = 33 sat total (~{{3*(1+100000*100/1e6)/1e8*btc|usd:2}} at {{btc|usd}}/BTC), just 0.033% of the payment and ~94.1% cheaper than a typical 560-sat on-chain fee (4 sat/vB, the top of the 1–4 sat/vB range that was ordinary in December 2026).`,
        how: [
          `This Lightning Network Fee Calculator estimates what a Bitcoin payment costs to route across the Lightning Network instead of settling on-chain. Each forwarding node charges a fixed base fee plus a proportional rate, so the per-hop cost is base_fee + (amount times ppm divided by 1,000,000). It converts the base fee you enter in millisatoshis to sats (msat / 1000), adds the proportional part, then multiplies the per-hop fee by your number of hops to get the total routing fee in sats and in USD.`,
          `Alongside the total it shows the fee per hop, the fee as a percentage of the payment, and a rating from Negligible to High fee %. It then benchmarks against a typical on-chain transaction (assumed 560 sats: 4 sats/vB on a 140-vB spend, the top of the 1–4 sats/vB range that was ordinary in December 2026; when the mempool fills, rates can jump to 50 sats/vB or more, about 7,000 sats or {{50*140/1e8*btc|usd:2}} at {{btc|usd}}/BTC) and reports your percentage savings versus settling on layer 1. For converting any sat figure to dollars or another currency, pair it with our <a href="/converter/">crypto converter</a>.`
        ],
        inputs: [
          `Payment Amount (sats) is the value you are sending; Base Fee is entered in millisatoshis (1,000 msat = 1 sat) and represents the flat charge per channel; PPM Rate is the proportional fee in parts per million, so 100 ppm equals 0.01% of the amount; Number of Hops is how many forwarding nodes sit along the route; and BTC Price (USD) converts the sat fee into dollars. Quick-scenario presets cover Strike, Wallet of Satoshi, Phoenix, and a tiny tip.`,
          `The model assumes every hop charges the same base fee and ppm you entered, which is a simplification, real routes blend different node policies, and pathfinding may pick cheaper or more expensive channels. The on-chain comparison uses a fixed 560-sat estimate, so actual mempool fees vary with congestion. Self-hosted nodes can route at near-zero cost, while custodial wallets often add a 0.1–1% spread on top of the raw routing fee, which this tool does not include.`
        ],
      },
      ru: {
        quickAnswer: `Введите сумму платежа в сатоши, базовую комиссию канала, ставку ppm и число хопов, чтобы оценить комиссию маршрутизации в Lightning. Пример: платёж 100 000 сат через 3 хопа при базе 1 сат + 100 ppm стоит 11 сат за хоп = 33 сат всего (~{{3*(1+100000*100/1e6)/1e8*btc|rusd:2}} при {{btc|rusd}}/BTC), всего 0,033% от платежа и на ~94,1% дешевле типичной ончейн-комиссии в 560 сат (4 сат/vB — верх обычного для декабря 2026 года диапазона 1–4 сат/vB).`,
        how: [
          `Этот калькулятор оценивает, во сколько обойдётся маршрутизация платежа Bitcoin через Lightning Network вместо расчёта в ончейне. Каждый пересылающий узел берёт фиксированную базовую комиссию плюс пропорциональную ставку, поэтому стоимость за хоп равна базовая_комиссия + (сумма умножить на ppm разделить на 1 000 000). Он переводит введённую вами базовую комиссию из миллисатоши в сат (msat / 1000), прибавляет пропорциональную часть и умножает комиссию за хоп на число хопов, давая полную комиссию маршрутизации в сат и в USD.`,
          `Рядом с итогом он показывает комиссию за хоп, комиссию как процент от платежа и оценку от Незначительной до Высокий процент комиссии. Затем он сравнивает с типичной ончейн-транзакцией (принято 560 сат: 4 сат/vB при расходе 140 vB — верх обычного для декабря 2026 года диапазона 1–4 сат/vB; когда mempool переполняется, ставка может подскочить до 50 сат/vB и выше — около 7 000 сат, или {{50*140/1e8*btc|rusd:2}} при {{btc|rusd}}/BTC) и сообщает вашу процентную экономию по сравнению с расчётом на уровне 1. Чтобы перевести любую сумму в сат в доллары или другую валюту, используйте вместе с нашим <a href="/converter/">крипто-конвертером</a>.`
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