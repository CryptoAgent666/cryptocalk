import type { Lang } from './utils';
import type { SeoBodyContent } from './seo-body-text';

type ExtOverride = Pick<SeoBodyContent,
  'interpret' | 'scenarios' | 'checklist' | 'mistakes' |
  'benchmarks' | 'execution' | 'hygiene' | 'validation'
>;
type ExtContent = Partial<Record<Lang, ExtOverride>>;

export const calculatorSeoExt: Partial<Record<string, ExtContent>> = {
  'arbitrage-calculator': {
    en: {
      interpret: [
        `The headline output is net arbitrage profit, gross spread minus both trading fees and the withdrawal fee. Read it next to the break-even spread: that figure is the percentage price gap you must clear just to cover costs. If your gross spread percentage sits below break-even, the trade is a guaranteed loss no matter how large the position. A green +ROI is only meaningful if it survives transfer time and slippage, neither of which this static snapshot captures.`,
        `Net ROI is the honest number, not gross spread. A 0.5% gap on a $10,000 buy looks like $50, but two 0.1% fees (~$20) plus a ~$1 Bitcoin withdrawal (December 2026) leave about $29, a 0.29% return per round-trip. Compare your inputs against the <a href="/exchange-fees/">exchange fees calculator</a> to confirm the maker/taker tiers are real, and treat any net ROI under about 0.2% as noise that one bad fill will erase.`
      ],
      scenarios: [
        `CEX-to-CEX spot arbitrage is the core use case: you spot BTC cheaper on exchange A than the bid on exchange B, buy on A, withdraw, and sell on B. Enter both prices, both taker fees, and the network withdrawal fee to see whether the gap actually clears costs. This is also useful for vetting "guaranteed profit" arbitrage bot pitches, plug in their claimed spreads and watch fees swallow most of the edge.`,
        `Use it to compare venues before committing capital: test the same coin across several exchange pairs and keep only the route where net profit stays positive after a realistic withdrawal fee. It also models stablecoin de-peg trades and the spot leg of a cash-and-carry. For the per-leg coin quantities, the <a href="/converter/">crypto converter</a> helps you sanity-check that your amount and price decimals line up.`
      ],
      checklist: [
        `Before sending funds: 1) Confirm both prices are live bids/asks you can actually hit, not mid-market quotes. 2) Use taker fees, since arbitrage fills aggress the book. 3) Add the exact network withdrawal fee for the chain you will move on. 4) Check that order-book depth on the sell side absorbs your full size without walking the price down past break-even.`,
        `After calculating: if net ROI is positive but thin, ask whether the spread will survive the transfer. A BTC withdrawal can take 30–60 minutes across confirmations; an ERC-20 token a few minutes. During that window the sell price can move more than your entire margin, so only proceed when the buffer above break-even comfortably exceeds the asset's typical move over your transfer time.`
      ],
      mistakes: [
        `The biggest error is using maker fees or ignoring withdrawal cost entirely. Arbitrage fills are takers, so both legs pay the higher fee, and the fixed network fee hits hardest on small positions, a $5 withdrawal is 0.5% of a $1,000 trade by itself. Many "profitable" spreads turn negative the moment you enter honest taker fees on both sides plus the real on-chain cost.`,
        `The second mistake is treating the snapshot as risk-free. Real arbitrage windows close in seconds, while a cross-exchange transfer takes minutes, you are short the spread during the whole transfer. Thin order books add slippage the calculator cannot see: a size that moves the price 0.3% on the sell side can wipe a 0.5% gross gap. Retail cross-exchange arbitrage is usually unprofitable after these frictions.`
      ],
      benchmarks: [
        `Realistic cross-exchange spreads on liquid pairs (BTC, ETH) run 0.1–0.6% and rarely persist; anything above ~1% on a major usually signals stale data, a withdrawal halt, or a price you cannot actually fill. Major-exchange taker fees sit around 0.075–0.20% per leg, so two legs alone cost 0.15–0.40% before withdrawals, that is the floor your gross spread must beat.`,
        `Withdrawal fees vary wildly by network: a few cents on Solana or an L2, $1–$3 on many tokens, and a flat 0.000015–0.00008 BTC on the Bitcoin mainnet at major exchanges (about $0.75–$4 at $50,000 in December 2026; each exchange sets its own fee, so check before withdrawing). Annualized, even a clean 0.2% net per round-trip only compounds if you can repeat it many times daily, and each repeat re-incurs every fee. Verify your assumed gap with the <a href="/break-even-calculator/">break-even calculator</a> before assuming the route scales.`
      ],
      execution: [
        `Workflow: 1) Pre-fund both exchanges so no transfer is needed mid-trade, or accept transfer-time risk explicitly. 2) Read the live ask on the cheap venue and the live bid on the expensive one. 3) Enter both, both taker fees, and the withdrawal fee. 4) Proceed only if net profit clears break-even with a margin wider than the asset's typical move over your settlement window. 5) Buy, then immediately sell against pre-positioned balance.`,
        `Pre-positioning balances on both exchanges is what separates viable arbitrage from a gamble, it converts a minutes-long transfer into two near-simultaneous fills, then you rebalance inventory later when spreads are calm. If you cannot pre-fund, factor the round-trip withdrawal both ways into costs. Re-run the <a href="/exchange-fees/">exchange fees calculator</a> whenever your 30-day volume changes your taker tier.`
      ],
      hygiene: [
        `Log every executed round-trip: timestamp, both prices, fees paid on each leg, withdrawal cost, fill slippage versus the quote you entered, and realized net versus the calculator's estimate. Over a few dozen trades the gap between modeled and realized profit reveals your true slippage and how often spreads collapse before you fill, usually a sobering correction to the on-screen ROI.`,
        `Monitor exchange withdrawal status and fee schedules continuously, since both change without notice. A suspended withdrawal traps capital on the cheap side while the spread evaporates, and a quiet fee increase can flip your edge negative. Keep a running record of each venue's confirmation times so your break-even buffer reflects how long funds are actually exposed in transit.`
      ],
      validation: [
        `Final checks before moving funds: confirm the sell-side bid still exceeds your break-even spread at the moment of execution, not when you first spotted it. Verify the withdrawal network and that deposits are enabled on the receiving exchange, sending on a chain the destination does not credit is the most expensive arbitrage mistake there is. Confirm both your buy and sell sizes fit available depth.`,
        `Validate the net number against a second source: independently multiply your trade amount by fee A and the sale value (coins bought times the sell price) by fee B, then add the withdrawal fee, to confirm the calculator's Total Fees match. If net ROI is under roughly 0.2%, treat the opportunity as not worth the execution and transfer risk, one delayed confirmation or one thin fill will turn it into a loss.`
      ]
    },
    ru: {
      interpret: [
        `Главный результат — чистая прибыль от арбитража: валовой спред минус обе торговые комиссии и комиссия за вывод. Читайте его рядом со спредом безубыточности: эта цифра — разрыв в цене, который нужно превысить лишь для покрытия издержек. Если ваш валовой спред ниже безубыточности, сделка гарантированно убыточна при любом размере. Положительный ROI имеет смысл, только если переживёт время перевода и проскальзывание.`,
        `Чистый ROI — честное число, а не валовой спред. Разрыв 0,5% на покупке $10 000 выглядит как $50, но две комиссии по 0,1% (~$20) плюс вывод биткоина за ~$1 (декабрь 2026) оставляют около $29 — 0,29% за круг. Сверьте вводные с <a href="/exchange-fees/">калькулятором комиссий бирж</a> и считайте любой чистый ROI ниже 0,2% шумом, который сотрёт одно плохое исполнение.`
      ],
      scenarios: [
        `Спотовый арбитраж между биржами (CEX-CEX) — основной сценарий: вы видите BTC дешевле на бирже A, чем бид на бирже B, покупаете на A, выводите и продаёте на B. Введите обе цены, обе комиссии тейкера и сетевую комиссию за вывод, чтобы увидеть, покрывает ли разрыв издержки. Это также полезно для проверки обещаний арбитражных ботов о «гарантированной прибыли» — введите их заявленные спреды и увидите, как комиссии съедают большую часть преимущества.`,
        `Используйте для сравнения площадок перед вводом капитала: протестируйте одну монету на нескольких парах бирж и оставьте лишь маршрут, где чистая прибыль остаётся положительной после реалистичной комиссии за вывод. Калькулятор также моделирует сделки на депеге стейблкоинов. Для количества монет на каждой ноге <a href="/converter/">крипто-конвертер</a> помогает проверить, что десятичные знаки суммы и цены согласованы.`
      ],
      checklist: [
        `Перед отправкой средств: 1) Убедитесь, что обе цены — реальные биды/аски, которые вы можете исполнить, а не средние котировки. 2) Используйте комиссии тейкера, поскольку арбитраж агрессивно снимает стакан. 3) Добавьте точную сетевую комиссию за вывод для цепи, по которой будете переводить. 4) Проверьте, что глубина стакана на стороне продажи поглощает весь ваш объём, не опуская цену ниже безубыточности.`,
        `После расчёта: если чистый ROI положительный, но тонкий, спросите, переживёт ли спред перевод. Вывод BTC может занять 30–60 минут на подтверждения; токен ERC-20 — несколько минут. В это окно цена продажи может сдвинуться больше, чем вся ваша маржа, поэтому продолжайте, лишь когда буфер над безубыточностью с запасом превышает типичное движение актива за время вашего перевода.`
      ],
      mistakes: [
        `Самая большая ошибка — использовать комиссии мейкера или вовсе игнорировать стоимость вывода. Исполнения в арбитраже тейкерские, поэтому обе ноги платят более высокую комиссию, а фиксированная сетевая комиссия сильнее всего бьёт по малым позициям — вывод $5 сам по себе равен 0,5% сделки на $1 000. Многие «прибыльные» спреды становятся отрицательными в момент, когда вы вводите честные комиссии тейкера с обеих сторон плюс реальную ончейн-стоимость.`,
        `Вторая ошибка — считать снимок безрисковым. Реальные арбитражные окна закрываются за секунды, тогда как перевод между биржами занимает минуты — весь перевод вы в шорте по спреду. Тонкие стаканы добавляют проскальзывание, которое калькулятор не видит: объём, двигающий цену на 0,3% на стороне продажи, может стереть валовой разрыв в 0,5%. Розничный межбиржевой арбитраж обычно убыточен после этих трений.`
      ],
      benchmarks: [
        `Реалистичные межбиржевые спреды на ликвидных парах (BTC, ETH) составляют 0,1–0,6% и редко держатся; что-либо выше ~1% на крупном активе обычно сигнализирует об устаревших данных, остановленном выводе или цене, которую вы не сможете исполнить. Комиссии тейкера на крупных биржах около 0,075–0,20% на ногу, так что две ноги стоят 0,15–0,40% до вывода — это пол, который ваш валовой спред должен превзойти.`,
        `Комиссии за вывод сильно различаются по сети: несколько центов на Solana или L2, $1–$3 на многих токенах и фиксированные 0,000015–0,00008 BTC на основной сети Bitcoin (на крупных биржах в декабре 2026 года это около $0,75–$4 при $50 000; комиссию устанавливает сама биржа, проверяйте перед выводом). В годовом выражении даже чистые 0,2% за круг складываются, только если вы можете повторять это много раз в день — и каждый повтор заново несёт все комиссии. Проверьте предполагаемый разрыв <a href="/break-even-calculator/">калькулятором безубыточности</a>, прежде чем считать, что маршрут масштабируется.`
      ],
      execution: [
        `Рабочий процесс: 1) Заранее пополните обе биржи, чтобы перевод не требовался посреди сделки, или явно примите риск времени перевода. 2) Прочитайте живой аск на дешёвой площадке и живой бид на дорогой. 3) Введите обе цены, обе комиссии тейкера и комиссию за вывод. 4) Продолжайте, только если чистая прибыль превышает безубыточность с запасом шире типичного движения актива. 5) Купите, затем немедленно продайте против заранее размещённого баланса.`,
        `Предварительное размещение балансов на обеих биржах — то, что отличает жизнеспособный арбитраж от азартной игры: оно превращает многоминутный перевод в два почти одновременных исполнения, а инвентарь вы перебалансируете позже, когда спреды спокойны. Если пополнить заранее нельзя, заложите вывод в обе стороны в издержки. Перезапускайте <a href="/exchange-fees/">калькулятор комиссий бирж</a>, когда ваш 30-дневный объём меняет уровень тейкера.`
      ],
      hygiene: [
        `Записывайте каждый исполненный круг: метку времени, обе цены, комиссии на каждой ноге, стоимость вывода, проскальзывание исполнения относительно введённой котировки и фактический чистый результат против оценки калькулятора. За несколько десятков сделок разрыв между смоделированной и фактической прибылью выявит ваше реальное проскальзывание и то, как часто спреды схлопываются до вашего исполнения.`,
        `Непрерывно отслеживайте статус выводов и тарифные сетки бирж, поскольку и то и другое меняется без уведомления. Приостановленный вывод запирает капитал на дешёвой стороне, пока спред испаряется, а тихое повышение комиссии может обнулить ваше преимущество. Ведите учёт времени подтверждений каждой площадки, чтобы ваш буфер безубыточности отражал, сколько средства реально находятся под риском в транзите.`
      ],
      validation: [
        `Финальные проверки перед перемещением средств: убедитесь, что бид на стороне продажи всё ещё превышает ваш спред безубыточности в момент исполнения, а не когда вы его впервые заметили. Проверьте сеть вывода и что депозиты включены на принимающей бирже — отправка по цепи, которую получатель не зачисляет, — самая дорогая арбитражная ошибка из существующих. Подтвердите, что ваши объёмы покупки и продажи помещаются в доступную глубину.`,
        `Проверьте чистое число по второму источнику: независимо умножьте сумму сделки на комиссию биржи A, а выручку от продажи (купленные монеты × цена продажи) — на комиссию биржи B, затем прибавьте комиссию за вывод, чтобы подтвердить, что строка «Всего комиссий» совпадает. Если чистый ROI ниже примерно 0,2%, считайте возможность не стоящей риска исполнения и перевода — одно задержанное подтверждение или одно тонкое исполнение превратит её в убыток.`
      ]
    },
  },
  'stock-to-flow-calculator': {
    en: {
      interpret: [
        `The stock-to-flow ratio is simply existing supply divided by annual new issuance, so a reading of 56 means it would take roughly 56 years of current production to mine a quantity equal to today's circulating supply. Higher numbers signal greater scarcity. The model price is a power-law fit (price ≈ exp(3.21·ln(S2F) − 1.71)) that maps that ratio to a dollar figure, treat it as a historical curve, not a forecast.`,
        `The deviation row tells you how far the live price sits above or below that fitted curve: a positive percentage means the market trades richer than the model implies, negative means cheaper. Do not read this as a buy or sell signal. In 2022 the actual price fell more than 70% below the model line and stayed there, so a large gap is at least as likely to mean the model is wrong as the price. Pair it with our <a href="/stock-to-flow-calculator/#mayer-multiple-calculator">Mayer Multiple calculator</a> for a second, demand-aware lens.`
      ],
      scenarios: [
        `Pre-halving modelling: with current supply near 20.1M and flow around 164,250 BTC/year, the calculator shows today's ratio and the projected post-halving ratio once issuance halves. Use it to visualise how the next reward cut roughly doubles stock-to-flow and lifts the model price on paper, a useful teaching exercise for understanding why supply shocks matter, paired with the <a href="/halving-calculator/">halving calculator</a> for exact dates and block rewards.`,
        `Post-halving review: after a halving actually occurs, update the flow figure to the new annual issuance (e.g. ~82,000 BTC/year after 2028) and compare the fresh model price against where Bitcoin really trades. This is where the model earns or loses credibility, repeated large gaps between the projected uplift and reality are the honest takeaway, not a price target to act on.`
      ],
      checklist: [
        `Use it sensibly: 1) Confirm the supply figure matches a current source (around 20.1M and rising slowly toward the 21M cap). 2) Set flow to today's true annual issuance, not a stale pre-halving number. 3) Let the BTC price auto-fetch from CoinGecko or enter it manually. 4) Read the ratio first, the model price second, and the deviation last, in that order of reliability.`,
        `After reading the output: write down the deviation and revisit it in a few weeks rather than reacting to one snapshot. If the model price is many multiples away from the actual price, that gap is the signal to distrust the model, not to bet on convergence. Cross-check the narrative against a chart-based tool like our <a href="/stock-to-flow-calculator/#rainbow-chart-calculator">rainbow chart calculator</a>.`
      ],
      mistakes: [
        `The biggest mistake is treating the model price as a prediction. Stock-to-flow describes one variable, issuance scarcity, and ignores demand, regulation, liquidity, and macro entirely. From 2021 the live price diverged massively from the projected path and the original forecasts (six-figure floors) never materialised on schedule. Anyone sizing positions off the model number is trading a backward-looking curve fit, not a law of physics.`,
        `A second error is ignoring demand altogether. Scarcity only raises price if buyers show up; gold has a stock-to-flow near 60 yet does not perpetually moon, which shows scarcity alone is not destiny. Also avoid using stale inputs, plugging a pre-halving flow into a post-halving world halves the ratio and, through the power-law fit, cuts the model price roughly ninefold. Update both supply and flow before drawing any conclusion.`
      ],
      benchmarks: [
        `For context, Bitcoin's stock-to-flow has historically sat in the mid-50s to low-60s before a halving and roughly doubles afterward as issuance is cut in half. Gold's ratio is often cited around 60, the highest of the traditional monetary metals, while silver sits far lower near 20–30. These are reference points for intuition only, the calculator does not produce a gold or silver row, it just computes Bitcoin's own ratio.`,
        `On the model side, the fitted curve historically tracked Bitcoin's price within roughly an order of magnitude across multiple cycles, which is why it drew attention, but "within an order of magnitude" is a very loose fit for anything you would risk money on. Treat a deviation inside ±50% as the model being broadly in line, and anything beyond a few hundred percent as a sign the relationship has decoupled, as it did after 2022.`
      ],
      execution: [
        `A sensible review workflow is periodic, not reactive: check the ratio and deviation once a month or after major supply events rather than daily. Note the model price, the actual price, and the gap between them in a simple log. Over several readings you build a feel for how reliably (or not) the curve is tracking reality, which is far more honest than acting on any single deviation number.`,
        `Around halvings, run the calculator before and after the event using the projected post-halving flow, then revisit a few months later with real data. Comparing the projected uplift to the actual outcome is the most instructive use of the tool. For a broader "what changed" view of price scenarios, our <a href="/what-if/">what-if calculator</a> lets you model outcomes that do not depend on the S2F curve at all.`
      ],
      hygiene: [
        `Keep the inputs current. Bitcoin's supply grows every block, so refresh the supply figure occasionally toward the 21M ceiling, and reset the flow whenever a halving changes issuance, roughly every four years the annual mined amount halves. An outdated flow is the single most common reason the displayed ratio and model price drift away from anything meaningful.`,
        `Before reading the deviation, reload the page or type a fresh quote into the BTC Price field: the CoinGecko price is fetched once when the page opens, there is no refresh button, and Reset clears the price instead of fetching it again. If the fetch fails, enter a current price manually rather than leaving the field blank. Treat the whole exercise as educational housekeeping, a periodic scarcity snapshot, not a live trading dashboard.`
      ],
      validation: [
        `Sanity-check the model output against reality before you trust it. If the model price reads, say, ten times the actual market price, that does not mean Bitcoin is "due" to rise tenfold, it means the curve and the market disagree, and the market is the thing you can actually transact at. The model is the lens; the live price is the fact.`,
        `Validate the ratio itself with a quick mental check: supply divided by flow should land around 120 for Bitcoin at today's issuance (about 246 after the 2028 halving), not in the thousands or below one. If it looks wrong, you have likely entered flow in the wrong units (e.g. daily instead of annual). And remember the model lost credibility precisely because it kept being validated against price and kept failing after 2022, so weight outside evidence over the curve.`
      ]
    },
    ru: {
      interpret: [
        `Отношение stock-to-flow — это существующее предложение, делённое на годовую новую эмиссию: значение 56 означает, что при текущей добыче понадобится около 56 лет, чтобы намайнить количество, равное сегодняшнему обороту. Чем выше число, тем больше дефицит. Модельная цена — это степенная аппроксимация (цена ≈ exp(3,21·ln(S2F) − 1,71)) — относитесь к ней как к исторической кривой, а не к прогнозу.`,
        `Строка отклонения показывает, насколько реальная цена выше или ниже этой кривой: плюс значит, что рынок торгуется дороже модели, минус — дешевле. Не воспринимайте это как сигнал к покупке или продаже. В 2022 году реальная цена упала более чем на 70% ниже линии модели, так что большой разрыв скорее означает ошибку модели. Сочетайте это с нашим <a href="/stock-to-flow-calculator/#mayer-multiple-calculator">калькулятором Mayer Multiple</a>.`
      ],
      scenarios: [
        `Моделирование до халвинга: при предложении около 20,1 млн и потоке примерно 164 250 BTC в год калькулятор показывает текущее отношение и прогнозируемое после халвинга, когда эмиссия уменьшится вдвое. Это помогает увидеть, как очередное сокращение почти удваивает stock-to-flow, вместе с <a href="/halving-calculator/">калькулятором халвинга</a> для точных дат.`,
        `Анализ после халвинга: когда халвинг уже произошёл, обновите поток до новой годовой эмиссии (например ~82 000 BTC после 2028) и сравните модельную цену с тем, где Bitcoin реально торгуется. Именно здесь модель завоёвывает или теряет доверие — повторяющиеся большие разрывы и есть честный вывод, а не ценовая цель.`
      ],
      checklist: [
        `Используйте разумно: 1) Убедитесь, что цифра предложения соответствует актуальному источнику (около 20,1 млн, растёт к потолку 21 млн). 2) Установите поток на сегодняшнюю реальную годовую эмиссию, а не на устаревшее значение до халвинга. 3) Дайте цене BTC подтянуться из CoinGecko или введите вручную. 4) Сначала читайте отношение, затем модельную цену, в последнюю очередь отклонение.`,
        `После прочтения результата: запишите отклонение и вернитесь к нему через несколько недель, а не реагируйте на один снимок. Если модельная цена во много раз отличается от реальной, этот разрыв — сигнал не доверять модели. Сверьте картину с нашим <a href="/stock-to-flow-calculator/#rainbow-chart-calculator">калькулятором радужного графика</a>.`
      ],
      mistakes: [
        `Самая большая ошибка — воспринимать модельную цену как прогноз. Stock-to-flow описывает лишь одну переменную — дефицит эмиссии — и полностью игнорирует спрос, регулирование, ликвидность и макроэкономику. С 2021 года реальная цена сильно отклонилась от прогнозируемого пути, и исходные прогнозы так и не сбылись вовремя.`,
        `Вторая ошибка — игнорировать спрос. Дефицит повышает цену, только если появляются покупатели; у золота stock-to-flow около 60, но оно не растёт бесконечно. Избегайте и устаревших данных: подстановка потока до халвинга в мир после халвинга вдвое занижает отношение, а из-за степенной аппроксимации — примерно в девять раз занижает модельную цену. Обновляйте и предложение, и поток перед любыми выводами.`
      ],
      benchmarks: [
        `Для контекста: stock-to-flow Bitcoin исторически был в диапазоне от 50 до чуть выше 60 перед халвингом и удваивается после. У золота его называют около 60 — самое высокое среди денежных металлов, тогда как серебро значительно ниже, около 20–30. Это лишь ориентиры: калькулятор не выводит строку золота или серебра.`,
        `Что касается модели, подобранная кривая исторически отслеживала цену Bitcoin в пределах примерно одного порядка величины на протяжении нескольких циклов — но «в пределах порядка» это очень рыхлое соответствие для того, чем вы рискуете деньгами. Считайте отклонение в пределах ±50% соответствием модели, а за пределами нескольких сотен процентов — признаком расхождения, как после 2022 года.`
      ],
      execution: [
        `Разумный процесс анализа периодичен, а не реактивен: проверяйте отношение и отклонение раз в месяц или после крупных событий с предложением, а не ежедневно. Записывайте модельную цену, реальную цену и разрыв между ними в простой журнал. За несколько замеров вы почувствуете, насколько кривая отслеживает реальность, что честнее, чем действовать по одной цифре отклонения.`,
        `Вокруг халвингов запускайте калькулятор до и после события, используя прогнозируемый поток, и возвращайтесь через несколько месяцев с реальными данными. Сравнение прогнозируемого роста с фактическим результатом — самое поучительное применение. Для более широких ценовых сценариев наш <a href="/what-if/">гипотетический калькулятор</a> моделирует исходы, не зависящие от кривой S2F.`
      ],
      hygiene: [
        `Держите вводные данные актуальными. Предложение Bitcoin растёт с каждым блоком, поэтому время от времени обновляйте его в сторону потолка 21 млн и сбрасывайте поток, когда халвинг меняет эмиссию — примерно раз в четыре года годовой объём добычи уменьшается вдвое. Устаревший поток — самая частая причина, по которой показанное отношение и модельная цена теряют смысл.`,
        `Перед чтением отклонения перезагрузите страницу или введите свежую котировку в поле Цена BTC ($): цена CoinGecko загружается один раз при открытии страницы, кнопки обновления нет, а Сброс очищает цену, а не загружает её заново. Если загрузка не удалась, введите текущую цену вручную, а не оставляйте поле пустым. Относитесь ко всему упражнению как к образовательному обслуживанию — периодическому снимку дефицита — а не к торговой панели в реальном времени.`
      ],
      validation: [
        `Проверяйте вывод модели на соответствие реальности, прежде чем доверять. Если модельная цена в десять раз выше рыночной, это не значит, что Bitcoin «должен» вырасти в десять раз — это значит, что кривая и рынок расходятся, а рынок и есть то, где вы реально можете совершать сделки. Модель — это линза; реальная цена — факт.`,
        `Проверьте само отношение быстрым устным расчётом: предложение, делённое на поток, должно давать для Bitcoin около 120 при нынешней эмиссии (около 246 после халвинга 2028 года), а не тысячи и не меньше единицы. Если выглядит неверно, вы, вероятно, ввели поток в неверных единицах (дневной вместо годового). И помните, что модель потеряла доверие именно потому, что после 2022 года постоянно не проходила проверку ценой.`
      ]
    },
  },
  'converter': {
    en: {
      interpret: [
      "The converter's primary output is the mid-market rate, compare it to your exchange's actual quote before trading. A gap over 0.5% signals stale data or high spread; refresh the page and recheck. Watch direction: if the converted amount looks unexpectedly large or small, verify the decimal placement and that both currency fields show your intended assets.",
      "Use the converted value as a sanity check, not an execution price. For large orders, multiply the output by your expected slippage percentage (0.05–0.3% for liquid pairs, 0.5–2% for thin markets) to estimate the actual fill cost. Run the result through our <a href=\"/profit-calculator/\">profit calculator</a> to see how fees and spreads affect your net gain. For tokens priced below $0.01, small rounding differences can represent meaningful percentage errors, verify with a higher-precision source."
      ],
      scenarios: [
      "Pre-trade sizing: convert your planned fiat budget to coin quantity before entering the exchange order form to avoid decimal errors under time pressure. Invoice payments: when billing a client in crypto, use the converter to lock in the fiat equivalent on the invoice date and document the rate for accounting records.",
      "Portfolio valuation: run each holding through the converter to a common fiat base (USD or EUR) to see total current portfolio value without logging into every exchange. Tax reporting: convert the value of crypto received on a specific date to fiat to establish the cost basis required for <a href=\"/tax-calculator/\">crypto tax filings</a>."
      ],
      checklist: [
      "Before using the converted value: 1) Confirm the price was fetched within the last 60 seconds. 2) Verify both currency fields show the correct asset — USDC and USDT look identical but are different tokens. 3) Check that the amount field decimal is correct, a misplaced decimal changes the result by 10× or 100×.",
      "After conversion: add your exchange's spread to estimate actual fill price. For major pairs this is 0.05–0.2%; for altcoins 0.5–3%. Do not submit a trade order using the raw converter output as the expected price, treat it as a pre-trade estimate."
      ],
      mistakes: [
      "The most frequent mistake is treating the mid-market rate as the execution price. All exchanges apply a spread, the gap between buy and sell, which means you pay slightly more buying and receive slightly less selling. For illiquid altcoins the spread can be 1–5%, making the converter output a significant underestimate of actual costs.",
      "Another common error is converting at one price and executing minutes later after the market moved. In fast markets, even a 30-second delay can result in a materially different fill. Refresh the converter immediately before entering the order value into your exchange, especially during news events or when price moves exceed 1% in 5 minutes."
      ],
      benchmarks: [
      "Compare the converter's CoinGecko rate to your exchange's mid-market rate for the same asset. For major pairs (BTC/USD, ETH/USD), the difference should be under 0.2%. If it exceeds 0.5%, CoinGecko data may be slightly delayed, acceptable for planning but not for precise execution pricing.",
      "For fiat-to-crypto conversions, benchmark the output against your exchange's 'buy' price. Card purchase fees on exchanges typically run 1.5–3.5% above mid-market, seeing this premium quantified helps you decide whether to fund via bank transfer and trade (usually 0.1–0.3% cost) versus paying the card convenience fee."
      ],
      execution: [
      "Standard pre-trade workflow: open converter → enter fiat budget → note coin quantity → switch to exchange → enter that quantity as order size → compare exchange quote to converter rate → proceed if within 0.2%, refresh if difference exceeds 0.5%. This 30-second step eliminates mis-sized orders and protects against decimal errors.",
      "For recurring conversions (monthly <a href=\"/dca-calculator/\">DCA purchases</a>, recurring invoice payments), record each converted rate with a timestamp. Over time, this log serves dual purposes: it documents your cost basis for tax reporting and reveals whether your recurring purchases are timed effectively or consistently catching unfavorable intraday prices."
      ],
      hygiene: [
      "CoinGecko prices refresh every 30–60 seconds. Reload the converter between each use during high-volatility sessions to avoid working with stale data. Bookmark the converter on your phone for quick access during time-sensitive situations.",
      "For tax and accounting purposes, screenshot or export each conversion used for a transaction, capturing the date, time, pair, amounts, and mid-market rate. This audit trail supports cost basis documentation and fiat-equivalent calculations required in most tax jurisdictions."
      ],
      validation: [
      "Final validation before using a conversion result: confirm the asset symbol matches your intended asset (e.g., BTC vs WBTC, USDC vs USDT). Verify the output via mental math — 0.1 ETH at $1,500/ETH should show $150, not $15 or $1,500. If the numbers don't match, re-enter the amount carefully.",
      "After conversion, validate against a secondary source (your exchange's spot price or another tracker). If two sources agree within 0.2%, proceed confidently. If they differ by more than 1%, investigate before placing any order."
      ],
    },
    ru: {
      interpret: [
      "Основной выход конвертера — среднерыночный курс. Сравните его с реальной котировкой биржи перед торговлей. Разница свыше 0,5% сигнализирует об устаревших данных или широком спреде — обновите страницу.",
      "Используйте конвертированное значение как ориентир, а не как цену исполнения. Для крупных ордеров умножьте результат на ожидаемый процент проскальзывания для оценки реальной стоимости исполнения. Пропустите результат через наш <a href=\"/ru/kalkulyator-pribyli-kripto/\">калькулятор прибыли</a>, чтобы увидеть влияние комиссий и спредов на чистую прибыль."
      ],
      scenarios: [
      "Предторговый расчёт размера: переведите запланированный фиатный бюджет в количество монет до ввода ордера — это устранит ошибки десятичных знаков. Оплата счетов: зафиксируйте фиатный эквивалент на дату счёта для бухгалтерии.",
      "Оценка портфеля: переведите каждую позицию в общую фиатную базу для просмотра совокупной стоимости без входа на каждую биржу. Налоговая отчётность: переводите стоимость полученных криптоактивов в фиат для определения базовой стоимости, необходимой для <a href=\"/ru/kalkulyator-nalogov-kripto/\">расчёта налогов на криптовалюту</a>."
      ],
      checklist: [
      "Перед использованием результата: 1) убедитесь, что цена загружена не более 60 секунд назад; 2) проверьте, что оба поля отображают нужные активы; 3) проверьте правильность десятичной точки.",
      "После конвертации: прибавьте спред биржи для оценки реальной цены исполнения. Для основных пар — 0,05–0,2%; для альткоинов — 0,5–3%."
      ],
      mistakes: [
      "Наиболее частая ошибка — принимать среднерыночный курс за цену исполнения. Все биржи применяют спред. Для малоликвидных альткоинов спред может составлять 1–5%.",
      "Другая ошибка — конвертировать по одной цене, а исполнить сделку позже после движения рынка. Обновляйте конвертер непосредственно перед вводом суммы на бирже."
      ],
      benchmarks: [
      "Сравните курс CoinGecko с среднерыночным курсом вашей биржи для того же актива. Для основных пар расхождение не должно превышать 0,2%.",
      "Для конвертации фиата в криптовалюту сравните результат с ценой «купить» на бирже. Комиссии при покупке картой обычно на 1,5–3,5% выше среднерыночного курса."
      ],
      execution: [
      "Стандартный процесс: открыть конвертер → ввести фиатный бюджет → записать количество монет → перейти на биржу → ввести это количество как размер ордера → сравнить котировку с курсом конвертера.",
      "Для регулярных конвертаций (ежемесячные <a href=\"/ru/kalkulyator-dca/\">DCA-покупки</a>, оплата счетов) фиксируйте каждый курс с временной меткой для документации базовой стоимости и налоговой отчётности."
      ],
      hygiene: [
      "Цены CoinGecko обновляются каждые 30–60 секунд. Перезагружайте конвертер в периоды высокой волатильности. Добавьте его в закладки на телефоне.",
      "Для налоговых целей сохраняйте скриншот каждой конвертации с датой, временем, парой, суммами и курсом."
      ],
      validation: [
      "Финальная проверка: убедитесь, что символ актива соответствует нужному активу. Проверьте результат мысленным подсчётом.",
      "После конвертации сверьтесь с дополнительным источником. При расхождении более 1% выясните причину перед размещением ордера."
      ],
    },
  },

  'profit-calculator': {
    en: {
      interpret: [
      "Net profit or loss is shown after subtracting total buy cost (price × quantity + buy fees) from total sell proceeds (price × quantity − sell fees). A positive number means a realized gain; a negative number is a loss. The percentage return uses your total investment as the denominator, so a small position with a large gain can look impressive in percentage terms while contributing little in dollar impact.",
      "Pay attention to the Total Fees row, for small trades under $500, fees often consume 1–3% of the profit. If your fee percentage exceeds your price gain, the trade is net negative regardless of price movement. The <a href=\"/profit-calculator/\">ROI figure</a> includes fees by default; check whether your broker or exchange charges additional withdrawal or conversion fees not captured here."
      ],
      scenarios: [
      "Realized P&L tracking: after each trade close, enter the exact fill prices and fees from your exchange history to log your actual profit or loss per position. The calculator does not save trades, so copy each result into your own spreadsheet to build a running tally you can filter by asset or date range for performance review.",
      "Pre-trade breakeven: this calculator does not solve for a break-even price directly, but you can enter your intended buy price, quantity and fee rates, then raise the sell price until the result turns from Loss to Profit. Use our <a href=\"/break-even-calculator/\">break-even calculator</a> before entering a position to set a realistic minimum exit target and avoid trades where the required gain exceeds the realistic price move."
      ],
      checklist: [
      "Before calculating: 1) Use actual fill prices from your exchange, not the price shown at time of entry. 2) Include ALL fees: maker/taker fee on buy, same on sell, and any network/withdrawal fees. 3) For multi-leg entries (multiple buys at different prices), calculate average cost basis first.",
      "After calculating: verify the fee total looks realistic (typically 0.1–0.6% per side on spot markets). If the profit percentage looks extreme (>100% in a short period), double-check you haven't confused quantity and price fields, a common data-entry error."
      ],
      mistakes: [
      "The most common error is omitting fees or using round-number approximations. Even a 0.1% maker fee on both legs of a $10,000 trade is $20 in fees, real money that inflates your apparent profit if ignored. Always enter the exact fee rate shown in your exchange's trade history.",
      "Confusing unrealized and realized profit: the calculator computes realized P&L for a closed trade. Applying it to an open position using the current price gives an estimate, not a locked-in result. Markets can reverse; only use realized figures for accounting and tax reporting."
      ],
      benchmarks: [
      "For active traders, a healthy win rate is 50–60% with an average win-to-loss ratio of 1.5:1 or better, meaning average profitable trades earn 50% more than average losers. If your average profit per winning trade from this calculator is smaller than your average loss, review your exit strategy before increasing position size.",
      "Compare your net percentage returns to a benchmark buy-and-hold position in BTC over the same period. If active trading produces lower net returns than simply holding BTC, transaction costs or poor timing are eroding your edge. Use this calculator to measure that cost over 20+ trades before concluding."
      ],
      execution: [
      "Recommended workflow: export trade history CSV from your exchange → for each closed trade, enter buy price, sell price, quantity, and fee rates → record the net P&L in a spreadsheet → aggregate weekly or monthly to identify trending performance.",
      "For tax purposes: run this calculator for every trade in the tax year. Group results by asset. Separate short-term (held under 1 year) and long-term gains. Use our <a href=\"/tax-calculator/\">crypto tax calculator</a> to net your gains against losses before applying your jurisdiction's capital gains rate."
      ],
      hygiene: [
      "Keep fee rates current, exchanges periodically change fee tiers. If your 30-day trading volume crosses a tier threshold, your effective rate drops. Re-enter trades using the new rate if you are comparing monthly performance.",
      "Archive your input data (entry price, exit price, quantity, fee rate, date) alongside the calculated result. If your exchange deletes trade history after 6–12 months, you lose the ability to recalculate, critical for multi-year tax reporting."
      ],
      validation: [
      "Cross-check the calculator result against your exchange's own P&L display for the same trade. Differences under 0.5% are typically rounding. Differences over 1% suggest a fee input error, re-enter the fee as a percentage (e.g., 0.1 not 10 for a 0.1% fee).",
      "For large trades, verify by manual calculation: (Sell price × Qty) − (Buy price × Qty) − (Buy fee) − (Sell fee) = Net profit. If your manual result matches within $0.01, the calculator input is correct."
      ],
    },
    ru: {
      interpret: [
      "Чистая прибыль или убыток отображается после вычитания общей стоимости покупки (цена × количество + комиссии покупки) из выручки от продажи (цена × количество − комиссии продажи). Положительное число означает реализованную прибыль; отрицательное — убыток. Процентная доходность использует ваши общие инвестиции в качестве знаменателя.",
      "Обращайте внимание на строку Всего комиссий — для небольших сделок до $500 комиссии часто съедают 1–3% прибыли. Если ваш процент комиссии превышает прирост цены, сделка является чисто убыточной вне зависимости от движения цены. Показатель ROI по умолчанию включает комиссии."
      ],
      scenarios: [
      "Учёт реализованного P&L: после закрытия каждой сделки вводите точные цены исполнения и комиссии из истории биржи для записи фактической прибыли или убытка по каждой позиции. Калькулятор не сохраняет сделки, поэтому переносите каждый результат в свою таблицу: так получится накопительный учёт, который можно фильтровать по активу или диапазону дат.",
      "Точка безубыточности перед сделкой: калькулятор не вычисляет цену безубыточности напрямую, но можно ввести планируемую цену покупки, количество и комиссии и повышать цену продажи, пока результат не сменится с «Убыток» на «Прибыль». Проверяйте актуальные курсы через наш <a href=\"/converter/\">конвертер криптовалют</a> перед входом в позицию для установки реалистичной минимальной цели выхода."
      ],
      checklist: [
      "Перед расчётом: 1) Используйте фактические цены исполнения с биржи. 2) Включайте ВСЕ комиссии: мейкер/тейкер при покупке и продаже, сетевые и комиссии за вывод. 3) Для многоногих входов сначала рассчитайте среднюю себестоимость.",
      "После расчёта: убедитесь, что итог комиссий выглядит реалистично (обычно 0.1–0.6% на сторону на спотовых рынках). Если процент прибыли выглядит экстремальным, проверьте, не перепутали ли вы поля количества и цены."
      ],
      mistakes: [
      "Наиболее распространённая ошибка — пропуск комиссий или использование приближённых круглых чисел. Даже комиссия мейкера 0.1% с обеих сторон сделки на $10 000 — это $20 — реальные деньги, которые завышают видимую прибыль, если их игнорировать.",
      "Путаница нереализованной и реализованной прибыли: калькулятор вычисляет реализованный P&L для закрытой сделки. Применение его к открытой позиции по текущей цене даёт оценку, а не зафиксированный результат. Используйте реализованные цифры только для бухгалтерии и налоговой отчётности."
      ],
      benchmarks: [
      "Для активных трейдеров здоровый коэффициент побед составляет 50–60% при среднем соотношении выигрыш/проигрыш 1.5:1 или лучше. Если ваша средняя прибыль на выигрышную сделку меньше средних потерь, пересмотрите стратегию выхода.",
      "Сравните свои чистые процентные доходы с позицией «купить и держать» BTC за тот же период — стратегия <a href=\"/ru/kalkulyator-dca/\">DCA</a> может оказаться эффективнее. Если активная торговля даёт более низкие чистые доходы, транзакционные издержки или плохой тайминг съедают ваше преимущество."
      ],
      execution: [
      "Рекомендуемый рабочий процесс: экспортируйте CSV истории сделок с биржи → для каждой закрытой сделки введите цену покупки, цену продажи, количество и ставки комиссий → записывайте чистый P&L в таблицу → агрегируйте еженедельно или ежемесячно.",
      "Для налоговых целей: запускайте этот калькулятор для каждой сделки в налоговом году. Группируйте результаты по активу. Разделяйте краткосрочный (менее 1 года) и долгосрочный доход. Используйте наш <a href=\"/ru/kalkulyator-nalogov-kripto/\">калькулятор налогов</a> для компенсации прибыли убытками перед применением ставки налога на прирост капитала."
      ],
      hygiene: [
      "Держите ставки комиссий актуальными — биржи периодически меняют уровни комиссий. Если ваш 30-дневный объём торгов пересекает пороговое значение уровня, ваша эффективная ставка снижается.",
      "Архивируйте входные данные (цена входа, цена выхода, количество, ставка комиссии, дата) вместе с рассчитанным результатом. Если биржа удаляет историю сделок через 6–12 месяцев, вы теряете возможность пересчёта."
      ],
      validation: [
      "Сверьте результат калькулятора с отображением P&L вашей биржи для той же сделки. Различия менее 0.5% обычно являются погрешностью округления. Различия более 1% указывают на ошибку ввода комиссии.",
      "Для крупных сделок проверьте вручную: (Цена продажи × Кол-во) − (Цена покупки × Кол-во) − (Комиссия покупки) − (Комиссия продажи) = Чистая прибыль."
      ],
    },
  },
  'mining-calculator': {
    en: {
      interpret: [
      "Daily revenue is calculated as: (your hashrate / network total hashrate) × block reward × blocks per day × coin price. This assumes you consistently hold the same share of network hashrate, in reality, difficulty adjusts every 2016 blocks (≈2 weeks for Bitcoin), so your share changes as miners join or leave. Treat the output as a rolling average estimate, not a fixed daily income.",
      "Pay close attention to the profit figure after electricity costs. If net daily profit is negative, your operation loses money at the current coin price even before hardware depreciation. The hardware payback period (months to ROI) is the most critical long-run metric, if it exceeds 18 months, price volatility makes recovery uncertain."
      ],
      scenarios: [
      "Pre-purchase evaluation: before buying mining hardware, pick the model in the ASIC Miner list (or enter its hashrate and power draw), your electricity rate and the price you would pay as Hardware Cost; the BTC price is pulled live, so there is no coin price to enter. Compare the break-even period across several ASIC models to identify the most profitable option at current difficulty.",
      "Threshold price analysis: the calculator has no reverse mode and its BTC price comes from the live feed, but you can derive the minimum coin price needed to break even on electricity alone yourself: divide the daily electricity cost by the daily BTC revenue. This is your \"shutdown price\" — if the coin falls below it, mining at a loss destroys more value than simply buying and holding."
      ],
      checklist: [
      "Before running the calculation: 1) Confirm your electricity rate in kWh, use our <a href=\"/mining-calculator/\">electricity cost calculator</a> or check your bill for the correct tariff including time-of-use charges. 2) Use your miner's real-world hashrate from monitoring software, not the spec sheet, since hashrate degrades with heat. 3) Factor in pool fees (typically 1–2%) which reduce gross revenue.",
      "After calculating: add hardware depreciation to your cost model. ASICs lose 50–80% of value in the first year; GPUs 30–50%. Divide hardware cost by expected lifespan (months) and add it as a daily cost to get true daily profit after hardware amortization."
      ],
      mistakes: [
      "Using the coin's current price without scenario-testing lower prices is the most dangerous mistake. Mining revenue is fixed in coin terms but your electricity bill is fixed in fiat. A 50% price drop can turn a profitable operation into a major cash drain within weeks. Always model it at 50% and 30% of the current price: the BTC price here is live and cannot be edited, so multiply the Revenue (USD) figures by 0.5 and 0.3 and subtract the same electricity cost.",
      "Ignoring difficulty increases: as more miners join a network after a price rise, difficulty increases and your effective hashrate share falls. For a rapidly growing network, conservatively add 1–3% monthly difficulty growth to your projection (difficulty rose about 2% a month on average from the April 2024 halving to mid-2026, then dipped) and recalculate expected revenue over 6 months by hand: the difficulty here is pulled live and cannot be edited, and revenue falls in proportion, so 10% more difficulty means dividing the revenue figures by 1.1. Use our <a href=\"/halving-calculator/\">halving calculator</a> to also factor in upcoming block reward reductions."
      ],
      benchmarks: [
      "A healthy mining operation achieves electricity cost below 60% of gross revenue, leaving 40%+ margin for hardware, overhead, and profit. If electricity alone consumes more than 80% of revenue, the operation is fragile and a 20% price drop will make it unprofitable.",
      "Compare your cost per coin mined (total daily costs / coins mined per day) against the current spot price and the network's average mining cost (often published by on-chain analysts). If you're above the network average, your operation is below-average efficiency."
      ],
      execution: [
      "Step-by-step process: 1) Get your miner's exact power draw with a kill-a-watt meter (not the spec). 2) Pull your current electricity rate from your latest bill. 3) Check the difficulty and block reward shown in the calculator's info bar against a block explorer (difficulty is pulled live and the block reward is fixed at 3.125 BTC; neither can be edited). 4) Enter your hashrate, power draw, electricity rate, pool fee and hardware cost. 5) Compare daily profit to a buy-the-coin alternative with the same budget using our <a href=\"/profit-calculator/\">ROI calculator</a>.",
      "Automate tracking: reopen the calculator weekly, since it pulls fresh difficulty and price data each time it loads, and log the daily profit. Plot daily profit over time to identify when the operation crosses into unprofitability before it becomes a cash problem."
      ],
      hygiene: [
      "Recalculate after every network difficulty adjustment (every ~2 weeks for Bitcoin). A 10% difficulty increase reduces your daily coin output by ~10%. Staying current prevents false confidence in outdated profitability figures.",
      "Keep records of your actual electricity bills and coin output from your pool dashboard. Compare monthly actuals to calculator estimates, consistent discrepancies reveal an error in your input assumptions worth correcting."
      ],
      validation: [
      "Cross-check estimated daily coin output against your mining pool's reported shares and earnings for the same period. If your pool earnings are 10%+ below the calculator estimate, check for rejected shares, pool fees, or orphaned blocks reducing your effective output.",
      "Validate electricity cost by comparing the calculated monthly cost (daily kWh × 30 × rate) against your actual electricity bill. A match within 5% confirms your power draw estimate is accurate."
      ],
    },
    ru: {
      interpret: [
      "Суточный доход рассчитывается как: (ваш хешрейт / общий хешрейт сети) × вознаграждение за блок × блоков в день × цена монеты. Это предполагает, что вы последовательно сохраняете одинаковую долю хешрейта сети. Сложность корректируется каждые 2016 блоков (≈2 недели для Bitcoin).",
      "Обращайте особое внимание на показатель прибыли после затрат на электроэнергию. Если чистая суточная прибыль отрицательна, ваша операция теряет деньги при текущей цене монеты даже до амортизации оборудования. Срок окупаемости оборудования — наиболее критичный долгосрочный показатель."
      ],
      scenarios: [
      "Оценка перед покупкой: перед приобретением майнингового оборудования выберите модель в списке ASIC-майнер (или введите хешрейт и потребление энергии), ваш тариф на электроэнергию и цену покупки в поле «Стоимость оборудования (необязательно)»; цена BTC подтягивается онлайн, поэтому вводить цену монеты не нужно. Сравните сроки окупаемости по нескольким моделям ASIC, чтобы определить наиболее прибыльный вариант.",
      "Анализ пороговой цены: обратного режима у калькулятора нет, а цена BTC берётся из онлайн-потока, но минимальную цену монеты, необходимую для безубыточности только по электроэнергии, можно найти самостоятельно: разделите суточные затраты на электричество на суточный доход в BTC. Это ваша \"цена отключения\". Сравните со стратегией <a href=\"/dca-calculator/\">DCA</a>, чтобы определить, эффективнее ли покупать монеты напрямую."
      ],
      checklist: [
      "Перед расчётом: 1) Уточните тариф на электроэнергию в кВт·ч по своему счёту. 2) Используйте реальный хешрейт майнера из программы мониторинга. 3) Учтите комиссию пула (обычно 1–2%), которая уменьшает валовой доход.",
      "После расчёта: добавьте амортизацию оборудования в модель затрат. ASIC-майнеры теряют 50–80% стоимости в первый год; GPU — 30–50%. Разделите стоимость оборудования на ожидаемый срок службы и добавьте как ежедневные затраты."
      ],
      mistakes: [
      "Использование текущей цены монеты без тестирования сценариев более низких цен — наиболее опасная ошибка. Доход от майнинга фиксирован в монетах, но счёт за электроэнергию — в фиатных деньгах. Всегда моделируйте при 50% и 30% текущей цены: цена BTC здесь подтягивается онлайн и не редактируется, поэтому умножьте показатели «Доход (USD)» на 0,5 и 0,3 и вычтите те же затраты на электричество.",
      "Игнорирование роста сложности: по мере присоединения новых майнеров к сети после роста цены сложность увеличивается, а ваша эффективная доля хешрейта падает. Консервативно добавьте 1–3% ежемесячного роста сложности к прогнозу вручную: сложность здесь подтягивается онлайн и не редактируется, а доход падает пропорционально, так что рост сложности на 10% означает деление дохода на 1,1."
      ],
      benchmarks: [
      "Здоровая майнинговая операция достигает стоимости электроэнергии ниже 60% валового дохода, оставляя более 40% маржи на оборудование, накладные расходы и прибыль.",
      "Сравните свою стоимость за добытую монету (общие суточные затраты / монет добыто в сутки) с текущей спотовой ценой и средними затратами на майнинг в сети."
      ],
      execution: [
      "Пошаговый процесс: 1) Получите точное потребление энергии майнера с ваттметром. 2) Узнайте текущий тариф из последнего счёта. 3) Сверьте сложность и награду за блок, которые показывает калькулятор, с блокчейн-обозревателем (сложность подтягивается онлайн, награда зафиксирована на 3,125 BTC; ни то, ни другое не редактируется). 4) Введите хешрейт, потребление, тариф, комиссию пула и стоимость оборудования. 5) Сравните суточную прибыль с альтернативой покупки монеты через наш <a href=\"/profit-calculator/\">калькулятор прибыли</a>.",
      "Автоматизируйте отслеживание: открывайте калькулятор заново каждую неделю — при каждой загрузке он подтягивает свежие данные о сложности и цене — и записывайте суточную прибыль. Стройте график суточной прибыли во времени, чтобы заранее выявлять момент перехода в убыточность."
      ],
      hygiene: [
      "Пересчитывайте после каждой корректировки сложности сети (раз в ≈2 недели для Bitcoin). Рост сложности на 10% снижает суточный объём добычи монет на ≈10%.",
      "Ведите записи фактических счетов за электроэнергию и объёма добычи монет из дашборда пула. При продаже добытых монет вводите доход в наш <a href=\"/ru/kalkulyator-nalogov-kripto/\">калькулятор налогов</a> для определения налоговых обязательств."
      ],
      validation: [
      "Проверяйте расчётный суточный объём добычи монет, сверяя его с данными пула о шерах и доходе за тот же период.",
      "Проверяйте стоимость электроэнергии, сравнивая расчётные ежемесячные затраты (суточные кВт·ч × 30 × тариф) с фактическим счётом."
      ],
    },
  },


  'dca-calculator': {
    en: {
      interpret: [
      "The DCA summary shows your average purchase price across all buy periods, total coins accumulated, total invested, and current portfolio value versus total cost. The key metric is \"average cost vs. current price\" — if current price exceeds your average cost, you are in profit regardless of what price was during individual buy periods. This smoothing effect is the core advantage of DCA over lump-sum timing.",
      "The chart plots Portfolio Value against Total Invested: in bull markets the value line pulls away above the invested line, in bear markets it sinks below it, and shaded bands mark the Accumulation Zone (price below its 200-day average) and the FOMO Zone (price more than 1.5 times that average). If your average cost is significantly above current price, it signals an extended bear market where continued DCA is mathematically adding coins at a discount, which is favorable for long-term return if price recovers."
      ],
      scenarios: [
      "Long-term accumulation plan: set up a monthly DCA schedule with a fixed dollar amount. Use the start-date buttons to backtest that plan from 1, 2, 3 or 5 years ago and see how many coins it would have accumulated and what it returned; the calculator replays real past prices rather than projecting future growth. This helps set realistic expectations.",
      "Bear market buying assessment: during a market drawdown, enter your plan's real start date, frequency and amount to see the Average Buy Price that schedule produced (the tool replays one fixed schedule, so irregular extra buys are not included). Compare to current price to know precisely how much recovery you need to break even, check the exact number with our <a href=\"/break-even-calculator/\">break-even calculator</a>, then decide whether to continue, pause, or increase your DCA amount."
      ],
      checklist: [
      "Before modeling a DCA plan: 1) Decide on a fixed interval (weekly/biweekly/monthly) and amount you can genuinely sustain without straining your budget. 2) The tool has no fee field, so enter the amount net of the buy fee: a 1.5% card fee on a $100 monthly buy is $1.50 per buy, $18 per year in friction. 3) Choose a start date at least 2 years back to capture a full market cycle.",
      "After reviewing results: verify that the average cost figure matches your intuition, if you bought mostly during high prices, average cost should be near those highs, not artificially low. Cross-check that Total Invested equals your amount per purchase × the Number of Purchases shown; the first buy falls on the start date, so a one-year monthly plan usually logs 13 purchases, not 12."
      ],
      mistakes: [
      "The most common DCA mistake is abandoning the strategy during price drops out of fear. DCA's mathematical advantage only materializes if you continue buying at lower prices. Stopping when prices fall is equivalent to eliminating your cheapest purchases, exactly the worst time to stop.",
      "Over-concentrating into one asset: DCA reduces timing risk but not asset risk. If the underlying coin fails, consistent DCA just increases your exposure to a failing asset. Diversify across 2–4 uncorrelated assets rather than applying maximum DCA to a single token."
      ],
      benchmarks: [
      "Compare your DCA average cost to a lump-sum purchase at the start of the same period. In volatile markets, DCA typically achieves 5–20% lower average cost than a single entry at the beginning of a bull run, but may show a higher average cost than lump-sum if prices trended uniformly upward with little volatility.",
      "A well-executed DCA strategy should outperform attempting to time the market for 80%+ of retail investors based on historical data. Use the calculator to measure whether your actual average cost over the past year beat a hypothetical single purchase at the start of that period."
      ],
      execution: [
      "Setup workflow: 1) Choose exchange and payment method, bank transfer is cheapest (0.1–0.5% fee) vs. card (1.5–3.5%). 2) Enable recurring buy or schedule a calendar reminder. 3) Set up automatic withdrawal to a self-custody wallet monthly to reduce exchange risk. 4) Log each buy in a spreadsheet: date, amount, price, coins acquired.",
      "Review cadence: recalculate your DCA summary quarterly. If portfolio value exceeds 2× your total invested, verify with our <a href=\"/profit-calculator/\">profit calculator</a> — consider pausing new DCA and waiting for a retracement, this is optional but reduces risk of buying near peaks."
      ],
      hygiene: [
      "The calculator replays a fixed schedule rather than storing your buys, so keep your own log of each real purchase to know your true average cost. Even one missed entry shifts your average significantly if that purchase was at an extreme price (high or low). Most errors come from forgetting to log buys made during market excitement.",
      "Review your DCA amount annually relative to your income and financial goals. The amount should represent money you can genuinely afford to not access for at least 3–5 years, since forcing a sale during a bear market can crystallize losses that DCA was designed to average out. When you do sell, run the numbers through our <a href=\"/tax-calculator/\">tax calculator</a> to understand the capital-gains impact."
      ],
      validation: [
      "Verify your calculated average cost manually: sum (cost basis of each buy including fees) and divide by total coins accumulated. The calculator's Average Buy Price is Total Invested divided by the coins accumulated, bought at each scheduled day's price with no fees, so expect your real figure to differ somewhat. A large gap usually means your real buys drifted from the fixed schedule or paid a sizeable fee.",
      "Cross-check total invested: add up all cash put in (not counting current value). This should match your bank records of transfers to the exchange plus any fees. Use this to confirm that the amount and frequency you entered in the calculator match what you actually did."
      ],
    },
    ru: {
      interpret: [
      "Сводка DCA показывает вашу среднюю цену покупки за все периоды, общее количество накопленных монет, общий объём инвестиций и текущую стоимость портфеля относительно общей стоимости. Ключевой метрик — \"средняя стоимость vs. текущая цена\".",
      "График сравнивает Стоимость портфеля с Общими вложениями: на бычьем рынке линия стоимости уходит выше линии вложений, на медвежьем опускается ниже неё, а затенённые полосы отмечают Зону накопления (цена ниже своей 200-дневной средней) и Зону FOMO (цена более чем в 1,5 раза выше этой средней)."
      ],
      scenarios: [
      "Долгосрочный план накопления: настройте ежемесячный DCA-график с фиксированной суммой в долларах. Кнопками даты начала запустите этот план 1, 2, 3 или 5 лет назад и посмотрите, сколько монет он накопил бы: калькулятор не прогнозирует будущее, а прогоняет реальные исторические цены.",
      "Оценка покупок на медвежьем рынке: во время коррекции рынка введите реальные дату начала, частоту и сумму вашего плана, чтобы увидеть Среднюю цену покупки по такому графику (инструмент прогоняет фиксированный график, поэтому нерегулярные докупки в расчёт не попадают). Сравните с текущей ценой через наш <a href=\"/converter/\">конвертер криптовалют</a>, чтобы знать, какого восстановления нужно достичь для безубыточности."
      ],
      checklist: [
      "Перед моделированием DCA-плана: 1) Определите фиксированный интервал и сумму, которую вы действительно можете поддерживать. 2) Поля комиссии нет, поэтому вводите сумму за вычетом комиссии за покупку. 3) Выберите дату начала не менее чем на 2 года назад.",
      "После ознакомления с результатами: убедитесь, что показатель средней стоимости соответствует интуиции. Проверьте, что Общие вложения равны сумме покупки × показанное Количество покупок; первая покупка приходится на дату начала, поэтому годовой ежемесячный план обычно даёт 13 покупок, а не 12."
      ],
      mistakes: [
      "Наиболее распространённая ошибка DCA — отказ от стратегии в период снижения цен из-за страха. Математическое преимущество DCA реализуется только при продолжении покупок по более низким ценам.",
      "Избыточная концентрация в одном активе: DCA снижает временной риск, но не риск актива. Диверсифицируйте по 2–4 некоррелированным активам."
      ],
      benchmarks: [
      "Сравните среднюю стоимость DCA с единовременной покупкой в начале того же периода. На волатильных рынках DCA обычно даёт среднюю стоимость на 5–20% ниже, чем единовременный вход.",
      "Хорошо реализованная DCA-стратегия должна превосходить попытки угадать момент входа для более 80% розничных инвесторов."
      ],
      execution: [
      "Рабочий процесс настройки: 1) Выберите биржу и способ оплаты — банковский перевод дешевле (0.1–0.5%) vs. карта (1.5–3.5%). 2) Включите повторяющуюся покупку или поставьте напоминание в календаре. 3) Записывайте каждую покупку: дата, сумма, цена, приобретённые монеты.",
      "Цикл проверки: пересчитывайте сводку DCA ежеквартально. Если стоимость портфеля превышает 2× от общих вложений — проверьте через наш <a href=\"/ru/kalkulyator-pribyli-kripto/\">калькулятор прибыли</a> — рассмотрите паузу в новых покупках и ожидание коррекции."
      ],
      hygiene: [
      "Калькулятор не хранит ваши покупки, а прогоняет фиксированный график, поэтому ведите собственный журнал каждой реальной покупки, чтобы знать свою истинную среднюю стоимость. Даже одна пропущенная запись может значительно сдвинуть среднее, если покупка была по экстремальной цене.",
      "Пересматривайте размер DCA-взноса ежегодно с учётом дохода и финансовых целей. Это должны быть средства, которые вы реально можете не трогать минимум 3–5 лет. При продаже пропустите расчёты через наш <a href=\"/ru/kalkulyator-nalogov-kripto/\">калькулятор налогов</a>, чтобы понять влияние на прирост капитала."
      ],
      validation: [
      "Проверьте расчётную среднюю стоимость вручную: сложите базовую стоимость каждой покупки (включая комиссии) и разделите на общее количество накопленных монет. Средняя цена покупки в калькуляторе — это Общие вложения, делённые на накопленные монеты, купленные по цене каждого планового дня и без комиссий, поэтому ваша реальная цифра будет несколько отличаться.",
      "Проверьте общий объём вложений: сложите все внесённые средства. Это должно совпадать с выписками банка по переводам на биржу плюс комиссии."
      ],
    },
  },
  'tax-calculator': {
    en: {
      interpret: [
      "The tax calculator outputs the capital gain or loss on one sale, the estimated tax at the preset rate for your country, income bracket and holding period (short-term, held under 1 year and taxed as ordinary income in most jurisdictions, or long-term, held over 1 year at a lower rate), the applicable and effective rates, and your after-tax proceeds. The biggest leverage is the holding period: shifting a gain from short-term to long-term can reduce your tax bill by 10–20 percentage points in high-income brackets, and where the two rates differ the Short-Term vs Long-Term panel shows the saving.",
      "The effective tax amount is applied to the realized gain only, not the full sale proceeds. If you entered at $5,000 and exited at $8,000, the taxable gain is $3,000, not $8,000. If the result shows a large liability on a small gain, verify you did not accidentally enter cost basis of zero or a purchase price far above the actual entry."
      ],
      scenarios: [
      "Harvest planning: near year-end, enter positions with unrealized losses to see the capital loss that selling and repurchasing would lock in (tax-loss harvesting); the calculator shows that loss with no tax owed rather than a saving, so estimate the saving as the loss times the Applicable Rate on the gain it would offset. Use our <a href=\"/profit-calculator/\">profit calculator</a> to compare the tax savings against the round-trip trading costs and confirm harvesting is net beneficial.",
      "Disposal strategy: if you hold the same coin bought at multiple prices, compare FIFO vs. specific-lot disposal by running the sale once with each lot's buy price, because the FIFO, LIFO and HIFO buttons only label the result and do not change the tax. Selecting the highest-cost lots first maximizes the cost basis, minimizing taxable gain, legal in many jurisdictions but requires specific identification at the time of sale."
      ],
      checklist: [
      "Before calculating: 1) Confirm your jurisdiction's tax rate for short-term and long-term gains, these vary widely by country and income level. 2) Calculate the exact cost basis including fees paid at acquisition. 3) Determine the holding period precisely, one day short of 1 year means short-term rates apply.",
      "After calculating: note whether the gain is realized (asset already sold) or unrealized (estimating future sale). Taxes are only owed on realized gains in most jurisdictions, keep position open if the short-term window closes in under 6 weeks to qualify for long-term rates."
      ],
      mistakes: [
      "Using sale proceeds as the taxable amount instead of the gain is the most costly error. Your tax is on (proceeds − cost basis − fees), not on total proceeds. Re-read your jurisdiction's rules carefully, some countries tax on full proceeds for certain asset classes.",
      "Ignoring fees in cost basis: transaction fees paid when buying increase your cost basis and therefore reduce taxable gain. On a $10,000 purchase with 0.5% fee ($50), your cost basis is $10,050, missing this overstates your gain by $50 per transaction, compounding across many trades."
      ],
      benchmarks: [
      "For US taxpayers, the 2025 long-term capital gains rate is 0% (income under $44,625), 15% ($44,626–$492,300), or 20% (above). Short-term gains are taxed as ordinary income (up to 37% federal + state). The tax advantage of holding 12+ months can easily exceed 15–20% of the gain.",
      "Compare your realized crypto tax liability to your total portfolio returns. If taxes exceed 25% of gains, explore strategies like tax-loss harvesting, long-term holding, or tax-deferred accounts (where available) to improve net after-tax returns."
      ],
      execution: [
      "Year-end process: 1) Download complete trade history from all exchanges. 2) Calculate cost basis for each disposal using FIFO or specific-lot method. 3) Separate short-term and long-term disposals. 4) Sum net gains and losses within each category. 5) Run this calculator to estimate liability before filing.",
      "Use the calculator mid-year to project your annual tax liability. If you are in a high-gain year, consider realizing losses elsewhere in your portfolio to offset, or deferring additional disposals to next year if approaching a tax bracket threshold."
      ],
      hygiene: [
      "Keep records of every trade: date, amount, cost basis, proceeds, fees, holding period. Many jurisdictions require 5–7 years of records. Cloud-backup all exchange statements, exchanges occasionally revoke API access or close accounts, making historical data retrieval impossible.",
      "Update cost basis records after every <a href=\"/staking-calculator/\">staking reward</a>, airdrop, or hard fork, these events create taxable income at the fair market value on the date received, which then becomes the new cost basis for future disposals. Use our <a href=\"/converter/\">crypto converter</a> to look up the fiat-equivalent value on the exact receipt date."
      ],
      validation: [
      "Cross-check against dedicated crypto tax software (Koinly, CoinTracker, TokenTax). If their total gain differs from your manual calculation by more than 2%, investigate the discrepancy, it often reveals a missing trade, incorrect cost basis, or exchange fee not captured.",
      "Verify your cost basis by tracing back to the original exchange confirmation for each purchase. Imported CSV files sometimes contain errors, a single incorrect cost basis row can distort the entire year's calculation."
      ],
    },
    ru: {
      interpret: [
      "Налоговый калькулятор показывает прирост или убыток капитала по одной продаже, расчётный налог по заданной ставке для вашей страны, налоговой категории и срока владения (краткосрочный: менее 1 года, облагается как обычный доход в большинстве юрисдикций; долгосрочный: более 1 года, более низкая ставка), применимую и эффективную ставку, а также доход после налогов.",
      "Эффективная сумма налога применяется только к реализованной прибыли, а не к полной выручке от продажи. Если вы вошли по $5 000 и вышли по $8 000, налогооблагаемая прибыль равна $3 000 — не $8 000."
      ],
      scenarios: [
      "Планирование убытков для снижения налогов: ближе к концу года вводите позиции с нереализованными убытками, чтобы увидеть убыток капитала, который зафиксирует продажа с обратным выкупом (tax-loss harvesting); калькулятор показывает этот убыток с нулевым налогом, а не экономию, поэтому оцените её как убыток, умноженный на Применимую ставку по прибыли, которую он перекроет. Используйте наш <a href=\"/profit-calculator/\">калькулятор прибыли</a> для сравнения налоговой экономии с транзакционными издержками туда-обратно.",
      "Стратегия реализации: если вы держите одну монету, купленную по нескольким ценам, сравните FIFO и метод конкретных лотов, рассчитав продажу отдельно с ценой покупки каждого лота: кнопки FIFO, LIFO и HIFO лишь подписывают результат и не меняют налог. Выбор лотов с наибольшей себестоимостью максимизирует базу и минимизирует налогооблагаемую прибыль."
      ],
      checklist: [
      "Перед расчётом: 1) Уточните налоговую ставку для краткосрочных и долгосрочных доходов в своей юрисдикции. 2) Рассчитайте точную себестоимость с учётом комиссий, уплаченных при покупке. 3) Определите период владения с точностью до дня.",
      "После расчёта: отметьте, является ли доход реализованным (актив уже продан) или нереализованным (оценка будущей продажи). Налоги начисляются только на реализованную прибыль в большинстве юрисдикций."
      ],
      mistakes: [
      "Использование выручки от продажи в качестве налогооблагаемой суммы вместо прибыли — наиболее дорогостоящая ошибка. Налог начисляется на (выручка − себестоимость − комиссии), а не на всю выручку.",
      "Игнорирование комиссий в себестоимости: транзакционные комиссии, уплаченные при покупке, увеличивают себестоимость и тем самым уменьшают налогооблагаемую прибыль. На покупке $10 000 с комиссией 0.5% ($50) себестоимость составляет $10 050."
      ],
      benchmarks: [
      "Налоговое преимущество удержания более 12 месяцев в юрисдикциях с дифференцированными ставками легко может превысить 15–20% от прибыли.",
      "Сравните реализованное налоговое обязательство по крипто с общей доходностью портфеля. Если налоги превышают 25% доходов, изучите стратегии снижения налоговой нагрузки."
      ],
      execution: [
      "Процесс в конце года: 1) Загрузите полную историю сделок со всех бирж. 2) Рассчитайте себестоимость для каждой реализации. 3) Разделите краткосрочные и долгосрочные реализации. 4) Суммируйте чистые доходы и убытки по каждой категории. 5) Запустите калькулятор для оценки обязательства перед подачей декларации.",
      "Используйте калькулятор в середине года для прогнозирования годового налогового обязательства. В случае высокодоходного года рассмотрите реализацию убытков в других частях портфеля для компенсации."
      ],
      hygiene: [
      "Ведите записи каждой сделки: дата, сумма, себестоимость, выручка, комиссии, период владения. Многие юрисдикции требуют хранить записи 5–7 лет. Делайте облачные резервные копии всех выписок с бирж.",
      "Обновляйте записи себестоимости после каждого вознаграждения от <a href=\"/ru/kalkulyator-stakinga/\">стейкинга</a>, аирдропа или хард-форка — эти события создают налогооблагаемый доход по справедливой рыночной стоимости на дату получения. Используйте наш <a href=\"/ru/kripto-konverter/\">конвертер криптовалют</a> для определения фиатного эквивалента на точную дату."
      ],
      validation: [
      "Сверьтесь с специализированным криптовалютным налоговым ПО (Koinly, CoinTracker, TokenTax). Если общая прибыль расходится с вашим расчётом более чем на 2%, выясните расхождение — это часто выявляет пропущенную сделку или неверную себестоимость.",
      "Проверьте себестоимость, отследив исходное биржевое подтверждение для каждой покупки. Импортированные CSV-файлы иногда содержат ошибки."
      ],
    },
  },
  'what-if': {
    en: {
      interpret: [
      "The what-if calculator shows the hypothetical value of a past investment: if you had invested $X in coin Y on date Z, your position would be worth $W today. The raw output is the current value and the percentage gain or loss. More useful is separating the price appreciation component from the compounding effect of time, a 10× return in 1 year is very different from 10× in 10 years in terms of implied annual return.",
      "The annualized return (CAGR) is the single most comparable metric across different assets and timeframes. A 400% total return over 5 years equals a 38% CAGR, comparable to an S&P 500 year but over a multi-year crypto bull run. Use this to set realistic future expectations and compare crypto against alternative assets."
      ],
      scenarios: [
      "Regret analysis and calibration: enter past dates when you researched but did not buy to quantify the missed opportunity cost. Use this not for regret, but to calibrate how much conviction justifies action and to identify which research signals preceded the best entries.",
      "Alternative asset comparison: run the same hypothetical investment in BTC, ETH, or any other coin you can find in the search over the same timeframe, then set the results against what the S&P 500 returned in that period, since the tool covers cryptocurrencies only. This reveals the relative opportunity cost of holding one asset over another and helps set realistic expectations for future allocation decisions."
      ],
      checklist: [
      "Before running a what-if scenario: 1) Choose a specific date with documented context (when you first heard about the coin, when a major event occurred). 2) Use a realistic investment amount, not artificially high to maximize the \"regret figure.\" 3) Verify the historical price is plausible by checking Price Then against a second source: major coins use a stored daily-close history, other coins a live Binance or CoinGecko lookup.",
      "After reviewing the output: divide the total gain by the number of years held to get the implied annual return, or use our <a href=\"/profit-calculator/\">ROI calculator</a> for the annualized figure. Compare that annual return to what you actually achieved in your portfolio over the same period to identify the realistic opportunity cost."
      ],
      mistakes: [
      "Survivor bias: running what-if scenarios only on successful coins (BTC at $1 in 2011) produces impossibly optimistic results. Balance your analysis by also running the same scenario on coins that failed or lost 90%+ of value during the same period to calibrate realistic expectations.",
      "Using what-if results as the basis for current investment decisions is a logical error. Past performance of a specific coin during a specific macro regime (low interest rates, high liquidity) does not predict future performance in a different macro environment. Use it for calibration, not as a signal."
      ],
      benchmarks: [
      "A fair benchmark is the S&P 500's CAGR of ≈10% over the same period. If a crypto what-if scenario shows a 10-year CAGR of 15–20%, that represents meaningful outperformance. If it shows 8% CAGR, a simple equity index fund would have performed comparably with much lower volatility.",
      "Compare what-if returns to the risk taken: Bitcoin's maximum drawdown has exceeded 80% multiple times. If your 5-year BTC what-if shows a 200% return, calculate whether you could have actually held through an 80% drawdown, psychological tolerance for drawdowns is often the limiting factor for retail investors. A <a href=\"/dca-calculator/\">DCA strategy</a> can smooth out volatility and reduce the impact of timing."
      ],
      execution: [
      "Best use workflow: 1) Pick a date 1–5 years ago. 2) Enter the amount you could realistically have invested at that time. 3) Note the percentage return (ROI) and convert it to a CAGR yourself, since the tool shows only the total ROI. 4) Compare to actual portfolio performance in that period. 5) Identify what research signals preceded the good entry if any.",
      "Future projections: this calculator only looks backward, the date picker stops at today and there is no growth-rate field, so it cannot project a position forward. For goal planning, treat a past window's ROI as one rough reference and model the forward path in our <a href=\"/compound-calculator/\">compound calculator</a>, which is useful for setting target dates and amounts for specific financial goals."
      ],
      hygiene: [
      "Re-run a scenario rather than trusting an old result: Price Now is fetched live each time you press Calculate, so the value and ROI move with the market. Price Then for major coins comes from a stored daily-close history that does not change between runs, so if an older date's entry price looks wrong, cross-check it elsewhere, since exchange anomalies (fat-finger trades, exchange errors) can distort a single day's close.",
      "Keep a personal log of your actual investment decisions with dates and amounts alongside what-if scenarios. This creates an objective record of decision quality over time, free from memory bias. Feed closed trades into our <a href=\"/profit-calculator/\">profit calculator</a> for precise net P&L tracking."
      ],
      validation: [
      "Cross-check the historical price shown by the calculator against a reliable secondary source (Messari, CoinMarketCap) for the same date. A difference over 1% for major coins on liquid days warrants investigation, likely a timezone discrepancy in price snapshot timing.",
      "Verify the growth calculation: (current price / entry price − 1) × 100 = percentage return. This calculator applies no fees or holding costs, so its ROI should match that figure; if it does not, check that the coin and date selected are the ones you meant."
      ],
    },
    ru: {
      interpret: [
      "Калькулятор «что если» показывает гипотетическую стоимость прошлых инвестиций: если бы вы вложили $X в монету Y на дату Z, ваша позиция сейчас стоила бы $W. Необработанный вывод — текущая стоимость и процентный доход или убыток.",
      "Годовая доходность (CAGR) — наиболее сопоставимый показатель по разным активам и временным интервалам. Полный доход 400% за 5 лет соответствует CAGR 38% — сравнимо с хорошим годом S&P 500, но на многолетнем крипто-бычьем рынке."
      ],
      scenarios: [
      "Анализ упущенных возможностей: вводите прошлые даты, когда вы исследовали, но не покупали, чтобы количественно оценить стоимость упущенной возможности. Используйте это для калибровки, а не для сожалений.",
      "Сравнение альтернативных активов: запустите одно и то же гипотетическое вложение в BTC, ETH или другую монету из поиска за тот же период и сопоставьте результат с доходностью S&P 500 за эти годы — инструмент работает только с криптовалютами. Это показывает относительные альтернативные издержки."
      ],
      checklist: [
      "Перед запуском сценария: 1) Выберите конкретную дату с задокументированным контекстом. 2) Используйте реалистичную сумму инвестиций — не искусственно завышенную. 3) Убедитесь в надёжности источника исторических цен.",
      "После ознакомления с результатом: разделите общий доход на количество лет владения, чтобы получить подразумеваемую годовую доходность. Сравните с реальной доходностью портфеля за тот же период."
      ],
      mistakes: [
      "Выживательный уклон: запуск сценариев «что если» только на успешных монетах (BTC по $1 в 2011 г.) даёт нереалистично оптимистичные результаты. Для калибровки добавьте аналогичные сценарии для монет, которые потерпели неудачу или потеряли 90%+ стоимости.",
      "Использование результатов «что если» как основы для текущих инвестиционных решений — логическая ошибка. Прошлая доходность конкретной монеты в конкретной макросреде не предсказывает будущей доходности."
      ],
      benchmarks: [
      "Справедливый бенчмарк — CAGR S&P 500 ≈10% за тот же период. Если крипто-сценарий «что если» показывает 10-летний CAGR 15–20%, это представляет значительное превышение доходности.",
      "Сравните гипотетические доходы с принятым риском: максимальная просадка Bitcoin неоднократно превышала 80%."
      ],
      execution: [
      "Оптимальный рабочий процесс: 1) Выберите дату 1–5 лет назад. 2) Введите сумму, которую вы могли бы реально инвестировать тогда. 3) Запишите процентный доход (ROI) и сами пересчитайте его в CAGR — инструмент показывает только итоговый ROI. 4) Сравните с реальной доходностью портфеля за тот период.",
      "Прогнозы на будущее: этот калькулятор смотрит только назад — выбор даты ограничен сегодняшним днём, а поля для темпа роста нет, поэтому спроецировать позицию вперёд он не может. Для планирования целей возьмите ROI прошлого периода как грубый ориентир и смоделируйте дальнейший путь в <a href=\"/compound-calculator/\">калькуляторе сложного процента</a>."
      ],
      hygiene: [
      "Пересчитывайте сценарий, а не полагайтесь на старый результат: Цена сейчас запрашивается вживую при каждом нажатии «Рассчитать», а Цена тогда для крупных монет берётся из сохранённой истории дневных закрытий, которая между расчётами не меняется, — если она выглядит странно, сверьте её с другим источником.",
      "Ведите личный журнал реальных инвестиционных решений с датами и суммами наряду со сценариями «что если»."
      ],
      validation: [
      "Проверьте историческую цену, показанную калькулятором, по надёжному вторичному источнику (Messari, CoinMarketCap) для той же даты. Разница более 1% для крупных монет в ликвидные дни требует изучения.",
      "Проверьте расчёт роста: (текущая цена / цена входа − 1) × 100 = процентный доход. Калькулятор не учитывает комиссий и других корректировок, поэтому его ROI должен совпасть с этой цифрой; если нет, проверьте, те ли монета и дата выбраны."
      ],
    },
  },


  'position-size-calculator': {
    en: {
      interpret: [
      "The position size output tells you the maximum number of coins (or contracts) to buy given your account size, risk percentage, and stop-loss distance. The key output to act on is the dollar risk ($account × risk%). This number is fixed regardless of the trade result: if your stop fills at your stop price you lose this amount plus trading fees, which the calculator adds in the Effective Risk (incl. fees) row. The position size is derived to enforce this fixed-loss constraint.",
      "Secondary outputs include the required margin and an estimated liquidation price when you use leverage above 1x, the estimated trading fees and, if you enter a take-profit price, the Risk : Reward ratio; there is no dollar profit-at-target row, but that figure is simply your risk amount times the ratio. The ratio of potential profit to risk shows whether the trade has positive expectancy. Below 2:1 reward-to-risk, a trade requires over 67% win rate to be profitable long-term, check this number before entering any position."
      ],
      scenarios: [
      "New trader risk calibration: start with 0.5% account risk per trade for the first 3 months. Run every potential trade through this calculator before executing. When your win rate and <a href=\"/tp-sl-calculator/#risk-reward-calculator\">risk-reward ratio</a> are documented over 50+ trades, you have the data to decide whether increasing risk to 1–2% is justified.",
      "Volatility adjustment: during high-volatility events (earnings, protocol upgrades, macro news), widen your stop-loss to avoid being stopped out by noise, and simultaneously reduce position size to maintain the same dollar risk. This calculator lets you instantly see the adjusted position size for a wider stop."
      ],
      checklist: [
      "Before sizing a position: 1) Confirm your total account value, use yesterday's close, not current value mid-session. 2) Set risk percent at 1% or below until you have 50+ documented trades showing positive expectancy. 3) Place your stop at a technically justified level (below support, above resistance), never set a stop by desired dollar loss and then justify a technical level.",
      "After calculating: verify the resulting position size fits within available margin at your preferred leverage. Run the numbers through our <a href=\"/liquidation-calculator/\">liquidation calculator</a> to confirm you have adequate buffer. If it exceeds 3–5× your calculated minimum viable position, reconsider the trade size."
      ],
      mistakes: [
      "Risking more than 2% per trade is the most common account-destroying mistake. Three consecutive losses at 2% risk = 5.88% drawdown. Three at 5% = 14.3% drawdown. Recovery math is asymmetric: a 20% loss requires a 25% gain to recover; a 50% loss requires a 100% gain. Keep risk small to stay in the game.",
      "Using a round-number stop (e.g., \"I'll stop out if it drops $500\") instead of a technically justified level leads to arbitrary position sizing. Always determine your stop level first, then calculate position size, never the reverse."
      ],
      benchmarks: [
      "Professional traders risk 0.5–1% per trade. Retail best practice is 1–2%. Anything above 2% per trade is considered high-risk speculation. If your calculated position size requires risking 3%+ to make a trade worth taking, the trade setup is not well-suited to your account size, skip it.",
      "Your calculated maximum position should not exceed 10% of your total account value in any single asset when using spot (no leverage). With leverage, the notional position value should not exceed 5× your account for most strategies to maintain survivability through 80% drawdowns in the underlying."
      ],
      execution: [
      "Standard pre-trade process: 1) Identify entry price and stop-loss level on the chart, use our <a href=\"/tp-sl-calculator/\">TP/SL calculator</a> to set precise levels. 2) Open position size calculator. 3) Enter account balance, risk%, entry price, stop price. 4) Record the exact quantity the calculator outputs. 5) Enter that exact quantity into the exchange order form. Do not round up \"to a nicer number\" — rounding up violates your risk rule.",
      "For DCA entries: if you plan to add to a position at lower prices, calculate position size using your average planned entry, not just the first entry. Over-sizing the first leg when you plan to add is a common error that can leave you fully invested before your best planned entry price."
      ],
      hygiene: [
      "Recalculate account balance at the start of each trading week. A winning week means your dollar risk per trade increases (1% of a larger account). A losing week means it shrinks, this anti-martingale property of fixed-percentage risk is protective and requires updating the base balance regularly.",
      "If you change your risk-reward requirements (e.g., only take 3:1 trades instead of 2:1), document this change in your trading journal and recalculate all pending trade setups to confirm they still meet the new standard."
      ],
      validation: [
      "Verify: (position size in coins × stop distance in dollars) should equal your dollar risk ($account × risk%). If this calculation does not balance, there is an input error, recheck entry price and stop price for decimal alignment.",
      "After placing the trade, confirm the exchange shows the exact quantity you calculated. If your exchange rounds to fewer decimal places, the actual risk may slightly exceed your target, acceptable if within 5% of plan."
      ],
    },
    ru: {
      interpret: [
      "Вывод размера позиции показывает максимальное количество монет (или контрактов) для покупки с учётом размера счёта, процента риска и расстояния до стоп-лосса. Ключевой показатель для действий — долларовый риск ($счёт × риск%). Это число фиксировано независимо от исхода сделки.",
      "Вторичные выводы включают требуемую маржу и ориентировочную цену ликвидации при кредитном плече выше 1x, ориентировочные торговые комиссии и, если указать цену тейк-профита, соотношение «Риск : Прибыль»; отдельной строки с прибылью в долларах на целевом уровне нет, но она равна долларовому риску, умноженному на это соотношение. Соотношение потенциальной прибыли к риску показывает, обладает ли сделка положительным математическим ожиданием."
      ],
      scenarios: [
      "Калибровка риска для новых трейдеров: начните с 0.5% риска счёта на сделку в первые 3 месяца. Прогоняйте каждую потенциальную сделку через этот калькулятор перед исполнением.",
      "Корректировка на волатильность: в периоды высокой волатильности расширьте стоп-лосс, чтобы не быть выбитым шумом, и одновременно уменьшите размер позиции для сохранения того же долларового риска."
      ],
      checklist: [
      "Перед расчётом размера позиции: 1) Уточните текущую стоимость счёта. 2) Устанавливайте процент риска на уровне 1% или ниже до получения 50+ задокументированных сделок с положительным ожиданием. 3) Размещайте стоп на технически обоснованном уровне — никогда не определяйте его исходя из желаемой суммы потерь.",
      "После расчёта: убедитесь, что полученный размер позиции укладывается в доступную маржу при желаемом кредитном плече."
      ],
      mistakes: [
      "Риск более 2% на сделку — наиболее распространённая ошибка, уничтожающая счёт. Три последовательных убытка при 2% риска = просадка 5.88%. При 5% — 14.3%. Восстановительная математика асимметрична: потеря 20% требует прибыли 25% для восстановления; потеря 50% — прибыли 100%.",
      "Использование стопа \"круглого числа\" вместо технически обоснованного уровня приводит к произвольному расчёту размера позиции. Всегда сначала определяйте уровень стопа, затем рассчитывайте размер позиции — никогда в обратном порядке."
      ],
      benchmarks: [
      "Профессиональные трейдеры рискуют 0.5–1% на сделку. Лучшая практика для розничных инвесторов — 1–2%. Всё, что выше 2% на сделку, считается высокорисковой спекуляцией.",
      "Расчётная максимальная позиция не должна превышать 10% от общей стоимости счёта в одном активе при спотовой торговле."
      ],
      execution: [
      "Стандартный процесс перед сделкой: 1) Определите цену входа и уровень стоп-лосса на графике. 2) Откройте калькулятор размера позиции. 3) Введите баланс счёта, риск%, цену входа, цену стопа. 4) Запишите точное количество, выданное калькулятором. 5) Введите именно это количество в форму ордера на бирже.",
      "Для DCA-входов: если планируете добавлять к позиции по более низким ценам, рассчитывайте размер позиции, используя среднюю планируемую цену входа, а не только первую."
      ],
      hygiene: [
      "Пересчитывайте баланс счёта в начале каждой торговой недели. Прибыльная неделя означает увеличение долларового риска на сделку (1% от большего счёта).",
      "При изменении требований к соотношению риск/прибыль документируйте изменение в торговом журнале и пересчитайте все ожидающие торговые ситуации."
      ],
      validation: [
      "Проверьте: (размер позиции в монетах × расстояние стопа в долларах) должно равняться долларовому риску ($счёт × риск%). Если расчёт не сходится, есть ошибка ввода.",
      "После размещения сделки убедитесь, что биржа показывает точное количество, рассчитанное вами."
      ],
    },
  },
  'liquidation-calculator': {
    en: {
      interpret: [
      "The liquidation price is the exact price at which your exchange will automatically close your position to prevent your account balance from going negative. At leverage of 10×, a 10% move against you eliminates 100% of your margin. The calculator outputs this price, memorize it before entering any leveraged trade. If the current price is within 15% of your liquidation price, your position is at high risk of forced closure on a routine volatility spike.",
      "The liquidation buffer (distance from current price to liquidation price as a percentage) is more actionable than the liquidation price itself. A buffer under 10% means a single 2-sigma intraday move could trigger liquidation. Maintain at least 20–30% buffer to survive normal volatility. Adding margin to an underwater position widens this buffer but also increases your total dollar exposure."
      ],
      scenarios: [
      "Pre-trade safety check: before entering any leveraged position, run this calculator to confirm your liquidation price. If it falls within a recent support/resistance zone that price has tested multiple times, adjust your leverage or <a href=\"/position-size-calculator/\">position size</a> to push the liquidation level past that technical zone.",
      "Margin top-up decision: if a position moves against you, keep your original entry price, size and leverage in the calculator and compare its Liquidation Price with the current market price to see how close you are; to preview a top-up, switch Margin Type to Cross and enter your margin plus the amount you would add as the Wallet Balance. Compare the cost of adding margin (to survive the dip) against the probability of recovery, if the position thesis is broken, closing voluntarily is almost always better than forced liquidation at the worst price."
      ],
      checklist: [
      "Before opening a leveraged position: 1) Calculate liquidation price. 2) Mark that price on your chart, ensure it is below a major structural support (for longs) that has held at least twice. 3) Calculate the buffer percentage: if under 20%, reduce leverage. 4) Set a price alert at 15% above your liquidation price to get warning before forced closure.",
      "After entering the position: monitor the buffer daily. If daily range is consistently reaching 50%+ of your buffer, the position is too large for the current volatility regime, reduce size."
      ],
      mistakes: [
      "Using maximum allowed leverage (50×, 100×, 125×) on any position is almost always a mistake for non-institutional traders. At 100× leverage, a 1% adverse move causes 100% loss of margin. Market microstructure (bid-ask spread, slippage, funding fees) alone can create 0.5–1% of adverse friction on entry and exit.",
      "Ignoring <a href=\"/funding-rate-calculator/\">funding rates</a> when holding leveraged positions overnight. On many derivatives exchanges, funding is paid every 8 hours. A 0.1% per 8h funding rate on a $10,000 notional position costs $3/8h = $9/day = $270/month, often exceeding the value of the trade at moderate leverage."
      ],
      benchmarks: [
      "A reasonable liquidation buffer for long-term leveraged positions is 30–50% of the entry price (below for longs, above for shorts). For short-term trades (under 24 hours), a 15–20% buffer may be acceptable if you are monitoring actively.",
      "Historically, Bitcoin has experienced intraday moves of 10–15% multiple times per year during volatile periods. ETH can move 15–20% intraday in high-volatility environments. Your liquidation buffer should exceed these historical extreme intraday ranges to avoid being stopped by normal volatility."
      ],
      execution: [
      "Workflow before any leveraged trade: 1) Decide maximum loss in dollars. 2) Use our <a href=\"/margin-calculator/\">margin calculator</a> to set position size so that stop-loss (not liquidation) hits that maximum loss. 3) Calculate liquidation price to ensure it is far below stop-loss. 4) Enter the trade. Never treat liquidation price as your de facto stop-loss, use an intentional stop order well above it.",
      "Partial liquidation planning: some exchanges allow partial closes. If you sense a position moving against you, reduce to 50% size manually at a level you choose, rather than allowing the exchange to liquidate 100% at the worst possible price."
      ],
      hygiene: [
      "Recalculate your liquidation price after adding or withdrawing margin, or after any partial close. The liquidation price shifts with every margin change, your cached liquidation figure from trade entry is stale after any modification.",
      "Never add to a losing leveraged position purely to lower the liquidation price, this is \"adding to a loser\" which compounds both your loss exposure and the psychological tendency to hold too long."
      ],
      validation: [
      "Cross-check your calculated liquidation price against the exchange's own display on the position panel. Any difference over 0.5% warrants investigation, the most common cause is a fee structure difference (maintenance margin rate) not captured in your inputs.",
      "After computing the liquidation price, verify the buffer calculation: (entry price − liquidation price) / entry price × 100 for a long, because the calculator's Distance to Liquidation is measured from the entry price you typed, not from the current market price. If this does not match the calculator output, check which formula the exchange uses (some include initial margin in the calculation, others use maintenance margin only)."
      ],
    },
    ru: {
      interpret: [
      "Цена ликвидации — это точная цена, при которой биржа автоматически закроет вашу позицию, чтобы баланс счёта не стал отрицательным. При плече 10× движение на 10% против вас уничтожает 100% маржи. Калькулятор выводит эту цену — запомните её перед входом в любую позицию с плечом.",
      "Буфер ликвидации (расстояние от текущей цены до цены ликвидации в процентах) более применим на практике, чем сама цена ликвидации. Буфер менее 10% означает, что одно стандартное внутридневное движение 2σ может вызвать ликвидацию."
      ],
      scenarios: [
      "Проверка безопасности перед сделкой: перед входом в любую позицию с плечом запустите этот калькулятор для подтверждения цены ликвидации. Если она попадает в зону поддержки/сопротивления, которую цена тестировала несколько раз, скорректируйте плечо или размер позиции.",
      "Решение о пополнении маржи: если позиция движется против вас, оставьте в калькуляторе исходные цену входа, размер и плечо и сравните Цену ликвидации с текущей рыночной ценой, чтобы оценить близость к ликвидации; чтобы прикинуть пополнение, переключите Тип маржи на Кросс и введите в Баланс кошелька вашу маржу плюс сумму, которую добавите."
      ],
      checklist: [
      "Перед открытием позиции с плечом: 1) Рассчитайте цену ликвидации. 2) Отметьте её на графике — убедитесь, что она ниже значимой поддержки. 3) Рассчитайте процент буфера: если ниже 20%, уменьшите плечо. 4) Установите ценовой алерт на 15% выше цены ликвидации.",
      "После входа в позицию: ежедневно отслеживайте буфер."
      ],
      mistakes: [
      "Использование максимально допустимого плеча (50×, 100×, 125×) для любой позиции — почти всегда ошибка для неинституциональных трейдеров. При плече 100× движение на 1% против вас приводит к 100% потере маржи.",
      "Игнорирование ставок финансирования при удержании позиций с плечом на ночь. На многих деривативных биржах финансирование выплачивается каждые 8 часов."
      ],
      benchmarks: [
      "Разумный буфер ликвидации для долгосрочных позиций с плечом — 30–50% от цены входа. Для краткосрочных сделок (менее 24 часов) при активном мониторинге допустим буфер 15–20%.",
      "Исторически Bitcoin неоднократно в год демонстрировал внутридневные движения 10–15% в периоды высокой волатильности. Ваш буфер ликвидации должен превышать эти исторические экстремальные диапазоны."
      ],
      execution: [
      "Рабочий процесс перед любой сделкой с плечом: 1) Определите максимальный убыток в долларах. 2) Установите размер позиции так, чтобы стоп-лосс (не ликвидация) достигал этого максимального убытка. 3) Рассчитайте цену ликвидации, чтобы убедиться, что она значительно ниже стоп-лосса. 4) Никогда не используйте цену ликвидации как фактический стоп-лосс.",
      "Планирование частичной ликвидации: некоторые биржи позволяют частичные закрытия. Если позиция движется против вас, сократите её вручную до 50% на выбранном уровне, не дожидаясь принудительной ликвидации."
      ],
      hygiene: [
      "Пересчитывайте цену ликвидации после каждого пополнения или вывода маржи, а также после частичного закрытия. Цена ликвидации меняется при каждом изменении маржи.",
      "Никогда не добавляйте к убыточной позиции с плечом исключительно для снижения цены ликвидации — это \"усреднение вниз\", которое только увеличивает риск."
      ],
      validation: [
      "Сверьте расчётную цену ликвидации с отображением на панели позиций самой биржи. Расхождение более 0.5% требует изучения — чаще всего это связано с различием в структуре комиссий.",
      "После расчёта цены ликвидации проверьте расчёт буфера: (цена входа − цена ликвидации) / цена входа × 100 для лонга — Расстояние до ликвидации в калькуляторе считается от введённой цены входа, а не от текущей рыночной цены."
      ],
    },
  },
  'funding-rate-calculator': {
    en: {
      interpret: [
      "The funding rate output shows the dollar cost (or income) of holding a perpetual futures position for a given period. A positive funding rate means longs pay shorts, if you are long, this is a periodic cost. A negative rate means shorts pay longs, a reward for being long in a bearish market. The annualized rate converts the per-period rate to a yearly figure for easy comparison against other yield opportunities.",
      "When the annualized funding rate exceeds 30–50%, it signals extreme speculative bias on one side. Historically, funding rates above 100% annualized have preceded significant price corrections as the cost of maintaining leverage becomes unsustainable. Use this calculator to quantify whether your position's funding cost erodes profit potential before entering."
      ],
      scenarios: [
      "Position cost budgeting: before entering a long perpetual futures position, calculate the daily and weekly funding cost. If a trade requires 7 days to play out and daily funding is $50 on your position, that's $350 in guaranteed cost before you even see price movement, factor this into your profit target calculation. Check your <a href=\"/liquidation-calculator/\">liquidation price</a> as well, funding costs reduce your effective margin buffer over time.",
      "Funding arbitrage: when funding rates are high (longs paying shorts), there is an opportunity to simultaneously hold spot long and perpetual short. The funding income (from being short) can generate yield on the spot position while maintaining net-neutral market exposure. This calculator covers only the gross funding side: set Your Position to Short and read the Annual (365d) row, then subtract trading fees and any borrowing cost yourself, or use the <a href=\"/funding-rate-calculator/#perpetual-funding-arbitrage-calculator\">funding arbitrage calculator</a>, which nets out trading fees."
      ],
      checklist: [
      "Before entering a perpetual position: 1) Check the current 8-hour funding rate on your exchange. 2) Estimate how many funding periods (every 8 hours) your trade is likely to last. 3) Multiply funding cost per period × position notional × number of periods to get total funding cost. 4) Confirm your profit target exceeds total funding cost by 2× or more.",
      "After entering: set a calendar reminder to check funding rates every 24 hours for swing trades. Funding rates can change significantly in a few hours, especially near major events or when market sentiment shifts rapidly."
      ],
      mistakes: [
      "Ignoring funding when holding a perpetual position for more than 48 hours is the most costly mistake. At a 0.1% rate per 8 hours (common during bull runs), holding a $10,000 long for 7 days costs $210 in funding alone — 2.1% of position size, before counting trading fees or any losses.",
      "Assuming funding rates are stable: they change every 8 hours and can spike dramatically during market moves. A rate that was 0.01% yesterday can become 0.1% today, a 10× increase in daily cost. Monitor funding in real-time for large positions, especially during news events."
      ],
      benchmarks: [
      "A \"neutral\" funding rate for major assets like BTC and ETH is 0.01% per 8 hours (0.03% per day, ≈10% annualized). Rates persistently above 0.05% per 8h (≈55% annualized) indicate overheated sentiment and elevated correction risk. Rates below -0.05% per 8h indicate heavy short bias.",
      "Compare your position's annualized funding cost against available risk-free yield (e.g., <a href=\"/staking-calculator/\">staking</a> or stablecoin lending rates of 5–10% APY). If your funding cost exceeds the risk-free rate, you are paying a premium to hold a directional bet, quantify whether the price thesis justifies that premium."
      ],
      execution: [
      "Pre-trade funding check: 1) Open the funding rate page on your exchange. 2) Note the current rate and the predicted rate for the next period. 3) Enter position size and holding period into this calculator. 4) Compare funding cost to your profit target, if funding exceeds 20% of your target profit, reconsider position size or time horizon. Use our <a href=\"/margin-calculator/\">margin calculator</a> to verify your collateral requirements.",
      "For funding arbitrage: calculate the net yield as (funding income from short − borrowing cost for spot purchase − spot trading fees). If net yield exceeds 5% annualized with delta-neutral exposure, the trade is worth executing."
      ],
      hygiene: [
      "Track historical funding rates for the assets you trade. Periods of consistently high positive funding (longs paying) historically correlate with market tops. This data, combined with this calculator, helps you avoid entering longs exactly when the carry cost is highest.",
      "Keep a log of actual funding paid or received for each position. Compare against the estimated cost from this calculator. Consistent discrepancies may indicate a fee structure difference or that your position was partially liquidated or modified, affecting the effective rate."
      ],
      validation: [
      "Verify the daily funding cost by cross-referencing with your exchange's funding history for the asset. The exact dollar paid should match (notional position × rate per period × number of periods). If your exchange shows different amounts, check for position size changes during the holding period.",
      "Validate the annualized rate calculation: if the 8-hour rate is 0.01%, the daily rate is 0.03% (× 3), and annual is approximately 10.95% (daily rate × 365). The calculator should match within 0.1 percentage points."
      ],
    },
    ru: {
      interpret: [
      "Вывод ставки финансирования показывает долларовые расходы (или доходы) на удержание позиции в бессрочных фьючерсах за заданный период. Положительная ставка финансирования означает, что лонги платят шортам. Отрицательная — шорты платят лонгам.",
      "Когда годовая ставка финансирования превышает 30–50%, это сигнализирует о крайнем спекулятивном перекосе на одной стороне. Исторически ставки выше 100% годовых предшествовали значительным ценовым коррекциям."
      ],
      scenarios: [
      "Планирование затрат на позицию: перед входом в лонг по бессрочному фьючерсу рассчитайте ежедневные и еженедельные затраты на финансирование. Если сделка рассчитана на 7 дней, а ежедневное финансирование составляет $50, это $350 гарантированных затрат.",
      "Арбитраж по финансированию: при высоких ставках финансирования существует возможность одновременно держать спот-лонг и бессрочный шорт. Доход от финансирования (со стороны шорта) генерирует доходность на споте при нейтральной рыночной экспозиции."
      ],
      checklist: [
      "Перед входом в бессрочную позицию: 1) Проверьте текущую 8-часовую ставку финансирования на бирже. 2) Оцените, сколько периодов финансирования (каждые 8 часов) продлится сделка. 3) Умножьте стоимость финансирования за период × номинал позиции × количество периодов.",
      "После входа: установите напоминание в календаре для ежедневной проверки ставок финансирования по свинг-сделкам."
      ],
      mistakes: [
      "Игнорирование финансирования при удержании бессрочной позиции более 48 часов — самая дорогостоящая ошибка. При ставке 0.1% каждые 8 часов (типично в бычьем рынке) удержание лонга на $10 000 в течение 7 дней стоит $210 только на финансировании.",
      "Предположение о стабильности ставок финансирования: они меняются каждые 8 часов и могут резко вырасти во время рыночных движений."
      ],
      benchmarks: [
      "\"Нейтральная\" ставка финансирования для основных активов (BTC, ETH) составляет 0.01% за 8 часов (≈10% годовых). Ставки устойчиво выше 0.05% за 8 ч (≈55% годовых) указывают на перегретый рыночный настрой.",
      "Сравните годовую стоимость финансирования позиции с доступной безрисковой доходностью (например, ставки кредитования стейблкоинов 5–10% APY)."
      ],
      execution: [
      "Проверка финансирования перед сделкой: 1) Откройте страницу ставок финансирования на бирже. 2) Запишите текущую ставку и прогнозируемую для следующего периода. 3) Введите размер позиции и период удержания в этот калькулятор. 4) Сравните стоимость финансирования с целевой прибылью.",
      "Для арбитража по финансированию: рассчитайте чистую доходность = (доход от финансирования с шорта − стоимость займа для покупки спота − комиссии спотовой торговли)."
      ],
      hygiene: [
      "Отслеживайте исторические ставки финансирования по торгуемым активам. Периоды устойчиво высокого положительного финансирования исторически коррелируют с рыночными вершинами.",
      "Ведите журнал фактически выплаченного или полученного финансирования по каждой позиции. Сравнивайте с расчётной стоимостью из калькулятора."
      ],
      validation: [
      "Проверьте суточные затраты на финансирование, сопоставив с историей финансирования биржи по данному активу. Точная выплаченная сумма должна совпадать с (номинал позиции × ставка за период × количество периодов).",
      "Проверьте расчёт годовой ставки: если 8-часовая ставка равна 0.01%, суточная составляет 0.03% (× 3), а годовая — приблизительно 10.95% (суточная ставка × 365)."
      ],
    },
  },
  'tp-sl-calculator': {
    en: {
      interpret: [
      "The TP/SL calculator outputs the exact price levels for your take-profit and stop-loss orders, along with the dollar amounts won or lost if each triggers. The reward-to-risk ratio (R:R) at the top of the results is the single most important number: it must exceed 2:1 for the trade to be viable at a 40% win rate, or exceed 1:1 at a 50% win rate. Below 1.5:1 R:R, only very high win rates (>60%) make the trade statistically profitable over a large sample.",
      "The calculator does not print a break-even win rate, but you can derive it from the ratio at the top: divide 1 by (1 + R:R), so a 1:2 setup needs more than 33.3% winners and a 1:1 setup more than 50%. Use this to calibrate your strategy, if you believe you can win 55% of trades with this setup, a setup with 52% break-even win rate has a slim edge; one with 65% break-even has negative expectancy at your estimated win rate."
      ],
      scenarios: [
      "Structured trade planning: before entering any trade, fill in entry, TP, and SL into this calculator to confirm R:R. Refuse to enter any trade where R:R is below your minimum threshold (recommended: 2:1 for new traders). This single habit eliminates the most common amateur mistake of setting stops too tight and targets too narrow.",
      "Partial exit planning: enter two separate TP levels, a closer TP (1:1 R:R) for partial profit taking and a wider TP (3:1 R:R) for the remaining position. Calculate the blended average R:R across both exits to confirm overall expectancy remains positive even if the second target is only hit 30% of the time."
      ],
      checklist: [
      "Before finalizing TP and SL levels: 1) Place SL at a technically justified level (below support for longs, above resistance for shorts), not at an arbitrary distance. 2) Place TP at the next significant resistance level (for longs), not just \"2:1 R:R from entry\" if there is a wall of selling at 1.5:1. 3) Confirm R:R exceeds your strategy's required minimum using our <a href=\"/tp-sl-calculator/#risk-reward-calculator\">risk-reward calculator</a>.",
      "After entering the trade: immediately place both TP and SL as OCO (one-cancels-other) orders on your exchange. Never rely on manual exit, slippage and emotional decision-making under pressure consistently produce worse outcomes than pre-committed orders."
      ],
      mistakes: [
      "Moving the stop-loss further away (\"giving it more room\") when price approaches it is the single most destructive trading behavior. The initial SL was placed at the level where the trade thesis was wrong, if price reaches it, exit. Moving the stop converts a pre-planned loss into a panic-driven, larger loss.",
      "Setting TP and SL at round numbers only (e.g., $30,000 BTC long, SL at $29,000, TP at $33,000) when the market structure suggests different levels. Always check whether significant support or resistance exists within 2% of your calculated levels, price frequently reverses exactly at those levels."
      ],
      benchmarks: [
      "Minimum viable R:R for most systematic strategies is 2:1. Professional traders in trend-following strategies often target 3:1 or higher. In scalping or high-frequency strategies, 1.5:1 may be acceptable if the win rate is proven above 55% through backtesting.",
      "Your average R:R across all trades should exceed 2:1 if your win rate is near 40–50%. If your strategy produces 2:1 R:R but only achieves 35% win rate, expectancy is marginally positive, increase R:R requirement or improve trade selection to boost win rate."
      ],
      execution: [
      "Optimal TP/SL setting workflow: 1) Mark entry point. 2) Mark SL at the level where your trade thesis is invalidated. 3) Mark TP at the next significant resistance/support. 4) Calculate R:R with this calculator. 5) If R:R < 2:1, either widen TP (if realistic) or skip the trade. 6) Place OCO orders immediately after entry fill.",
      "For volatile assets: use ATR (Average True Range) to set SL width. A SL of 1.5–2× daily ATR below entry provides a buffer against normal volatility while limiting maximum loss to a defined amount. Calculate the resulting R:R with this tool after placing SL at ATR-based level. For leveraged trades, also verify your <a href=\"/liquidation-calculator/\">liquidation price</a> stays well below the SL."
      ],
      hygiene: [
      "Review your TP/SL placements weekly. If you are consistently being stopped out only to see price recover and hit your original TP, your SL is too tight relative to the asset's normal volatility. Widen SL and reduce <a href=\"/position-size-calculator/\">position size</a> to compensate (keeping dollar risk constant).",
      "After each closed trade, log the actual exit price versus planned TP/SL. Consistent slippage on stops (filling worse than set) indicates high-volatility stops, use limit orders to close at SL level for tighter fills, accepting slightly higher hit rate on entry in exchange for better execution."
      ],
      validation: [
      "Verify R:R calculation: (TP distance / SL distance). If TP is 6% above entry and SL is 2% below, R:R = 3:1. The calculator shows it at the top as 1 : 3.00 once a Position Size is entered, since it builds the ratio from the dollar profit and loss; if it does not, check whether entry, TP, and SL are entered in the correct fields without sign reversals.",
      "Confirm dollar amounts: (position size in dollars × SL% distance) = maximum dollar loss. If you entered $10,000 position with 2% SL, maximum loss is $200. Cross-check this against your risk tolerance before confirming the trade."
      ],
    },
    ru: {
      interpret: [
      "Калькулятор TP/SL выводит точные ценовые уровни для ордеров тейк-профит и стоп-лосс, а также суммы в долларах, выигранные или проигранные при срабатывании каждого. Соотношение риск/прибыль (R:R) — самое важное число: оно должно превышать 2:1 при 40% успешных сделок.",
      "Калькулятор не выводит минимальный процент побед для безубыточности, но его легко получить из соотношения в верхнем блоке: разделите 1 на (1 + R:R), так что при 1:2 нужно больше 33,3% прибыльных сделок, а при 1:1 — больше 50%. Используйте это для калибровки стратегии."
      ],
      scenarios: [
      "Структурированное планирование сделки: перед входом в любую сделку введите точку входа, TP и SL в этот калькулятор для подтверждения R:R. Откажитесь от сделки, если R:R ниже вашего минимального порога (рекомендуется 2:1 для новых трейдеров).",
      "Планирование частичного выхода: введите два отдельных уровня TP — ближний TP (1:1 R:R) для частичной фиксации и дальний TP (3:1 R:R) для оставшейся позиции. Рассчитайте смешанное среднее R:R по обоим выходам."
      ],
      checklist: [
      "Перед установкой уровней TP и SL: 1) Размещайте SL на технически обоснованном уровне. 2) Размещайте TP на следующем значимом уровне сопротивления (для лонгов). 3) Убедитесь, что R:R превышает требуемый минимум стратегии.",
      "После входа в сделку: немедленно разместите оба ордера TP и SL как OCO (один отменяет другой) на бирже."
      ],
      mistakes: [
      "Перемещение стоп-лосса дальше (\"давать больше пространства\"), когда цена приближается к нему — самое разрушительное торговое поведение. Начальный SL был установлен там, где торговая идея оказывается неверной — достигнув его, нужно выходить.",
      "Установка TP и SL только на круглых числах, когда рыночная структура предполагает иные уровни."
      ],
      benchmarks: [
      "Минимально допустимое R:R для большинства систематических стратегий — 2:1. В трендовых стратегиях профессиональные трейдеры часто целятся в 3:1 и выше.",
      "Среднее R:R по всем сделкам должно превышать 2:1, если коэффициент побед близок к 40–50%."
      ],
      execution: [
      "Оптимальный процесс установки TP/SL: 1) Отметьте точку входа. 2) Отметьте SL на уровне, где торговая идея аннулируется. 3) Отметьте TP на следующем значимом сопротивлении/поддержке. 4) Рассчитайте R:R. 5) Если R:R < 2:1, либо расширяйте TP, либо пропускайте сделку. 6) Немедленно после заполнения входа разместите OCO-ордера.",
      "Для волатильных активов: используйте ATR (средний истинный диапазон) для определения ширины SL. SL в 1.5–2× дневного ATR ниже входа обеспечивает буфер против нормальной волатильности."
      ],
      hygiene: [
      "Еженедельно пересматривайте расстановку TP/SL. Если вас постоянно останавливают только для того, чтобы цена восстановилась и достигла исходного TP, SL слишком близкий — расширьте его и уменьшите размер позиции.",
      "После каждой закрытой сделки фиксируйте фактическую цену выхода в сравнении с плановыми TP/SL. Постоянное проскальзывание на стопах указывает на необходимость использования лимитных ордеров."
      ],
      validation: [
      "Проверьте расчёт R:R: (расстояние до TP / расстояние до SL). Если TP на 6% выше входа, а SL на 2% ниже, R:R = 3:1.",
      "Подтвердите суммы в долларах: (размер позиции в долларах × % расстояния SL) = максимальные потери в долларах."
      ],
    },
  },
  'margin-calculator': {
    en: {
      interpret: [
      "The margin calculator outputs the required initial margin (the collateral you must deposit) for a given leveraged position, and uses your Maintenance Margin Rate (the minimum collateral, as a share of position value, needed to keep the position open) to find the Margin Call Price and the Max Loss Before Call. The gap between initial and maintenance margin is your operational buffer, the amount the position can move against you before approaching liquidation. This buffer shrinks as leverage increases: at 20× leverage, even a small adverse move uses up most of this buffer.",
      "The Free Margin row (your Wallet Balance minus the required margin) tells you how much free collateral remains in your account; leave Wallet Balance empty and it reads zero, because the tool then assumes only the required margin is posted. This matters because it determines your capacity to open additional positions or to add margin if this position moves against you. Keeping 30–50% of your account as free margin (not committed to any position) is recommended to avoid margin calls during simultaneous position drawdowns."
      ],
      scenarios: [
      "Portfolio margin planning: if you are running multiple positions, use this calculator for each one and sum the required margin. Compare the total against your account balance to ensure you maintain adequate free margin (at least 30%). Overleveraging multiple simultaneous positions is the fastest way to trigger a cascade of liquidations during a market move.",
      "Cross-margin vs. isolated margin comparison: with cross margin, all account equity backs all positions; with isolated margin, only the amount allocated to the specific position is at risk. This calculator has no mode switch: leave Wallet Balance empty to model isolated margin (only the required margin backs the trade) or enter your whole account balance to approximate cross margin, compare the two Margin Call Prices, and choose isolated margin when you want to risk only a defined amount on a high-conviction trade."
      ],
      checklist: [
      "Before opening a leveraged position: 1) Calculate required initial margin at your chosen leverage. 2) Subtract from account balance to confirm adequate free margin remains. 3) Check that maintenance margin is not more than 70% of initial margin (a very thin buffer). 4) Calculate what price move triggers the maintenance margin call.",
      "After committing margin: do not open additional positions that bring total required margin above 60–70% of your account balance. Leave room for adverse moves in existing positions before new positions are added."
      ],
      mistakes: [
      "Maxing out available margin across multiple positions is a compound risk error. If all positions correlate during a market panic (as crypto assets typically do), the simultaneous drawdown can trigger multiple <a href=\"/liquidation-calculator/\">liquidations</a> before you can manually close any position.",
      "Using isolated margin on a position and then manually adding margin multiple times to prevent liquidation without reassessing the trade thesis is equivalent to moving a stop-loss. Re-evaluate the original trade idea; if the thesis is broken, close the position, do not keep adding margin."
      ],
      benchmarks: [
      "A conservative margin usage ratio is 30–40% of account equity committed to all open positions. A moderate ratio is 40–60%. Above 70% is high risk, a 30–40% adverse move in the underlying asset can trigger margin calls. Professional desk margin usage rarely exceeds 50% to preserve reaction capacity.",
      "Effective leverage (total notional exposure / total account equity) should not exceed 3–5× for most non-professional traders. At 10× effective leverage, a 10% drawdown in your positions = 100% margin loss. This tool's Effective Leverage row simply repeats the leverage you enter for one position, so work out the portfolio figure yourself by dividing total notional by total account equity."
      ],
      execution: [
      "Margin management workflow: 1) Calculate position margin before opening, pair this with our <a href=\"/position-size-calculator/\">position size calculator</a> for proper risk management. 2) Record margin commitment in a spreadsheet. 3) After opening, monitor total margin usage daily. 4) If margin usage exceeds 60%, close the least-conviction position or reduce the largest position by 50%. 5) Never add to a position that already consumes more than 20% of your account margin.",
      "For swing traders holding positions overnight: use isolated margin mode so unexpected events don't trigger liquidations across your entire portfolio from a single bad position. The cost is slightly higher, but the protection is worth it for multi-day holds, especially when <a href=\"/funding-rate-calculator/\">funding rates</a> are elevated."
      ],
      hygiene: [
      "Check your total margin usage at the start of each trading session. Exchanges sometimes automatically adjust margin requirements after policy changes, which can unexpectedly increase the margin committed to existing positions.",
      "Track your historical margin usage ratio (committed margin / total account). A rising ratio over weeks signals gradual over-leverage build-up, a leading indicator of the type of account vulnerability that triggers large drawdowns."
      ],
      validation: [
      "Verify the initial margin calculation: (position notional value / leverage ratio). For a $10,000 BTC position at 10× leverage, initial margin should be $1,000. If your exchange shows a different amount, check whether it charges an opening fee that is added to the margin requirement.",
      "Cross-check your calculated maintenance margin rate against the exchange's published specification (usually 0.5–1% of notional for major assets). If the calculator and exchange figures differ by more than 0.2%, update your inputs to use the exact rate from the exchange documentation."
      ],
    },
    ru: {
      interpret: [
      "Калькулятор маржи выводит требуемую начальную маржу (обеспечение, которое необходимо внести) для заданной позиции с кредитным плечом, а по вашей Ставке поддерживающей маржи (минимальному обеспечению для сохранения позиции открытой, в процентах от её стоимости) рассчитывает Цену маржин-колла и Макс. убыток до колла.",
      "Строка Свободная маржа (Баланс кошелька минус требуемая маржа) показывает, сколько свободного обеспечения остаётся на счёте; если оставить баланс пустым, она покажет ноль, потому что инструмент тогда считает, что внесена только требуемая маржа. Хранение 30–50% счёта как свободной маржи рекомендуется для предотвращения маржин-коллов при одновременных просадках."
      ],
      scenarios: [
      "Планирование маржи портфеля: при ведении нескольких позиций используйте этот калькулятор для каждой и суммируйте требуемую маржу. Сравните с балансом счёта для обеспечения адекватной свободной маржи (минимум 30%).",
      "Сравнение кросс-маржи и изолированной маржи: при кросс-марже весь капитал счёта поддерживает все позиции; при изолированной — только сумма, выделенная для конкретной позиции."
      ],
      checklist: [
      "Перед открытием позиции с кредитным плечом: 1) Рассчитайте требуемую начальную маржу при выбранном плече. 2) Вычтите из баланса счёта для подтверждения достаточной свободной маржи. 3) Убедитесь, что поддерживающая маржа не превышает 70% начальной маржи. 4) Рассчитайте, какое движение цены вызывает маржин-колл.",
      "После внесения маржи: не открывайте дополнительные позиции, которые доведут общую требуемую маржу выше 60–70% от баланса счёта."
      ],
      mistakes: [
      "Использование максимально доступной маржи по нескольким позициям — ошибка с составным риском. Если все позиции коррелируют во время рыночной паники (как обычно в крипто), одновременная просадка может вызвать каскад ликвидаций.",
      "Использование изолированной маржи по позиции с последующим многократным ручным пополнением без переоценки торговой идеи эквивалентно сдвигу стоп-лосса."
      ],
      benchmarks: [
      "Консервативный коэффициент использования маржи — 30–40% капитала счёта, задействованного во всех открытых позициях. Умеренный — 40–60%. Выше 70% — высокий риск.",
      "Эффективное кредитное плечо (общий номинальный риск / общий капитал счёта) не должно превышать 3–5× для большинства непрофессиональных трейдеров."
      ],
      execution: [
      "Процесс управления маржей: 1) Рассчитайте маржу позиции перед открытием. 2) Запишите обязательство по марже в таблицу. 3) После открытия ежедневно отслеживайте общее использование маржи. 4) Если использование маржи превышает 60%, закройте наименее убедительную позицию или сократите крупнейшую на 50%.",
      "Для свинг-трейдеров, удерживающих позиции на ночь: используйте режим изолированной маржи, чтобы неожиданные события не спровоцировали ликвидации по всему портфелю."
      ],
      hygiene: [
      "Проверяйте общее использование маржи в начале каждой торговой сессии. Биржи иногда автоматически корректируют требования к марже после изменений политики.",
      "Отслеживайте исторический коэффициент использования маржи (задействованная маржа / общий счёт). Растущий показатель за недели — признак постепенного накопления чрезмерного кредитного плеча."
      ],
      validation: [
      "Проверьте расчёт начальной маржи: (номинальная стоимость позиции / коэффициент кредитного плеча). Для позиции BTC на $10 000 при плече 10× начальная маржа должна составить $1 000.",
      "Сверьте расчётную ставку поддерживающей маржи с опубликованной спецификацией биржи (обычно 0.5–1% номинала для основных активов)."
      ],
    },
  },


  'pip-calculator': {
    en: {
      interpret: [
      "The pip value output tells you exactly how much one minimum price movement (pip) is worth in US dollars for the position size and pair you entered. This number multiplied by the number of pips your stop-loss is away from entry gives your exact dollar risk per trade, making it the essential bridge between your chart analysis and your position sizing.",
      "For crypto pairs priced in USD (BTC/USD, ETH/USD), pip value calculations are straightforward. For cross-pairs (ETH/BTC, ALT/ETH), the pip value is denominated in the quote currency (BTC or ETH), then converted to USD at current rates. This calculator prices every coin in USD and has no conversion step, so convert a cross-pair's pip value to USD yourself; if the output looks unexpectedly small or large, check whether Position Size is set to USD or Coins and that the tick size matches your exchange."
      ],
      scenarios: [
      "Pre-trade sizing: enter your intended trade size and tick size, then multiply the Value of 1 Pip / Tick by the number of pips to your stop-loss to get your dollar risk (the P&L table already shows 1, 10, 50, 100, 500 and 1,000 pips). Adjust position size until dollar risk equals your target risk amount (e.g., 1% of account).",
      "Volatility comparison across pairs: run this calculator for different trading pairs using the same position size. Pairs with higher pip values have higher inherent risk per unit of price movement, use this to compare risk-adjusted opportunity across assets before choosing which pair to trade."
      ],
      checklist: [
      "Before calculating pip value: 1) Confirm the correct lot size for your asset (crypto typically uses 1 coin or fractional amounts, not the 100,000 unit forex lot). 2) Verify the quote currency — BTC/USD quote is USD, but ETH/BTC quote is BTC. 3) Use your exchange's exact minimum price increment, which may differ from standard pip definitions.",
      "After calculating: multiply pip value × number of pips to stop = dollar risk. If this exceeds 1% of your account, reduce lot size proportionally and recalculate."
      ],
      mistakes: [
      "Using the wrong lot size or pip definition for crypto markets. Crypto does not use standard forex lot sizes. A $10,000 BTC position has a pip value based on the $10,000 notional, not a 100,000-unit lot. Directly copying forex pip values into crypto trades can oversize positions by 10× or more.",
      "Forgetting that pip value changes with exchange rates. A BTC/USD pip was worth much more in dollar terms when BTC was at $60,000 than when it was at $20,000. Recalculate pip value whenever you enter a new trade, do not carry over pip values from previous sessions."
      ],
      benchmarks: [
      "For a $10,000 account with 1% risk per trade ($100 risk), targeting a 20-pip stop should produce a position size of $100/pip-value-per-pip. If your pip value is $0.50/pip, position size is $100/0.50 = 200 units. This calibration keeps you within risk tolerance regardless of market price level.",
      "Compare your average pip cost per trade across different pairs to assess where you get the best risk-adjusted exposure for your risk budget."
      ],
      execution: [
      "Standard workflow: 1) Identify trade setup and stop-loss level in pips. 2) Enter the trade pair (or price), position size and tick size into this calculator. 3) Multiply the Value of 1 Pip / Tick by your stop distance in pips and verify the dollar risk equals your target risk amount. 4) Adjust position size if needed. 5) Execute trade.",
      "For automation: store your per-pip value for each pair you trade regularly and update it when prices shift significantly. Many traders use a simple table of pair → pip value → recalculate threshold to streamline trade sizing."
      ],
      hygiene: [
      "Recalculate pip value at the start of each week for pairs you trade actively. Large price movements (>20%) can shift pip values enough to distort your risk calculations from the prior week.",
      "Log the pip value used for each trade alongside position size. During trade review, this helps identify trades where pip value had shifted but was not updated, leading to unintended oversizing."
      ],
      validation: [
      "Manual check: pip value = (pip size × lot size) / exchange rate if quote currency is not USD. If all values are in USD, pip value = pip size × lot size. Compare to the calculator output, which is Position in Coins × Tick Size with no currency conversion; if it differs, check whether Position Size is set to USD or Coins and that the current price is right, since a USD size is turned into coins at that price.",
      "After a trade, verify that the actual dollar loss/gain per pip (from your exchange statement) matches the calculated pip value. Consistent differences indicate an incorrect lot size or pip definition in your inputs."
      ],
    },
    ru: {
      interpret: [
      "Вывод значения пипса показывает, сколько стоит один минимальный шаг цены (пипс) в долларах США для указанного размера позиции и торговой пары. Это число, умноженное на расстояние стоп-лосса в пипсах от точки входа, даёт точный долларовый риск на сделку.",
      "Для крипто-пар, котируемых в USD (BTC/USD, ETH/USD), расчёты прямолинейны. Для кросс-пар (ETH/BTC, ALT/ETH) значение пипса выражено в валюте котировки, а затем конвертируется в USD по текущему курсу."
      ],
      scenarios: [
      "Определение размера позиции перед сделкой: введите предполагаемый размер сделки и размер тика, затем умножьте «Стоимость 1 Pip / Tick» на расстояние стоп-лосса в пипсах — это и есть ваш долларовый риск (таблица P&L уже показывает 1, 10, 50, 100, 500 и 1 000 пипсов). Скорректируйте размер позиции, пока долларовый риск не совпадёт с целевым.",
      "Сравнение волатильности пар: запустите калькулятор для разных торговых пар с одинаковым размером позиции. Пары с более высоким значением пипса несут больший риск на единицу движения цены."
      ],
      checklist: [
      "Перед расчётом значения пипса: 1) Подтвердите правильный размер лота для вашего актива. 2) Уточните валюту котировки. 3) Используйте точный минимальный шаг цены вашей биржи.",
      "После расчёта: умножьте значение пипса × количество пипсов до стопа = долларовый риск."
      ],
      mistakes: [
      "Использование неправильного размера лота или определения пипса для крипто-рынков. Криптовалюта не использует стандартные форекс-лоты по 100 000 единиц.",
      "Забывание, что значение пипса меняется при изменении обменных курсов. Пересчитывайте значение пипса при каждом входе в новую сделку."
      ],
      benchmarks: [
      "Для счёта $10 000 с риском 1% на сделку ($100 риска) и стопом 20 пипсов размер позиции должен составить $100 / значение-пипса-на-пипс. Эта калибровка удерживает вас в пределах риск-толерантности.",
      "Сравните среднюю стоимость пипса на сделку по разным парам для оценки, где вы получаете наилучшую экспозицию с поправкой на риск."
      ],
      execution: [
      "Стандартный процесс: 1) Определите торговую ситуацию и уровень стоп-лосса в пипсах. 2) Введите в калькулятор торговую пару (или цену), размер позиции и размер тика. 3) Умножьте «Стоимость 1 Pip / Tick» на расстояние до стопа в пипсах и убедитесь, что долларовый риск равен целевой сумме риска. 4) Скорректируйте размер позиции при необходимости.",
      "Для автоматизации: сохраните значение пипса для каждой регулярно торгуемой пары и обновляйте при значительных ценовых изменениях."
      ],
      hygiene: [
      "Пересчитывайте значение пипса в начале каждой недели для активно торгуемых пар. Крупные ценовые движения (>20%) могут смещать значения пипсов настолько, что расчёты риска прошлой недели становятся некорректными.",
      "Записывайте использованное значение пипса для каждой сделки рядом с размером позиции."
      ],
      validation: [
      "Ручная проверка: значение пипса = (размер пипса × размер лота) / обменный курс (если валюта котировки не USD). Если всё в USD: значение пипса = размер пипса × размер лота.",
      "После сделки убедитесь, что фактическая прибыль/убыток в долларах на пипс совпадает с расчётным значением."
      ],
    },
  },
  'break-even-calculator': {
    en: {
      interpret: [
      "The break-even price is the minimum price at which you need to sell an asset to recover all costs and exit with zero net gain or loss. It is calculated as: (total cost including all fees) / (quantity owned). If you bought 0.5 BTC for $15,000 with $150 in fees, your total cost is $15,150, and break-even price is $30,300, not $30,000. The fee impact becomes more visible on small purchases where fees are a higher percentage of total cost.",
      "The percentage gain required above your purchase price to break even is the key figure for planning exits. If your break-even is 1.5% above purchase price (fees inclusive), you need at least a 1.5% gain just to not lose money. For trades with high fees (card purchases, cross-chain bridges), this break-even percentage can reach 3–5%, making small price recoveries insufficient to justify selling."
      ],
      scenarios: [
      "Post-purchase planning: immediately after buying, calculate the break-even price and set a limit sell order slightly above it as a safety floor. This ensures you never accidentally sell at a loss if you are temporarily absent from monitoring your portfolio.",
      "Dollar-cost averaging break-even update: each time you add to a position via <a href=\"/dca-calculator/\">dollar-cost averaging</a>, recalculate the new break-even price for the combined holding. This is different from simply averaging the purchase prices, it accounts for different quantities at different price points and all associated fees."
      ],
      checklist: [
      "Before using the break-even price for decisions: 1) Confirm all fees are included: purchase fee, any conversion fee, gas fee (for on-chain transactions). 2) If using a stablecoin to buy, check if there was a spread on the stablecoin itself (USDT/USD spread can be 0.1–0.3%). 3) For DCA buys, calculate break-even as weighted average: Σ(price × quantity + fee) / total quantity.",
      "After calculating: use the break-even price as the absolute minimum for a sell order, not as a profit target. Your actual target should be substantially above break-even to make the trade worthwhile, use our <a href=\"/profit-calculator/\">profit calculator</a> to model the net gain at various exit prices."
      ],
      mistakes: [
      "Ignoring fees in the break-even calculation is the most common mistake. A 1% purchase fee on a $10,000 buy means break-even is at $10,100 (plus the 1% sell fee takes it to $10,201). Selling at $10,050 thinking you profited $50 actually produces a net loss of $51.",
      "Confusing average cost with break-even price. Average cost is the weighted mean of all purchase prices. Break-even includes fees paid on every transaction. These diverge significantly when fees are high or when many small transactions were made."
      ],
      benchmarks: [
      "For spot purchases on major exchanges (0.1–0.5% fee), break-even is 0.2–1% above the purchase price (accounting for round-trip fees). For card purchases or DEX swaps (1.5–3.5%), break-even is 3–7% above the effective exchange price. Know your fee structure before assuming any price level is profitable.",
      "For long-term holders: the break-even price on a position held through multiple DCA rounds should be well below current market price, typically 20–50% below for assets held through a full bear cycle. If your break-even is near current price, your DCA entries were mostly at market tops."
      ],
      execution: [
      "Track break-even after every transaction: 1) After each buy, open Trade Break-Even and enter your new average entry price, the combined position size in USD and your Entry Fee and Exit Fee percentages. 2) Record the updated break-even price in your portfolio tracker. 3) Update any standing limit sell orders to respect the new break-even floor.",
      "For tax purposes: break-even price equals your cost basis. Feed it into our <a href=\"/tax-calculator/\">tax calculator</a> and document it explicitly for each lot, as different tax jurisdictions require specific-lot reporting and the break-even price is the baseline for gain/loss calculations."
      ],
      hygiene: [
      "Store break-even prices for all open positions in a central tracking file. If you use multiple wallets or exchanges, consolidate break-even calculations across all locations, your effective break-even is based on all holdings of an asset, not per-account.",
      "Recalculate break-even anytime you receive an airdrop, staking reward, or fork token related to the asset. These additions have a cost basis of market value on receipt date, which adjusts your blended break-even for the combined position."
      ],
      validation: [
      "Verify: break-even price × total quantity = total cost (all purchases + all fees). If this multiplication does not return your exact total outlay, there is a rounding or fee-entry error in the inputs.",
      "Cross-check with your exchange's trade history: sum all purchase amounts and fees in your account currency, divide by total units acquired. That is your fee-inclusive average cost; the calculator's Break-Even Price will sit above it by roughly the Exit Fee percentage, because the tool also prices in the fee you pay when you sell."
      ],
    },
    ru: {
      interpret: [
      "Цена безубыточности — это минимальная цена, по которой вам нужно продать актив, чтобы возместить все затраты и выйти с нулевым чистым доходом или убытком. Рассчитывается как: (общая стоимость включая все комиссии) / (количество в наличии).",
      "Процентный прирост цены выше цены покупки, необходимый для безубыточности — ключевой показатель для планирования выходов. При высоких комиссиях (карточные покупки, кросс-чейн бриджи) безубыточность может достигать 3–5%."
      ],
      scenarios: [
      "Планирование после покупки: сразу после покупки рассчитайте цену безубыточности и установите лимитный ордер на продажу немного выше неё в качестве защитного минимума.",
      "Обновление безубыточности при усреднении (DCA): каждый раз при добавлении к позиции пересчитывайте новую цену безубыточности для совокупного объёма."
      ],
      checklist: [
      "Перед использованием цены безубыточности для принятия решений: 1) Убедитесь, что все комиссии включены. 2) Для DCA-покупок рассчитывайте безубыточность как взвешенное среднее: Σ(цена × количество + комиссия) / общее количество.",
      "После расчёта: используйте цену безубыточности как абсолютный минимум для ордера на продажу, а не как цель по прибыли."
      ],
      mistakes: [
      "Игнорирование комиссий в расчёте безубыточности — наиболее распространённая ошибка. Комиссия 1% при покупке $10 000 означает, что безубыточность составит $10 100 (плюс 1% комиссии на продажу — итого $10 201).",
      "Путаница между средней ценой и ценой безубыточности. Средняя цена — это взвешенное среднее цен покупки. Безубыточность включает комиссии по каждой транзакции."
      ],
      benchmarks: [
      "Для спотовых покупок на крупных биржах (комиссия 0.1–0.5%) безубыточность составляет 0.2–1% выше цены покупки. Для карточных покупок или DEX-свопов (1.5–3.5%) — 3–7% выше.",
      "Для долгосрочных держателей: цена безубыточности по позиции, накопленной через несколько раундов DCA, должна быть значительно ниже текущей рыночной цены."
      ],
      execution: [
      "Отслеживайте безубыточность после каждой транзакции: 1) После каждой покупки переключайтесь в режим Безубыточность сделки и вводите новую среднюю цену входа, общий размер позиции в USD и проценты Комиссии за вход и Комиссии за выход. 2) Фиксируйте обновлённую цену безубыточности в трекере портфеля. 3) Обновляйте лимитные ордера на продажу с учётом нового минимума.",
      "Для налоговых целей: цена безубыточности равна базе затрат."
      ],
      hygiene: [
      "Храните цены безубыточности по всем открытым позициям в центральном файле учёта. При наличии нескольких кошельков или бирж объединяйте расчёты.",
      "Пересчитывайте безубыточность при получении аирдропа, вознаграждения за стейкинг или токена форка."
      ],
      validation: [
      "Проверьте: цена безубыточности × общее количество = общие затраты (все покупки + все комиссии).",
      "Сверьтесь с историей сделок на бирже: сложите все суммы покупок и комиссии, разделите на общее количество единиц."
      ],
    },
  },
  'staking-calculator': {
    en: {
      interpret: [
      "The staking rewards output shows estimated annual yield in both token quantity and USD value, based on the APY you enter (Quick Select pre-fills a fixed reference rate, not a live network figure), your stake amount, and the current token price. The key insight: staking yield is denominated in the staked token, not in dollars. If the token price falls 50% but APY remains 10%, your dollar yield halves despite the same token output. Staking rewards do not protect you from price decline, they only increase your token quantity.",
      "The compounding effect matters significantly for long-term stakes. An APY of 10% compounded monthly yields approximately 10.47% effectively. If your staking protocol auto-compounds (restakes rewards), run the same stake over 1,825 days (5 years) once with Auto-Compound set to Yes (daily) and once with No (simple), and compare the two totals: the compounded run ends noticeably higher. That bonus is the core argument for choosing auto-compounding protocols over manual claim-and-restake."
      ],
      scenarios: [
      "Yield optimization: compare staking APY across multiple validators or protocols for the same asset. Enter identical stake amounts and holding periods into this calculator for each option. Factor in validator commission (reduces your yield by their commission percentage) and minimum unstaking period, which affects your ability to exit during a price drop.",
      "Staking vs. selling strategy: run a long staking period twice, once with Auto-Compound set to No (simple), which approximates taking each reward out at today's price, and once with Yes (daily), which reinvests rewards into more of the same asset, then compare the two totals. If you believe in the asset's long-term price appreciation, holding and auto-compounding dominates a sell-and-hold-fiat strategy at rates above 8% APY."
      ],
      checklist: [
      "Before staking: 1) Confirm the unstaking (unbonding) period — Ethereum has no lockup, but Cosmos chains require 14–21 days, Polkadot 28 days. 2) Verify the validator's uptime and slash history, a validator that was slashed once loses your principal, not just your rewards. 3) Check whether the quoted APY is pre-tax or post-tax in your jurisdiction.",
      "After staking: note the reward claim frequency and whether rewards auto-compound. Calculate what compounding adds for your stake size by switching Auto-Compound between Yes (daily) and No (simple), since the calculator has no monthly option; for stakes under $1,000, the <a href=\"/gas-calculator/\">gas cost</a> of frequent claiming may exceed the compounding benefit."
      ],
      mistakes: [
      "Treating the APY as a guaranteed dollar return is the most common conceptual mistake. Staking yield is paid in the volatile asset itself. A 20% APY looks attractive, but if the token loses 60% of value during the year, your dollar return is (1.20 × 0.40) − 1 = −52%. The calculator projects rewards at today's price and has no end-of-period price field, so model the dollar return at 30%, 50%, and 70% lower token prices yourself by multiplying the Total After value by 0.7, 0.5 and 0.3.",
      "Ignoring inflation dilution: some protocols have high nominal APY (20–30%) because they mint new tokens to pay rewards. This inflates the total supply and dilutes existing holders unless the protocol generates enough real revenue to absorb the inflation. A 20% APY on a protocol with 25% token inflation is a net negative real yield."
      ],
      benchmarks: [
      "Reference yields by asset class: proof-of-stake layer-1 chains (ETH, SOL, DOT, ATOM) typically offer 3–12% APY. DeFi lending protocols offer 2–8% APY on stablecoins with lower risk. Newer protocols or liquidity mining programs offer 20–100%+ APY with high inflation risk, smart contract risk, and potential <a href=\"/impermanent-loss-calculator/\">impermanent loss</a>. Use this calculator to normalize these across your holding period.",
      "Compare staking APY to the risk-free rate in your currency (e.g., US treasury yield of 4–5%). Staking yield above the risk-free rate must be justified by the expected price appreciation of the underlying asset plus the inherent volatility and smart contract risk. A 6% staking yield on an asset with 50% drawdown risk is not \"safe yield.\""
      ],
      execution: [
      "Staking workflow: 1) Choose a validator with 99%+ uptime and 0 slash history. 2) Check commission rate (5–10% is typical; avoid >15%). 3) Stake and record: date, amount staked, token price, APY at staking time. 4) Set a monthly reminder to check APY changes and validator status. 5) Decide reward compounding frequency based on gas cost vs. compounding benefit.",
      "Unstaking decision: when unstaking, use this calculator to compare: a) staying staked through a price dip and recovering later, versus b) unstaking during the lockup period and selling at the current price. The lockup period means you can't act instantly, model the worst-case scenario where the price continues to drop during the unbonding period."
      ],
      hygiene: [
      "Track your staking rewards monthly: date, token amount received, dollar value at receipt, cumulative yield. This creates the paper trail needed for tax reporting (staking rewards are typically taxable income at the fair market value on the date received in most jurisdictions, use our <a href=\"/tax-calculator/\">crypto tax calculator</a> to estimate the liability).",
      "Monitor APY changes quarterly. Network APY fluctuates with validator count, token supply, and protocol parameters. A protocol that offered 15% APY 6 months ago may now offer 8% as more stake enters the network. Recalculate your annualized return projection with updated APY to maintain accurate expectations."
      ],
      validation: [
      "Estimate your expected reward: (stake amount × APY / 365 × days staked) = approximate token reward. Compare to actual rewards received from your validator. Consistent shortfalls (>5% below estimate) may indicate missed rewards, validator downtime, or slashing you were not notified about.",
      "Cross-check the APY shown by the calculator against the validator's or protocol's current published APY. CoinGecko and protocol dashboards often show different APY due to calculation methodology differences (some include validator commission in the reported figure, some do not)."
      ],
    },
    ru: {
      interpret: [
      "Вывод вознаграждений за стейкинг показывает расчётную годовую доходность как в количестве токенов, так и в долларовом эквиваленте, на основе APY, который вы вводите (Быстрый выбор подставляет фиксированную справочную ставку, а не живые данные сети), суммы вашего стейкинга и текущей цены токена. Ключевой момент: доходность от стейкинга номинирована в стейкнутом токене, а не в долларах.",
      "Эффект компаундирования существенно важен для долгосрочных ставок. APY 10% при ежемесячном начислении даёт эффективно ≈10.47%."
      ],
      scenarios: [
      "Оптимизация доходности: сравните APY стейкинга у нескольких валидаторов или протоколов для одного и того же актива. Введите одинаковые суммы и периоды удержания в калькулятор для каждого варианта.",
      "Стратегия стейкинга vs. продажи: рассчитайте длительный период стейкинга дважды — с авто-капитализацией «Нет (простой)», что равносильно выводу каждой награды по текущей цене, и с «Да (ежедневно)», когда награды реинвестируются в тот же актив, — и сравните два итога."
      ],
      checklist: [
      "Перед стейкингом: 1) Уточните период анстейкинга (анбондинга) — у Ethereum его нет, у Cosmos-сетей 14–21 день, у Polkadot 28 дней. 2) Проверьте аптайм валидатора и историю слэшинга. 3) Уточните, является ли указанный APY до или после налогов.",
      "После стейкинга: обратите внимание на частоту получения вознаграждений и происходит ли автокомпаундинг."
      ],
      mistakes: [
      "Восприятие APY как гарантированной долларовой доходности — наиболее распространённая концептуальная ошибка. Доходность от стейкинга выплачивается в волатильном активе. При APY 20% и падении цены токена на 60% долларовая доходность составит (1.20 × 0.40) − 1 = −52%.",
      "Игнорирование инфляционного размывания: некоторые протоколы имеют высокий номинальный APY (20–30%), поскольку чеканят новые токены для выплаты вознаграждений, раздувая предложение."
      ],
      benchmarks: [
      "Референсная доходность по классам активов: PoS-блокчейны первого уровня (ETH, SOL, DOT, ATOM) обычно предлагают 3–12% APY. DeFi-протоколы кредитования — 2–8% APY по стейблкоинам.",
      "Сравните APY стейкинга с безрисковой ставкой в вашей валюте (например, доходность казначейских облигаций США 4–5%). Доходность стейкинга выше безрисковой ставки должна быть обоснована ожидаемым ростом цены актива."
      ],
      execution: [
      "Процесс стейкинга: 1) Выберите валидатора с аптаймом 99%+ и нулевым слэшингом. 2) Проверьте комиссию (5–10% — типично; избегайте >15%). 3) Застейкайте и запишите: дата, сумма, цена токена, APY на момент стейкинга. 4) Установите ежемесячное напоминание для проверки изменений APY и статуса валидатора.",
      "Решение об анстейкинге: при анстейкинге используйте калькулятор для сравнения сценариев: оставаться застейканным через просадку цены или выйти из позиции, учитывая период локапа."
      ],
      hygiene: [
      "Ежемесячно отслеживайте вознаграждения за стейкинг: дата, количество полученных токенов, долларовая стоимость на момент получения, накопленная доходность. Это создаёт документацию для налоговой отчётности.",
      "Ежеквартально отслеживайте изменения APY. APY сети колеблется в зависимости от количества валидаторов, предложения токенов и параметров протокола."
      ],
      validation: [
      "Оцените ожидаемое вознаграждение: (сумма стейкинга × APY / 365 × дни стейкинга) ≈ количество токенов в виде вознаграждения. Сравните с фактически полученными вознаграждениями от валидатора.",
      "Сверьте APY, показанный калькулятором, с текущим опубликованным APY валидатора или протокола."
      ],
    },
  },


  'impermanent-loss-calculator': {
    en: {
      interpret: [
      "Impermanent loss (IL) output shows the percentage value difference between holding tokens in a liquidity pool versus simply holding them in a wallet. The IL percentage increases non-linearly with price divergence: a 2× price change produces ≈5.7% IL, a 4× change produces ≈20% IL, and a 10× change produces ≈42.5% IL. The loss is \"impermanent\" only if you remain in the pool long enough for the price ratio to revert, if you exit when prices are diverged, the loss becomes permanent.",
      "The fee income section shows the trading fees earned by the pool, which offset IL. There is no separate break-even fee rate output: the banner states whether your fee earnings overcome the IL in dollars, so nudge the Pool Fee APR until it flips to find the minimum fee rate yourself. If your pool earns more in fees than the IL percentage, providing liquidity is profitable versus holding. For volatile pairs during quiet markets, fees often exceed IL. For stable pairs (USDC/USDT, stablecoin pools), IL is near zero because prices stay pegged."
      ],
      scenarios: [
      "Pre-provision assessment: before adding liquidity to any pool, enter your planned deposit as Total Liquidity Provided (picking the two tokens by name is optional and only labels the fields). Check on a DEX or charting site how much the price ratio has moved in the past 30 days and enter that move as the two Price Change (%) values. If the ratio moved 2–3×, expect the IL shown by the calculator to have occurred, compare it to 30-day fee income reported on Uniswap or the DEX dashboard.",
      "Exit timing analysis: if you are already in a pool and prices have diverged, enter each token's price change since you deposited into the two Price Change (%) fields to see your current IL. Compare to your accumulated fee income. If cumulative fees still exceed IL, staying in is rational. If IL exceeds fees and you do not expect prices to revert, exit and redeploy capital, perhaps into a simpler <a href=\"/staking-calculator/\">staking position</a> with no IL risk."
      ],
      checklist: [
      "Before entering a liquidity pool: 1) Check the pool's 7-day fee APY from the DEX dashboard. 2) Check both tokens' current prices, use our <a href=\"/converter/\">crypto converter</a> for live rates, and enter a realistic price divergence scenario as the two Price Change (%) values (e.g., for ETH/USDC with ETH up 50%, enter 50 for ETH and 0 for USDC). 3) Compare the IL at 1.5× to the expected fee income over your holding period.",
      "After calculating IL: if the worst-case IL (2–3× price divergence) exceeds 30 days of fee income, the pool has insufficient fee rate to compensate for holding a volatile pair in concentrated liquidity."
      ],
      mistakes: [
      "Ignoring IL when providing liquidity to pairs where both tokens are volatile (e.g., ETH/ALT). When both tokens move but in different directions, IL compounds rapidly. For maximum IL protection, provide liquidity to pairs where one asset is a stablecoin.",
      "Assuming that high APY automatically compensates for IL. APY is calculated on current liquidity and fee rates, which change constantly. If the pool APY drops significantly, the previously-acceptable IL trade-off becomes unfavorable. Monitor both IL and fee income simultaneously."
      ],
      benchmarks: [
      "For USDC/ETH pools on Uniswap v3 at 0.3% fee tier, historical fee APY ranges from 5–40% depending on ETH price volatility. Compare this to the IL generated by a 2× ETH price move (≈5.7%) to see whether the position is net positive over a typical 30-day holding period.",
      "As a rule of thumb: only provide liquidity to volatile pairs if the pool's 7-day fee APY exceeds 15% annualized. Below this, static holding of the same tokens typically outperforms liquidity provision over market cycles with significant price movements."
      ],
      execution: [
      "Liquidity provision workflow: 1) Check DEX pool analytics (Uniswap info, LP.finance, DeFiLlama). 2) Calculate IL at ±50% and ±100% price change scenarios. 3) Check the pool's realized 30-day fee income. 4) Only enter if fee income > worst-case IL for your intended holding period. 5) Set a calendar reminder to re-evaluate monthly.",
      "Concentrated liquidity (Uniswap v3): when setting price ranges, the IL is amplified within the range. Use this calculator to model IL in your specific price band, not the full-range equivalent. A ±20% price range in Uniswap v3 earns 2–4× the fees but incurs IL much faster if price exits the range."
      ],
      hygiene: [
      "Check your LP position's value weekly and compare to a pure hold of the same tokens. Track the cumulative fee income separately from the position value, most wallet interfaces show the combined value but not the components that determine whether IL has been overcome by fees.",
      "When claiming rewards from farming on top of LP fees, record the market value of claimed tokens on the date of receipt for tax reporting. These are typically taxable income, separate from any gains or losses on the LP position itself. Factor in the <a href=\"/gas-calculator/\">gas cost</a> of each claim transaction."
      ],
      validation: [
      "Manual IL check: IL = 2√(price ratio) / (1 + price ratio) − 1. For a 2× price ratio (one token doubles): IL = 2√2 / 3 − 1 = 2.828/3 − 1 = −0.0572 = −5.72%. Compare to the calculator output, any difference over 0.1% indicates an incorrect price ratio input.",
      "Verify fee income estimate: (pool TVL × fee rate × daily volume / TVL) × your share × 365 = estimated annual fee income. Your share = (your liquidity / total pool liquidity). Cross-check against the pool's analytics dashboard for the same period."
      ],
    },
    ru: {
      interpret: [
      "Непостоянные потери (IL) показывают разницу в процентах стоимости между удержанием токенов в пуле ликвидности и их хранением в кошельке. IL растёт нелинейно с расхождением цен: изменение цены в 2× даёт ≈5.7% IL, в 4× — ≈20%, в 10× — ≈42.5%.",
      "Раздел дохода от комиссий показывает торговые комиссии пула, которые компенсируют IL. Отдельного вывода безубыточной ставки комиссий нет: плашка сообщает, перекрывает ли Доход от комиссий IL в долларах, поэтому меняйте APR комиссии пула, пока вердикт не сменится, — так вы сами найдёте минимальную ставку."
      ],
      scenarios: [
      "Оценка перед предоставлением ликвидности: перед добавлением ликвидности в любой пул введите оба токена и планируемую сумму депозита. Посмотрите на DEX или сайте с графиками, насколько соотношение цен изменилось за последние 30 дней, и введите это движение в два поля «Изменение цены (%)» — исторического графика в калькуляторе нет.",
      "Анализ момента выхода: если вы уже в пуле и цены разошлись, введите изменение цены каждого токена с момента депозита в два поля «Изменение цены (%)», чтобы увидеть текущие IL. Сравните с накопленным доходом от комиссий."
      ],
      checklist: [
      "Перед входом в пул ликвидности: 1) Проверьте 7-дневный APY от комиссий на дашборде DEX. 2) Оцените реалистичный сценарий расхождения цен и введите его в два поля «Изменение цены (%)» — калькулятор работает с процентными изменениями, а не с ценами. 3) Сравните IL с ожидаемым доходом от комиссий за период удержания.",
      "После расчёта IL: если IL в худшем случае превышает 30-дневный доход от комиссий, ставка комиссий пула недостаточна для компенсации."
      ],
      mistakes: [
      "Игнорирование IL при предоставлении ликвидности в пары, где оба токена волатильны. Для максимальной защиты от IL предоставляйте ликвидность парам, где один актив — стейблкоин.",
      "Предположение, что высокий APY автоматически компенсирует IL. APY постоянно меняется — если он значительно снизится, ранее приемлемый компромисс с IL станет невыгодным."
      ],
      benchmarks: [
      "Для пулов USDC/ETH на Uniswap v3 с комиссией 0.3% исторический APY от комиссий составляет 5–40% в зависимости от волатильности ETH. Сравните это с IL от 2× движения цены ETH (≈5.7%).",
      "Практическое правило: предоставляйте ликвидность в волатильные пары только если 7-дневный APY от комиссий пула превышает 15% годовых."
      ],
      execution: [
      "Процесс предоставления ликвидности: 1) Проверьте аналитику пула DEX. 2) Рассчитайте IL при сценариях ±50% и ±100% изменения цены. 3) Проверьте фактический доход от комиссий за 30 дней. 4) Входите только если доход от комиссий превышает IL в худшем случае за планируемый период.",
      "Концентрированная ликвидность (Uniswap v3): при установке ценовых диапазонов IL внутри диапазона усиливается. Используйте калькулятор для моделирования IL в вашем конкретном диапазоне цен."
      ],
      hygiene: [
      "Еженедельно проверяйте стоимость LP-позиции и сравнивайте с чистым холдингом тех же токенов. Большинство интерфейсов кошельков показывают суммарную стоимость, но не компоненты.",
      "При получении вознаграждений от фарминга записывайте рыночную стоимость полученных токенов на дату получения для налоговой отчётности."
      ],
      validation: [
      "Ручная проверка IL: IL = 2√(соотношение цен) / (1 + соотношение цен) − 1. При соотношении 2×: IL = −5.72%. Сравните с выводом калькулятора.",
      "Проверьте оценку дохода от комиссий, сравнив с дашбордом аналитики пула за тот же период."
      ],
    },
  },
  'apy-apr-calculator': {
    en: {
      interpret: [
      "APR (Annual Percentage Rate) is the simple interest rate without compounding. APY (Annual Percentage Yield) includes the effect of compounding, reinvesting returns back into the principal. The calculator converts between them using: APY = (1 + APR/n)^n − 1, where n is the number of compounding periods per year. If a protocol quotes 12% APR with daily compounding, the effective APY is (1 + 0.12/365)^365 − 1 = 12.75%. This difference grows significantly at high rates: 100% APR daily compounds to ≈171% APY.",
      "The compounding frequency matters most at high rates. At 5% APR, daily vs. monthly compounding yields only ≈0.06% additional APY. At 50% APR, daily vs. monthly produces a ≈1.5% additional APY, meaningful but not dominant. Understanding whether a protocol quotes APR or APY prevents you from double-counting the compounding effect when comparing yield sources."
      ],
      scenarios: [
      "Yield source comparison: when comparing <a href=\"/staking-calculator/\">staking yield</a> (typically quoted as APY) vs. lending protocols (typically APR), convert both to the same metric using this calculator. A 15% APR lending yield with daily compounding equals 16.18% APY, directly comparable to a 16% APY staking option, not a 15% vs. 16% comparison as it first appears.",
      "Compounding strategy planning: enter your protocol's APR and test different compounding frequencies. If the protocol allows manual claim-and-reinvest, calculate whether weekly compounding (vs. daily) meaningfully reduces your APY, accounting for gas costs. For low APR strategies (5–10%), compounding frequency matters little; for high APR (30%+), daily compounding can add 3–5% additional APY."
      ],
      checklist: [
      "Before comparing yields: 1) Confirm whether each protocol quotes APR or APY, this is often unclear in DeFi dashboards. 2) Check the compounding frequency for APY quotes: is it auto-compounded, or does it require manual claiming? 3) Account for gas costs when calculating effective APY, frequent claiming on Ethereum mainnet at high gas prices can negate the compounding benefit for small positions.",
      "After converting: use the APY figure for all long-term comparisons and the APR figure for short-term (under 30 days) comparisons, since compounding has minimal effect over short periods."
      ],
      mistakes: [
      "Assuming all protocols quote the same metric. DeFi protocols frequently mix APR and APY in the same dashboard, sometimes showing the higher number prominently. Always check the fine print or documentation to confirm which metric is displayed.",
      "Applying the APY formula to a protocol that does not auto-compound. If you need to manually claim and reinvest, you are implementing APR, not APY, unless you actually reinvest on schedule. A protocol offering 20% APY that you claim only annually gives you ≈20% APR, not 20% APY."
      ],
      benchmarks: [
      "Reference ranges: stable yield from blue-chip protocols (Aave, Compound) is typically 2–8% APY on stablecoins and 1–5% APY on ETH. High-yield opportunities (20–100%+ APY) carry proportionally higher risk from token inflation, smart contract exploits, or <a href=\"/impermanent-loss-calculator/\">impermanent loss</a>. Use the APY/APR calculator to normalize stated yields before risk comparison.",
      "A 10% APY from a stablecoin pool equals roughly 9.53% APR with daily compounding. Compare this to US Treasury yields (4–5% annual) to calibrate the risk premium you are accepting for DeFi yield over a risk-free rate."
      ],
      execution: [
      "Systematic comparison workflow: 1) List all yield sources under consideration. 2) Record whether each quotes APR or APY and the compounding frequency. 3) Convert all to APY using this calculator. 4) Rank by APY. 5) Adjust for risk (smart contract risk, inflation risk, liquidity risk) before allocating capital.",
      "For auto-compounding vaults: verify the vault's reported APY matches the formula output for the underlying APR and compounding interval. If the vault shows significantly higher APY than the formula predicts, investigate, it may include token emissions or reward bonuses in the APY figure that carry additional risk."
      ],
      hygiene: [
      "Re-run this calculation monthly for active yield positions. APR changes as pool utilization, liquidity depth, and token emissions change. What was 15% APY last month may be 8% APY today. Stale APY figures lead to poor capital allocation decisions.",
      "Keep a record of the APY at the time you entered each yield position. Compare this to the actual return realized when you exit. Persistent underperformance versus stated APY often indicates a problem with the compounding mechanism or unexpected fee deductions."
      ],
      validation: [
      "Check the APR-to-APY conversion: for 12% APR daily compounded: APY = (1 + 0.12/365)^365 − 1 = 12.7475%. The calculator should match this to 4 decimal places.",
      "Verify the reverse: for 12.7475% APY daily compounded, APR = 365 × ((1 + 0.127475)^(1/365) − 1) = 12.00%. If the calculator's round-trip conversion deviates by more than 0.01%, there is a rounding error in the implementation."
      ],
    },
    ru: {
      interpret: [
      "APR (Годовая процентная ставка) — это простая процентная ставка без начисления сложных процентов. APY (Годовая процентная доходность) включает эффект компаундирования — реинвестирования доходов обратно в основную сумму. Формула: APY = (1 + APR/n)^n − 1, где n — количество периодов начисления в год.",
      "Частота компаундирования наиболее важна при высоких ставках. При 5% APR суточное vs. ежемесячное компаундирование даёт лишь ≈0.06% дополнительного APY. При 50% APR разница уже ≈1.5%."
      ],
      scenarios: [
      "Сравнение источников доходности: при сравнении стейкинга (обычно цитируется как APY) и протоколов кредитования (обычно APR) конвертируйте оба в одну метрику с помощью этого калькулятора.",
      "Планирование стратегии компаундирования: введите APR вашего протокола и протестируйте разные частоты компаундирования. Рассчитайте, перевешивает ли преимущество компаундирования стоимость газа."
      ],
      checklist: [
      "Перед сравнением доходностей: 1) Уточните, цитирует ли каждый протокол APR или APY. 2) Проверьте частоту компаундирования для цитат APY. 3) Учитывайте стоимость газа при расчёте эффективного APY.",
      "После конвертации: используйте показатель APY для всех долгосрочных сравнений."
      ],
      mistakes: [
      "Предположение, что все протоколы цитируют одну и ту же метрику. DeFi-протоколы часто смешивают APR и APY на одном дашборде.",
      "Применение формулы APY к протоколу, который не делает автокомпаундинг."
      ],
      benchmarks: [
      "Референсные диапазоны: стабильная доходность от blue-chip протоколов (Aave, Compound) обычно составляет 2–8% APY по стейблкоинам. Высокодоходные возможности (20–100%+ APY) несут пропорционально более высокий риск.",
      "10% APY от пула стейблкоинов равны примерно 9.53% APR при ежедневном компаундировании."
      ],
      execution: [
      "Систематический процесс сравнения: 1) Перечислите все рассматриваемые источники доходности. 2) Зафиксируйте, цитирует ли каждый APR или APY и частоту компаундирования. 3) Конвертируйте все в APY с помощью калькулятора. 4) Ранжируйте по APY. 5) Скорректируйте на риск перед распределением капитала.",
      "Для хранилищ с автокомпаундингом: проверьте, соответствует ли указанный APY формульному выводу для базового APR и интервала компаундирования."
      ],
      hygiene: [
      "Ежемесячно пересчитывайте для активных позиций с доходностью. APR меняется по мере изменения загрузки пула, глубины ликвидности и выбросов токенов.",
      "Ведите запись APY на момент входа в каждую доходную позицию. Сравнивайте с фактическим доходом при выходе."
      ],
      validation: [
      "Проверьте конвертацию APR→APY: для 12% APR с ежедневным начислением: APY = 12.7475%. Калькулятор должен совпасть с точностью до 4 знаков после запятой.",
      "Проверьте обратную конвертацию: для APY 12.7475% APR = 12.00%. Расхождение более 0.01% указывает на ошибку округления."
      ],
    },
  },
  'yield-farming-calculator': {
    en: {
      interpret: [
      "The yield farming output shows total projected return combining trading fee income, protocol token emissions (farmed rewards), and any additional liquidity mining bonuses. The critical distinction is between sustainable yield (trading fees, which persist as long as the pool has volume) and emission-based yield (protocol token rewards, which depend on the protocol's token having positive price trajectory). High APY from emissions can vanish if the reward token price drops, which often coincides with farm saturation.",
      "The impermanent loss estimate is the most important offsetting factor. If the two pooled assets diverge in price, IL erodes your principal. At high emission APYs (50%+), IL is often overlooked but can be substantial, a 4× price ratio difference produces ≈20% IL that eliminates 73 days of farming at 10% APY. Always view the net farming yield (APY − IL rate) as the realistic return, run both numbers through our <a href=\"/impermanent-loss-calculator/\">impermanent loss calculator</a> for precision."
      ],
      scenarios: [
      "New farm evaluation: when a new farm launches with high initial APY, enter the current APY, expected IL for the token pair, and an estimated holding period. Project the return assuming APY compresses 50% and 80% over the holding period (which typically happens as TVL grows). The resulting compressed APY should still exceed IL + gas costs to justify entry.",
      "Exit timing calculator: as a farm matures and APY declines, recalculate weekly: compare current net APY (fees + rewards − IL rate) against the opportunity cost of capital in an alternative position. When your farm's net APY drops below 10–15%, rotating to a new or better opportunity is often rational."
      ],
      checklist: [
      "Before entering a yield farm: 1) Identify the source of yield, is it trading fees, token emissions, or both? 2) Check the reward token's market cap and circulating supply, high emissions on a low-cap token create selling pressure that can rapidly deflate the token's price. 3) Verify the smart contract has been audited by a reputable security firm.",
      "After calculating net APY: run the IL calculator for the same token pair to get the combined view. If net yield after IL is under 15% APY, the risk/reward of farming this pair is rarely justified versus safer alternatives."
      ],
      mistakes: [
      "Chasing the highest APY farms without understanding the source. Unsustainably high APYs (500%+) almost always rely on aggressive token emissions. Early entrants profit; late entrants (who see the high APY) typically enter when the token is near peak emission and sell pressure subsequently crashes both the reward token and the underlying farm APY.",
      "Ignoring gas costs, and when you pay them. On an ordinary December 2026 day (0.05–0.2 gwei, ETH $1,500) claiming and reinvesting on Ethereum mainnet costs about $0.01–0.10 per transaction, so even daily compounding costs only ~$4–37 a year. During sell-off spikes gas jumps past 100 gwei and the same claim costs $20–45, which turns a $5/day farm net negative on that compound. Daily compounding on mainnet still only pays when its extra yield beats those $4–37 a year (larger positions); on L2s it is practically free. Skip harvests during spikes. Check current costs with our <a href=\"/gas-calculator/\">gas fee calculator</a>."
      ],
      benchmarks: [
      "Sustainable yield farming benchmarks: fee-only (no emissions) pools on major DEXes generate 5–30% APY for volatile pairs and 1–5% for stablecoin pairs. Adding emissions can temporarily boost this by 2–5× before the emission schedule creates sell pressure. Any APY above 50% should be treated as temporary and modeled at 10–20% for your long-term projection.",
      "Net farming APY (after gas and IL) of 15–25% in a stable farming environment is considered strong performance. If your calculation shows net APY below 10% after accounting for all costs, the capital is better deployed in simpler strategies like lending protocols or staking."
      ],
      execution: [
      "Farm entry workflow: 1) Check pool TVL trend (rising = APY compressing soon, falling = APY rising but risk of exodus). 2) Calculate IL for worst-case price scenario using the IL calculator. 3) Enter farm APY into this calculator with expected holding period. 4) Subtract IL estimate from projected yield. 5) Only enter if net return beats your hurdle rate (typically 15% APY for a risky farm).",
      "Reward compounding: if the reward token is the same as one of your pooled assets, compounding rewards back into the pool amplifies both gains and IL. If the reward token is a separate governance token, consider whether to hold, sell, or compound separately, selling rewards immediately into stablecoins is the most conservative approach."
      ],
      hygiene: [
      "Track your farming position daily during the first week to catch any smart contract issues early. Unusual TVL drops (>20% in a day) or sudden APY spikes (indicating exodus) are early warning signs of farm problems.",
      "Recalculate net APY weekly and compare to the initial projection. Farms typically show APY compression of 30–70% in the first 30 days as capital flows in. If net APY is compressing faster than expected, reevaluate the exit threshold."
      ],
      validation: [
      "Verify total return estimate: (farming period in days × daily APY / 365) + compounding bonus − IL estimate − gas costs = net return. Each component should be individually verifiable from the pool's analytics dashboard.",
      "Cross-check the stated farm APY against the raw calculation: (daily reward tokens × reward token price × 365) / total TVL = reward APY. If the farm dashboard shows a different number, check whether bonuses, vesting schedules, or lock-up periods are being included or excluded."
      ],
    },
    ru: {
      interpret: [
      "Вывод yield farming показывает общий прогнозируемый доход, объединяющий доход от торговых комиссий, выбросы токенов протокола и любые дополнительные бонусы за добычу ликвидности. Критически важное различие: устойчивый доход (торговые комиссии) vs. доход от эмиссии (токены наград, зависящие от цены).",
      "Оценка непостоянных потерь — наиболее важный компенсирующий фактор. При высоких APY от эмиссий (50%+) IL часто игнорируется, но может быть существенной — расхождение цен в 4× даёт ≈20% IL, что уничтожает 73 дня фарминга при 10% APY."
      ],
      scenarios: [
      "Оценка нового фарма: когда запускается новый фарм с высоким начальным APY, введите текущий APY, ожидаемые IL для пары токенов и примерный период удержания. Спроектируйте доход при сжатии APY на 50% и 80%.",
      "Калькулятор времени выхода: по мере созревания фарма и снижения APY еженедельно пересчитывайте: сравнивайте текущий чистый APY с альтернативной стоимостью капитала."
      ],
      checklist: [
      "Перед входом в фарм: 1) Определите источник доходности — торговые комиссии, выбросы токенов или оба. 2) Проверьте рыночную капитализацию токена наград и объём в обращении. 3) Убедитесь, что смарт-контракт прошёл аудит.",
      "После расчёта чистого APY: запустите калькулятор IL для той же пары токенов. Если чистый доход после IL менее 15% APY, риск/вознаграждение редко оправдывает фарминг."
      ],
      mistakes: [
      "Погоня за фармами с наивысшим APY без понимания источника. Неустойчивые высокие APY (500%+) почти всегда опираются на агрессивную эмиссию токенов.",
      "Игнорирование стоимости газа и момента транзакции. В обычный день декабря 2026 (0,05–0,2 gwei, ETH $1 500) клейм и реинвест на основном Ethereum стоят около $0,01–0,10, но во всплеске на распродаже (100+ gwei) — $20–45 за транзакцию: в такие часы сбор лучше пропустить."
      ],
      benchmarks: [
      "Устойчивые ориентиры yield farming: пулы без эмиссий на крупных DEX генерируют 5–30% APY для волатильных пар и 1–5% для стейблкоин-пар.",
      "Чистый APY от фарминга (после газа и IL) 15–25% в стабильной среде считается хорошим результатом."
      ],
      execution: [
      "Процесс входа в фарм: 1) Проверьте тренд TVL пула. 2) Рассчитайте IL для наихудшего сценария. 3) Введите APY фарма в калькулятор с ожидаемым периодом удержания. 4) Вычтите оценку IL из прогнозируемого дохода. 5) Входите только если чистый доход превышает пороговую ставку (обычно 15% APY).",
      "Компаундинг наград: если токен награды совпадает с одним из активов в пуле, реинвест наград обратно в пул усиливает как прибыль, так и IL."
      ],
      hygiene: [
      "Ежедневно отслеживайте позицию фарминга в первую неделю для раннего выявления проблем со смарт-контрактами. Необычные падения TVL (>20% за день) — ранние предупреждающие знаки.",
      "Еженедельно пересчитывайте чистый APY и сравнивайте с начальным прогнозом. Фармы обычно показывают сжатие APY на 30–70% в первые 30 дней."
      ],
      validation: [
      "Проверьте оценку общего дохода: (период фарминга в днях × суточный APY / 365) + бонус компаундинга − оценка IL − стоимость газа = чистый доход.",
      "Сверьте заявленный APY фарма с базовым расчётом: (суточные токены наград × цена токена × 365) / общий TVL = APY от наград."
      ],
    },
  },
  'gas-calculator': {
    en: {
      interpret: [
      "The gas fee output shows the total transaction cost in both ETH and USD for a given gas limit at the current or specified gas price (in Gwei). The key output to act on is the USD cost, this tells you whether the transaction is economically viable for your intended use. Sending $10 worth of crypto with a $15 gas fee is clearly not rational, use our <a href=\"/converter/\">crypto converter</a> to check exact USD amounts. Paying $5 to bridge $5,000 is reasonable. The ratio of gas fee to transaction value is your efficiency metric.",
      "The Transaction Speed setting scales your gas price by fixed multipliers (Slow ×0.8, Standard ×1.0, Fast ×1.3, Instant ×1.8) and the speed cards show the fee at each level; these are rules of thumb, not a prediction of how many blocks you will wait. During network congestion, the priority fee (miner tip) is the primary variable, the base fee is protocol-determined and everyone pays the same base fee in the same block. Adding a higher priority fee increases your probability of being included in the next block but does not change your base fee."
      ],
      scenarios: [
      "Transaction batching decision: if you have multiple operations to execute, use the gas calculator to compare sending them individually (e.g., during a 100-gwei fee spike, 3 × $20 gas = $60 total, while on an ordinary December 2026 day the same three swaps cost about $0.10) versus batching through a multi-call contract ($20 once) or waiting for low-gas periods (Sunday night UTC typically has 50–80% lower gas than weekday peaks). This comparison often reveals significant savings for DeFi power users.",
      "Bridge cost analysis: before bridging to an L2 or another chain, enter the gas cost of the bridge transaction plus the gas cost on the destination chain to see the full round-trip cost. Compare this against the savings from lower L2 gas for your planned activities to determine the break-even number of L2 transactions that justifies the bridge cost."
      ],
      checklist: [
      "Before submitting any transaction: 1) Check current gas prices on Etherscan gas tracker or L2fees.info. 2) Identify if this is a time-sensitive transaction (price change dependent) or flexible (can wait for lower gas). 3) For DeFi, check if the protocol supports EIP-2929 gas optimizations. 4) Set a max fee that includes a 20% buffer above current gas for spikes.",
      "After calculating: if the gas cost exceeds 1% of the transaction value, reconsider transaction timing or consolidate with other operations to reduce the effective gas burden."
      ],
      mistakes: [
      "Setting max gas fee equal to current gas price with zero priority fee during congestion. Without a priority fee, validators have no incentive to include your transaction over others paying one, so it may sit in the mempool for hours. Include a small tip: with the base fee near 0.15 Gwei in December 2026 (typical tip ~0.02 Gwei), 0.01–0.1 Gwei usually lands in the next block, and wallets will suggest far more during congestion.",
      "Not checking gas price before a complex DeFi interaction with a fixed deadline. Limit orders, options expiries, and <a href=\"/liquidation-calculator/\">liquidation thresholds</a> have deadlines. Submitting with low gas during a congestion event means your time-sensitive transaction arrives too late."
      ],
      benchmarks: [
      "Ethereum gas benchmarks: simple ETH transfer = 21,000 gas; ERC-20 transfer = 45,000–65,000 gas; Uniswap swap = 120,000–200,000 gas; complex DeFi interaction = 300,000–500,000+ gas. At the ~0.15 Gwei base fee typical of December 2026 (ETH ~$1,500), a simple transfer costs about half a cent and a complex DeFi tx about $0.07–0.11. During a sell-off spike to 100 Gwei (as on 3 December 2026), multiply by ~670×: about $3 for a transfer and $45–75 for a complex DeFi tx.",
      "L2 gas cost benchmarks: since EIP-4844 (March 2024) Arbitrum and Optimism transactions typically cost from a fraction of a cent to a few cents, even for DeFi operations. With mainnet itself near 0.15 Gwei on ordinary days in December 2026 the gap is down to cents, so L2s matter most during mainnet congestion spikes and for frequent small transactions."
      ],
      execution: [
      "Gas optimization workflow: 1) Check gas tracker (Etherscan, GasNow) for current and historical gas trend. 2) Identify your transaction's urgency (can wait hours? days?). 3) Calculate gas cost at the current price and at a lower gas price (e.g., 25% below current) to quantify your savings from waiting. 4) If savings exceed $5–10, set a gas alert and wait. 5) Submit with appropriate priority fee for your urgency level.",
      "For batched DeFi operations: use protocols like 1inch Fusion or Uniswap Universal Router that optimize gas by combining multiple steps into a single transaction. Calculate the per-operation gas cost with and without batching using this calculator."
      ],
      hygiene: [
      "Check gas prices before starting any complex transaction sequence, not during. Gas prices can spike 3–5× within minutes during major market events. Starting a multi-step operation at low gas and seeing it spike mid-sequence can leave you in a partial position.",
      "For recurring transactions (weekly <a href=\"/dca-calculator/\">DCA</a>, weekly staking claims), identify the historically lowest gas windows for your chain. For Ethereum mainnet, Sunday 00:00–06:00 UTC is typically the cheapest. For BSC, low gas windows are less pronounced but still exist."
      ],
      validation: [
      "Verify the gas cost calculation: gas limit × gas price (in ETH) = total ETH gas cost. 21,000 gas × 3 Gwei = 21,000 × 3 × 10^-9 ETH = 0.000063 ETH. At $1,500/ETH, this equals $0.09. Match to calculator output, any difference over $0.01 indicates a unit conversion error.",
      "After submitting a transaction, check the actual gas used (not the gas limit) on Etherscan. Most transactions use 70–95% of the gas limit, the unused portion is refunded. If your transaction is consistently hitting the gas limit (100% used), the limit is set too low and future similar transactions will fail."
      ],
    },
    ru: {
      interpret: [
      "Вывод расходов на газ показывает общую стоимость транзакции как в ETH, так и в USD для заданного газового лимита при текущей или указанной цене газа (в Gwei). Ключевой показатель — стоимость в USD: он определяет, экономически ли оправдана транзакция для вашего использования.",
      "Настройка «Скорость транзакции» умножает цену газа на фиксированные коэффициенты (Медленно ×0,8, Стандарт ×1,0, Быстро ×1,3, Мгновенно ×1,8), а карточки скоростей показывают комиссию на каждом уровне; это эмпирические ориентиры, а не прогноз того, сколько блоков придётся ждать. Во время перегруженности сети приоритетный сбор (чаевые майнеру) — главная переменная."
      ],
      scenarios: [
      "Решение о пакетировании транзакций: при наличии нескольких операций для выполнения используйте калькулятор газа для сравнения отдельных транзакций (например, во время всплеска до 100 Gwei 3 × $20 газа = $60, а в обычный день декабря 2026 те же три свопа стоят около $0.10) vs. пакетирования через мультиколл-контракт ($20 один раз) или ожидания периодов низкого газа.",
      "Анализ стоимости бриджа: перед бриджингом на L2 или другую сеть введите стоимость газа для бридж-транзакции плюс стоимость в сети назначения."
      ],
      checklist: [
      "Перед отправкой транзакции: 1) Проверьте текущие цены на газ на Etherscan gas tracker. 2) Определите срочность транзакции. 3) Для DeFi проверьте поддержку оптимизаций EIP-2929. 4) Установите максимальный сбор с 20% буфером.",
      "После расчёта: если стоимость газа превышает 1% от суммы транзакции, пересмотрите время или объедините с другими операциями."
      ],
      mistakes: [
      "Установка максимального сбора за газ равным текущей цене без приоритетного сбора во время перегрузки. Без приоритетного сбора майнеры не имеют стимула включать вашу транзакцию.",
      "Игнорирование цены газа перед сложной DeFi-операцией с фиксированным дедлайном."
      ],
      benchmarks: [
      "Ориентиры по газу Ethereum: простой перевод ETH = 21 000 газа; перевод ERC-20 = 45 000–65 000 газа; своп Uniswap = 120 000–200 000 газа; сложная DeFi-операция = 300 000–500 000+ газа.",
      "Ориентиры для L2: в декабре 2026 простые переводы в Arbitrum и Optimism стоят меньше цента (Arbitrum ~$0.001–0.002, Optimism ещё меньше); при обычной базовой плате ~0,15 Gwei перевод в основном Ethereum (~$0.005) дороже лишь в разы, а во время всплесков до десятков и сотен Gwei — в сотни и тысячи раз."
      ],
      execution: [
      "Процесс оптимизации газа: 1) Проверьте трекер газа для текущего и исторического тренда. 2) Определите срочность транзакции. 3) Рассчитайте стоимость при текущей и более низкой цене газа. 4) Если экономия превышает $5–10, установите газовый алерт и подождите.",
      "Для пакетированных DeFi-операций: используйте протоколы вроде 1inch Fusion или Uniswap Universal Router, объединяющие несколько шагов в одну транзакцию."
      ],
      hygiene: [
      "Проверяйте цену газа перед началом любой сложной последовательности транзакций, а не в процессе. Цены на газ могут вырасти в 3–5× за несколько минут при крупных рыночных событиях.",
      "Для регулярных транзакций определите исторически наиболее дешёвые временные окна. Для Ethereum mainnet это обычно воскресенье 00:00–06:00 UTC."
      ],
      validation: [
      "Проверьте расчёт стоимости газа: газовый лимит × цена газа (в ETH) = общая стоимость газа в ETH. 21 000 газа × 3 Gwei = 0.000063 ETH. При $1 500/ETH = $0.09. Сравните с выводом калькулятора.",
      "После отправки транзакции проверьте фактически использованный газ (не газовый лимит) на Etherscan. Если транзакция постоянно достигает газового лимита (100%), он установлен слишком низко."
      ],
    },
  },
  'uniswap-calculator': {
    en: {
      interpret: [
      "The Uniswap fee calculator projects the fee income of your liquidity position per day and over the farming period you set, from your deposit, the pool's TVL and daily volume, and the fee tier; it treats the position as full-range and has no price-range input. The fee income per day is calculated as: (your liquidity share × pool daily volume × fee rate). In concentrated liquidity (v3), your effective fee share within your active range is higher than your nominal pool share, this is the leverage of concentrated liquidity.",
      "For v3 positions the most actionable question is whether price stays in your range, and this calculator does not track it: it has no range input, so estimate your in-range time separately. When price exits your range, you earn zero fees. Your fee APY is thus an average of the high rate (when in range) and zero (when out of range). For volatile pairs, price exits a ±20% range approximately 30–40% of the time based on historical data, meaning a wide range is often more capital-efficient than a very narrow range for volatile assets."
      ],
      scenarios: [
      "Range selection optimization: for ETH/USDC, compare three range configurations: full range (like v2, captures all fees but diluted), ±20% range (moderate concentration), and ±5% range (highest fee rate when in-range, but frequent out-of-range). This calculator models only the full-range case, so take its Daily fee income as that baseline and run the two narrower ranges through the <a href=\"/uniswap-calculator/#concentrated-liquidity-calculator\">concentrated liquidity calculator</a>. Compare the blended APY (fee rate × in-range time) to find the sweet spot for your risk tolerance.",
      "Capital efficiency analysis: compare a $10,000 full-range position, which is what this calculator models, with $10,000 concentrated in a ±15% band in v3. The v3 position earns fees on the equivalent of $30,000–50,000 of capital within its range, effectively providing 3–5× capital efficiency, but earns nothing when price exits. Calculate whether this leverage is worth the management overhead for your pair."
      ],
      checklist: [
      "Before providing Uniswap v3 liquidity: 1) Verify the pool exists and has sufficient volume (>$500K/day) to generate meaningful fee income. 2) Review the price range's historical in-range percentage using a tool like Revert.finance. 3) Calculate IL for the worst-case scenario within your range.",
      "After calculating fee income: compare to the fee APY of a simpler position (full range or v2 equivalent) and the IL generated by both. Only choose concentrated ranges if the blended APY (fee × in-range time) significantly exceeds the full-range fee income after accounting for the higher IL risk."
      ],
      mistakes: [
      "Setting ranges too narrow on volatile pairs (±5% for ETH/BTC) leads to constant out-of-range time and frequent rebalancing gas costs that exceed the fee income. For assets with 5–10% daily volatility, a ±5% range will be out of range 50%+ of the time, halving your effective APY.",
      "Not accounting for IL when comparing v3 fee income to v2. In a narrow v3 range, IL is amplified proportionally to the concentration factor. A ±10% range with 5× concentration earns 5× more fees but also experiences 5× more IL for the same price movement within the range."
      ],
      benchmarks: [
      "Realistic fee APY for Uniswap v3 by pair type: ETH/USDC 0.05% tier, ±10% range: 8–25% APY historically. ETH/BTC 0.3% tier, ±15% range: 5–15% APY. Long-tail altcoin/ETH 1% tier, ±30% range: 20–60% APY but high IL risk. Actual returns vary significantly with volume and position management frequency.",
      "Compare fee income to the cost of managing the position: on an ordinary December 2026 day (0.05–0.2 gwei, ETH $1,500) a full range rebalance on Ethereum mainnet costs about $0.05–0.30 in gas, so a position earning $50/month in fees with one rebalance a month keeps almost all of it. The same rebalance during a 100-gwei sell-off spike costs $100 or more, i.e. two months of those fees. Calculate how many rebalances your projected fee income can absorb, and schedule them outside fee spikes."
      ],
      execution: [
      "LP position setup: 1) Determine fee tier (0.01%, 0.05%, 0.3%, or 1%). 2) Select price range based on historical volatility (use 30-day price chart to estimate plausible range). 3) Enter into the calculator to estimate fee APY at different range widths. 4) Select the range that maximizes fee APY × expected in-range time. 5) Monitor weekly and rebalance when price exits range by >30%.",
      "For stablecoin pairs (USDC/USDT, USDC/DAI): use 0.01% fee tier and a very tight range (±0.1–0.3% from peg). These pairs rarely deviate from peg; the concentrated liquidity earns extremely high capital efficiency with near-zero IL risk."
      ],
      hygiene: [
      "Check your v3 position's in-range status daily for volatile pairs. When price exits your range, you are no longer earning fees, the position just holds the token in excess (whichever direction price moved). Decide in advance whether you will rebalance immediately or wait for price to return.",
      "Track your realized fee income versus projected fee income monthly. Persistent underperformance (>30% below projection) suggests your range is capturing less volume than expected, which may indicate routing preference for different fee tiers or that volume has shifted to aggregators that use alternate pools."
      ],
      validation: [
      "Verify fee income estimate: your pool share (%) × pool daily volume × fee rate = daily fee income in USD. At $1M daily volume, 1% pool share, 0.3% fee tier: $1,000,000 × 0.01 × 0.003 = $30/day = $10,950/year (31% fee APY on $10,000 position). Cross-check against pool analytics dashboards (Uniswap info, Revert.finance).",
      "After providing liquidity, compare the calculator's projected daily fee income against actual fees credited to your LP position on the pool dashboard. Consistent shortfalls may indicate accumulated fees are not being displayed (require claiming) or that your position was out of range longer than expected."
      ],
    },
    ru: {
      interpret: [
      "Калькулятор комиссий Uniswap прогнозирует доход от комиссий вашей позиции ликвидности за сутки и за выбранный период фарминга на основе суммы депозита, TVL и дневного объёма пула и уровня комиссии; позиция считается полнодиапазонной, поля для ценового диапазона нет. Доход от комиссий в сутки рассчитывается как: (ваша доля ликвидности × суточный объём пула × ставка комиссий).",
      "Для позиций v3 самый практически значимый вопрос — остаётся ли цена в вашем диапазоне, и этот калькулятор его не отслеживает: поля диапазона в нём нет, поэтому долю времени в диапазоне оценивайте отдельно. Когда цена выходит за пределы вашего диапазона, вы не зарабатываете комиссии."
      ],
      scenarios: [
      "Оптимизация выбора диапазона: для ETH/USDC сравните три конфигурации: полный диапазон (как v2), ±20% (умеренная концентрация) и ±5% (максимальная ставка в диапазоне, но частые выходы за его пределы). Этот калькулятор моделирует только полный диапазон, поэтому возьмите его Дневной доход от комиссий за базу, а два узких диапазона посчитайте в <a href=\"/uniswap-calculator/#concentrated-liquidity-calculator\">калькуляторе концентрированной ликвидности</a>.",
      "Анализ эффективности капитала: сравните позицию $10 000 на полном диапазоне — именно её моделирует этот калькулятор — с $10 000, сконцентрированными в полосе ±15% в v3."
      ],
      checklist: [
      "Перед предоставлением ликвидности в Uniswap v3: 1) Убедитесь, что пул существует и имеет достаточный объём (>$500K/день). 2) Изучите исторический процент нахождения в диапазоне. 3) Рассчитайте IL для наихудшего сценария в вашем диапазоне.",
      "После расчёта дохода от комиссий: сравните с APY от комиссий более простой позиции и IL обоих вариантов."
      ],
      mistakes: [
      "Установка слишком узких диапазонов для волатильных пар (±5% для ETH/BTC) приводит к постоянному выходу цены за диапазон и частым расходам на газ при ребалансировке.",
      "Игнорирование IL при сравнении дохода от комиссий v3 и v2. В узком диапазоне v3 IL усиливается пропорционально коэффициенту концентрации."
      ],
      benchmarks: [
      "Реалистичный APY от комиссий на Uniswap v3 по типу пары: ETH/USDC, уровень 0.05%, диапазон ±10%: исторически 8–25% APY. ETH/BTC, 0.3%, ±15%: 5–15% APY.",
      "Сравните доход от комиссий с затратами на управление позицией: в обычный день декабря 2026 (0,05–0,2 gwei, ETH $1 500) каждая ребалансировка диапазона на основном Ethereum стоит около $0,05–0,30 газа, но $100 и больше во всплеске до 100 gwei на распродаже — планируйте ребалансировки вне таких всплесков."
      ],
      execution: [
      "Настройка LP-позиции: 1) Определите уровень комиссий. 2) Выберите ценовой диапазон на основе исторической волатильности. 3) Введите данные в калькулятор для оценки APY при разных ширинах диапазона. 4) Выберите диапазон, максимизирующий APY × ожидаемое время в диапазоне.",
      "Для стейблкоин-пар (USDC/USDT, USDC/DAI): используйте уровень 0.01% и очень узкий диапазон (±0.1–0.3% от пега)."
      ],
      hygiene: [
      "Ежедневно проверяйте статус \"в диапазоне\" для волатильных пар. Когда цена выходит за диапазон, вы не зарабатываете комиссии — позиция просто удерживает токен в избытке.",
      "Ежемесячно сравнивайте фактический доход от комиссий с прогнозируемым."
      ],
      validation: [
      "Проверьте оценку дохода от комиссий: ваша доля пула (%) × суточный объём пула × ставка комиссий = суточный доход в USD. При $1M суточного объёма, 1% доле и комиссии 0.3%: $30/день = $10 950/год (31% APY на $10 000).",
      "После предоставления ликвидности сравните прогнозируемый суточный доход от комиссий с фактически начисленными комиссиями на дашборде пула."
      ],
    },
  },


  'bridge-comparator': {
    en: {
      interpret: [
      "The bridge cost comparator shows the total cost of moving tokens from one chain to another across multiple bridge options. The total cost includes: source chain gas (to approve + deposit), the bridge protocol fee (a percentage of the amount bridged plus a small fixed fee) and destination chain gas (to finalize); slippage on AMM-based bridges is not modelled, so check pool depth separately on large transfers. The cheapest bridge is not always best, also evaluate speed (time-to-finality) and security model (trusted vs. trustless).",
      "The \"net received\" amount is the critical figure: this is what you actually get on the destination chain after all costs. Compare this across bridges, not the quoted fee, as some bridges show low percentage fees but apply hidden slippage or deliver fewer tokens than the stated amount due to pool depth limitations on large transfers."
      ],
      scenarios: [
      "Large transfer optimization: for amounts over $10,000, the bridge fee percentage dominates total cost. A bridge with 0.04% fee is $6 cheaper than one with 0.1% fee on a $10,000 transfer, minor. But on $100,000, the difference is $60. Calculate the crossover point where a faster but more expensive bridge becomes rational (e.g., saving 30 minutes of wait time vs. $20 more in fees).",
      "Frequent small transfer routing: for users bridging small amounts ($100–500) frequently (weekly DCA to L2), source chain gas can be the dominant cost. Calculate the monthly total cost across different routing strategies: mainnet→L2 bridge vs. CEX withdrawal to L2 vs. native L2 onramp. The CEX withdrawal route often has lower gas but requires KYC."
      ],
      checklist: [
      "Before bridging: 1) Verify the bridge is audited and has not experienced a recent exploit, bridge hacks account for >$2B in losses historically. 2) Confirm the destination chain has the token you are bridging (native vs. wrapped distinction). 3) Check if you need gas token on the destination chain to use the bridged funds.",
      "After calculating: verify the \"minimum received\" on AMM bridges accounts for slippage tolerance. For large amounts, test a small transfer first to confirm the actual received amount matches the calculator estimate."
      ],
      mistakes: [
      "Bridging large amounts through AMM-based bridges without checking liquidity depth. A $50,000 USDC bridge through a pool with $200,000 USDC depth will cause significant slippage, you receive fewer USDC than the stated fee implies. Always check pool depth for amounts >5% of pool TVL.",
      "Ignoring destination chain gas requirements. Some bridges charge no protocol fee but deliver to an address that needs native gas token to interact with any contract. Receiving $1,000 USDC on a chain where you have zero ETH (for gas) means you cannot use the funds until you acquire gas separately."
      ],
      benchmarks: [
      "Current bridge cost benchmarks (December 2026): Ethereum→Arbitrum: 0.03–0.1% + about $0.05 of source gas on an ordinary day (Ethereum ~0.15 gwei), rising to $5–40 when gas spikes to tens or hundreds of gwei in a sell-off. Ethereum→Optimism: similar. BSC→ETH: 0.05–0.15% + <$1 source gas. Cross-L2 (Arbitrum→Optimism): typically $0.10–0.50 total. The cheapest route for standard amounts ($1K–$10K) is typically native bridge (slower, more secure) or Hop Protocol / Stargate (faster).",
      "Bridge speed benchmarks: native Arbitrum bridge = 7 days exit, 10 minutes entry. Fast bridges (Hop, Stargate, Across) = 1–5 minutes both ways. Security model: native bridges have strongest guarantees; fast bridges rely on liquidity providers and may have counterparty risk. Your decision threshold: for amounts under $10,000, fast bridges are typically rational; above $50,000, the security premium of native bridges is worth the wait."
      ],
      execution: [
      "Bridge comparison workflow: 1) Enter source chain, destination chain, token, and amount into this comparator. 2) Sort results by \"net received\" descending (highest net amount = best deal). 3) For the top 2 options, check their security audit status and recent exploit history. 4) Verify the destination chain gas requirement. 5) Execute with the optimal bridge.",
      "For recurring bridges (weekly): bookmark the best bridge for your specific route. Routes can change in ranking as liquidity shifts, recheck monthly using this comparator."
      ],
      hygiene: [
      "After each bridge transaction, record: source chain tx hash, destination tx hash, amount sent, amount received, total cost in USD. This creates a trail for tax reporting (bridges are often non-taxable transfers, but realized fees are a cost basis component).",
      "Check the bridge's official announcement channels before use. Bridge UI often works even during exploits or maintenance, but funds may be at risk. A 5-minute check of the bridge's Twitter/Discord can prevent catastrophic loss."
      ],
      validation: [
      "Verify the \"net received\" estimate by comparing to the bridge's own quote page with the same amount. Differences over 0.5% warrant investigating the fee structure, some bridges have dynamic fees not shown in the headline rate.",
      "After bridging, confirm the received amount on the destination chain explorer matches the calculator estimate within 0.5%. Consistent shortfalls on a specific bridge indicate hidden fees or slippage not captured in the calculator's model."
      ],
    },
    ru: {
      interpret: [
      "Сравнитель стоимости бриджа показывает общую стоимость перемещения токенов с одной цепи на другую через несколько вариантов бриджа. Общая стоимость включает: газ исходной цепи, комиссию протокола бриджа (процент от суммы плюс небольшой фиксированный сбор) и газ целевой цепи; проскальзывание AMM-бриджей не моделируется, поэтому при крупных переводах проверяйте глубину пула отдельно.",
      "Сумма \"чисто получено\" — ключевой показатель: именно столько вы фактически получаете в целевой цепи после всех расходов."
      ],
      scenarios: [
      "Оптимизация крупных переводов: для сумм свыше $10 000 процент комиссии бриджа доминирует в общей стоимости.",
      "Маршрутизация частых небольших переводов: для пользователей, часто бриджащих небольшие суммы, газ исходной цепи может быть основным расходом."
      ],
      checklist: [
      "Перед бриджингом: 1) Убедитесь, что бридж прошёл аудит и не подвергался эксплойтам. 2) Подтвердите, что в целевой цепи есть нужный токен. 3) Проверьте требование к газовому токену в целевой цепи.",
      "После расчёта: убедитесь, что \"минимум полученного\" на AMM-бриджах учитывает допустимое проскальзывание."
      ],
      mistakes: [
      "Бриджинг крупных сумм через AMM-бриджи без проверки глубины ликвидности. Бридж $50 000 USDC через пул с $200 000 USDC вызовет значительное проскальзывание.",
      "Игнорирование требований к газовому токену в целевой цепи."
      ],
      benchmarks: [
      "Текущие ориентиры стоимости бриджей (декабрь 2026): Ethereum→Arbitrum: 0.03–0.1% + около $0,05 газа в источнике в обычный день (Ethereum ~0,15 gwei) и $5–40, когда газ на распродаже подскакивает до десятков или сотен gwei. Быстрые бриджи (Hop, Stargate, Across): 1–5 минут в оба направления.",
      "Ориентиры по скорости: нативный бридж Arbitrum = 7 дней на вывод, 10 минут на ввод. Для сумм до $10 000 быстрые бриджи рациональны; выше $50 000 — преимущество безопасности нативных бриджей оправдывает ожидание."
      ],
      execution: [
      "Процесс сравнения бриджей: 1) Введите исходную цепь, целевую цепь, токен и сумму. 2) Отсортируйте результаты по \"чисто получено\" по убыванию. 3) Для 2 лучших вариантов проверьте статус аудита. 4) Убедитесь в наличии газа в целевой цепи.",
      "Для регулярных бриджей: добавьте лучший бридж для вашего конкретного маршрута в закладки."
      ],
      hygiene: [
      "После каждой бридж-транзакции записывайте: хэш транзакции в исходной цепи, хэш в целевой, сумму отправки и получения, общую стоимость в USD.",
      "Перед использованием проверяйте официальные каналы объявлений бриджа."
      ],
      validation: [
      "Проверьте оценку \"чисто получено\", сравнив с собственной страницей котировки бриджа для той же суммы.",
      "После бриджинга подтвердите, что полученная сумма в обозревателе целевой цепи совпадает с оценкой калькулятора в пределах 0.5%."
      ],
    },
  },
  'gpu-mining-calculator': {
    en: {
      interpret: [
      "The GPU mining calculator outputs daily, monthly, and annual revenue and profit for your GPU setup, accounting for hashrate, power consumption, electricity cost, and pool fees. Unlike ASIC calculators, GPU mining profitability changes dramatically with the market — GPUs can switch between Ethereum Classic, Ravencoin, Ergo, and other algorithms. The calculator's Mining Coin selector and its Coin Profitability Ranking compare daily profit across the four coins it covers (ETC, RVN, ERGO and KAS), but the ranking applies one hashrate figure to all of them, so enter your benchmarked hashrate for a coin and select it before trusting that coin's number.",
      "The payback period (months to ROI) is the most important figure for GPU investment decisions. GPU hardware retains significant resale value (50–70% after 1 year vs. ASICs at 20–30%), which changes the break-even math. The \"effective cost\" for profitability analysis should be (GPU purchase price − estimated resale value after mining period), not the full purchase price."
      ],
      scenarios: [
      "GPU purchase decision: before buying a GPU for mining, enter the purchase price, expected hashrate for the target algorithm, power consumption, and your electricity rate. Compare the ROI period across 3–4 target coins. If the ROI period exceeds 12 months, the GPU must continue mining for over a year just to break even, a significant risk given market volatility.",
      "Algorithm switching analysis: when a new coin's difficulty is low at launch, early mining captures above-average block rewards. This calculator covers only ETC, RVN, ERGO and KAS and has no fields for a new coin's network hashrate, block reward or price, so take the new coin's estimate from WhatToMine or its pool and compare it with the daily profit this calculator shows for your current coin. Factor in the switching overhead (software reconfiguration, rig instability risk) when evaluating whether to switch."
      ],
      checklist: [
      "Before starting GPU mining: 1) Confirm your electricity rate — GPU mining is extremely electricity-sensitive, use our <a href=\"/mining-calculator/\">electricity cost calculator</a> to get exact numbers; a 10% rate difference can swing profitability from positive to negative. 2) Measure actual GPU power draw at wall (not spec sheet TDP), since mining power draw can be 20–30% higher than gaming draw. 3) Calculate cooling overhead cost — GPUs run hot; increased AC cost should be included.",
      "After calculating: compare to the alternative of simply buying and holding the coin you would have mined. At equal electricity cost per coin, buying is simpler; mining only adds value if you have cheap electricity or undervalued hardware."
      ],
      mistakes: [
      "Using the GPU manufacturer's TDP spec for power consumption. Mining-optimized GPUs push hardware harder than spec. Measure actual wall draw using a kill-a-watt meter, the true figure can be 15–30% higher than spec, significantly impacting electricity cost projections.",
      "Mining a single coin regardless of profitability changes. Algorithm switching rigs can be 20–40% more profitable annually by following profitability signals. Use this calculator weekly to compare its four coins (ETC, RVN, ERGO and KAS, each on a different algorithm), entering your benchmarked hashrate for each algorithm in turn, to identify switching opportunities."
      ],
      benchmarks: [
      "GPU mining profitability benchmarks (December 2026): an RTX 4090 grosses about $0.20/day on Ravencoin or Ergo, about $0.04/day on Ethereum Classic and under a cent on Kaspa, which ASICs now dominate. Its power costs $0.42–0.54/day at $0.05/kWh (350–450 W) and twice that at $0.10/kWh, so every coin mines at a loss at either rate; break-even sits near $0.02/kWh. The $3–8/day once quoted for high-end GPUs dates from Ethereum mining, which ended with the Merge in September 2022.",
      "Capital efficiency comparison: payback = rig cost ÷ daily net profit, so a $5,000 rig netting $5/day would pay back in 1,000 days (2.7 years). No GPU coin comes close in December 2026: with daily net profit negative at ordinary power prices, there is no payback period at all. GPU mining now needs electricity below about $0.02/kWh, or a card you already own for other work."
      ],
      execution: [
      "GPU mining setup workflow: 1) Benchmark GPU hashrate using dedicated mining software (not manufacturer specs). 2) Measure wall power draw at 100% mining load. 3) Enter values into this calculator for your target coin. 4) Compare net daily profit to alternative uses of the GPU (gaming PC rental, AI inference). 5) Deploy if <a href=\"/profit-calculator/\">ROI</a> < 12 months at current prices.",
      "Profitability maintenance: check the calculator weekly and compare current mining coin to top alternatives. Use nicehash profitability estimator or WhatToMine as cross-references. Switching algorithms costs 5–15 minutes of downtime, factor this in only if the profitability gain exceeds the switch overhead cost."
      ],
      hygiene: [
      "Monitor GPU temperatures during extended mining runs, sustained operation above 85°C (junction temp) degrades VRAM and GPU lifespan. Optimize fan curves and consider undervolting (reduce power by 15–20% while maintaining 95%+ hashrate) to extend hardware life and reduce electricity cost simultaneously.",
      "Log your actual earnings from pool dashboard weekly and compare to the calculator's prediction. Consistent underperformance (>10%) suggests network difficulty has risen since the snapshot the calculator used (it does not model future difficulty growth), or pool efficiency/orphan rate is higher than assumed. The calculator has no field for actual pool earnings, so for better forecasting lower the Hashrate (MH/s) input by your measured shortfall, since revenue scales in proportion to it."
      ],
      validation: [
      "Verify daily coin output: (hashrate / network hashrate) × block reward × blocks per day = daily coin output. Compare to pool dashboard, pool efficiency should be 98–99.5% of theoretical. Significant underperformance indicates high orphan rate or pool inefficiency.",
      "Validate electricity cost: (GPU wattage / 1000) × 24 × electricity rate = daily electricity cost. For a 300W GPU at $0.10/kWh: 0.3 × 24 × $0.10 = $0.72/day. Verify this matches the calculator's electricity cost output."
      ],
    },
    ru: {
      interpret: [
      "Калькулятор GPU-майнинга выводит суточный, месячный и годовой доход и прибыль для вашей GPU-установки с учётом хешрейта, потребления энергии, стоимости электроэнергии и комиссий пула.",
      "Срок окупаемости (месяцы до ROI) — наиболее важный показатель для инвестиционных решений по GPU."
      ],
      scenarios: [
      "Решение о покупке GPU: перед приобретением GPU для майнинга введите цену покупки, ожидаемый хешрейт для целевого алгоритма, потребление энергии и ваш тариф на электроэнергию.",
      "Анализ переключения алгоритмов: когда сложность новой монеты низка при запуске, ранний майнинг захватывает вознаграждения выше среднего."
      ],
      checklist: [
      "Перед началом GPU-майнинга: 1) Уточните тариф на электроэнергию. 2) Измерьте фактическое потребление GPU от розетки. 3) Рассчитайте дополнительные затраты на охлаждение.",
      "После расчёта: сравните с альтернативой — просто купить и держать монету, которую вы бы добыли."
      ],
      mistakes: [
      "Использование TDP-спецификации производителя GPU для расчёта потребления. Реальное потребление при майнинге может быть на 15–30% выше.",
      "Майнинг одной монеты вне зависимости от изменений доходности."
      ],
      benchmarks: [
      "Ориентиры доходности GPU-майнинга (декабрь 2026): RTX 4090 приносит около $0,20/сутки брутто на Ravencoin или Ergo, около $0,04/сутки на Ethereum Classic и меньше цента на Kaspa, где теперь правят ASIC. Электричество при $0,05/кВт·ч стоит $0,42–0,54/сутки, при $0,10/кВт·ч вдвое больше, так что в минусе любая монета; безубыточность — около $0,02/кВт·ч. Цифры $3–8/сутки для топовых GPU остались от майнинга Ethereum, который закончился с Merge в сентябре 2022 года.",
      "Сравнение эффективности капитала: окупаемость = стоимость rig ÷ чистая прибыль в сутки; rig за $5 000 с чистыми $5/сутки окупился бы за 1000 дней, но в декабре 2026 года ни одна GPU-монета к этому не приближается: при обычных тарифах суточная прибыль отрицательна, и срока окупаемости нет вовсе."
      ],
      execution: [
      "Процесс настройки GPU-майнинга: 1) Измерьте хешрейт GPU специализированным ПО. 2) Измерьте потребление от розетки при полной нагрузке. 3) Введите данные в калькулятор. 4) Сравните чистую суточную прибыль с альтернативным использованием GPU.",
      "Поддержание доходности: еженедельно проверяйте калькулятор и сравнивайте текущую монету с тремя другими в Рейтинге доходности монет (калькулятор охватывает только ETC, RVN, ERGO и KAS)."
      ],
      hygiene: [
      "Следите за температурой GPU при длительном майнинге. Оптимизируйте кривые вентилятора и рассмотрите андервольтинг.",
      "Еженедельно фиксируйте фактические заработки из дашборда пула и сравнивайте с прогнозом калькулятора."
      ],
      validation: [
      "Проверьте суточный объём добычи монет: (хешрейт / хешрейт сети) × вознаграждение за блок × блоков в сутки = суточный объём монет. Сравните с дашбордом пула.",
      "Проверьте стоимость электроэнергии: (Вт GPU / 1000) × 24 × тариф = суточные затраты на электроэнергию."
      ],
    },
  },
  'asic-mining-calculator': {
    en: {
      interpret: [
      "The ASIC mining calculator outputs profitability for application-specific integrated circuit miners, which are purpose-built for a single hashing algorithm (SHA-256 for Bitcoin, Scrypt for Litecoin, X11 for Dash, etc.). Unlike GPU miners, ASICs cannot switch algorithms, their profitability is entirely dependent on one coin's price, difficulty, and block reward. The calculator's primary output is daily net profit after electricity, which tells you how many dollars per day the machine earns at current conditions.",
      "The \"days to break even\" metric is the most actionable for ASIC investment decisions. Hardware pays for itself when (daily net profit × days) = hardware purchase price. At current conditions, if break-even exceeds 18 months, the investment carries significant risk because: 1) coin price may fall further; 2) network difficulty will increase as more ASICs deploy; 3) the next halving may cut block rewards. Always model break-even at 50% current coin price."
      ],
      scenarios: [
      "New ASIC purchase evaluation: enter the miner's hashrate (TH/s for Bitcoin, GH/s for Litecoin, etc.), power consumption, purchase price, and your electricity rate. Read the break-even at today's coin price, then at 30% and 50% below it: the calculator has no price field, so keep the power figure and enter 70%, then 50%, of the hashrate, which moves revenue exactly as those price drops would. If break-even exceeds 24 months even at current price, the investment is highly speculative.",
      "Existing ASIC shutdown threshold: for miners you already own, the shutdown price is the coin price at which electricity cost equals mining revenue. Below this price, you pay more in electricity than you earn, mining is destroying capital. Calculate this threshold and set a price alert to notify you when to power down."
      ],
      checklist: [
      "Before buying an ASIC: 1) Verify ASIC availability, secondary market prices often reflect manufacturer MSRP plus significant premium during bull markets. 2) Calculate the network's current hash difficulty growth rate (published monthly by mining analytics sites). 3) Factor in the next <a href=\"/halving-calculator/\">halving date</a> and its impact on block rewards for the target coin.",
      "After calculating initial profitability, stress-test it for difficulty growth. The calculator holds today's difficulty fixed (its monthly and yearly rows are the daily figure × 30.44 and × 365), so apply the growth by hand: at 5% a month, revenue drops to about 75% of today's by month 6 and about 56% by month 12, averaging roughly 75% over the year. Enter 75% of your hashrate with the same power figure; if the 12-month average profit is still positive under this assumption, the investment maintains reasonable return."
      ],
      mistakes: [
      "Buying ASICs at market cycle peaks when prices and profitability are highest. ASICs ordered during bull markets often arrive 3–6 months later (manufacturer lead times), by which time the coin may be in a bear market and profitability negative. Time ASIC purchases to coin bear markets when hardware prices are depressed.",
      "Ignoring ASIC resale depreciation in ROI calculations. Bitcoin ASICs lose 70–90% of value in the first 18–24 months as newer, more efficient models release. Factor this depreciation into your total cost model, the machine's value at the end of your mining period matters."
      ],
      benchmarks: [
      "Bitcoin ASIC efficiency benchmarks (2026): frontier machines (Antminer S21, WhatsMiner M60) achieve 16–22 J/TH efficiency. Previous generation (Antminer S19 Pro) runs at 29.5 J/TH. With BTC at $50,000 and difficulty at 145T (December 2026), S21-class miners at $0.05/kWh range from about −$0.26/day (T21) to +$0.81/day (S21 Pro) per unit after a 1% pool fee, with the S21 at +$0.09; at $0.10/kWh they lose $3.40–5.70/day.",
      "For institutional viability, break-even under 12 months at current prices is the industry benchmark. Retail miners with higher electricity rates (above about $0.05/kWh) find it difficult to compete with industrial operations at $0.02–0.04/kWh, which become profitable even in bear markets."
      ],
      execution: [
      "ASIC profitability workflow: 1) Get exact specs (hashrate, power draw) from the manufacturer test report, not marketing materials. 2) Confirm your <a href=\"/mining-calculator/\">electricity rate</a> including demand charges if applicable. 3) Check the network data badge: difficulty, block reward and coin price load automatically from a live feed (a dated badge means a snapshot is in use), so there is nothing to enter; to allow for future difficulty growth, enter a proportionally lower hashrate. 4) Calculate break-even at current and 50% lower price (half the hashrate, same power). 5) Compare to buying and holding equivalent BTC for the same capital.",
      "Halving preparation: 6 months before the next halving, re-run the numbers at half the block reward. This calculator has no block-reward input: for Bitcoin, the <a href=\"/halving-calculator/\">halving calculator</a> shows current and post-halving profit side by side, and for any coin, entering half your hashrate with the same power approximates a halved reward at today's price and difficulty. If profitability at halved reward + expected difficulty reduction is still positive at your electricity rate, mining through the halving is rational; otherwise, plan to sell the ASIC before the halving, when market prices are still inflated."
      ],
      hygiene: [
      "Monitor actual power consumption monthly using smart plugs with energy monitoring. ASIC power draw can creep up 5–10% as chips age and thermal paste degrades, recalibrate your electricity cost estimate accordingly.",
      "Track hashrate output daily via pool dashboard. A sudden hashrate drop (>5%) without hardware changes indicates chip degradation, overheating, or firmware issues. Addressing these early prevents permanent efficiency loss."
      ],
      validation: [
      "Verify miner output: connect the ASIC to a mining pool and check the pool's reported hashrate against the manufacturer spec. Consistent 5%+ variance below spec indicates miner issues. Then compare the pool's daily earnings, converted to US dollars, with the calculator's daily revenue; the calculator reports dollars, not coin amounts.",
      "Validate break-even formula: (hardware cost) / (daily net profit) = days to break even. For a $4,500 S21 Pro netting about $1.65/day at $0.04/kWh (BTC $50,000, December 2026): 4,500/1.65 ≈ 2,730 days. Confirm the calculator shows the same figure for the live price and difficulty it loaded."
      ],
    },
    ru: {
      interpret: [
      "Калькулятор ASIC-майнинга выводит доходность для специализированных интегральных схем, предназначенных для единственного алгоритма хеширования (SHA-256 для Bitcoin и т.д.). В отличие от GPU, ASIC не могут переключаться — их доходность полностью зависит от цены одной монеты, сложности и вознаграждения за блок.",
      "Метрика \"дней до окупаемости\" наиболее важна для инвестиционных решений по ASIC. Оборудование окупается, когда (чистая суточная прибыль × дни) = цена покупки. При ожидании окупаемости свыше 18 месяцев инвестиция несёт значительный риск."
      ],
      scenarios: [
      "Оценка покупки нового ASIC: введите хешрейт, потребление энергии, цену покупки и тариф на электроэнергию. Посмотрите окупаемость при текущей цене монеты, затем при цене на 30% и на 50% ниже: поля для цены в калькуляторе нет, поэтому оставьте мощность прежней и введите 70%, а затем 50% хешрейта — доход изменится ровно так же, как при таком падении цены.",
      "Порог отключения существующего ASIC: это цена монеты, при которой стоимость электроэнергии равна доходу от майнинга."
      ],
      checklist: [
      "Перед покупкой ASIC: 1) Проверьте наличие ASIC. 2) Рассчитайте текущий темп роста сложности сети. 3) Учтите следующую дату халвинга и его влияние на вознаграждения за блок.",
      "После расчёта начальной доходности проверьте её на рост сложности. Калькулятор держит сегодняшнюю сложность неизменной, поэтому учтите рост вручную: при 5% в месяц доход к 6-му месяцу падает примерно до 75% от сегодняшнего, к 12-му — до 56%, а в среднем за год составляет около 75%. Введите 75% своего хешрейта при той же мощности; если прибыль остаётся положительной, вложение сохраняет разумную доходность."
      ],
      mistakes: [
      "Покупка ASIC на пиках рыночного цикла, когда цены и доходность максимальны. ASIC, заказанные во время бычьего рынка, часто поступают через 3–6 месяцев, когда монета может уже находиться в медвежьем рынке.",
      "Игнорирование амортизации ASIC при расчёте ROI. Bitcoin ASIC теряют 70–90% стоимости в первые 18–24 месяца."
      ],
      benchmarks: [
      "Ориентиры эффективности Bitcoin ASIC (2026): передовые машины (Antminer S21, WhatsMiner M60) достигают 16–22 Дж/ТХ. При BTC $50 000 и сложности 145T (декабрь 2026) и тарифе $0,05/кВт·ч машины класса S21 дают от −$0,26/сут (T21) до +$0,81/сут (S21 Pro) на единицу после 1% пула, S21 — +$0,09; при $0,10/кВт·ч они теряют $3,40–5,70/сут.",
      "Для институциональной жизнеспособности, окупаемость менее 12 месяцев при текущих ценах — отраслевой ориентир."
      ],
      execution: [
      "Процесс оценки доходности ASIC: 1) Получите точные характеристики из протокола испытаний производителя. 2) Подтвердите тариф на электроэнергию. 3) Проверьте сетевые данные: сложность, награда за блок и цена подгружаются автоматически из живого потока (метка с датой означает, что используется снимок), вводить их не нужно; чтобы учесть будущий рост сложности, введите пропорционально меньший хешрейт. 4) Рассчитайте окупаемость при текущей и на 50% более низкой цене (половина хешрейта, та же мощность).",
      "Подготовка к халвингу: за 6 месяцев до следующего халвинга пересчитайте доходность при половинной награде за блок. Поля для награды в этом калькуляторе нет: для Bitcoin <a href=\"/halving-calculator/\">калькулятор халвинга</a> показывает текущую и послехалвинговую прибыль рядом, а для любой монеты половина хешрейта при той же мощности приближённо даёт половинную награду при сегодняшних цене и сложности."
      ],
      hygiene: [
      "Ежемесячно контролируйте фактическое потребление энергии с помощью умных розеток с мониторингом энергопотребления.",
      "Ежедневно отслеживайте хешрейт через дашборд пула."
      ],
      validation: [
      "Проверьте вывод майнера: подключите ASIC к майнинговому пулу и сравните сообщаемый хешрейт со спецификацией производителя.",
      "Проверьте формулу окупаемости: (стоимость оборудования) / (чистая суточная прибыль) = дней до окупаемости."
      ],
    },
  },
  'difficulty-calculator': {
    en: {
      interpret: [
      "The mining difficulty calculator shows how network difficulty changes affect your share of block rewards. The key output is Projected Daily Revenue: your current daily revenue in USD divided by (1 + the difficulty change you expect). If difficulty increases 10%, your daily coin yield decreases by approximately 9.09% (1 − 1/1.1). The calculator shows this adjustment in dollars, as a daily change and a 30-day revenue delta, alongside the projected difficulty; it does not count coins.",
      "The projected revenue impact shows the dollar-denominated effect of the difficulty change on your mining income. If difficulty rises 15% and coin price stays flat, your daily revenue falls by approximately 13%. This is why difficulty trend is as important as price trend for profitability modeling: a coin's price can rise 30% while network difficulty rises 50%, making actual mining profitability decline despite the nominal price increase."
      ],
      scenarios: [
      "Next difficulty epoch planning (Bitcoin): Bitcoin adjusts difficulty every 2016 blocks (approximately 2 weeks). Estimate the next adjustment using the current block time average: if average block time is 9.5 minutes (versus target 10 minutes), difficulty will increase approximately 5.26% in the next epoch. Enter this into the calculator to project how your next two weeks of mining revenue will change.",
      "New entrant impact analysis: when a new, more efficient ASIC model ships and many miners upgrade, network hashrate can increase 20–30% over 2–3 months. Use this calculator to model how successive difficulty increases (5% per epoch × 3 epochs = 15.76% total increase) compress your mining revenue over a quarter, informing whether to upgrade hardware or exit."
      ],
      checklist: [
      "Before projecting difficulty impact: 1) Check the current block time average from a real-time blockchain explorer (not historical). 2) Identify if any major ASIC releases are imminent (typically announced 3–6 months in advance). 3) Check for network events (halvings, protocol upgrades) that affect block reward or hashrate incentives.",
      "After projecting revenue impact: update your break-even price calculation using the difficulty-adjusted yield. If your break-even price rises above 70% of current market price after difficulty adjustment, your operation is approaching vulnerability to normal market corrections."
      ],
      mistakes: [
      "Assuming difficulty grows at a constant percentage when coin prices are volatile. Difficulty growth follows hashrate growth, which follows profitability. If coin price drops 30%, many miners shut down, hashrate falls, and difficulty decreases, actually improving profitability for remaining miners. Model difficulty as responsive to price, not as a constant growth rate.",
      "Using Ethereum's historical difficulty increase patterns for Bitcoin or other coins. Each coin has unique difficulty adjustment algorithms and timing (Ethereum moved to PoS, Bitcoin adjusts every 2016 blocks, Litecoin every 2016 blocks, others every 24 hours). The calculator takes only a difficulty figure and a percentage change, so derive the expected change from your coin's own adjustment rules before entering it."
      ],
      benchmarks: [
      "Bitcoin difficulty growth rate benchmarks: 2020–2021 (bull market, post-halving): +5–15% per 2-week epoch. 2022 (bear market): -5% to +2% per epoch. 2023–2024 (recovery): +3–8% per epoch. As a conservative annual projection, +50–100% difficulty growth annually during bull markets and +0–20% during bear markets.",
      "Difficulty decrease triggers: if block time rises above 12 minutes for an epoch, expect a difficulty decrease of approximately -20%. This typically happens when 15–20% of network hashrate goes offline suddenly (major exchange collapse causing miner liquidations, regulatory crackdown in a major mining region, extreme electricity price spikes)."
      ],
      execution: [
      "Difficulty projection workflow: 1) Note the current network hashrate from a block explorer. 2) Research any pending ASIC releases or regulatory events that affect network hashrate. 3) Enter projected hashrate increase into the calculator. 4) Observe the difficulty-adjusted daily revenue. 5) Calculate your new break-even price.",
      "For quarterly planning: estimate 3 difficulty epochs (6 weeks) using the trailing average epoch growth rate. Multiply current revenue by (1 − growth rate)^3 to get 6-week projection. If this projected revenue is below your electricity cost, plan an exit strategy."
      ],
      hygiene: [
      "Track actual vs. projected difficulty monthly. If real difficulty growth consistently exceeds your projections, your models are too conservative and you should update your growth rate assumption. Persistent underestimation leads to unexpected profitability compression.",
      "After each difficulty adjustment, recalculate your actual share of network hashrate: (your hashrate / total network hashrate) = your share. This confirms whether your hardware is holding its competitive position or falling behind the network average."
      ],
      validation: [
      "Verify difficulty impact: new daily coin yield = old daily coin yield × (old difficulty / new difficulty). For 1% daily yield at old difficulty and a 10% difficulty increase: new yield = 1% × (1/1.1) = 0.909%. The calculator should show this result precisely.",
      "Cross-check difficulty projections against sites like BTC.com, Blockchain.info, or CoinWarz which publish live difficulty and projected next adjustment. If your estimate diverges by more than 2% from these sources, your block time average input may be using a different measurement window."
      ],
    },
    ru: {
      interpret: [
      "Калькулятор сложности майнинга показывает, как изменения сложности сети влияют на вашу долю в вознаграждениях за блок. Ключевой вывод — Прогнозируемый дневной доход: ваш текущий суточный доход в USD, делённый на (1 + ожидаемое изменение сложности). При росте сложности на 10% суточная добыча монет, а при неизменной цене и доход, снижается примерно на 9.09% (1 − 1/1.1).",
      "Прогнозируемое влияние на выручку показывает долларовый эффект изменения сложности на ваш майнинговый доход."
      ],
      scenarios: [
      "Планирование следующей эпохи сложности (Bitcoin): Bitcoin корректирует сложность каждые 2016 блоков (≈2 недели). Оцените следующую корректировку по среднему времени блока: если среднее время 9.5 мин (против целевых 10 мин), сложность вырастет примерно на 5.26%.",
      "Анализ влияния новых участников: при появлении нового эффективного ASIC и массовом обновлении майнеров хешрейт сети может вырасти на 20–30% за 2–3 месяца."
      ],
      checklist: [
      "Перед прогнозированием влияния сложности: 1) Проверьте текущее среднее время блока в реальном времени через блокчейн-обозреватель. 2) Выясните, ожидаются ли крупные релизы ASIC. 3) Проверьте сетевые события (халвинги, обновления протокола), влияющие на вознаграждение за блок.",
      "После прогноза влияния на выручку: обновите расчёт цены безубыточности с учётом скорректированной по сложности доходности."
      ],
      mistakes: [
      "Предположение о постоянном процентном росте сложности при волатильных ценах монет. Рост сложности следует за хешрейтом, который следует за доходностью.",
      "Применение исторических паттернов роста сложности Ethereum к Bitcoin или другим монетам. У каждой монеты свои алгоритмы и интервалы корректировки."
      ],
      benchmarks: [
      "Ориентиры темпа роста сложности Bitcoin: 2020–2021 (бычий рынок): +5–15% за 2-недельную эпоху. 2022 (медвежий рынок): от -5% до +2% за эпоху.",
      "Триггеры снижения сложности: если время блока превышает 12 минут за эпоху, ожидайте снижения сложности примерно на -20%."
      ],
      execution: [
      "Процесс прогнозирования сложности: 1) Запишите текущий хешрейт сети из блок-обозревателя. 2) Изучите ожидаемые релизы ASIC. 3) Введите прогнозируемый рост хешрейта в калькулятор. 4) Посмотрите скорректированный суточный доход.",
      "Для квартального планирования: оцените 3 эпохи сложности (6 недель), используя среднюю скорость роста за последние эпохи."
      ],
      hygiene: [
      "Ежемесячно отслеживайте фактическую vs. прогнозируемую сложность. Если реальный рост постоянно превышает прогнозы, обновите предположение о темпе роста.",
      "После каждой корректировки сложности пересчитайте фактическую долю в хешрейте сети."
      ],
      validation: [
      "Проверьте влияние сложности: новый суточный объём = старый × (старая сложность / новая сложность). При 1% суточной доходности и росте сложности на 10%: новая доходность = 1% × (1/1.1) = 0.909%.",
      "Сверьте прогнозы сложности с сайтами BTC.com, Blockchain.info или CoinWarz, публикующими актуальную сложность и прогнозируемую следующую корректировку."
      ],
    },
  },
  'hashrate-converter': {
    en: {
      interpret: [
      "The hashrate converter translates between different hashing power units: H/s (hashes per second), KH/s (kilohashes), MH/s (megahashes), GH/s (gigahashes), TH/s (terahashes), PH/s (petahashes), and EH/s (exahashes). Each step is a 1000× increase. Bitcoin network hashrate is currently measured in EH/s (exahashes), while individual GPU miners might operate at MH/s, and ASICs at TH/s. Misreading the unit prefix by one step is a 1000× error that completely invalidates profitability calculations.",
      "The converter has no \"network share\" output, but you can work it out: divide your hardware's hashrate by the total network hashrate, both converted to the same unit here, and that percentage directly determines your expected block reward share. A single S21 ASIC at 200 TH/s against a ~1,000 EH/s Bitcoin network (1,000,000,000 TH/s) has a share of 0.00002%, meaning you would statistically find one block about every 95 years solo mining, demonstrating why pool mining is essential for predictable income."
      ],
      scenarios: [
      "Pool comparison: mining pools report contributed hashrate in different units. Use this converter to normalize all pool contributors to the same unit (TH/s) before comparing your contribution across pools and verifying the pool's reported hashrate matches your hardware's expected output.",
      "Network hashrate growth analysis: track Bitcoin network hashrate growth in EH/s over months. When converting to PH/s for comparison with 2020 data (when the network was smaller), the converter ensures you're comparing the same units. A 200 EH/s network is 200,000 PH/s, direct comparison to a 2020 baseline of 120,000 PH/s shows 67% growth."
      ],
      checklist: [
      "Before using hashrate in profitability calculations: 1) Confirm the unit displayed by your mining software (HiveOS, NiceHash, etc.) matches the unit you are entering into the profitability calculator. 2) Check that the network hashrate comparison uses the same base unit. 3) Verify your pool's reported hashrate for your workers is in a unit you can verify against your hardware spec.",
      "After converting: cross-check by converting back to the original unit. If the round-trip conversion does not match exactly, there is a display rounding in the converter, use the more precise intermediate value for profitability calculations."
      ],
      mistakes: [
      "Confusing MH/s (megahash) with TH/s (terahash) for GPU vs. ASIC comparisons. A GPU mining Ethereum Classic might achieve 60 MH/s = 0.00006 TH/s. An ASIC might achieve 110 TH/s. These are 1,833,000× different. Entering GPU hashrate in TH/s by accident overstates profitability by a factor of millions.",
      "Using the wrong algorithm's hashrate unit for the mining calculator. Bitcoin uses SHA-256 (TH/s), Ethereum Classic uses Ethash (MH/s), Monero uses RandomX (KH/s or MH/s), Kaspa uses kHeavyHash (GH/s). The profitability calculator for each coin expects hashrate in that coin's algorithm's conventional unit."
      ],
      benchmarks: [
      "Reference hashrate units by coin/algorithm (2026): Bitcoin (SHA-256): network ≈856 EH/s; top ASIC ≈200 TH/s; GPU: negligible. Ethereum Classic (ETHhash): top GPU ≈60 MH/s; no viable ASIC. Kaspa (kHeavyHash): network ≈800 PH/s; top ASIC ≈100 TH/s. Monero (RandomX): network ≈3 GH/s; consumer CPU ≈1–12 KH/s.",
      "For context: 1 EH/s = 1,000 PH/s = 1,000,000 TH/s = 1,000,000,000 GH/s = 10^18 H/s. Bitcoin's entire historical blockchain has been secured by progressively more hashrate over 15 years, from kilohashe in 2009 to exahashes today, a 10^15× (quadrillion-fold) increase in network security."
      ],
      execution: [
      "Standard conversion workflow: 1) Identify the input unit (from mining software or hardware spec). 2) Identify the target unit (for profitability calculator or network comparison). 3) Enter the value and select both units in the converter. 4) Use the output value in your calculation. 5) Write down the unit alongside the value to prevent future confusion.",
      "For monitoring: many mining monitoring tools let you set the display unit. Standardize to TH/s for ASIC monitoring and MH/s for GPU monitoring across all tools to eliminate unit mismatch errors in your daily review."
      ],
      hygiene: [
      "Annotate all hashrate figures in your tracking documents with their units (e.g., \"200 TH/s\", not just \"200\"). Unit-bare numbers are meaningless and cause 1000× errors when documents are reviewed or shared weeks later.",
      "When comparing hashrate over time, normalize all historical data to a single unit (e.g., TH/s) before plotting trends. Mixed units in charts produce misleading visualizations where a switch from GH/s to TH/s data appears as a 1000× jump."
      ],
      validation: [
      "Verify the conversion: 1 TH/s = 1000 GH/s = 1,000,000 MH/s = 1,000,000,000 KH/s. For a 200 TH/s ASIC: in GH/s = 200,000 GH/s; in MH/s = 200,000,000 MH/s. Confirm the calculator output matches these manual calculations exactly.",
      "Cross-check with your mining pool's reported hashrate: if your hardware spec is 200 TH/s and the pool reports 185 TH/s effective, you have 7.5% hashrate loss to rejected shares, hardware efficiency degradation, or measurement window differences, investigate if the gap exceeds 10%."
      ],
    },
    ru: {
      interpret: [
      "Конвертер хешрейта переводит между различными единицами вычислительной мощности: H/s, KH/s, MH/s, GH/s, TH/s, PH/s и EH/s. Каждый шаг — увеличение в 1000 раз. Ошибка в одну единицу префикса означает ошибку в 1000 раз.",
      "Отдельного вывода \"доля в сети\" у конвертера нет, но её легко посчитать самому: разделите хешрейт вашего оборудования на общий хешрейт сети, предварительно переведя оба здесь в одну единицу; этот процент и определяет ожидаемую долю в вознаграждениях за блок."
      ],
      scenarios: [
      "Сравнение пулов: майнинг-пулы сообщают внесённый хешрейт в разных единицах. Используйте конвертер для нормализации всех участников к единой единице перед сравнением.",
      "Анализ роста хешрейта сети: отслеживайте рост хешрейта сети Bitcoin в EH/s за месяцы."
      ],
      checklist: [
      "Перед использованием хешрейта в расчётах доходности: 1) Убедитесь, что единица, отображаемая майнинговым ПО, совпадает с единицей, вводимой в калькулятор доходности. 2) Проверьте, что сравнение с хешрейтом сети использует одну базовую единицу.",
      "После конвертации: выполните обратную конвертацию для проверки."
      ],
      mistakes: [
      "Путаница MH/s и TH/s при сравнении GPU и ASIC. GPU при майнинге Ethereum Classic даёт ≈60 MH/s = 0.00006 TH/s. ASIC может давать 110 TH/s. Разница в 1 833 000 раз.",
      "Использование единиц хешрейта неправильного алгоритма. Bitcoin (SHA-256): TH/s; Ethereum Classic (ETHash): MH/s; Monero (RandomX): KH/s или MH/s."
      ],
      benchmarks: [
      "Референсные единицы хешрейта по монетам/алгоритмам (2026): Bitcoin: сеть ≈856 EH/s, топ ASIC ≈200 TH/s. Ethereum Classic: топ GPU ≈60 MH/s. Kaspa: топ ASIC ≈100 TH/s. Monero: сеть ≈3 GH/s.",
      "Для контекста: 1 EH/s = 1 000 PH/s = 1 000 000 TH/s = 10^18 H/s."
      ],
      execution: [
      "Стандартный процесс конвертации: 1) Определите входную единицу. 2) Определите целевую единицу. 3) Введите значение и выберите обе единицы. 4) Используйте выходное значение в расчётах. 5) Записывайте единицу рядом с числом.",
      "Для мониторинга: стандартизируйте на TH/s для ASIC и MH/s для GPU во всех инструментах."
      ],
      hygiene: [
      "Аннотируйте все значения хешрейта в документах с указанием единиц (например, \"200 TH/s\", а не просто \"200\").",
      "При сравнении хешрейта во времени нормализуйте все исторические данные к единой единице перед построением трендов."
      ],
      validation: [
      "Проверьте конвертацию: 1 TH/s = 1 000 GH/s = 1 000 000 MH/s. Для 200 TH/s: в GH/s = 200 000 GH/s; в MH/s = 200 000 000 MH/s.",
      "Сверьте с хешрейтом, сообщаемым пулом. Если спецификация 200 TH/s, а пул сообщает 185 TH/s — исследуйте потерю 7.5%."
      ],
    },
  },


  'market-cap-calculator': {
    en: {
      interpret: [
        "Market capitalization figures give you a snapshot of how the market collectively values a crypto asset at a specific moment. A rising market cap typically signals growing investor confidence and capital inflows, while a declining market cap often points to profit-taking, fear, or reduced network activity. Context matters enormously: a $500 million market cap project in a niche sector may be a dominant player, while the same figure in a crowded category could indicate an underperformer. Always compare market cap changes against trading volume, large market cap moves on thin volume can be misleading.",
        "When interpreting results, pay attention to the relationship between circulating supply and total supply. A coin with 10% of its tokens in circulation will have a very different market cap trajectory than one with 90% circulating. Low circulating supply creates potential for future dilution that the market cap number alone won't reveal. For a complete picture, pair market cap data with fully diluted valuation (FDV) to understand the project's theoretical ceiling if all tokens were released today."
      ],
      scenarios: [
        "A DeFi protocol launches with a $2 million market cap and gains $800,000 in TVL over three weeks. Investors watch the market cap-to-TVL ratio compress from 2.5x to 1.8x, signaling improving fundamental value. This ratio tightening attracts value-oriented buyers who see the protocol becoming more efficiently priced relative to its actual usage and locked capital.",
        "A layer-1 blockchain has a $40 billion market cap but only 15% of tokens are circulating. Its FDV stands at $267 billion, exceeding many established blockchain networks. A sophisticated investor recognizes this as a red flag: once vesting schedules release the remaining 85%, enormous sell pressure could materialize, potentially collapsing the price even if the project executes flawlessly on its roadmap."
      ],
      checklist: [
        "Before acting on market cap data, verify you're using circulating supply (not total supply) for the calculation, check whether the current figure represents a multi-month high or low, and cross-reference with on-chain data to confirm the supply figures reported by price aggregators are accurate and up-to-date.",
        "Evaluate market cap in relation to at least three other metrics: FDV ratio, price-to-earnings equivalent for yield-generating protocols, and market cap dominance within the asset's sector. A single market cap figure without these comparisons provides limited actionable insight and can lead to poorly timed entry or exit decisions."
      ],
      mistakes: [
        "Treating market cap as equivalent to the total money invested in a project is a fundamental misunderstanding. If a token has 100,000 units and trades at $10, its $1 million market cap doesn't mean $1 million of cash flowed into it, it might have required just a few thousand dollars of buying pressure to move the last price to that level. This illusion of size fools many investors into overestimating project liquidity and stability.",
        "Ignoring sector context when evaluating market cap leads to poor comparisons. Comparing a DeFi token's market cap to a Layer-1 blockchain's market cap without adjusting for fundamentals, revenue, and user metrics produces meaningless rankings. Projects in different sectors have entirely different valuation multiples, applying uniform standards across sectors distorts your analysis."
      ],
      benchmarks: [
        "Large-cap cryptocurrencies (above $10 billion) historically exhibit lower volatility and better liquidity than mid-caps ($1–10 billion) and small-caps (below $1 billion). During the 2021 bull market, large-caps averaged 4x–8x gains from trough to peak, while small-caps frequently delivered 20x–100x, with correspondingly higher drawdowns of 90%+ during subsequent corrections.",
        "Market cap dominance metrics show Bitcoin typically capturing 40%–60% of total crypto market cap during consolidation phases, often rising to 65%–70% during bear market capitulation. Altcoin seasons historically begin when Bitcoin dominance drops below 45% and altcoin market caps collectively expand. Monitoring these dominance ratios helps time sector rotation between Bitcoin and altcoins."
      ],
      execution: [
        "When using market cap data to time entries, focus on market cap relative to recent peaks rather than absolute values. Buying at 30%–50% below a 90-day market cap high has historically provided better risk-adjusted returns than chasing tokens near all-time-high market caps. Set price alerts at key market cap thresholds, round numbers like $1B, $5B, and $10B often act as psychological resistance levels.",
        "For portfolio sizing based on market cap tiers, consider allocating the majority of crypto exposure to large-caps for stability, a smaller portion to mid-caps for growth, and a limited allocation to small-caps for asymmetric upside. Rebalance when individual positions exceed target allocations by more than 25%, selling into strength and buying on weakness to maintain intended risk levels."
      ],
      hygiene: [
        "Refresh market cap data at minimum every 24 hours for long-term positions, and every few minutes for active trading decisions. Stale data during fast-moving markets can lead to decisions based on prices that are 5%–15% off from reality. Use aggregator APIs with WebSocket streaming support for real-time market cap tracking during periods of high volatility.",
        "Maintain a log of market cap readings at key dates, project announcements, token unlock events, and major news, to build your own historical reference database. This record helps you identify whether the market has already priced in anticipated events or whether the market cap reflects outdated information. Personal data logs also reduce reliance on third-party historical data that may be inconsistent."
      ],
      validation: [
        "Validate market cap calculations by cross-referencing at least two independent data sources: CoinGecko, CoinMarketCap, or on-chain analytics platforms. Discrepancies of more than 2%–3% in circulating supply figures warrant investigation, sometimes tokens are burned, locked in smart contracts, or incorrectly counted as circulating. Verify supply data directly from blockchain explorers when precision matters.",
        "Test your market cap thesis against historical scenarios: would your investment rationale have held during the 2018 crypto winter when market caps fell 80%–95%? Would it have survived the March 2020 COVID crash? Stress-testing your thesis against these historical events reveals whether your market cap analysis accounts for tail risks or relies entirely on continued favorable conditions."
      ]
    },
    ru: {
      interpret: [
        "Показатели рыночной капитализации дают мгновенный снимок того, как рынок коллективно оценивает криптоактив в конкретный момент. Растущая капитализация обычно сигнализирует о росте доверия инвесторов и притоке капитала, тогда как снижающаяся часто указывает на фиксацию прибыли, страх или снижение активности сети. Контекст имеет огромное значение: капитализация в $500 млн в нишевом секторе может представлять доминирующего игрока.",
        "При интерпретации результатов обратите внимание на соотношение между обращающимся предложением и общим предложением. Монета с 10% токенов в обращении будет иметь совершенно иную траекторию капитализации, чем та, где в обращении находится 90%. Низкое обращающееся предложение создаёт потенциал будущего размывания, которое одно число капитализации не раскроет."
      ],
      scenarios: [
        "DeFi-протокол запускается с капитализацией $2 млн и за три недели набирает $800 тыс. TVL. Инвесторы наблюдают, как соотношение капитализации к TVL сжимается с 2,5x до 1,8x, сигнализируя об улучшении фундаментальной ценности. Это сжатие привлекает ценностно-ориентированных покупателей, которые видят, что протокол становится более эффективно оценённым.",
        "Блокчейн первого уровня имеет капитализацию $40 млрд, но в обращении находится лишь 15% токенов. Его FDV составляет $267 млрд, превышая многие устоявшиеся блокчейн-сети. Опытный инвестор распознаёт в этом красный флаг: как только графики вестинга высвободят оставшиеся 85%, может материализоваться огромное давление продавцов."
      ],
      checklist: [
        "Перед принятием решений на основе данных о капитализации убедитесь, что используете обращающееся предложение (а не общее) для расчёта, проверьте, является ли текущая цифра многомесячным максимумом или минимумом, и сверьтесь с данными on-chain для подтверждения точности цифр предложения.",
        "Оценивайте капитализацию в соотношении как минимум с тремя другими метриками: коэффициент FDV, аналог P/E для протоколов, генерирующих доход, и доминирование капитализации внутри сектора актива. Единственное число капитализации без этих сравнений даёт ограниченные полезные выводы."
      ],
      mistakes: [
        "Отождествление рыночной капитализации с общей суммой вложенных в проект денег — фундаментальное заблуждение. Если токен имеет 100 000 единиц и торгуется по $10, его капитализация $1 млн не означает, что в него вложен $1 млн — возможно, потребовалось лишь несколько тысяч долларов покупательного давления, чтобы поднять цену до этого уровня.",
        "Игнорирование отраслевого контекста при оценке капитализации приводит к некорректным сравнениям. Сравнение капитализации DeFi-токена с капитализацией блокчейна первого уровня без учёта фундаментальных показателей, выручки и пользовательских метрик даёт бессмысленные рейтинги."
      ],
      benchmarks: [
        "Крупные криптовалюты (выше $10 млрд) исторически демонстрируют меньшую волатильность и лучшую ликвидность по сравнению со средними ($1–10 млрд) и малыми (ниже $1 млрд). В бычьем рынке 2021 года крупные выросли в среднем в 4–8 раз от минимума до максимума.",
        "Метрики доминирования показывают, что Bitcoin обычно захватывает 40–60% общей капитализации крипторынка в фазах консолидации, нередко поднимаясь до 65–70% во время капитуляции медвежьего рынка. Сезоны альткоинов исторически начинаются, когда доминирование Bitcoin опускается ниже 45%."
      ],
      execution: [
        "При использовании данных о капитализации для выбора момента входа ориентируйтесь на капитализацию относительно недавних пиков, а не на абсолютные значения. Покупка при снижении на 30–50% от 90-дневного максимума капитализации исторически давала лучший результат с поправкой на риск, чем погоня за токенами вблизи исторических максимумов.",
        "При распределении портфеля по уровням капитализации рассмотрите выделение большей части крипто-экспозиции в крупные (для стабильности), меньшей — в средние (для роста) и ограниченной доли — в малые (для асимметричного потенциала роста)."
      ],
      hygiene: [
        "Обновляйте данные о капитализации не реже одного раза в 24 часа для долгосрочных позиций и каждые несколько минут для активной торговли. Устаревшие данные в быстро меняющихся рынках могут приводить к решениям, основанным на ценах, которые отличаются от реальных на 5–15%.",
        "Ведите журнал показателей капитализации на ключевые даты — объявления проекта, события разблокировки токенов, крупные новости — для формирования собственной базы исторических данных. Этот журнал помогает определить, заложил ли рынок ожидаемые события в цену."
      ],
      validation: [
        "Проверяйте расчёты капитализации, сверяясь не менее чем с двумя независимыми источниками: CoinGecko, CoinMarketCap или платформами on-chain аналитики. Расхождения в цифрах обращающегося предложения более 2–3% требуют выяснения — иногда токены сожжены, заблокированы в смарт-контрактах или неправильно учтены.",
        "Проверяйте вашу теорию капитализации на исторических сценариях: выстоял бы ваш инвестиционный аргумент в криптозиму 2018 года, когда капитализации упали на 80–95%? Пережил бы обвал COVID в марте 2020 года? Стресс-тестирование показывает, учитывает ли ваш анализ хвостовые риски."
      ]
    }
  },
  'vesting-calculator': {
    en: {
      interpret: [
        "Token unlock events are scheduled moments when previously locked tokens become transferable, introducing new supply into the market. When you model an unlock event, the most critical question isn't the quantity of tokens unlocking, it's the financial motivation of the entities receiving them. Team and advisor tokens unlock after vesting periods designed to align incentives during development, but once vested, economic pressure to take profits can be substantial, especially if the token price has appreciated significantly since initial allocation.",
        "The market impact of an unlock depends on two counterbalancing forces: selling pressure from newly liquid holders versus buy pressure from investors who see the unlock as a non-event (or already priced in). Large, sudden unlock events at major vesting cliffs tend to create price weakness 7–14 days before the date as sophisticated traders anticipate selling, and potential price recovery 30+ days after if actual selling was less than feared. Monitor the ratio of total unlock value to 30-day average trading volume to estimate potential market impact."
      ],
      scenarios: [
        "A gaming protocol has 200 million tokens unlocking in 30 days, valued at $0.15 each ($30 million total). The token's 30-day average daily volume is $5 million. The unlock amount represents 6 days of typical trading volume, suggesting meaningful but manageable sell pressure. An investor models that if just 30% of newly liquid tokens are sold (typical for team allocations), that's $9 million of selling spread over 2–4 weeks, roughly 25% of daily volume per day, enough to create 10%–20% price downward pressure.",
        "A DeFi protocol's investor unlock is worth $400 million at current prices. The investors paid $0.002 per token; the current price is $0.50, a 250x gain. Even if investors sell only 5% of their position immediately, that's $20 million hitting the market. Given daily volume of $8 million, this represents 2.5 days of volume in a single liquidation event. Historical data shows that when unlock-to-volume ratios exceed 1:1, prices typically correct 25%–45% in the 30 days following the unlock date."
      ],
      checklist: [
        "For each unlock event, calculate: (1) total dollar value at current price, (2) percentage of total supply being unlocked, (3) ratio of unlock value to 30-day average daily volume, (4) percentage gain for unlock recipients since initial allocation. When unlock recipients are sitting on 50x+ gains, sell pressure likelihood increases significantly. When they're at or below their cost basis, organic holding is more likely.",
        "Examine on-chain wallet behavior in the 7 days immediately before major unlock events. If wallets that received token allocations are already moving tokens to exchanges before the official unlock, this indicates pre-positioning for sales, potentially a contract exploit or OTC deal being executed. This advance on-chain movement is a stronger signal than the unlock date itself."
      ],
      mistakes: [
        "Assuming that 'team tokens unlocking means the team will sell' is an oversimplification that misses market nuance. Many team members and advisors believe deeply in their projects and hold long-term, especially if they're receiving ongoing project revenue. The actual sell pressure depends on individual financial circumstances, tax obligations, and personal conviction levels, not just that tokens unlocked. Behavioral data shows that founders typically sell less than investors do at unlock events.",
        "Focusing only on single unlock events while missing the cumulative unlock schedule is a common modeling error. A project might have a manageable single unlock of 2% of supply monthly, but if this pattern continues for 36 months, the total dilution is enormous. Always model the complete 12-to-24-month emission schedule, not just the next unlock date, to understand the sustained headwind to price appreciation."
      ],
      benchmarks: [
        "Analysis of 50+ token unlock events from 2020–2023 shows that tokens with unlock-to-daily-volume ratios above 5:1 (unlock worth more than 5x average daily volume) experienced median price declines of 28% in the 30 days following the event. Below 1:1, median price impact was near zero, with high variance in both directions, suggesting the market had successfully priced in anticipated selling.",
        "Investor unlock events (VCs and private sale participants) historically produce 40%–60% larger price impacts than equivalent-sized team unlocks. This reflects the profit-maximizing behavior of financial investors compared to founders who often prioritize project success. Foundation and ecosystem unlocks produce the smallest price impacts, as these tokens typically enter liquidity pools or ecosystem grants rather than immediate exchange sales."
      ],
      execution: [
        "30 days before a major unlock, reduce position size to your minimum comfortable allocation, ideally 50%–70% of your peak position. Use the proceeds to set limit buy orders at your target re-entry prices post-unlock. This strategy lets you benefit from anticipated selling pressure without attempting to time the exact bottom, while also protecting accumulated gains from an event with predictable downward pressure.",
        "Consider structured options strategies if available on the unlocking token: buying put options 45 days before the unlock with a 30-day expiration can provide downside protection at relatively affordable implied volatility. If puts are unavailable, holding a cash reserve equivalent to 20%–30% of your exposure gives you dry powder to buy the post-unlock dip rather than riding it down fully."
      ],
      hygiene: [
        "Subscribe to token unlock tracking services that send notifications 90, 30, and 7 days before scheduled events. Services like TokenUnlocks.app provide calendar views across hundreds of projects. Set personal rules around how much exposure you'll carry through different sizes of unlock events, and stick to those rules without making exception-based decisions in the heat of the moment.",
        "After each unlock event passes, document the actual price impact versus your model prediction. Build a personal database of unlock impact data over time. This institutional memory improves your modeling accuracy and helps you calibrate expectations for future events. The most valuable insight you can develop is a calibrated sense of which unlock scenarios produce the most reliable price impacts."
      ],
      validation: [
        "Verify unlock dates and quantities by reading the actual smart contract vesting logic, not just the project's stated documentation. Some projects have modified their vesting schedules after launch, a change that may not be prominently disclosed. Tools like Etherscan's token contract reader can show the actual vesting contract parameters that govern when tokens can be transferred.",
        "Cross-validate your modeling by finding a comparable historical unlock from a similar project (same sector, similar market cap, similar unlock size relative to volume) and checking how the price actually behaved. If your model predicted a 20% decline and the historical comparable showed 5%, recalibrate your assumptions. If your model predicted 20% and reality was 35%, identify which factors you underweighted."
      ]
    },
    ru: {
      interpret: [
        "События разблокировки токенов — это запланированные моменты, когда ранее заблокированные токены становятся передаваемыми, вводя на рынок новое предложение. При моделировании события разблокировки наиболее критичный вопрос — не количество разблокируемых токенов, а финансовая мотивация получающих их субъектов.",
        "Рыночное воздействие разблокировки определяется двумя противодействующими силами: давлением продаж со стороны новых ликвидных держателей и давлением покупок со стороны инвесторов, расценивающих разблокировку как несобытие."
      ],
      scenarios: [
        "У игрового протокола через 30 дней разблокируется 200 млн токенов стоимостью $0,15 каждый ($30 млн итого). Средний дневной объём торгов за 30 дней составляет $5 млн. Объём разблокировки эквивалентен 6 дням типичного торгового оборота.",
        "Разблокировка инвесторов DeFi-протокола оценивается в $400 млн по текущим ценам. Инвесторы платили $0,002 за токен; текущая цена — $0,50 — рост в 250 раз."
      ],
      checklist: [
        "Для каждого события разблокировки рассчитайте: (1) общую стоимость в долларах по текущей цене, (2) процент общего предложения, разблокируемого за раз, (3) соотношение объёма разблокировки к среднедневному за 30 дней.",
        "Изучайте поведение on-chain кошельков в 7 дней, непосредственно предшествующих крупным событиям разблокировки."
      ],
      mistakes: [
        "Предположение о том, что «разблокировка токенов команды означает, что команда будет продавать», — это чрезмерное упрощение, не учитывающее рыночных нюансов.",
        "Фокусирование только на одиночных событиях разблокировки, пропуская совокупный график — распространённая ошибка моделирования."
      ],
      benchmarks: [
        "Анализ 50+ событий разблокировки токенов за 2020–2023 годы показывает, что токены с соотношением разблокировки к среднедневному объёму выше 5:1 испытывали медианное снижение цены на 28% в течение 30 дней после события.",
        "События разблокировки для инвесторов исторически производят на 40–60% больший ценовой эффект, чем сопоставимые по объёму разблокировки для команды."
      ],
      execution: [
        "За 30 дней до крупной разблокировки сократите размер позиции до минимально комфортного уровня — в идеале 50–70% от пиковой позиции. Используйте высвободившиеся средства для выставления лимитных ордеров на покупку по целевым ценам после разблокировки.",
        "Рассмотрите структурированные опционные стратегии, если они доступны: покупка пут-опционов за 45 дней до разблокировки со сроком истечения 30 дней обеспечивает защиту от снижения при относительно умеренной подразумеваемой волатильности."
      ],
      hygiene: [
        "Подпишитесь на сервисы отслеживания разблокировок, отправляющие уведомления за 90, 30 и 7 дней до запланированных событий.",
        "После каждого прошедшего события разблокировки документируйте фактическое ценовое воздействие в сравнении с прогнозом вашей модели."
      ],
      validation: [
        "Проверяйте даты и объёмы разблокировки, читая реальную логику вестинга смарт-контракта, а не только официальную документацию проекта.",
        "Перекрёстно проверяйте моделирование, находя исторически сопоставимое событие разблокировки аналогичного проекта и проверяя, как цена вела себя на самом деле."
      ]
    }
  },
  'airdrop-calculator': {
    en: {
      interpret: [
        "Airdrop value calculations represent the potential dollar value of tokens distributed to qualifying addresses, but interpreting this value requires understanding the gap between nominal allocation and realizable value. The price at which an airdrop is announced and the price at which recipients can actually sell are often dramatically different. Large airdrops to many wallets create simultaneous selling pressure at the moment of claim: if 500,000 wallets each receive $200 worth of tokens and all sell on day one, that's $100M of selling pressure hitting the market instantly, typically collapsing the price below the announced value.",
        "The quality of airdrop value depends on the distribution design. Airdrops with cliff periods before claiming, graduated release schedules, or activity-based vesting create a more favorable demand-supply dynamic than cliff-free immediate claims. Similarly, airdrops targeting users with demonstrated long-term engagement (6+ month usage history, multiple protocol interactions) produce higher-quality recipients who are more likely to hold than speculative farmers who qualified through minimal cost basis transactions."
      ],
      scenarios: [
        "A DEX airdrop distributes 5% of token supply to historical users. At launch price, total airdrop value is $150M across 800,000 wallets, averaging $187 per wallet. However, 60% of wallets contain addresses that only performed 1–2 transactions to qualify (typical airdrop farming behavior). On day one, approximately 480,000 farmers sell their full allocation. If only 40% of remaining genuine users sell, total day-one selling is $100M+ against a token with $2M daily trading volume, price declines 40%–70% within hours.",
        "A Layer-2 network's airdrop explicitly excludes addresses with fewer than 5 distinct protocol interactions and minimum 3-month usage. Only 120,000 wallets qualify for an average of $1,200 each. Farmer exclusions eliminate the majority of mercenary capital. Day-one selling pressure is 30%–40% of recipients × $1,200 average × 120,000 wallets = $43–$58M against $15M daily volume, still meaningful but manageable without catastrophic price collapse."
      ],
      checklist: [
        "Before claiming an airdrop, calculate your realistic sell price rather than the announced value. If you're receiving $5,000 worth of tokens at announcement, and the token has $500K daily volume with 200,000 total airdrop recipients, your realistic sell price may be 30%–60% below announcement price. Use this adjusted figure for financial planning rather than the nominal allocation value.",
        "Review the airdrop's claim design: is there a claim window (reducing simultaneous selling pressure)? Are tokens immediately liquid or subject to a lock-up? Are there bonus allocations for long-term holders? These design choices dramatically affect actual realized value. Airdrops with 30–90 day claim windows allow price discovery to stabilize before the full recipient pool has acted."
      ],
      mistakes: [
        "Treating airdrop announcements as confirmed wealth before price discovery occurs. Many projects announce airdrops when their token hasn't yet launched publicly, the $X value calculation uses a hypothetical launch price that may be 10x higher or lower than where the token actually trades once liquidity is established. Airdrop value is theoretical until you've successfully sold at or near the expected price.",
        "Ignoring tax implications of airdrop value. In most jurisdictions, received airdrops are taxable income at fair market value on the date of receipt or claim. If you receive $10,000 in airdrop value but don't sell immediately, and the price drops 80% before you sell, you may still owe taxes on the original $10,000 income basis. Always consult tax professionals before making airdrop claiming and selling decisions."
      ],
      benchmarks: [
        "Historical airdrop price data shows that 70%+ of airdrops trade at or below their day-one high within 30 days of launch. The median airdrop token loses 45%–65% of initial value within 6 months of distribution. Notable exceptions include protocols with strong fundamentals, active development, and genuine user bases — UNI, DYDX, ENS, and ARB represent cases where airdrop recipients who held long-term realized 3x–10x on their initial allocation.",
        "Airdrop farming ROI has declined significantly as protocols implement increasingly sophisticated anti-farming filters. In 2020–2021, $50–$200 of on-chain activity could yield $10,000–$50,000 in airdrops. By 2023–2024, the same spend typically generates $500–$2,000 in airdrop value after accounting for gas costs, time spent, and the probability of failing eligibility filters. This declining ROI has reduced the mercenary capital problem somewhat."
      ],
      execution: [
        "Develop a claim-and-sell strategy before claiming any airdrop worth more than $1,000. Decide in advance what percentage you'll sell immediately (for tax and liquidity purposes), what percentage you'll convert to stablecoins (market-neutral retention), and what percentage you'll hold as a long-term position. Making this decision before emotional market movements influence you produces better outcomes than deciding ad hoc in real-time.",
        "If you believe in a project's long-term prospects, sell 50%–70% of your airdrop on day one to cover taxes and crystallize some profit, then hold the remaining 30%–50% as a cost-free speculative position. This strategy eliminates regret in both scenarios: if the token rises, you participated; if it falls, you already captured value. Never hold 100% of a large airdrop without deliberate conviction about the project."
      ],
      hygiene: [
        "Track airdrop claims in a dedicated tax register with date of receipt, quantity received, fair market value at receipt, and subsequent sales with prices and dates. This documentation is legally required in most jurisdictions and prevents scrambled record-keeping when tax season arrives. For high-volume airdrop farmers, dedicated crypto tax software with airdrop tracking features becomes essential.",
        "Set realistic expectations by researching how previous airdrops from the same team or sector performed. A team that previously ran an airdrop that collapsed 90% in 30 days may repeat the pattern, while a team with a track record of post-airdrop price appreciation and active development provides better holding signals. Historical performance of the team's previous airdrop is often more predictive than the project's current fundamentals."
      ],
      validation: [
        "Before claiming, verify airdrop legitimacy through official channels only, the project's verified Twitter account, official website, and Discord announcements. Phishing attacks disguised as airdrop claims steal private keys or drain wallets by requesting approval of malicious smart contracts. Never connect your primary wallet to unverified claim sites. Use a dedicated secondary wallet for claiming airdrops from new or unvetted projects.",
        "Verify your airdrop allocation before the claim window closes by checking the official eligibility checker or Merkle proof verification system. Some airdrops have technical requirements (holding tokens, active positions, governance participation) that may disqualify late-checkers who assumed they qualified. Missing the claim window due to oversight permanently forfeits the allocation."
      ]
    },
    ru: {
      interpret: [
        "Расчёты ценности аирдропа представляют потенциальную стоимость в долларах токенов, распределяемых по подходящим адресам — но интерпретация этой ценности требует понимания разрыва между номинальной аллокацией и реализуемой стоимостью.",
        "Качество ценности аирдропа зависит от дизайна распределения. Аирдропы с клифф-периодами перед клеймингом, постепенными графиками выпуска или вестингом на основе активности создают более благоприятную динамику спроса-предложения."
      ],
      scenarios: [
        "Аирдроп DEX распределяет 5% общего предложения токенов среди исторических пользователей. По цене запуска общая стоимость аирдропа составляет $150 млн по 800 000 кошелькам, в среднем $187 на кошелёк.",
        "Аирдроп сети второго уровня явно исключает адреса с менее чем 5 различными взаимодействиями с протоколом и минимальным 3-месячным использованием. Только 120 000 кошельков соответствуют требованиям со средним значением $1 200 каждый."
      ],
      checklist: [
        "Перед клеймингом аирдропа рассчитайте реалистичную цену продажи, а не объявленную стоимость.",
        "Изучите дизайн клейминга аирдропа: есть ли окно клейминга? Токены немедленно ликвидны или подлежат локап-периоду?"
      ],
      mistakes: [
        "Восприятие объявлений об аирдропе как подтверждённого богатства до того, как произошло ценовое открытие.",
        "Игнорирование налоговых последствий стоимости аирдропа."
      ],
      benchmarks: [
        "Исторические данные о ценах аирдропов показывают, что более 70% аирдропов торгуются на уровне своего максимума первого дня или ниже в течение 30 дней после запуска.",
        "Доходность фарминга аирдропов значительно снизилась по мере того, как протоколы внедряют всё более сложные анти-фарминговые фильтры."
      ],
      execution: [
        "Разработайте стратегию «заклеймить и продать» до того, как клеймить любой аирдроп стоимостью более $1 000.",
        "Если вы верите в долгосрочные перспективы проекта, продайте 50–70% аирдропа в первый день для покрытия налогов и фиксации прибыли, затем удерживайте оставшиеся 30–50% как бесплатную спекулятивную позицию."
      ],
      hygiene: [
        "Отслеживайте клеймы аирдропов в специальном налоговом реестре с датой получения, количеством, справедливой рыночной стоимостью на дату получения и последующими продажами.",
        "Формируйте реалистичные ожидания, исследуя результаты предыдущих аирдропов той же команды или сектора."
      ],
      validation: [
        "Перед клеймингом проверяйте легитимность аирдропа только через официальные каналы.",
        "Проверьте свою аллокацию аирдропа до закрытия окна клейминга через официальный проверочный инструмент."
      ]
    }
  },
  'exchange-fees': {
    en: {
      interpret: ["Exchange fee analysis reveals the true cost of trading activity and helps you select the platforms and strategies that minimize friction on your returns. Exchange fees break into multiple components: maker fees (when you add liquidity via limit orders), taker fees (when you remove liquidity via market orders), withdrawal fees (fixed per-asset costs), funding rates (for perpetual futures), and spread (the difference between bid and ask). A platform advertising '0.1% trading fees' may have additional withdrawal fees of $15–$50 for certain assets that dwarf the trading fee on smaller positions.", "Comparing exchange fees requires understanding your actual trading pattern. If you primarily trade large positions infrequently, withdrawal fees matter less than taker fees. If you make many small trades, per-transaction fixed costs become dominant. VIP tiers on major exchanges significantly reduce fees for high-volume traders: Binance's fee structure drops from 0.1% to 0.015% for top-tier users, a 6.7x reduction that makes the platform's fee competitiveness entirely dependent on your trading volume."],
      scenarios: ["A trader executes 50 trades per month, average size $3,000, using taker orders. Exchange A: 0.1% taker fee = $3 per trade × 50 = $150/month. Exchange B: 0.075% taker fee = $2.25 × 50 = $112.50/month. Using a referral code reduces Exchange B by 10% = $101.25/month. Annual difference: ($150 - $101.25) × 12 = $585. The fee optimization alone adds $585 to annual returns without changing the trading strategy.", "A DeFi trader moves between CEX and DEX: CEX withdrawal fee for ETH ≈ $0.23 (0.00015 ETH at Binance, December 2026), bridge fee = $3, DEX trading fee = $1.50 (0.05% of $3,000 on a concentrated liquidity pool), plus ~$0.03 gas at an ordinary-day 0.15 gwei. Total friction per round trip ≈ $4.76, so this trader needs about 0.16% price movement (and far more on a gas-spike day, when the swap alone can cost $50+) before any profit materializes, defining the minimum viable trade size and minimum expected return for this execution approach."],
      checklist: ["Before selecting an exchange, calculate your expected monthly fee cost using your typical trade frequency and average position size. Compare this across 3–4 platforms using each platform's published fee schedule. Include withdrawal fees by estimating monthly withdrawal frequency and the assets you typically withdraw. The lowest advertised trading fee rarely corresponds to the lowest total fee burden for your specific usage pattern.", "Evaluate available fee reduction mechanisms: trading volume discounts, native token fee discounts (BNB on Binance, FTT formerly on FTX, KCS on KuCoin), referral rebates, and maker vs. taker fee differentials. For active traders, using limit orders instead of market orders consistently can reduce fee costs by 30%–50% versus defaulting to market orders, one of the highest-ROI trading optimizations available."],
      mistakes: ["Evaluating exchange fees in isolation without considering liquidity quality. An exchange with 50% lower fees may have 1%–3% wider spreads that more than offset the fee savings, especially for larger orders. Always evaluate the combination of stated fee and effective slippage for your typical order size. Real-world execution quality often matters more than advertised fee rates.", "Neglecting funding rates for perpetual futures positions. On leveraged positions, funding rates, which can be 0.01%–0.1% every 8 hours, compound to 3%–30%+ annual costs for maintaining long positions in bull markets. For a $50,000 leveraged long, 0.05% funding every 8 hours = $25 per period × 3 per day = $75/day × 365 = $27,375 annually just in funding costs. Factor funding rates into all leveraged position calculations."],
      benchmarks: ["Leading CEX fee benchmarks (at standard tier): Binance 0.1%/0.1% maker/taker, Coinbase Advanced 0.5%/0.9% (US entry pricing since 16 Sep 2026), Kraken 0.40%/0.80% at its entry tier, Bybit 0.1%/0.1%. DEX benchmarks: Uniswap v3 0.01%–1% (pool-dependent), Curve 0.04%–0.04%, GMX 0.1%–0.2% for perpetuals. The 10x fee difference between lowest and highest CEXs represents enormous cumulative impact for active traders.", "Fee optimization impact calculation: $10,000 monthly trading volume with 0.5% average fee = $50/month = $600/year vs. the same volume at 0.1% = $10/month = $120/year. The $480 annual difference invested at 10% returns compounds to $6,200 over 10 years, demonstrating how fee optimization creates meaningful long-term wealth differences for consistent traders."],
      execution: ["Implement a tiered exchange strategy: use the highest-quality, most liquid exchange for large positions (accepting higher fees for execution quality), and lower-fee alternatives for smaller frequent trades where execution quality matters less. This bifurcated approach captures the benefits of both fee efficiency and liquidity quality without compromising either for your most important trades.", "Maximize maker order percentage. Set limit orders at your target prices rather than using market orders for non-time-sensitive entries and exits. Track your maker-to-taker ratio monthly. Moving from 20% maker to 60% maker trades typically reduces blended fee rates by 15%–25%, depending on the exchange's maker/taker differential. Some exchanges even pay rebates for maker orders, making limit order usage directly profitable."],
      hygiene: ["Track all exchange fees paid monthly as part of your portfolio performance accounting. Include CEX trading fees, withdrawal fees, DEX gas costs, bridge fees, and any subscription costs for premium features. Dividing annual fees by portfolio size gives your fee expense ratio, a metric comparable to mutual fund expense ratios. Target keeping crypto fee expense ratios below 1% of portfolio value annually.", "Review exchange fee structures quarterly. Exchanges periodically revise their fee schedules, sometimes increasing fees, sometimes adding new discount mechanisms. Setting a quarterly reminder to verify that your exchange usage pattern still aligns with the platform's optimal fee tier prevents gradually accumulating higher fees as your trading volume changes."],
      validation: ["Verify fee amounts by reconciling exchange statements against your own fee calculations. Most exchanges provide downloadable trade histories with itemized fee records. Spot-check 10 random trades per month: compare the exchange-reported fee to your manual calculation (trade size × stated fee rate). Discrepancies above 0.01% may indicate fee calculation errors, unexpected fee tier changes, or accounting for funding payments you haven't modeled.", "Test your fee optimization strategies before committing to them. Execute a small test trade using a maker limit order versus a market order on the same exchange and compare the actual fee charged. This empirical verification confirms that the fee differential you've modeled in theory actually materializes in practice, exchange fee documentation sometimes omits nuances in implementation."]
    },
    ru: { interpret: ["Анализ биржевых комиссий раскрывает истинную стоимость торговой деятельности и помогает выбрать платформы и стратегии, минимизирующие трение на доходность.", "Сравнение биржевых комиссий требует понимания вашего реального торгового паттерна."], scenarios: ["Трейдер совершает 50 сделок в месяц, средний размер $3 000, используя тейкерские ордера.", "DeFi-трейдер перемещается между CEX и DEX."], checklist: ["Перед выбором биржи рассчитайте ожидаемые ежемесячные расходы на комиссии.", "Оцените доступные механизмы снижения комиссий."], mistakes: ["Оценка биржевых комиссий изолированно без учёта качества ликвидности.", "Пренебрежение ставками финансирования для позиций по бессрочным фьючерсам."], benchmarks: ["Ориентиры по комиссиям ведущих CEX (стандартный уровень).", "Расчёт влияния оптимизации комиссий."], execution: ["Реализуйте многоуровневую стратегию использования бирж.", "Максимизируйте долю мейкерских ордеров."], hygiene: ["Ежемесячно отслеживайте все уплаченные биржевые комиссии.", "Ежеквартально пересматривайте структуры комиссий бирж."], validation: ["Проверяйте суммы комиссий, сопоставляя выписки биржи с собственными расчётами.", "Тестируйте стратегии оптимизации комиссий до их внедрения."] }
  },
  'rebalancing-calculator': {
    en: {
      interpret: ["Portfolio rebalancing calculations tell you the specific trades required to restore your target asset allocation after market movements have caused drift. The key insight from rebalancing analysis isn't just which assets to buy and sell, it's the magnitude of drift and whether it exceeds your rebalancing threshold. Small drift within ±5% of target allocation typically doesn't justify rebalancing transaction costs; drift above ±15%–20% generally does. This calculator lists the Buy and Sell amounts but leaves out fees and taxes and applies no drift threshold, so compare each asset's Current / Target values with your own band and decide whether a trade is worth making.", "When rebalancing a crypto portfolio, the mathematical outcome depends on whether you're using absolute rebalancing (restore exact target percentages) or threshold rebalancing (only rebalance when any allocation drifts beyond a set band). Absolute rebalancing creates higher transaction frequency but tighter target adherence. Threshold rebalancing reduces costs but allows greater temporary drift. For volatile assets like crypto, threshold bands of 5%–10% around target allocations typically provide the optimal balance between cost and precision."],
      scenarios: ["Starting allocation: BTC 40%, ETH 30%, SOL 20%, stablecoins 10%. After a bull run: BTC 55%, ETH 35%, SOL 8%, stablecoins 2%. Rebalancing analysis shows BTC is 15% overweight, SOL is 12% underweight, stablecoins are 8% underweight. Trades required: sell $15,000 BTC, sell $5,000 ETH (minor trim), buy $12,000 SOL, buy $8,000 stablecoins. Total transaction volume: $40,000. At 0.1% fee: $40 in fees. Estimated tax on sold positions: depends on holding period and gains, could range from $0 to $3,000+ depending on tax situation.", "A DeFi investor's portfolio has drifted: yield farming position grew to 45% from target 30%, BTC dropped to 25% from target 40%. Rebalancing requires exiting $15,000 of yield farming positions (complex multi-step: unstake, remove liquidity, bridge, sell) and deploying $15,000 into BTC spot. The rebalancing cost estimate: $50 gas + $100 bridge fee + $15 trading fee = $165 total, or 1.1% of the rebalancing trade size. This friction cost must be weighed against the risk reduction benefit."],
      checklist: ["Before rebalancing, verify the current portfolio is accurately valued — DeFi positions may show stale prices, and LP position values include impermanent loss that may not be reflected in simple token price × quantity calculations. Use a portfolio aggregator that accounts for LP position values accurately before calculating rebalancing trades.", "Calculate the tax impact of proposed rebalancing trades separately from the fee impact. In jurisdictions with capital gains taxes, selling appreciated positions triggers taxable events regardless of whether proceeds are reinvested. Model whether it's more advantageous to rebalance by directing new contributions to underweight assets (tax-free accumulation) versus selling overweight positions (triggering tax). New capital deployment rebalancing is almost always tax-superior if new capital is available."],
      mistakes: ["Rebalancing too frequently in response to normal volatility creates unnecessary transaction costs and potential tax drag without meaningful risk reduction. Rebalancing triggers should be based on drift magnitude and time elapsed, not on portfolio value changes. A portfolio that swings 20% in value due to market movement without changing relative allocation ratios doesn't need rebalancing, price movement isn't the trigger, allocation drift is.", "Treating rebalancing as a uniform process across all asset types. Liquid spot holdings can be rebalanced with simple market or limit orders. DeFi positions may require days of unwinding through lock-up periods, claim queues, or illiquid markets. Always account for position liquidity and unwinding complexity when planning a rebalancing operation, attempting to rebalance illiquid positions on a tight timeline often results in suboptimal execution prices."],
      benchmarks: ["Academic research on rebalancing frequency suggests annual or semi-annual rebalancing provides 80%–90% of the risk-reduction benefit of continuous rebalancing, at a fraction of the transaction cost. Monthly rebalancing produces marginally better risk metrics but significantly higher costs. For a $100,000 crypto portfolio, annual rebalancing typically costs $100–$300 in fees versus $1,200–$3,600 for monthly rebalancing, without proportional benefit.", "Rebalancing in volatile markets produces a systematic 'rebalancing bonus' — by mechanically buying assets that have declined and selling those that have appreciated, rebalancing protocols automatically buy low and sell high in relative terms. Studies of crypto portfolios from 2017–2023 show that disciplined quarterly rebalancing added 2%–5% annually to portfolio returns compared to pure buy-and-hold, primarily through capturing mean-reversion in volatile alt/BTC relationships."],
      execution: ["Sequence rebalancing trades to minimize market impact. Start with the smallest required position changes to test execution quality, then proceed to larger trades. For large rebalancing operations (>$50,000 in trades), split execution over 2–3 days during different liquidity windows rather than executing everything simultaneously, this reduces market impact and provides price averaging across execution days.", "Use rebalancing as an opportunity to consolidate small positions into meaningful ones. If your portfolio has 20+ assets with many sub-1% allocations from historical accumulation, use a rebalancing event to exit the smallest positions and redeploy into your conviction positions. Simplification reduces ongoing monitoring overhead and often improves execution quality for positions that matter."],
      hygiene: ["Schedule automatic rebalancing review reminders quarterly and after any month where total portfolio value changes by more than 30%. Set up portfolio tracking alerts that notify you when any individual allocation drifts beyond ±10% from target. These triggers ensure rebalancing decisions are responsive to conditions rather than based on arbitrary calendar intervals.", "Document each rebalancing decision: what triggered it, what trades were executed, total cost including fees and tax, and whether the post-rebalancing allocation achieved the intended target. This discipline creates a learning loop, reviewing historical rebalancing decisions reveals whether your thresholds are well-calibrated and whether execution consistently achieves intended outcomes."],
      validation: ["After executing rebalancing trades, verify the resulting allocation against your target using current prices. Market movements during the execution period (even minutes for large rebalancing operations) can cause the final allocation to differ from the intended result. Spot-check the final allocation immediately after execution and make small corrective trades if any single position drifted more than 2% from target during execution.", "Backtest your rebalancing strategy against historical portfolio data before implementing changes to your approach. Using historical price data, simulate what your portfolio would have been worth under your current rebalancing rules versus alternative rules (different bands, different frequencies). This quantitative validation reveals whether your intended strategy actually outperforms simpler alternatives over the specific historical periods relevant to your assets."]
    },
    ru: { interpret: ["Расчёты ребалансировки портфеля показывают конкретные сделки, необходимые для восстановления целевого распределения активов после того, как рыночные движения вызвали отклонение.", "При ребалансировке крипто-портфеля математический результат зависит от того, используете ли вы абсолютную или пороговую ребалансировку."], scenarios: ["Начальное распределение: BTC 40%, ETH 30%, SOL 20%, стейблкоины 10%. После бычьего рынка: BTC 55%, ETH 35%, SOL 8%, стейблкоины 2%.", "Портфель DeFi-инвестора сместился: позиция yield farming выросла с целевых 30% до 45%."], checklist: ["Перед ребалансировкой убедитесь, что текущий портфель оценён точно.", "Рассчитайте налоговое воздействие предлагаемых ребалансирующих сделок отдельно от воздействия комиссий."], mistakes: ["Слишком частая ребалансировка в ответ на нормальную волатильность создаёт излишние транзакционные издержки.", "Отношение к ребалансировке как к единому процессу для всех типов активов."], benchmarks: ["Академические исследования частоты ребалансировки показывают, что ежегодная или полугодовая ребалансировка даёт 80–90% эффекта снижения риска.", "Ребалансировка на волатильных рынках производит систематический «бонус ребалансировки»."], execution: ["Последовательно выполняйте ребалансирующие сделки для минимизации рыночного воздействия.", "Используйте ребалансировку как возможность консолидировать небольшие позиции в значимые."], hygiene: ["Устанавливайте автоматические напоминания о ребалансировке ежеквартально.", "Документируйте каждое решение о ребалансировке."], validation: ["После выполнения ребалансирующих сделок проверьте итоговое распределение по текущим ценам.", "Проводите бэктест стратегии ребалансировки на исторических данных портфеля."] }
  },
  'nft-profit-calculator': {
    en: {
      interpret: ["Read the result panel from the top down. Gross Profit is Sell Price minus Buy Price. The Marketplace Fee and Creator Royalty rows are both percentages of the sale price only, so they grow with the sale, not with your gain. The Gas Fees row is your two dollar amounts converted to ETH at the ETH Price field. Net Profit is gross profit minus all three. Check it with the Starter Flip preset: 0.5 − 0.2 = 0.3 ETH, minus 0.005 ETH of fee, 0.025 ETH of royalty and $0.10 ÷ 1,500 = 0.000067 ETH of gas, leaves 0.2699 ETH, shown as +$404.90.", "Effective Fee Rate divides Total Fees by Gross Profit, not by the sale amount. In Starter Flip the fees come to 0.0301 ETH: about 6% of the 0.5 ETH sale but 10.02% of the 0.3 ETH gain, and the second number tells you how much of the trade you give away. Above 15% an orange warning appears. Above 100% the fees exceed the price gain, so Net Profit is negative even though you sold higher than you bought: the same preset sold at 0.21 ETH shows 126.67% and -0.0027 ETH. At or below the buy price the rate shows N/A."],
      scenarios: ["The three Quick Scenarios cover the usual shapes of a trade. Starter Flip (0.2 to 0.5 ETH, 1% fee, 5% royalty, $0.05 of gas each way, what an NFT trade costs on an ordinary December 2026 day) nets 0.2699 ETH. Low Fee (1 to 2 ETH, the Blur preset at 0.5%, 2.5% royalty, $0.05 each way) nets 0.9399 ETH with an Effective Fee Rate of 6.01%. High Gas (0.5 to 1 ETH, the Magic Eden preset at 2%, 5% royalty, $10 each way, roughly what the same trade cost during the sell-off spikes of early December 2026) nets 0.4167 ETH and trips the 15% warning at 16.67%. Every preset also sets ETH Price to $1,500, so retype the price you want afterwards.", "There is no holding-period field, so a flip and a long hold differ only in what you type. For a hold, enter the price you hope to list at later and the gas and ETH price you expect then, and read the result as a scenario, not a forecast. A loss is a Sell Price below the Buy Price. A free mint needs a workaround, because the panel stays empty while Buy Price is 0: enter the mint gas converted to ETH as the Buy Price and set the buy gas to $0. To judge whether a trait set justifies your sale price, see the <a href=\"/nft-rarity-calculator/\">NFT rarity calculator</a>."],
      checklist: ["Confirm the two percentages before trusting any result. The marketplace pills fill in a fee stored in the calculator (marked Auto-filled), and platforms change their terms, so look up the seller fee your marketplace currently shows for this collection and type it in; the selection then switches to Custom. Do the same for Creator Royalty: enter what the collection actually charges on the venue where you will sell. That can differ from one marketplace to another and can be zero, and the 5% default is only a starting value.", "Next, check where the gas numbers come from. Take the buy gas from your wallet history instead of a guess, and estimate the sale gas with the <a href=\"/gas-calculator/\">gas calculator</a>. The first listing of a collection from your wallet can need a separate approval transaction, and its gas belongs in the sell field too. Finally, look at ETH Price: it is fetched live when the page loads, but Reset and every Quick Scenario overwrite it with $1,500, which changes both the gas conversion and every dollar figure."],
      mistakes: ["The most common error is counting gas twice: if the Buy Price you type already includes the purchase gas and a dollar amount is still in the buy gas field, your cost is overstated. A second is a unit mix-up: the gas fields expect dollars, so gas of 0.0008 ETH typed as 0.0008 almost vanishes from the result. A third is reading the Marketplace Fee Comparison table as the full cost of selling: its Cost on this trade column shows only the marketplace fee on your sale price, with royalty and gas left out.", "Another mistake is reading the dollar figure as your dollar result when ETH moved while you held. The calculator values both legs at one ETH Price, so +$404.90 in Starter Flip simply means 0.2699 ETH at $1,500. For the dollar outcome, add Buy Price × (today's ETH price − the ETH price on the purchase day) by hand: had ETH been $2,000 when you bought, the result drops by 0.2 × 500 = $100, to $304.90. Net Profit is also before tax. In many countries a sale can be a taxable event; see the <a href=\"/tax-calculator/\">tax calculator</a>."],
      benchmarks: ["With the values Reset restores (1% fee, 5% royalty, $0.05 of gas each way, ETH at $1,500), the break-even price can never sit less than 6.38% above what you paid, because 6% of every sale goes to fee and royalty: 1 ÷ 0.94 = 1.0638. Fixed-dollar gas pushes it higher on cheaper NFTs, though on an ordinary day barely: the defaults put the break-even line 6.39% above a 1 ETH buy (1.0639 ETH), 6.42% above 0.2 ETH, 6.52% above 0.05 ETH and 6.74% above 0.02 ETH. Trade during a spike at $10 each way and those become 7.80%, 13.47%, 34.75% and 77.31%. The <a href=\"/break-even-calculator/\">break-even calculator</a> applies the same idea to coin trades.", "The Effective Fee Rate falls as the price gain grows, because the percentages apply to the whole sale while you only keep the gain. With the same defaults and a 1 ETH buy, selling at 1.1 ETH gives 66.07%, at 1.2 ETH 36.03%, at 1.5 ETH 18.01% and at 2 ETH 12.01%. The 15% warning only clears from a sale of about 1.67 ETH, a gain of roughly 67%, so at these settings any smaller flip shows it. How much an NFT actually appreciates is outside the calculator; these figures only measure fee drag."],
      execution: ["Template for a listing price: enter your Buy Price and buy gas, set the fee and royalty for your venue, estimate the sale gas and note the break-even line. To aim for a specific net gain, raise Sell Price until Net Profit shows it, or compute it: (Buy Price + gas in ETH + target) ÷ (1 − (fee + royalty) ÷ 100). For Starter Flip and a 0.1 ETH target, that is (0.2 + 0.000067 + 0.1) ÷ 0.94 = 0.3192 ETH, and typing 0.3192 shows Net Profit of 0.1000 ETH. At that price the 15% warning appears (16.12%), since modest targets leave fees a bigger share.", "Template for choosing a venue: keep prices, royalty and gas fixed, press each marketplace pill in turn and write down Net Profit and the break-even line. With Starter Flip prices that gives 0.2699 ETH at the OpenSea preset (1%), 0.2724 ETH at Blur (0.5%) and 0.2649 ETH at Magic Eden (2%). The Marketplace Fee Comparison table shows the fee part at a glance and also lists LooksRare, which has no pill; type its fee as Custom to run it. If the royalty differs between venues, change that field as well, or the comparison flatters one side."],
      hygiene: ["Keep one record per NFT: purchase date, Buy Price in ETH, the gas actually paid on each leg and the venue. Wallets usually show gas in ETH, while the calculator wants dollars and converts them back at the ETH Price field. For an exact ETH result, multiply the ETH gas by whatever price sits in that field: with $1,500 there, 0.00003 ETH of gas goes in as $0.045 and comes back out as 0.00003 ETH. Typing the dollar value from the transaction date instead makes the ETH result drift whenever the field holds a different price.", "Before each new listing, refresh what goes stale. The fees behind the marketplace pills are fixed in the page and can lag behind platform changes, and royalty terms change too, so recheck both. Reload the page for a live ETH Price, or type one in, because Reset and the presets pin it at $1,500. After the sale, rerun with the actual sale price and gas so the record shows what you really netted. If you then swap the ETH into another coin, track that as a separate trade in the <a href=\"/profit-calculator/\">profit calculator</a>."],
      validation: ["Check the break-even line by hand before relying on it. It equals (Buy Price + total gas in ETH) ÷ (1 − (fee + royalty) ÷ 100). With High Gas: $20 ÷ 1,500 = 0.013333 ETH of gas, and (0.5 + 0.013333) ÷ 0.93 = 0.5520 ETH, about $827.96, matching the line. Then type 0.5520 as Sell Price: Net Profit shows +0.000027 ETH (+$0.04), because the line is rounded up from 0.551971. At 0.5519 it turns to -0.000066 ETH (-$0.10), so treat the line as the price to sell above.", "Last, compare with the marketplace itself. If it shows the amount you will receive before you confirm the listing, that should equal Sell Price minus the Marketplace Fee and Creator Royalty rows: for Starter Flip, 0.5 − 0.005 − 0.025 = 0.47 ETH. A different amount means the venue's fee or royalty differs from your inputs, so correct them and rerun. List only if Net Profit at your price still clears the gain you need, and keep the break-even figure as the lowest price you can cut the listing to later without a loss."]
    },
    ru: { interpret: ["Читайте панель результатов сверху вниз. Валовая прибыль равна цене продажи минус цена покупки. Строки «Комиссия маркетплейса» и «Роялти создателя» считаются как процент только от цены продажи, поэтому растут вместе с суммой сделки, а не с вашим заработком. «Комиссии за газ» показывают две ваши суммы в долларах, переведённые в ETH по полю «Цена ETH». Чистая прибыль равна валовой за вычетом всех трёх статей. Проверьте на сценарии «Базовый флип»: 0,5 − 0,2 = 0,3 ETH, минус 0,005 ETH комиссии, 0,025 ETH роялти и 0,10 ÷ 1500 = 0,000067 ETH газа; остаётся 0,2699 ETH, что калькулятор показывает как +404,90 $.", "Эффективная ставка комиссии делит «Всего комиссий» на валовую прибыль, а не на сумму продажи. В «Базовом флипе» комиссии составляют 0,0301 ETH: около 6% от продажи за 0,5 ETH, но 10,02% от заработка в 0,3 ETH, и именно вторая цифра показывает, какую долю сделки вы отдаёте. Выше 15% появляется оранжевое предупреждение. Ставка выше 100% значит, что комиссии превысили рост цены, и чистая прибыль ушла в минус, хотя вы продали дороже, чем купили: тот же сценарий при продаже за 0,21 ETH даёт 126,67% и -0,0027 ETH. При продаже по цене покупки или ниже ставка показывается как N/A."], scenarios: ["Три быстрых сценария покрывают типичные формы сделки. «Базовый флип» (с 0,2 до 0,5 ETH, комиссия 1%, роялти 5%, по 0,05 $ газа на каждую сторону — столько стоит сделка с NFT в обычный день декабря 2026 года) приносит 0,2699 ETH чистыми. «Низкая комиссия» (с 1 до 2 ETH, пресет Blur с 0,5%, роялти 2,5%, по 0,05 $ на сторону) даёт 0,9399 ETH при эффективной ставке комиссии 6,01%. «Высокий газ» (с 0,5 до 1 ETH, пресет Magic Eden с 2%, роялти 5%, по 10 $ на сторону — примерно столько та же сделка стоила на пиках распродаж в начале декабря 2026 года) даёт 0,4167 ETH и при ставке 16,67% включает предупреждение о 15%. Каждый сценарий также выставляет цену ETH 1500 $, поэтому после него впишите нужный вам курс.", "Поля для срока владения нет, поэтому флип и долгое удержание различаются только тем, что вы вводите. Для удержания укажите цену, по которой рассчитываете выставить NFT позже, а также ожидаемые тогда газ и курс ETH, и воспринимайте результат как сценарий, а не прогноз. Убыток моделируется ценой продажи ниже цены покупки. Для бесплатного минта нужен обходной путь, потому что при цене покупки 0 панель остаётся пустой: введите газ минта, пересчитанный в ETH, как цену покупки, а газ покупки обнулите. Оценить, оправдывает ли набор трейтов вашу цену продажи, поможет <a href=\"/nft-rarity-calculator/\">калькулятор редкости NFT</a>."], checklist: ["Прежде чем доверять результату, подтвердите оба процента. Кнопки маркетплейсов подставляют комиссию, сохранённую в калькуляторе (с пометкой «Заполнено автоматически»), а площадки меняют условия, поэтому посмотрите, какую комиссию продавца ваш маркетплейс показывает сегодня для этой коллекции, и впишите её; выбор при этом переключится на «Пользовательский». То же сделайте с роялти создателя: укажите, сколько коллекция реально берёт на площадке, где вы будете продавать. Эта величина может отличаться от маркетплейса к маркетплейсу и бывает нулевой, а 5% по умолчанию служат лишь отправной точкой.", "Затем проверьте, откуда берутся цифры газа. Газ покупки возьмите из истории кошелька, а не на глаз, а газ продажи оцените с помощью <a href=\"/gas-calculator/\">калькулятора газа</a>. Первое выставление коллекции с вашего кошелька может потребовать отдельной транзакции одобрения, и её газ тоже относится к полю продажи. Наконец, взгляните на цену ETH: при загрузке страницы она подтягивается в реальном времени, но «Сброс» и любой быстрый сценарий заменяют её на 1500 $, а от неё зависят и пересчёт газа, и все долларовые суммы."], mistakes: ["Самая частая ошибка состоит в том, чтобы учесть газ дважды: если введённая цена покупки уже включает газ покупки, а в поле газа покупки по-прежнему стоит сумма, затраты завышены. Вторая ошибка связана с единицами: поля газа ждут доллары, поэтому газ 0,0008 ETH, вписанный как 0,0008, почти исчезает из результата. Третья ошибка в том, чтобы принимать таблицу «Сравнение комиссий площадок» за полную стоимость продажи: её столбец «Стоимость этой сделки» показывает только комиссию маркетплейса от цены продажи, без роялти и газа.", "Ещё одна ошибка: считать долларовую цифру своим результатом в долларах, если курс ETH изменился, пока вы держали NFT. Калькулятор оценивает обе стороны сделки по одной цене ETH, так что +404,90 $ в «Базовом флипе» означает лишь 0,2699 ETH по 1500 $. Чтобы получить результат в долларах, вручную прибавьте цену покупки × (сегодняшний курс ETH − курс ETH в день покупки): если при покупке ETH стоил 2000 $, результат уменьшится на 0,2 × 500 = 100 $, до 304,90 $. К тому же чистая прибыль указана до налогов. Во многих странах продажа может быть налогооблагаемым событием; см. <a href=\"/tax-calculator/\">налоговый калькулятор</a>."], benchmarks: ["При значениях, которые восстанавливает «Сброс» (комиссия 1%, роялти 5%, по 0,05 $ газа на сторону, ETH по 1500 $), точка безубыточности никогда не оказывается меньше чем на 6,38% выше цены покупки, потому что 6% любой продажи уходит на комиссию и роялти: 1 ÷ 0,94 = 1,0638. Фиксированный в долларах газ поднимает её ещё выше для дешёвых NFT, хотя в обычный день едва заметно: с этими значениями строка безубыточности стоит на 6,39% выше покупки за 1 ETH (1,0639 ETH), на 6,42% выше покупки за 0,2 ETH, на 6,52% выше 0,05 ETH и на 6,74% выше 0,02 ETH. Если торговать на пике, по 10 $ на сторону, получится 7,80%, 13,47%, 34,75% и 77,31%. <a href=\"/break-even-calculator/\">Калькулятор безубыточности</a> применяет ту же идею к сделкам с монетами.", "Эффективная ставка комиссии снижается по мере роста цены, потому что проценты берутся со всей продажи, а себе вы оставляете только прирост. При тех же значениях и покупке за 1 ETH ставка составит 66,07% при продаже за 1,1 ETH, 36,03% при 1,2 ETH, 18,01% при 1,5 ETH и 12,01% при 2 ETH. Предупреждение о 15% исчезает только начиная с продажи примерно за 1,67 ETH, то есть при приросте около 67%, так что при таких настройках любой флип поменьше его покажет. Насколько NFT подорожает на самом деле, калькулятор не знает; эти цифры измеряют только нагрузку комиссий."], execution: ["Шаблон для цены выставления: введите цену покупки и газ покупки, задайте комиссию и роялти для своей площадки, оцените газ продажи и запишите строку безубыточности. Если нужен конкретный чистый заработок, поднимайте цену продажи, пока чистая прибыль его не покажет, или посчитайте сразу: (цена покупки + газ в ETH + цель) ÷ (1 − (комиссия + роялти) ÷ 100). Для «Базового флипа» и цели 0,1 ETH это (0,2 + 0,000067 + 0,1) ÷ 0,94 = 0,3192 ETH, и при вводе 0,3192 чистая прибыль показывает 0,1000 ETH. При этой цене появляется предупреждение о 15% (16,12%), потому что при скромной цели доля комиссий растёт.", "Шаблон для выбора площадки: зафиксируйте цены, роялти и газ, по очереди нажимайте кнопки маркетплейсов и записывайте чистую прибыль и строку безубыточности. На ценах «Базового флипа» выходит 0,2699 ETH с пресетом OpenSea (1%), 0,2724 ETH с Blur (0,5%) и 0,2649 ETH с Magic Eden (2%). Таблица «Сравнение комиссий площадок» сразу показывает часть, приходящуюся на комиссию, и включает LooksRare, у которого нет кнопки; чтобы его посчитать, впишите его комиссию вручную, выбор станет «Пользовательский». Если роялти на площадках разное, меняйте и это поле, иначе сравнение подыграет одной из сторон."], hygiene: ["Ведите запись по каждому NFT: дата покупки, цена покупки в ETH, фактически уплаченный газ на каждой стороне и площадка. Кошельки обычно показывают газ в ETH, а калькулятор просит доллары и переводит их обратно по полю «Цена ETH». Для точного результата в ETH умножайте газ в ETH на тот курс, что стоит в этом поле: при 1500 $ газ 0,00003 ETH вводится как 0,045 $ и возвращается как 0,00003 ETH. Если же ввести долларовую стоимость на дату транзакции, результат в ETH будет сдвигаться всякий раз, когда в поле окажется другой курс.", "Перед каждым новым выставлением обновляйте то, что устаревает. Комиссии за кнопками маркетплейсов зашиты в страницу и могут отставать от изменений на площадках, условия роялти тоже меняются, так что перепроверяйте и то и другое. Для актуальной цены ETH перезагрузите страницу или введите курс сами, потому что «Сброс» и сценарии фиксируют её на 1500 $. После продажи пересчитайте с фактическими ценой и газом, чтобы в записи было то, что вы реально заработали. Если затем меняете ETH на другую монету, учитывайте это как отдельную сделку в <a href=\"/profit-calculator/\">калькуляторе прибыли</a>."], validation: ["Перед тем как опираться на строку безубыточности, проверьте её вручную. Она равна (цена покупки + весь газ в ETH) ÷ (1 − (комиссия + роялти) ÷ 100). Для «Высокого газа»: 20 ÷ 1500 = 0,013333 ETH газа и (0,5 + 0,013333) ÷ 0,93 = 0,5520 ETH, около 827,96 $, как и в строке. Затем введите 0,5520 в цену продажи: чистая прибыль покажет +0,000027 ETH (+0,04 $), потому что строка округлена вверх от 0,551971. При 0,5519 результат становится -0,000066 ETH (-0,10 $), так что считайте строку ценой, выше которой нужно продавать.", "Напоследок сверьтесь с самим маркетплейсом. Если перед подтверждением выставления он показывает сумму, которую вы получите, она должна равняться цене продажи за вычетом строк «Комиссия маркетплейса» и «Роялти создателя»: в «Базовом флипе» 0,5 − 0,005 − 0,025 = 0,47 ETH. Другая сумма означает, что комиссия или роялти площадки расходятся с вашими данными, так что исправьте их и пересчитайте. Выставляйте NFT, только если чистая прибыль при вашей цене всё ещё покрывает нужный заработок, а цифру безубыточности запишите как самую низкую цену, до которой можно потом снизить лот без убытка."] }
  },
  'compound-calculator': {
    en: {
      interpret: ["Future Value is the balance at the end of the period, and the ROI beneath it is the total gain on everything you put in over the whole period, not a yearly yield. With the defaults ($1,000 Initial Investment, $100 Monthly Contribution, 12% APR, 5 years, Daily) the tool shows $10,001.65 against $7,000 Total Deposited: $3,001.65 of interest and an ROI of +42.88%. That is far below 12% times 5 years because most of the money arrives as monthly top-ups with little time left to earn. The bar under the cards shows the same split, 70% deposits and 30% interest.", "Simple Interest Would Be is what the same deposits would earn if every reward were paid out instead of restaked. Compound Advantage, repeated in the Compound Bonus card, is the extra earned on rewards that stayed in, so dividing it by Total Interest Earned gives the interest-on-interest share: $631.65 of $3,001.65, about 21%, for the defaults. To check by hand, enter $1,000, $0 monthly, 20%, 2 years, Yearly: the result is $1,440.00, and its $40 Compound Advantage is 20% of the first year's $200. In the Year-by-Year Growth table the Interest column is cumulative, so subtract the row above to get one year's interest."],
      scenarios: ["The three Quick Scenarios match common ways of earning on crypto. Steady Saver ($5,000 plus $100 a month at 8% for 5 years, Monthly) fits a stablecoin savings or lending balance you top up from income: it ends at $14,796.91 from $11,000 deposited, and the <a href=\"/crypto-loan-calculator/#lending-calculator\">lending calculator</a> adds platform fees to that picture. High Yield ($1,000 plus $250 a month at 20% for 3 years, Daily) fits liquidity-pool rewards that a vault restakes every day and ends at $14,050.05 from $10,000. To see what the top-ups alone contribute, rerun a scenario with Monthly Contribution at $0 and compare the two Future Values.", "Crypto yields rarely stay put, and the tool applies one rate to every year, so model a change by chaining two runs. Say you put $2,000 into a farm and re-add the rewards every week: at 50% with Weekly compounding, year 1 ends at $3,289.58. Enter that figure as the new Initial Investment and run 4 years at 12%: $5,313.27. Keeping 50% for all 5 years shows $24,075.73, about 4.5 times as much. For total interest, add the Interest Earned from both runs, since the second run treats the carried-over balance as a deposit."],
      checklist: ["Match the inputs to how the platform actually pays. The rate field is an APR, compounded at the frequency you pick, so an advertised APY goes in with Yearly to avoid compounding it twice. For an APR, set Compound Frequency to how often rewards really return to the earning balance, not how often the dashboard updates: a vault that restakes daily is Daily, a farm you harvest by hand once a month is Monthly. Reading the rate type right matters more than the frequency: Steady Saver ends at $14,811.43 on Daily, $14,796.91 on Monthly and $14,641.11 on Yearly. The <a href=\"/apy-apr-calculator/\">APY/APR calculator</a> converts a quote.", "Next, check what the dollar figures stand for. The tool grows the balance by the rate alone, so for staking rewards paid in the coin you can type coin amounts into Initial Investment (and Monthly Contribution, if used), read every result as coins and multiply by a price you choose; the <a href=\"/staking-calculator/\">staking calculator</a> handles validator commission and a token price for you. Enter the rate net of any commission or vault fee taken from rewards. Note lock-up or unbonding periods, since restaked rewards may not be withdrawable on demand. In many countries rewards can be taxable when received even if restaked; the Interest column's yearly change gives each year's amount."],
      mistakes: ["The costliest mistake is projecting an incentive rate for years. At the 100% preset, $1,000 compounded Daily for 5 years shows $147,401.94, and over 96% of that interest is interest on interest, so the whole figure rests on the rate never falling. Rates that high are usually paid in newly issued reward tokens, and they tend to shrink as more deposits share the same emissions or as the token price drops. Use such a rate for one year at most and chain a lower one after it, or run the same plan at 5% and 12% to bracket the outcome.", "Other errors come from reading the output too literally. The dollar figures assume the asset's price never moves: for a staked coin, the rate grows your coin count, while its dollar value follows the market, which the tool does not model. Monthly Contribution is a fixed dollar top-up added at the end of each month, which suits a stablecoin position; buying a volatile coin each month at changing prices is a job for the <a href=\"/dca-calculator/\">DCA calculator</a>. Clear the default $100 Monthly Contribution before modelling a one-off deposit, and remember that no results appear until Initial Investment, the rate and the period are all above zero."],
      benchmarks: ["How much compounding frequency adds depends almost entirely on the rate. With $1,000, $0 monthly and 1 year, the ROI under Future Value on Daily versus Yearly is +3.05% vs +3.00% at the 3% preset, +8.33% vs +8.00% at 8% and +22.13% vs +20.00% at 20%. At 50% and 100% the Daily figures jump to +64.82% and +171.46%, while Monthly gives +63.21% and +161.30%. At the lower presets, where stablecoin savings and staking on large networks usually sit, frequency is a detail; at the top presets the result swings with how often rewards are really restaked.", "Over short horizons, interest on interest is a small slice of the gain. For a single deposit compounded Monthly, Compound Advantage is about 7% of Total Interest Earned at 5% over 3 years, 18% at 8% over 5 years, 48% at 12% over 10 years and 68% at 20% over 10 years. Monthly top-ups lower the share because new money has less time to earn: Growth Plan shows 39%, against 48% for the same $10,000 without its $500 a month. When most of a projected gain is interest on interest, it rests on a high rate held for years; compare it with tokenized Treasury yields in the <a href=\"/apy-apr-calculator/\">RWA yield calculator</a>."],
      execution: ["Scale into leveraged positions rather than entering full size immediately. Enter at 25%–33% of intended position at first signal, add 25% after confirmation, and add final portion only after the position shows profit. This scaling approach reduces average entry leverage impact and allows you to verify that the trade is working before committing maximum capital, particularly valuable for high-leverage positions where small adverse moves are costly.", "Set maximum leverage limits as hard rules that cannot be overridden by conviction or opportunity. If your rule is 'maximum 5x leverage on any single position,' maintain that limit even when you're confident about a trade's direction. Conviction-based leverage increases are the most common cause of account-destroying events, the times traders are most confident often coincide with peak market speculation rather than high-quality setups."],
      hygiene: ["Monitor effective portfolio leverage daily and reduce when it exceeds your target maximum. If multiple profitable positions have grown, the effective notional exposure relative to account value may have increased significantly beyond your original leverage targets. Periodically reduce position sizes to bring portfolio leverage back to target, treating leverage management as an ongoing portfolio maintenance task rather than a one-time decision.", "Track your leverage history: what average leverage did you use over the past 30/90/180 days? What was your average return and maximum drawdown during each leverage tier? This historical analysis reveals whether higher leverage has actually improved your returns or simply increased volatility without proportional return improvement. Many traders discover that reducing leverage from their habitual level significantly improves risk-adjusted returns."],
      validation: ["Verify leverage calculations by cross-checking the exchange's position notional value against your manual calculation (margin × leverage ratio). If these differ, identify whether the exchange is using a different formula (initial margin vs. maintenance margin) or factoring in unrealized P&L into available margin. Understanding your exchange's exact margin calculation methodology is prerequisite to accurate leverage monitoring.", "Test leverage position sizing by opening a small test position and verifying that the exchange's calculated liquidation price matches your manual calculation. If they differ by more than 1%, investigate the source: funding rates already accrued, different base price used, or maintenance margin requirements differing from initial margin. Accurate liquidation price knowledge is essential for managing leveraged positions safely."]
    },
    ru: { interpret: ["Будущая стоимость показывает баланс в конце срока, а ROI под ней означает общий прирост ко всему, что вы внесли за весь период, а не годовую доходность. При значениях по умолчанию (Стартовые вложения $1 000, Ежемесячный взнос $100, 12% APR, 5 лет, Ежедневно) калькулятор показывает $10 001,65 при $7 000 в строке «Всего вложено»: $3 001,65 процентов и ROI +42,88%. Это намного меньше, чем 12% на 5 лет, потому что большая часть денег поступает ежемесячными взносами, у которых мало времени на доход. Полоса под карточками показывает то же соотношение: 70% вложений и 30% процентов.", "Строка «Простой процент составил бы» показывает, сколько принесли бы те же вложения, если бы каждую награду выводили, а не реинвестировали. «Преимущество сложного процента» (его повторяет карточка «Бонус сложного %») означает дополнительный доход на награды, оставшиеся в работе; разделив его на «Всего заработано процентов», вы получите долю процентов на проценты: при значениях по умолчанию $631,65 из $3 001,65, около 21%. Проверка вручную: $1 000, взнос $0, 20%, 2 года и вариант «Годовой» дают $1 440,00, а преимущество $40 равно 20% от $200 первого года. В таблице «Рост по годам» столбец «Проценты» накопительный: чтобы увидеть доход одного года, вычтите строку выше."], scenarios: ["Три быстрых сценария соответствуют типичным способам заработка на крипте. «Стабильный вкладчик» ($5 000 плюс $100 в месяц под 8% на 5 лет, Ежемесячно) подходит для сбережений или лендинга в стейблкоинах, которые вы пополняете из дохода: итог $14 796,91 при $11 000 вложений, а <a href=\"/crypto-loan-calculator/#lending-calculator\">калькулятор криптокредитования</a> дополнительно учтёт комиссии платформы. «Высокая доходность» ($1 000 плюс $250 в месяц под 20% на 3 года, Ежедневно) подходит для наград пула ликвидности, которые хранилище реинвестирует каждый день: итог $14 050,05 при $10 000 вложений. Чтобы увидеть вклад одних пополнений, пересчитайте сценарий с Ежемесячным взносом $0 и сравните две Будущие стоимости.", "Доходность в крипте редко стоит на месте, а калькулятор применяет одну ставку ко всем годам, поэтому смену ставки моделируйте двумя расчётами подряд. Допустим, вы вложили $2 000 в фарм и каждую неделю добавляете награды обратно: под 50% с еженедельным реинвестом первый год заканчивается на $3 289,58. Введите эту сумму как новые Стартовые вложения и посчитайте 4 года под 12%: $5 313,27. Если держать 50% все 5 лет, калькулятор покажет $24 075,73, примерно в 4,5 раза больше. Общий доход равен сумме строк «Всего заработано процентов» обоих расчётов, потому что второй считает перенесённый баланс вложением."], checklist: ["Сверьте вводные с тем, как платформа на самом деле платит. Поле ставки задаёт APR, который капитализируется с выбранной частотой, поэтому заявленный APY вводите с вариантом «Годовой», чтобы калькулятор не капитализировал его повторно. Для APR выбирайте в «Частоте реинвеста», как часто награды реально возвращаются в работающий баланс, а не как часто обновляется панель: хранилищу с ежедневным автореинвестом соответствует «Ежедневно», фарму, который вы вручную собираете раз в месяц, соответствует «Ежемесячно». Правильно понять тип ставки важнее, чем выбрать частоту: «Стабильный вкладчик» даёт $14 811,43 при «Ежедневно», $14 796,91 при «Ежемесячно» и $14 641,11 при «Годовой». Пересчитать заявленную ставку поможет <a href=\"/apy-apr-calculator/\">калькулятор APY/APR</a>.", "Затем проверьте, что означают долларовые цифры. Калькулятор наращивает баланс только за счёт ставки, поэтому для наград стейкинга, выплачиваемых в той же монете, можно ввести в «Стартовые вложения» (и в Ежемесячный взнос, если он есть) количество монет, читать все результаты в монетах и затем умножить на цену, которую вы закладываете; <a href=\"/staking-calculator/\">калькулятор стейкинга</a> сам учитывает комиссию валидатора и цену токена. Вводите ставку за вычетом комиссии валидатора или хранилища, удерживаемой из наград. Учтите периоды блокировки или анбондинга: реинвестированные награды могут быть недоступны для вывода сразу. Во многих странах награды могут облагаться налогом при получении, даже если их реинвестировали; годовое изменение столбца «Проценты» даёт сумму за каждый год."], mistakes: ["Самая дорогая ошибка состоит в том, чтобы растягивать стимулирующую ставку на годы. На пресете 100% сумма $1 000 с ежедневным реинвестом за 5 лет превращается в $147 401,94, и больше 96% этих процентов составляют проценты на проценты, то есть вся цифра держится на том, что ставка никогда не упадёт. Такие высокие ставки обычно платятся только что выпущенными токенами наград и снижаются, когда ту же эмиссию делят больше вкладчиков или когда падает цена токена. Берите такую ставку максимум на год и дальше подставляйте более низкую вторым расчётом, либо прогоните тот же план под 5% и 12%, чтобы получить диапазон.", "Другие ошибки возникают, когда результат читают слишком буквально. Долларовые цифры предполагают, что цена актива не меняется: в стейкинге ставка увеличивает количество монет, а их долларовая стоимость следует за рынком, чего калькулятор не моделирует. Ежемесячный взнос задаёт фиксированную сумму в долларах, добавляемую в конце каждого месяца; это подходит для позиции в стейблкоинах, а покупку волатильной монеты каждый месяц по меняющейся цене лучше считать в <a href=\"/dca-calculator/\">DCA-калькуляторе</a>. Перед расчётом разового вложения обнулите взнос $100 по умолчанию и помните, что результаты не появятся, пока Стартовые вложения, ставка и срок не станут больше нуля."], benchmarks: ["Сколько добавляет частота реинвеста, почти целиком зависит от ставки. При $1 000, взносе $0 и сроке 1 год ROI под Будущей стоимостью при «Ежедневно» против «Годовой» составляет +3,05% против +3,00% на пресете 3%, +8,33% против +8,00% на 8% и +22,13% против +20,00% на 20%. На 50% и 100% вариант «Ежедневно» даёт уже +64,82% и +171,46%, а «Ежемесячно» даёт +63,21% и +161,30%. На нижних пресетах, где обычно находятся сбережения в стейблкоинах и стейкинг крупных сетей, частота почти ничего не меняет; на верхних результат сильно зависит от того, как часто награды реально реинвестируются.", "На коротких сроках проценты на проценты обычно составляют небольшую часть дохода. Для разового вложения с ежемесячным реинвестом «Преимущество сложного процента» составляет около 7% от «Всего заработано процентов» при 5% за 3 года, 18% при 8% за 5 лет, 48% при 12% за 10 лет и 68% при 20% за 10 лет. Ежемесячные взносы снижают эту долю, ведь у новых денег меньше времени: «План роста» с $500 в месяц показывает 39%, а те же $10 000 без взносов показывают 48%. Если почти весь доход приходится на проценты на проценты, прогноз держится на высокой ставке, сохраняющейся годами; сравните его с доходностью токенизированных казначейских облигаций в <a href=\"/apy-apr-calculator/\">калькуляторе доходности RWA</a>."], execution: ["Масштабируйте вход в позиции с плечом вместо полного входа сразу.", "Устанавливайте лимиты максимального кредитного плеча как жёсткие правила, которые нельзя отменить по убеждению или по случаю."], hygiene: ["Ежедневно отслеживайте эффективное кредитное плечо портфеля и снижайте его при превышении целевого максимума.", "Ведите историю использования кредитного плеча."], validation: ["Проверяйте расчёты плеча, сверяя номинальную стоимость позиции на бирже с собственным расчётом.", "Тестируйте размер позиции с плечом, открывая небольшую тестовую позицию."] }
  },
  'satoshi-converter': {
    en: {
      interpret: [
        "The satoshi converter translates between Bitcoin's primary unit (BTC) and its smallest unit (satoshi, or sat), where 1 BTC equals 100,000,000 satoshis. As Bitcoin's price appreciates, thinking in satoshis becomes increasingly practical for everyday transactions, purchasing $5 of coffee costs 10,000 sats at $50,000 BTC, a more intuitive number than 0.0001 BTC. The sats denomination removes the psychological barrier of Bitcoin appearing 'too expensive' by presenting affordable unit quantities.",
        "Beyond simple unit conversion, satoshi denomination enables meaningful comparison of small Bitcoin amounts across different price levels. An investor accumulating 50,000 sats weekly can track their stacking progress in whole numbers rather than unwieldy decimal fractions. The Lightning Network operates natively in satoshis, making sat-denominated thinking essential for anyone using Bitcoin for payments or micro-transactions."
      ],
      scenarios: [
        "A Lightning Network user needs to pay a 45,000-sat invoice. The converter shows this equals 0.00045 BTC or $22.50 at $50,000/BTC. This immediate dollar conversion helps the user assess whether the Lightning payment is correctly priced relative to the goods or services being purchased.",
        "An investor sets a weekly stacking goal of 100,000 sats ($50 at $50,000/BTC). After 52 weeks, they have accumulated 5,200,000 sats (0.052 BTC). The satoshi framing makes weekly accumulation goals tangible — '100,000 sats' feels achievable and concrete, while '0.001 BTC' feels abstractly small and unmotivating."
      ],
      checklist: [
        "When converting satoshis to fiat, always verify the BTC price source is current, even a few hours of price delay can cause 1-3% conversion inaccuracy during volatile periods.",
        "For Lightning Network payments, confirm the sat amount matches the expected fiat value before sending. Lightning payments are generally irreversible, making pre-send conversion verification essential."
      ],
      mistakes: [
        "Confusing satoshis with other crypto sub-units. A satoshi is specifically 0.00000001 BTC. Other coins have different sub-units (lamports for SOL, gwei for ETH) that represent different decimal places. Mixing these up produces wildly incorrect conversions.",
        "Using outdated BTC prices for sat-to-fiat conversion. In volatile markets, even a 1-hour-old price can produce 2-5% conversion error. Always use a real-time price source for any financial decision based on satoshi values."
      ],
      benchmarks: [
        "Key satoshi reference points: 1 sat = $0.0005 at BTC=$50,000. At $100,000 BTC, 1 sat = $0.001. At $1,000,000 BTC, 1 sat = $0.01, making satoshis equivalent to US cents and practically usable as a micro-payment currency.",
        "Bitcoin Lightning payment benchmarks: typical Lightning transactions range from 100 sats to 1,000,000 sats. Routing fees average 1-10 sats for transactions under 100,000 sats. Converting to fiat shows these fees represent fractions of a cent, orders of magnitude cheaper than traditional payment processors."
      ],
      execution: [
        "Use satoshi denomination as your default when discussing small Bitcoin amounts. Apps like Wallet of Satoshi and Phoenix display balances in sats by default, making Lightning Network usage intuitive without mental decimal gymnastics.",
        "For tracking Bitcoin accumulation goals, set targets in satoshi milestones: 1 million sats (0.01 BTC), 10 million sats (0.1 BTC), 100 million sats (1 BTC). These whole-number milestones provide clearer psychological markers of progress than decimal BTC fractions."
      ],
      hygiene: [
        "Configure your primary Bitcoin wallet to display balances in satoshis. This mental model shift makes accumulation more intuitive and removes the psychological barrier of seeing tiny decimal BTC amounts.",
        "When tracking Bitcoin as a savings vehicle, maintain a satoshi-denominated ledger alongside your fiat-denominated portfolio tracker. The sat balance grows consistently through DCA regardless of price fluctuations, providing motivational continuity during bear markets."
      ],
      validation: [
        "Verify satoshi conversions by cross-checking against at least two independent price sources. In volatile markets, exchange price discrepancies can cause 0.5-1% conversion differences, material for large transactions.",
        "Validate your mental model of satoshi scale by periodically checking what common purchases cost in sats: a cup of coffee, a monthly subscription, a tank of fuel. This real-world anchoring keeps your sat-denominated thinking calibrated."
      ],
    },
    ru: { interpret: ["Конвертер сатоши переводит между основной единицей Bitcoin (BTC) и его наименьшей единицей (сатоши, или sat), где 1 BTC = 100 000 000 сатоши. По мере роста цены Bitcoin мышление в сатоши становится всё более практичным для повседневных транзакций — покупка кофе за $5 стоит 10 000 сатоши при BTC=$50 000, что намного интуитивнее, чем 0,0001 BTC. Номинация в сатоши снимает психологический барьер «слишком дорогого» Bitcoin, представляя доступные количества.", "Помимо простой конвертации единиц, номинация в сатоши позволяет осмысленно сравнивать малые количества Bitcoin на разных ценовых уровнях. Инвестор, накапливающий 50 000 сатоши еженедельно, может отслеживать прогресс в целых числах, а не в неудобных десятичных дробях. Lightning Network работает нативно в сатоши, что делает мышление в сатоши необходимым для всех, кто использует Bitcoin для платежей или микротранзакций."], scenarios: ["Пользователю Lightning Network нужно оплатить счёт на 45 000 сатоши. Конвертер показывает, что это равно 0,00045 BTC или $22,50 при BTC=$50 000. Мгновенная конвертация в доллары помогает оценить, правильно ли установлена цена Lightning-платежа относительно приобретаемых товаров или услуг.", "Инвестор ставит еженедельную цель накопления 100 000 сатоши ($50 при BTC=$50 000). Через 52 недели он накопил 5 200 000 сатоши (0,052 BTC). Формулировка в сатоши делает еженедельные цели осязаемыми — «100 000 сатоши» ощущается достижимым и конкретным, тогда как «0,001 BTC» кажется абстрактно малым и немотивирующим."], checklist: ["При конвертации сатоши в фиат всегда проверяйте актуальность источника цены BTC — даже несколько часов задержки могут вызвать 1-3% неточности конвертации в волатильные периоды.", "Для платежей в Lightning Network подтвердите, что сумма в сатоши соответствует ожидаемой фиатной стоимости перед отправкой. Платежи Lightning обычно необратимы, поэтому проверка конвертации перед отправкой критически важна."], mistakes: ["Путаница сатоши с другими криптовалютными подразделениями. Сатоши — это именно 0,00000001 BTC. У других монет другие подразделения (lamports для SOL, gwei для ETH), которые представляют другие десятичные разряды. Их смешение приводит к совершенно неверным конвертациям.", "Использование устаревших цен BTC для конвертации сатоши в фиат. На волатильных рынках даже цена часовой давности может дать ошибку конвертации 2-5%. Всегда используйте источник цен в реальном времени для любых финансовых решений на основе значений в сатоши."], benchmarks: ["Ключевые ориентиры сатоши: 1 sat = $0,0005 при BTC=$50 000. При BTC=$100 000 1 sat = $0,001. При BTC=$1 000 000 1 sat = $0,01 — что делает сатоши эквивалентными центам доллара и практически пригодными в качестве валюты для микроплатежей.", "Бенчмарки Lightning-платежей: типичные транзакции Lightning варьируются от 100 до 1 000 000 сатоши. Комиссии маршрутизации в среднем составляют 1-10 сатоши для транзакций до 100 000 сатоши. Конвертация в фиат показывает, что эти комиссии составляют доли цента — на порядки дешевле традиционных платёжных процессоров."], execution: ["Используйте номинацию в сатоши по умолчанию при обсуждении малых сумм Bitcoin. Приложения вроде Wallet of Satoshi и Phoenix отображают балансы в сатоши по умолчанию, делая использование Lightning Network интуитивным без ментальной гимнастики с десятичными дробями.", "Для отслеживания целей накопления Bitcoin устанавливайте цели в вехах сатоши: 1 млн сатоши (0,01 BTC), 10 млн сатоши (0,1 BTC), 100 млн сатоши (1 BTC). Эти вехи в целых числах обеспечивают более чёткие психологические маркеры прогресса, чем десятичные дроби BTC."], hygiene: ["Настройте основной Bitcoin-кошелёк на отображение балансов в сатоши. Этот сдвиг ментальной модели делает накопление более интуитивным и снимает психологический барьер при виде крошечных десятичных сумм BTC.", "Отслеживая Bitcoin как средство сбережения, ведите учёт в сатоши наряду с фиатным портфельным трекером. Баланс в сатоши стабильно растёт через DCA независимо от колебаний цены, обеспечивая мотивационную непрерывность на медвежьих рынках."], validation: ["Проверяйте конвертации сатоши, сверяясь как минимум с двумя независимыми источниками цен. На волатильных рынках расхождения цен между биржами могут вызывать 0,5-1% разницы в конвертации — существенно для крупных транзакций.", "Валидируйте свою ментальную модель масштаба сатоши, периодически проверяя, сколько стоят обычные покупки в sats: чашка кофе, ежемесячная подписка, бак топлива. Эта привязка к реальному миру поддерживает калибровку вашего мышления в сатоши."] },
  },
  'gwei-converter': {
    en: {
      interpret: [
        "The gwei converter translates between Ethereum's denomination units: ETH, gwei (10^9 gwei = 1 ETH), and wei (10^18 wei = 1 ETH). Gwei is the standard unit for expressing gas prices on Ethereum, a gas price of 25 gwei means each unit of computational work costs 25 billionths of an ETH. Understanding gwei conversions is essential for estimating transaction costs: a simple transfer using 21,000 gas at 25 gwei costs 525,000 gwei = 0.000525 ETH.",
        "Gas price expressed in gwei provides immediate intuition about network congestion and transaction costs without requiring mental math with tiny ETH decimals. In December 2026, 0.05–0.2 gwei is an ordinary day on Ethereum mainnet, around 1 gwei signals a busy period, and 10+ gwei marks a sharp spike: during the 3–5 December sell-off the base fee briefly reached 101 and 367 gwei. Converting these gwei prices to dollar costs at current ETH prices enables real-time cost-benefit analysis for transaction timing."
      ],
      scenarios: [
        "A DeFi user wants to approve a token contract and execute a swap. Gas price on an ordinary December 2026 day: 0.15 gwei, ETH at $1,500. Approval costs 46,000 gas = 6,900 gwei = 0.0000069 ETH = $0.01. Swap costs 180,000 gas = 27,000 gwei = 0.000027 ETH = $0.04. Total: about $0.05 (during a 100-gwei spike the same pair would cost about $34). Knowing these costs before execution lets the user decide whether the trade size justifies the gas expenditure.",
        "A developer deploys a smart contract consuming 2,500,000 gas units. At 0.15 gwei, an ordinary December 2026 level, deployment cost = 375,000 gwei = 0.000375 ETH = $0.56 at $1,500/ETH. At 100 gwei during a sell-off spike: 0.25 ETH = $375. This roughly 670x cost difference demonstrates why timing deployments during low-gas periods saves hundreds of dollars."
      ],
      checklist: [
        "Before submitting any Ethereum transaction, check the current gas price in gwei and convert to dollar cost. If the dollar cost exceeds 1% of your transaction value, consider waiting for lower gas or using a Layer-2 alternative.",
        "When estimating multi-step DeFi operations, sum the gas costs of all individual transactions (approve, swap, stake, etc.) to understand the total dollar cost of the complete operation."
      ],
      mistakes: [
        "Assuming gas prices are constant. Gas prices on Ethereum swing several-fold within a single day and can jump by hundreds of times during a sell-off. A transfer estimated at 0.15 gwei ($0.005) might actually cost 100 gwei ($3.15) if submitted during such a spike, as on 3 December 2026. Always check current gas before confirming.",
        "Forgetting that different transaction types consume different gas amounts. A simple ETH transfer uses 21,000 gas, but a complex DeFi interaction can use 500,000+. Converting gwei to dollars is meaningless without multiplying by the actual gas consumed."
      ],
      benchmarks: [
        "Gas price benchmarks by era: in 2020, 10-30 gwei was normal. In 2021-2022 DeFi peak, 50-200 gwei was common. Since the EIP-4844 / Dencun upgrade (2024), mainnet base fees have fallen below 1 gwei: in December 2026 an ordinary day sits around 0.05–0.2 gwei, with short spikes to tens or hundreds of gwei during sell-offs. These benchmarks help users identify whether current conditions are cheap, normal, or expensive.",
        "Gas cost benchmarks by transaction type: ETH transfer = 21,000 gas ($0.005 at 0.15 gwei, a typical December 2026 level, and $1,500 ETH; $3.15 at 100 gwei). ERC-20 transfer = 65,000 gas ($0.015; $9.75 at 100 gwei). Uniswap swap = 150,000 gas ($0.03; $22.50 at 100 gwei). Complex DeFi interaction = 400,000 gas ($0.09; $60 at 100 gwei). These benchmarks inform pre-trade cost-benefit analysis."
      ],
      execution: [
        "Set gas price alerts at your acceptable threshold. If you consider 0.5 gwei acceptable, configure alerts to notify you when gas drops below this level so you can batch pending transactions during cheap windows.",
        "For regular DeFi operations, schedule transactions during historically low-gas periods: early morning UTC on weekends typically offers 40-60% lower gas prices than weekday US business hours."
      ],
      hygiene: [
        "Track your monthly gas expenditure in both gwei and USD. If gas costs exceed 2% of your active DeFi portfolio monthly, you may be over-transacting relative to your position sizes.",
        "Maintain a list of pending non-urgent transactions and batch them during weekly low-gas windows. This simple practice can reduce monthly gas costs by 30-50%."
      ],
      validation: [
        "After every transaction, compare the actual gas consumed to your pre-transaction estimate. If estimates consistently differ by more than 20%, recalibrate your gas estimation by using more accurate gas limit predictions from tools like Tenderly or Blocknative.",
        "Validate gwei-to-dollar conversion accuracy by spot-checking 5 recent transactions: multiply gas used by gas price in gwei, convert to ETH, multiply by ETH price at that block. This manual verification catches pricing discrepancies in automated tools."
      ],
    },
    ru: { interpret: ["Конвертер gwei переводит между единицами измерения Ethereum: ETH, gwei (10^9 gwei = 1 ETH) и wei (10^18 wei = 1 ETH). Gwei — стандартная единица для выражения цен на газ в Ethereum: цена газа 25 gwei означает, что каждая единица вычислительной работы стоит 25 миллиардных ETH. Понимание конвертации gwei необходимо для оценки стоимости транзакций: простой перевод, использующий 21 000 газа при 25 gwei, стоит 525 000 gwei = 0,000525 ETH.", "Цена газа в gwei даёт мгновенное представление о загруженности сети и стоимости транзакций без необходимости мысленных вычислений с крошечными десятичными ETH. В декабре 2026 года 0,05–0,2 gwei — обычный день в основной сети Ethereum, около 1 gwei — период повышенной активности, а 10+ gwei — резкий всплеск: во время распродажи 3–5 декабря базовая комиссия ненадолго доходила до 101 и 367 gwei. Перевод этих цен в gwei в долларовые затраты по текущей цене ETH позволяет проводить анализ затрат и выгод в реальном времени для выбора момента транзакции."], scenarios: ["Пользователь DeFi хочет одобрить контракт токена и выполнить обмен. Цена газа в обычный день декабря 2026 года: 0,15 gwei, ETH $1 500. Одобрение стоит 46 000 газа = 6 900 gwei = 0,0000069 ETH = $0,01. Обмен стоит 180 000 газа = 27 000 gwei = 0,000027 ETH = $0,04. Итого: около $0,05 (при всплеске до 100 gwei та же пара стоила бы около $34). Знание этих затрат до исполнения позволяет пользователю решить, оправдывает ли размер сделки расходы на газ.", "Разработчик развёртывает смарт-контракт, потребляющий 2 500 000 единиц газа. При 0,15 gwei (обычный уровень декабря 2026 года) и ETH $1 500 стоимость развёртывания = 375 000 gwei = 0,000375 ETH = $0,56. При 100 gwei во время всплеска на распродаже: 0,25 ETH = $375. Эта примерно 670-кратная разница в стоимости демонстрирует, почему планирование развёртываний на периоды низкого газа экономит сотни долларов."], checklist: ["Перед отправкой любой транзакции в Ethereum проверьте текущую цену газа в gwei и переведите в долларовую стоимость. Если долларовая стоимость превышает 1% от суммы вашей транзакции, рассмотрите возможность подождать снижения газа или использовать альтернативу на Layer-2.", "При оценке многоэтапных DeFi-операций суммируйте газовые затраты всех отдельных транзакций (одобрение, обмен, стейкинг и т.д.), чтобы понять общую долларовую стоимость полной операции."], mistakes: ["Предполагать, что цены на газ постоянны. Цены на газ в Ethereum меняются в разы в течение одного дня и могут подскочить в сотни раз во время распродажи на рынке. Транзакция, оценённая в 0,15 gwei ($0,02), может фактически стоить 100 gwei ($15), если отправлена во время такого всплеска, как 3 декабря 2026 года. Всегда проверяйте текущий газ перед подтверждением.", "Забывать, что разные типы транзакций потребляют разное количество газа. Простой перевод ETH использует 21 000 газа, но сложное DeFi-взаимодействие может использовать 500 000+. Конвертация gwei в доллары бессмысленна без умножения на фактически потреблённый газ."], benchmarks: ["Бенчмарки цен на газ по эпохам: в 2020 году 10-30 gwei было нормой. На пике DeFi 2021-2022 годов 50-200 gwei было обычным явлением. После EIP-4844 и внедрения L2 базовые комиссии опустились ниже 1 gwei: в декабре 2026 года обычный день — около 0,05–0,2 gwei, с короткими всплесками до десятков и сотен gwei во время распродаж. Эти бенчмарки помогают пользователям определить, являются ли текущие условия дешёвыми, нормальными или дорогими.", "Бенчмарки стоимости газа по типам транзакций: перевод ETH = 21 000 газа ($0,005 при 0,15 gwei — типичном уровне декабря 2026 года — и ETH $1 500; $3,15 при 100 gwei). Перевод ERC-20 = 65 000 газа ($0,015; $9,75 при 100 gwei). Обмен на Uniswap = 150 000 газа ($0,03; $22,50 при 100 gwei). Сложное DeFi-взаимодействие = 400 000 газа ($0,09; $60 при 100 gwei). Эти бенчмарки информируют предторговый анализ затрат и выгод."], execution: ["Установите оповещения о цене газа на приемлемом для вас пороге. Если вы считаете 0,5 gwei приемлемым, настройте оповещения, которые уведомят вас, когда газ упадёт ниже этого уровня, чтобы вы могли группировать ожидающие транзакции в периоды дешёвого газа.", "Для регулярных DeFi-операций планируйте транзакции на исторически низкие периоды газа: ранние утренние часы UTC в выходные обычно предлагают цены на газ на 40-60% ниже, чем в рабочие часы США в будни."], hygiene: ["Отслеживайте ежемесячные расходы на газ как в gwei, так и в USD. Если затраты на газ превышают 2% вашего активного DeFi-портфеля ежемесячно, возможно, вы совершаете слишком много транзакций относительно размера ваших позиций.", "Ведите список ожидающих несрочных транзакций и группируйте их во время еженедельных окон низкого газа. Эта простая практика может снизить ежемесячные затраты на газ на 30-50%."], validation: ["После каждой транзакции сравнивайте фактически потреблённый газ с вашей предварительной оценкой. Если оценки последовательно отличаются более чем на 20%, перекалибруйте оценку газа, используя более точные прогнозы лимита газа с помощью таких инструментов, как Tenderly или Blocknative.", "Проверяйте точность конвертации gwei в доллары, вручную проверяя 5 последних транзакций: умножьте использованный газ на цену газа в gwei, переведите в ETH и умножьте на цену ETH в этом блоке. Эта ручная проверка выявляет ценовые расхождения в автоматизированных инструментах."] },
  },
  'crypto-loan-calculator': {
    en: {
      interpret: [
        "Crypto loan calculations model the complete cost structure of borrowing against crypto collateral, including interest rates, collateral requirements (loan-to-value ratio), liquidation thresholds, and the opportunity cost of locked collateral. A typical CeFi crypto loan at 8% APR with 50% LTV on $100,000 BTC collateral produces $50,000 in borrowable funds at $4,000 annual interest cost, while the locked BTC cannot be staked or used in DeFi for additional yield.",
        "The critical risk metric in crypto-backed lending is the distance to liquidation, the percentage price decline in your collateral that triggers forced selling. With a 50% LTV loan and 80% liquidation threshold, your collateral can decline 37.5% before liquidation. In crypto markets where 30-50% corrections are common, this margin is dangerously thin. Always model your liquidation price and set alerts at 20% and 10% above that threshold."
      ],
      scenarios: [
        "An investor has 10 BTC worth $500,000 and needs $200,000 for a real estate down payment. A crypto loan at 8% APR with 50% LTV requires posting 8 BTC as collateral ($400,000 at current prices) to borrow $200,000. Annual interest: $16,000. Liquidation occurs if BTC drops below $30,000 (40% decline). The investor must decide if keeping BTC exposure justifies $16,000 annual cost versus simply selling 4 BTC.",
        "A DeFi borrower uses Aave to borrow $50,000 USDC against $100,000 in ETH at 3.5% variable APR. Liquidation threshold: 82.5% LTV. ETH can fall about 39% before liquidation ($50,000 ÷ ($100,000 × 0.825) = 0.61 of today's price). With ETH's historical 30-day volatility of 25%, a fall that large inside a single month has roughly a 2–5% chance, so the position is fairly safe month to month, but over a year of holding the odds of touching liquidation at some point become material — keep a buffer or add collateral on big drawdowns."
      ],
      checklist: [
        "Before taking a crypto loan, calculate: (1) the full interest cost over the expected loan duration, (2) the liquidation price of your collateral, (3) the historical probability of a decline reaching that liquidation price, and (4) whether selling a portion of collateral would be more cost-effective than paying loan interest.",
        "Monitor your loan health factor daily during volatile markets. Set alerts at 20% above your liquidation threshold to provide adequate response time for adding collateral or partial repayment."
      ],
      mistakes: [
        "Underestimating the probability of liquidation. Crypto markets frequently experience 30-50% corrections. If your liquidation price is 35% below current price, historical data shows this distance is breached in the majority of 12-month periods. Factor in realistic drawdown probabilities.",
        "Taking out crypto loans to buy more crypto (recursive leverage). This amplifies both gains and losses and creates cascading liquidation risk. If the collateral asset declines, your loan becomes undercollateralized while the purchased asset also declines, a double loss that can wipe out the position entirely."
      ],
      benchmarks: [
        "CeFi lending rate benchmarks: major platforms offer 6-12% APR for crypto-backed USD loans. DeFi variable rates fluctuate more widely: 2-5% during low demand, 15-30% during high demand. Comparing current rates against these benchmarks reveals whether current borrowing conditions are favorable or expensive.",
        "Liquidation frequency benchmarks: during the May 2022 crash, over $1 billion in crypto loans were liquidated in a single week. Analysis shows that loans with LTV above 65% at the time of the crash had liquidation rates exceeding 40%. Maintaining LTV below 50% historically reduces liquidation probability to under 10% even during major corrections."
      ],
      execution: [
        "Implement a ladder collateral strategy: if you need to borrow $50,000, split it across two or three protocols with different liquidation mechanisms. This diversification prevents a single protocol's oracle failure or smart contract bug from liquidating your entire collateral position.",
        "Set up automated health-factor monitoring that sends alerts at 50% above liquidation threshold, 30% above, and 15% above. At the 15% alert, have a pre-planned action: either add collateral or initiate partial repayment. Panicked last-minute responses during market crashes are less effective than pre-planned responses."
      ],
      hygiene: [
        "Review all active loan positions weekly: check current LTV, distance to liquidation in both percentage and dollar terms, and accumulated interest charges. Update your liquidation price alerts after any collateral price movement exceeding 10%.",
        "Maintain a loan cost ledger tracking total interest paid per loan over its lifetime. Comparing total interest cost against the benefit of maintaining the loan (avoiding capital gains tax, maintaining crypto exposure) ensures the borrowing remains economically rational."
      ],
      validation: [
        "Verify liquidation price calculations by cross-referencing with the lending protocol's own liquidation estimator. If your calculated liquidation price differs from the protocol's by more than 1%, investigate the discrepancy before relying on either figure for risk management.",
        "Stress-test your loan parameters against the last three major market crashes (March 2020, May 2021, November 2022). Would your current position have survived each event? If not, reduce LTV until your loan survives all three scenarios with margin to spare."
      ],
    },
    ru: { interpret: ["Расчёты крипто-кредитов моделируют полную структуру затрат на заимствование под криптовалютное обеспечение — включая процентные ставки, требования к залогу (коэффициент кредита к стоимости или LTV), пороги ликвидации и альтернативные издержки заблокированного залога. Типичный CeFi крипто-кредит под 8% годовых с 50% LTV на обеспечение в $100 000 BTC даёт $50 000 заёмных средств при годовой стоимости процентов $4 000, в то время как заблокированные BTC не могут использоваться для стейкинга или в DeFi для дополнительной доходности.", "Критическая метрика риска в кредитовании под криптовалютное обеспечение — расстояние до ликвидации — процент падения цены залога, вызывающий принудительную продажу. При кредите с 50% LTV и порогом ликвидации 80% залог может упасть на 37,5% до ликвидации. На крипторынках, где коррекции 30-50% обычны, эта маржа опасно тонка. Всегда моделируйте цену ликвидации и устанавливайте оповещения на уровне 20% и 10% выше этого порога."], scenarios: ["У инвестора 10 BTC стоимостью $500 000, и ему нужны $200 000 на первоначальный взнос за недвижимость. Крипто-кредит под 8% годовых с 50% LTV требует внести 8 BTC в качестве залога ($400 000 по текущим ценам) для заимствования $200 000. Годовые проценты: $16 000. Ликвидация происходит при падении BTC ниже $30 000 (снижение на 40%). Инвестор должен решить, оправдывает ли сохранение позиции в BTC годовую стоимость $16 000 по сравнению с простой продажей 4 BTC.", "Заёмщик DeFi использует Aave для заимствования $50 000 USDC под залог $100 000 в ETH под 3,5% переменных годовых. Порог ликвидации: 82,5% LTV. До ликвидации ETH может упасть примерно на 39% ($50 000 ÷ ($100 000 × 0,825) = 0,61 от текущей цены). При исторической 30-дневной волатильности ETH 25% вероятность такого падения в пределах одного месяца — порядка 2–5%: от месяца к месяцу позиция достаточно безопасна, но за год удержания шанс в какой-то момент коснуться ликвидации становится существенным — держите запас или доносите залог при сильных просадках."], checklist: ["Перед взятием крипто-кредита рассчитайте: (1) полную стоимость процентов за ожидаемый срок кредита, (2) цену ликвидации вашего залога, (3) историческую вероятность падения до этой цены, и (4) было бы ли продать часть залога более выгодно, чем платить проценты по кредиту.", "Отслеживайте показатель здоровья кредита ежедневно во время волатильных рынков. Установите оповещения на 20% выше порога ликвидации для обеспечения достаточного времени реакции для добавления залога или частичного погашения."], mistakes: ["Недооценка вероятности ликвидации. Крипторынки регулярно переживают коррекции 30-50%. Если ваша цена ликвидации на 35% ниже текущей цены, исторические данные показывают, что это расстояние преодолевается в большинстве 12-месячных периодов. Учитывайте реалистичные вероятности просадок.", "Взятие крипто-кредитов для покупки ещё больше криптовалюты (рекурсивное кредитное плечо). Это усиливает как прибыли, так и убытки и создаёт каскадный риск ликвидации. Если залоговый актив падает, ваш кредит становится недостаточно обеспеченным, а приобретённый актив тоже падает — двойной убыток, способный полностью уничтожить позицию."], benchmarks: ["Бенчмарки ставок CeFi: крупные платформы предлагают 6-12% годовых для кредитов в USD под крипто-обеспечение. Переменные ставки DeFi колеблются шире: 2-5% при низком спросе, 15-30% при высоком. Сравнение текущих ставок с этими бенчмарками показывает, выгодны ли текущие условия заимствования.", "Бенчмарки частоты ликвидаций: во время краха мая 2022 за одну неделю было ликвидировано криптокредитов на сумму более $1 млрд. Анализ показывает, что кредиты с LTV выше 65% на момент краха имели уровень ликвидации свыше 40%. Поддержание LTV ниже 50% исторически снижает вероятность ликвидации до менее 10% даже во время крупных коррекций."], execution: ["Реализуйте стратегию лестничного залога: если вам нужно занять $50 000, распределите между двумя-тремя протоколами с разными механизмами ликвидации. Такая диверсификация предотвращает ситуацию, когда сбой оракула или баг смарт-контракта одного протокола ликвидирует всю вашу залоговую позицию.", "Настройте автоматический мониторинг показателя здоровья с оповещениями на 50% выше порога ликвидации, 30% и 15%. При оповещении на 15% имейте заранее спланированное действие: добавление залога или инициирование частичного погашения. Паническая реакция в последний момент во время рыночных крахов менее эффективна, чем заранее спланированные действия."], hygiene: ["Еженедельно проверяйте все активные кредитные позиции: текущий LTV, расстояние до ликвидации в процентах и долларах, накопленные процентные платежи. Обновляйте оповещения о цене ликвидации после любого движения цены залога свыше 10%.", "Ведите реестр затрат по кредитам, отслеживая общую сумму выплаченных процентов по каждому кредиту за всё время. Сравнение общих процентных расходов с выгодой от сохранения кредита (избежание налога на прирост капитала, сохранение крипто-экспозиции) гарантирует экономическую рациональность заимствования."], validation: ["Проверяйте расчёты цены ликвидации, сверяясь с собственным оценщиком ликвидации кредитного протокола. Если ваша расчётная цена отличается от протокольной более чем на 1%, исследуйте расхождение прежде чем полагаться на любую цифру для управления рисками.", "Проведите стресс-тест параметров вашего кредита против последних трёх крупных рыночных крахов (март 2020, май 2021, ноябрь 2022). Выдержала бы ваша текущая позиция каждое событие? Если нет, снижайте LTV до тех пор, пока ваш кредит не выдержит все три сценария с запасом."] },
  },
  'halving-calculator': {
    en: {
      interpret: [
        "Bitcoin halving calculations model the impact of programmed supply reduction events that occur approximately every four years (every 210,000 blocks). Each halving cuts the block reward in half, from 6.25 BTC to 3.125 BTC in the 2024 halving, reducing the rate of new Bitcoin creation. The calculator shows the next cut, from 3.125 to 1.5625 BTC per block at block 1,050,000; for scale, the 2024 cut took daily issuance from ~900 BTC to ~450 BTC, roughly $27 million less selling pressure per day at $60,000/BTC entering the market from miners.",
        "Historical halving analysis shows a pattern of price appreciation in the 12-18 months following each halving event, though the magnitude has decreased with each cycle. The 2012 halving preceded a 100x price increase, 2016 preceded roughly 30x, and 2020 preceded approximately 8x. This diminishing-returns pattern suggests the 2024 halving may produce more modest returns than previous cycles, a critical consideration for investors using historical halving data to project future returns."
      ],
      scenarios: [
        "Before the 2024 halving, miners earned 6.25 BTC per block (approximately 900 BTC/day). At $60,000/BTC, this equals $54 million in daily mining rewards entering the market as potential sell pressure. Post-halving, daily issuance drops to 450 BTC ($27 million). This $27 million daily reduction in selling pressure is the fundamental supply shock that halving bulls cite as the primary price catalyst.",
        "An investor models post-halving mining economics: miners with electricity costs above $0.08/kWh, check with our <a href=\"/mining-calculator/\">mining profitability calculator</a> — become unprofitable when block rewards halve, forcing them to shut down or sell Bitcoin reserves to fund operations. This miner capitulation period typically lasts 2-4 months post-halving and can create temporary selling pressure before the reduced issuance supply shock takes effect. Timing investments to occur after the miner capitulation phase but before the full supply reduction impact has historically produced the best risk-adjusted entry points."

      ],
      checklist: [
        "Before basing investment decisions on halving cycles, calculate the diminishing percentage impact of each halving on total supply inflation. The 2024 halving reduces annual inflation from 1.7% to 0.85%, meaningful but less dramatic than early halvings that cut much higher inflation rates.",
        "Model both bullish and bearish post-halving scenarios: historical price appreciation is not guaranteed, and each successive halving may produce diminishing returns as the market matures and the supply shock becomes more anticipated."
      ],
      mistakes: [
        "Assuming past halving cycles will repeat exactly. Each Bitcoin cycle operates in a different macroeconomic environment with different participant composition, regulatory landscape, and market maturity. Using exact historical multipliers for price predictions is curve-fitting, not analysis.",
        "Ignoring miner economics in halving analysis. When block rewards halve, miners with high operating costs become unprofitable and may dump existing BTC reserves to fund operations. This selling pressure can temporarily depress prices in the months immediately following the halving."
      ],
      benchmarks: [
        "Post-halving return benchmarks: 12-month returns after the 2012 halving were approximately 8,000%, after 2016 approximately 280%, and after 2020 approximately 560%. The diminishing peak-cycle multiple trend suggests 2024 post-halving peak returns may be 100-300%, still significant but requiring tempered expectations.",
        "Miner capitulation benchmarks: hashrate typically declines 5-15% in the 2-3 months following a halving as unprofitable miners shut down. Hashrate recovery to pre-halving levels historically takes 4-8 months. This recovery timeline provides a rough estimate for when miner selling pressure normalizes post-halving."
      ],
      execution: [
        "Consider a halving-aware <a href=\"/dca-calculator/\">DCA strategy</a>: increase your regular Bitcoin purchase amount by 50% starting 6 months before the expected halving date, maintain the increased rate for 12 months post-halving, then reassess based on market conditions. This approach increases accumulation during the historically favorable pre/post-halving window.",

        "Plan your halving investment around the miner capitulation phase. Monitor network hashrate in the months following the halving, when hashrate begins recovering (typically 2-4 months post-halving), this signals that the weakest miners have exited and sell pressure is diminishing."
      ],
      hygiene: [
        "Track the block count progress toward the next halving using a block explorer. The exact halving date shifts based on actual block production speed. Maintaining awareness of the precise timeline prevents being caught off-guard by an earlier-than-expected halving event.",
        "Document your pre-halving investment thesis and return expectations. Use our <a href=\"/what-if/\">what-if calculator</a> to compare actual post-halving returns against your projections at 6-month and 12-month intervals. This structured approach prevents hindsight bias and builds a personal knowledge base of how your expectations compared to reality."

      ],
      validation: [
        "Verify halving date projections by comparing multiple calculators and adjusting for recent block time variability. The exact halving block is fixed (every 210,000 blocks), but the date depends on actual average block times, which fluctuate with hashrate changes.",
        "Cross-validate halving impact models against actual supply data from blockchain explorers. Confirm that your model's issuance rate matches the actual block reward and production rate, discrepancies indicate modeling errors that will compound in price projection calculations."
      ],
    },
    ru: { interpret: ["Расчёты халвинга Bitcoin моделируют влияние запрограммированных событий сокращения эмиссии, происходящих примерно каждые четыре года (каждые 210 000 блоков). Каждый халвинг уменьшает вознаграждение за блок вдвое — с 6,25 BTC до 3,125 BTC в халвинге 2024 — снижая скорость создания новых Bitcoin. Калькулятор показывает следующее сокращение — с 3,125 до 1,5625 BTC за блок на блоке 1 050 000; для масштаба: сокращение 2024 года снизило дневную эмиссию с ~900 BTC до ~450 BTC, то есть при $60 000/BTC от майнеров на рынок стало поступать примерно на $27 млн меньше ежедневного давления продаж.", "Исторический анализ халвингов показывает паттерн роста цены в 12-18 месяцев после каждого события, хотя амплитуда снижалась с каждым циклом. Халвинг 2012 предшествовал росту в 100x, 2016 — примерно 30x, 2020 — примерно 8x. Этот паттерн убывающей доходности предполагает, что халвинг 2024 может принести более скромные результаты, чем предыдущие циклы."], scenarios: ["До халвинга 2024 майнеры получали 6,25 BTC за блок (примерно 900 BTC/день). При $60 000/BTC это составляло $54 млн дневных наград от майнинга. После халвинга дневная эмиссия падает до 450 BTC ($27 млн). Это сокращение давления продаж на $27 млн в день — фундаментальный шок предложения.", "Инвестор моделирует экономику майнинга после халвинга: майнеры с затратами на электричество выше $0,08/кВтч становятся убыточными, вынуждая их отключаться или продавать резервы Bitcoin. Этот период капитуляции майнеров обычно длится 2-4 месяца после халвинга."], checklist: ["Прежде чем основывать инвестиционные решения на циклах халвинга, рассчитайте уменьшающееся процентное влияние каждого халвинга на общую инфляцию предложения. Халвинг 2024 снижает годовую инфляцию с 1,7% до 0,85% — значимо, но менее драматично, чем ранние халвинги.", "Моделируйте как бычьи, так и медвежьи сценарии после халвинга: исторический рост цены не гарантирован, и каждый последующий халвинг может приносить убывающую доходность по мере созревания рынка."], mistakes: ["Предполагать, что прошлые циклы халвинга повторятся в точности. Каждый цикл Bitcoin работает в другой макроэкономической среде с другим составом участников, регуляторным ландшафтом и зрелостью рынка.", "Игнорирование экономики майнеров при анализе халвинга. Когда вознаграждение за блок уменьшается вдвое, майнеры с высокими операционными затратами становятся убыточными и могут сбрасывать существующие резервы BTC для финансирования операций."], benchmarks: ["Бенчмарки доходности после халвинга: 12-месячная доходность после халвинга 2012 составила примерно 8 000%, после 2016 — примерно 280%, после 2020 — примерно 560%. Тренд убывающего пикового множителя цикла предполагает пиковую доходность после халвинга 2024 в 100-300%.", "Бенчмарки капитуляции майнеров: хешрейт обычно снижается на 5-15% в 2-3 месяца после халвинга. Восстановление хешрейта до уровней до халвинга исторически занимает 4-8 месяцев."], execution: ["Рассмотрите стратегию <a href=\"/ru/kalkulyator-dca/\">DCA с учётом халвинга</a>: увеличьте регулярную сумму покупки Bitcoin на 50% за 6 месяцев до ожидаемой даты халвинга, поддерживайте увеличенную ставку в течение 12 месяцев после халвинга, затем пересмотрите.", "Планируйте инвестиции в халвинг с учётом фазы капитуляции майнеров. Отслеживайте хешрейт сети в месяцы после халвинга — когда хешрейт начинает восстанавливаться, это сигнализирует об уходе слабых майнеров."], hygiene: ["Отслеживайте прогресс счёта блоков к следующему халвингу с помощью обозревателя блоков. Точная дата халвинга сдвигается в зависимости от фактической скорости производства блоков.", "Задокументируйте свой инвестиционный тезис и ожидания доходности до халвинга. Используйте наш <a href=\"/ru/chto-esli/\">what-if калькулятор</a> для сравнения фактической доходности после халвинга с вашими прогнозами через 6 и 12 месяцев."], validation: ["Проверяйте прогнозы даты халвинга, сравнивая несколько калькуляторов и корректируя с учётом недавней изменчивости времени блока. Точный блок халвинга фиксирован (каждые 210 000 блоков), но дата зависит от фактического среднего времени блока.", "Перекрёстно проверяйте модели влияния халвинга с фактическими данными о предложении из обозревателей блокчейна."] },
  },
  'slippage-calculator': {
    en: {
      interpret: [
        "The slippage calculator estimates the difference between your expected execution price and the actual fill price based on trade size, pool liquidity (TVL) and the DEX fee; market volatility is not an input. A slippage estimate of 0.3% on a $10,000 order means you should expect to pay roughly $30 more (buying) or receive $30 less (selling) than the quoted mid-market price. For orders exceeding 1% of a pair's 24-hour volume, slippage can jump to 1–5% or more on low-liquidity tokens. Cross-reference with the <a href=\"/gas-calculator/\">gas fee calculator</a> to see total transaction cost including both slippage and network fees.",
        "Interpret the output as a best-case estimate under current conditions. Real slippage varies with order timing, competing orders, and sudden volatility spikes. If your calculated slippage exceeds 0.5% for a major pair (BTC, ETH) or 2% for a mid-cap altcoin, the order size may be too large for current market depth. Consider splitting into smaller orders or using a TWAP strategy. Our <a href=\"/exchange-fees/\">exchange fee comparator</a> helps you find venues with the deepest liquidity for your specific pair, minimizing slippage impact."
      ],
      scenarios: [
        "A trader wants to buy $50,000 of SOL on a DEX. The pool has $2M in liquidity. At the default 0.3% DEX fee the calculator estimates about 4.75% slippage, roughly $2,370 of price impact. They split into five $10,000 orders executed over 30 minutes, reducing per-order slippage to about 0.99% (around $98 each). Total price-impact cost drops to approximately $490, an 80% reduction, provided arbitrage refills the pool between orders. Another trader selling $5,000 of a micro-cap token with only $200K pool liquidity sees about 4.75% estimated slippage, so they switch to a CEX with deeper order books.",
        "A DeFi yield farmer needs to swap $20,000 USDC to ETH before entering a liquidity pool. With a $50M pool and the 0.05% fee tier entered, the calculator shows about 0.08% slippage, just $16, plus a $10 trading fee (it uses a constant-product model, so concentrated liquidity on Uniswap V3 can make the real impact smaller still). They compare against a CEX where the spread is 0.05% ($10) plus a 0.1% trading fee ($20), making the DEX the cheaper option. They proceed to enter the <a href=\"/impermanent-loss-calculator/\">impermanent loss calculator</a> to evaluate the pool's total cost including IL risk."
      ],
      checklist: [
        "Before calculating: 1) Know your exact order size in USD or token quantity. 2) Check the current liquidity depth of your trading pair, on DEXs this is the total value locked in the pool; on CEXs check the order book depth within 2% of mid-price. 3) Note current volatility, slippage increases significantly during high-volatility periods when order books thin out.",
        "After calculating: if estimated slippage exceeds your threshold (typically 0.5% for large-caps, 1% for mid-caps), consider splitting orders, using limit orders instead of market orders, or timing execution during high-liquidity hours (overlapping US/EU sessions). Set your DEX slippage tolerance 0.1–0.3% above the calculated estimate to avoid failed transactions."
      ],
      mistakes: [
        "The most expensive mistake is ignoring slippage on large orders in thin markets. A $100,000 market buy on a token with $500K daily volume can easily move the price 3–8%, costing $3,000–$8,000 in slippage alone. Many traders focus only on trading fees (0.1–0.3%) while ignoring slippage that can be 10–50x larger. Always calculate slippage before submitting orders that represent more than 0.5% of the pair's daily volume.",
        "Another common error is setting DEX slippage tolerance too tight or too loose. Too tight (0.1%) causes transactions to fail repeatedly, wasting gas fees on each attempt. Too loose (5%+) invites MEV sandwich attacks where bots front-run your trade, artificially inflating slippage. The optimal setting is typically 0.3–1% above your calculated estimate, enough to execute reliably without overpaying."
      ],
      benchmarks: [
        "For major pairs (BTC/USDT, ETH/USDT) on top-5 CEXs, slippage on a $10,000 market order is typically 0.01–0.05%. On DEXs with concentrated liquidity (Uniswap V3), comparable pairs show 0.05–0.15% slippage. Mid-cap tokens ($100M–$1B market cap) exhibit 0.1–0.5% slippage per $10K order. Micro-caps under $10M market cap regularly show 1–5% slippage on orders as small as $1,000.",
        "Time-of-day matters significantly: slippage is lowest during US market hours (14:00–21:00 UTC) when liquidity peaks, and highest during Asian-only hours (00:00–07:00 UTC) for USD-denominated pairs. Weekend slippage can be 2–3x higher than weekday levels for the same order size and pair. These patterns are consistent across both CEXs and DEXs."
      ],
      execution: [
        "Optimal execution workflow: calculate slippage → if above 0.5%, split the order into chunks no larger than 0.2% of daily volume → execute each chunk 5–10 minutes apart → use limit orders placed 0.05% below ask (buying) or above bid (selling) to capture spread instead of paying it. For DEX trades, use our <a href=\"/gas-calculator/\">gas fee calculator</a> to time execution when network fees are lowest, typically during off-peak hours.",
        "For orders above $50,000: use TWAP (Time-Weighted Average Price) execution by splitting into 10+ equal parts over 1–4 hours. This approach reduces market impact and captures the average price rather than a single potentially unfavorable print. Monitor cumulative slippage across all chunks, if it exceeds the initial estimate by more than 50%, pause execution and reassess liquidity conditions."
      ],
      hygiene: [
        "Track your actual slippage on every trade by comparing the executed price to the mid-market price at the time of order submission. Build a log with columns: pair, order size, expected slippage, actual slippage, venue, and time. After 50 trades, compare averages, if actual slippage consistently exceeds calculated estimates by more than 30%, your liquidity assumptions need updating.",
        "Update your slippage estimates whenever market conditions change significantly: after exchange delistings that reduce available venues, during market crashes when liquidity evaporates, or when new AMM pools launch that add liquidity. Stale slippage assumptions from bull market conditions can be dangerously optimistic during bear markets when spreads widen 3–5x."
      ],
      validation: [
        "Validate your slippage estimate by placing a small test order (1% of your intended size) and measuring actual slippage. If the real slippage on the test order is within 20% of the calculator's estimate, scale up with confidence. If it deviates by more than 50%, the liquidity data may be stale, refresh and recalculate before executing the full order.",
        "Cross-validate DEX slippage against the pool's actual reserves. Uniswap V3 pools show exact tick-level liquidity, verify that the concentrated liquidity around the current price matches the depth assumed by your calculation. Thin liquidity just outside the current price range can cause slippage to spike if the price moves even slightly before your transaction confirms."
      ]
    },
    ru: {
      interpret: [
        "Калькулятор проскальзывания оценивает разницу между ожидаемой и фактической ценой исполнения на основе размера сделки, ликвидности пула (TVL) и комиссии DEX; волатильность в расчёт не входит. Проскальзывание 0,3% на ордере $10 000 = ~$30 дополнительных затрат. Ордера свыше 1% от 24-часового объёма могут дать 1–5%. Сочетайте с <a href=\"/gas-calculator/\">калькулятором газа</a> для полной стоимости.",
        "Интерпретируйте результат как оценку при текущих условиях. Если проскальзывание превышает 0,5% для основных пар или 2% для альткоинов — ордер слишком большой. Разделите или используйте TWAP. <a href=\"/ru/sravnenie-komissiy-birzh/\">Сравнитель комиссий бирж</a> поможет найти площадку с максимальной ликвидностью."
      ],
      scenarios: [
        "Покупка $50 000 SOL на DEX с $2M ликвидности. Проскальзывание при комиссии DEX по умолчанию 0,3%: ~4,75% (~$2370 ценового влияния). Разделение на 5 ордеров по $10 000: ~0,99% каждый (~$98 на ордер). Итого: ~$490 — снижение на 80%, если арбитраж успевает восстановить пул между ордерами. Продажа $5 000 микрокапа с $200K ликвидности: ~4,75% — переход на CEX.",
        "DeFi-фермер меняет $20 000 USDC на ETH. На Uniswap V3: 0,08% ($16). CEX: спред 0,05% ($10) + комиссия 0,1% ($20). DEX дешевле. Далее — <a href=\"/ru/kalkulyator-nepostoyannogo-ubytka/\">калькулятор непостоянных потерь</a> для оценки полной стоимости пула."
      ],
      checklist: [
        "До расчёта: 1) Точный размер ордера. 2) Глубина ликвидности — на DEX TVL пула; на CEX стакан в пределах 2% от mid-price. 3) Текущая волатильность — проскальзывание резко растёт при высокой волатильности.",
        "После расчёта: если превышает порог (0,5% для крупных, 1% для средних), разделите ордер, используйте лимитные ордера или выбирайте часы максимальной ликвидности. DEX-толеранс на 0,1–0,3% выше оценки."
      ],
      mistakes: [
        "Самая дорогая ошибка — игнорировать проскальзывание на крупных ордерах. Покупка на $100 000 при дневном объёме $500K может сдвинуть цену на 3–8%. Многие фокусируются на комиссиях (0,1–0,3%), игнорируя проскальзывание в 10–50 раз больше.",
        "Слишком узкий (0,1%) DEX-допуск — транзакции не проходят, газ теряется. Слишком широкий (5%+) — приглашение для MEV-сэндвич-атак. Оптимально: 0,3–1% выше расчёта."
      ],
      benchmarks: [
        "Основные пары на топ-5 CEX: проскальзывание $10 000 = 0,01–0,05%. DEX с концентрированной ликвидностью: 0,05–0,15%. Средние ($100M–$1B): 0,1–0,5% на $10K. Микро < $10M: 1–5% на $1 000.",
        "Время суток важно: минимум в часы США (14:00–21:00 UTC), максимум в азиатские (00:00–07:00 UTC). Выходные: в 2–3 раза больше."
      ],
      execution: [
        "Алгоритм: рассчитайте → если выше 0,5%, разделите на части не более 0,2% дневного объёма → исполняйте с интервалом 5–10 минут → лимитные ордера. Для DEX — <a href=\"/ru/kalkulyator-gas-komissii/\">калькулятор газа</a> для оптимизации времени.",
        "Свыше $50 000: TWAP — 10+ равных частей за 1–4 часа. Следите за накопленным проскальзыванием — если превышает оценку более чем на 50%, пауза и переоценка."
      ],
      hygiene: [
        "Фиксируйте реальное проскальзывание каждой сделки: фактическая цена vs mid-market при отправке. Лог: пара, размер, ожидаемое, фактическое, площадка, время. После 50 сделок — анализ средних.",
        "Обновляйте при изменении условий: делистинги, обвалы (ликвидность испаряется), запуск новых AMM-пулов. Оценки бычьего рынка опасно оптимистичны в медвежьем."
      ],
      validation: [
        "Проверьте тестовым ордером (1% от целевого). Реальное проскальзывание в пределах 20% от оценки — масштабируйте. Отклонение более 50% — данные устарели.",
        "Для DEX проверяйте реальные резервы пула. Uniswap V3 показывает ликвидность по тикам — убедитесь, что концентрация вокруг текущей цены соответствует расчётной глубине."
      ]
    }
  },
  'trade-expectancy-calculator': {
    en: {
      interpret: [
        "Trade expectancy tells you the average dollar amount you expect to gain or lose per trade over a large sample. A positive expectancy of $25 per trade means that across hundreds of trades, you should average $25 profit per trade, but individual trades will still show wins and losses. If expectancy is negative, no amount of position sizing or risk management will make your strategy profitable long-term. Use this alongside the <a href=\"/tp-sl-calculator/#risk-reward-calculator\">risk reward calculator</a> to evaluate whether individual trade setups meet your minimum expectancy threshold.",
        "The formula is: Expectancy = (Win Rate x Average Win) - (Loss Rate x Average Loss). A trader with 45% win rate and 2.5:1 average R:R has expectancy of (0.45 x 2.5) - (0.55 x 1) = 0.575R per trade, meaning for every dollar risked, they expect to net $0.575. Even a low win rate can produce strong expectancy if the R:R compensates. Run your numbers through the <a href=\"/trade-expectancy-calculator/#kelly-calculator\">Kelly criterion calculator</a> to determine the optimal position size that maximizes geometric growth rate for your specific expectancy profile."
      ],
      scenarios: [
        "A crypto day trader reviews 150 trades: 58% win rate, average win $420, average loss $280. Expectancy = (0.58 x $420) - (0.42 x $280) = $243.60 - $117.60 = $126 per trade. At 5 trades per day, expected daily profit is $630 before fees. With $15 average fees per trade, net expectancy drops to $51 per trade ($255/day). This analysis reveals fees consume 60% of gross expectancy, switching to a lower-fee exchange could nearly double net income.",
        "A swing trader has only 35% win rate but targets 4:1 R:R setups. With $200 average risk per trade: average win = $800, average loss = $200. Expectancy = (0.35 x $800) - (0.65 x $200) = $280 - $130 = $150 per trade. Despite losing most trades, the strategy is profitable. They use the <a href=\"/position-size-calculator/\">position size calculator</a> to size each trade at exactly 1.5% account risk, ensuring the edge compounds efficiently while keeping drawdowns manageable."
      ],
      checklist: [
        "Before calculating: 1) Gather data from at least 50 completed trades, fewer produces unreliable statistics due to high variance. 2) Separate wins from losses and calculate the simple average of each group independently. 3) Include all costs: trading fees, funding rates, withdrawal fees, and slippage. Net figures produce the true expectancy that determines real profitability.",
        "After calculating: if expectancy is positive but below $10 per trade, evaluate whether it justifies the time and stress involved, especially for active day trading. Compare expectancy across different market conditions (trending vs ranging) to identify whether your strategy is regime-dependent. A strategy with $200 expectancy in trends but -$50 in ranges needs a trend filter to avoid trading when conditions are unfavorable."
      ],
      mistakes: [
        "The most common mistake is calculating expectancy from too few trades. With 20 trades, random variance can easily show positive expectancy for a losing strategy or negative expectancy for a winning one. Statistical significance requires at minimum 50 trades, with 100+ providing meaningful confidence intervals. A Monte Carlo test with your parameters helps quantify how much your expectancy estimate could vary due to sample size.",
        "Another frequent error is excluding outlier trades. That one trade where you held through a 10x pump and made $15,000 dramatically inflates your average win. If you cannot reliably reproduce that outcome, including it in expectancy calculations produces dangerously optimistic projections. Calculate expectancy both with and without your top 3 wins and bottom 3 losses, if removing outliers flips expectancy negative, your edge may be illusory."
      ],
      benchmarks: [
        "Professional crypto traders typically target expectancy of 0.3R to 0.8R per trade (where R is the amount risked). At 1% risk per trade on a $100,000 account, 0.5R expectancy means $500 expected profit per trade. Over 250 trading days at 2 trades per day, that projects to $250,000 annual return — 250% on capital. These numbers illustrate why even modest expectancy, compounded over many trades, produces substantial returns.",
        "Warning benchmarks: expectancy below 0.1R per trade is marginal, transaction costs, slippage, and execution errors can easily erode it to zero. Expectancy above 2R per trade is unrealistic for sustained performance and usually indicates small sample size, survivorship bias, or curve-fitting to historical data. If your backtest shows 2R+ expectancy, stress-test it with out-of-sample data before trusting the numbers."
      ],
      execution: [
        "Practical workflow: export your last 100 trades from your exchange → categorize each as win or loss → calculate average win and average loss → subtract all fees per trade → divide both net averages by your typical risk per trade to express them in R → enter the win rate and those R values into the expectancy calculator → record the result with the date. Repeat monthly. If expectancy trends downward over 3 consecutive months, pause live trading and review your strategy. Compare results with your <a href=\"/tp-sl-calculator/#risk-reward-calculator\">risk reward targets</a> to identify whether the issue is execution quality or strategy design.",
        "For strategy development: calculate expectancy for each setup type separately (breakout, pullback, mean reversion, etc.). You may discover that breakout trades have 0.8R expectancy while mean reversion trades show -0.2R. By eliminating the negative-expectancy setup and focusing on breakouts, your overall system expectancy improves significantly without changing your win rate or R:R targets."
      ],
      hygiene: [
        "Recalculate expectancy every 30 trades or monthly, whichever comes first. Markets evolve, and a strategy that showed 0.6R expectancy six months ago may have degraded to 0.2R as competitors adapted. Track expectancy on a rolling 100-trade basis to spot decay early. If expectancy drops below 0.15R, investigate whether market conditions changed or whether your execution has drifted from the original rules.",
        "Maintain separate expectancy tracking for each asset class, timeframe, and strategy type. A single combined number masks performance drivers and drags. Your BTC scalping system and your altcoin swing system will have different expectancies, knowing which contributes more to your overall P&L helps allocate time and capital efficiently."
      ],
      validation: [
        "Validate your expectancy calculation by projecting it forward and comparing to actual results. If expectancy says you should make $15,000 over the next 100 trades, track whether actual P&L falls within a reasonable range (typically +/-40% due to variance). If actual results consistently undershoot projections by more than 50%, your expectancy inputs likely include optimistic biases, re-audit your trade log for accuracy.",
        "Cross-validate by computing expectancy from your broker's or exchange's official trade history rather than your manual journal. Discrepancies often reveal forgotten losing trades, inaccurate fill prices, or missing fee calculations that inflate manual expectancy figures. The exchange data is the ground truth, if it shows lower expectancy than your journal, trust the exchange numbers."
      ]
    },
    ru: {
      interpret: [
        "Ожидание сделки показывает среднюю сумму прибыли или убытка на сделку при большой выборке. Положительное ожидание $25 = в среднем $25 прибыли на сделку. Если отрицательное, никакой сайзинг не сделает стратегию прибыльной. Используйте с <a href=\"/ru/kalkulyator-tp-sl/#risk-reward-calculator\">калькулятором риск/доход</a> для оценки сетапов.",
        "Формула: Ожидание = (% побед x Ср. выигрыш) - (% потерь x Ср. проигрыш). Трейдер с 45% побед и 2,5:1 R:R: (0,45 x 2,5) - (0,55 x 1) = 0,575R на сделку. Даже низкий % побед даёт хорошее ожидание при высоком R:R. <a href=\"/ru/kalkulyator-ozhidaniya-sdelki/#kelly-calculator\">Калькулятор Келли</a> определит оптимальный размер позиции."
      ],
      scenarios: [
        "Крипто-дейтрейдер анализирует 150 сделок: 58% побед, средний выигрыш $420, средний проигрыш $280. Ожидание = $243,60 - $117,60 = $126/сделку. 5 сделок/день = $630 брутто. При $15 комиссии: нетто $51 ($255/день). Комиссии съедают 60% — смена биржи может почти удвоить доход.",
        "Свинг-трейдер: 35% побед, 4:1 R:R. Риск $200: выигрыш $800, проигрыш $200. Ожидание = $280 - $130 = $150/сделку. Несмотря на большинство убыточных сделок, стратегия прибыльна. Через <a href=\"/ru/kalkulyator-razmera-pozicii/\">калькулятор размера позиции</a> устанавливает 1,5% риска."
      ],
      checklist: [
        "До расчёта: 1) Данные минимум 50 завершённых сделок. 2) Разделите выигрыши и проигрыши, посчитайте средние каждой группы. 3) Включите все расходы: комиссии, фандинг, вывод, проскальзывание.",
        "После: положительное, но ниже $10/сделку — оцените, оправдывает ли это затраты времени. Сравните в тренде vs флэте. $200 в тренде, -$50 во флэте = нужен фильтр тренда."
      ],
      mistakes: [
        "Самая частая ошибка — расчёт по малому числу сделок. При 20 сделках случайная дисперсия может показать положительное ожидание для убыточной стратегии. Минимум 50, оптимально 100+. Монте-Карло поможет оценить вариацию от размера выборки.",
        "Исключение аномальных сделок. Одна сделка на $15 000 от пампа резко завышает средний выигрыш. Посчитайте с и без 3 лучших и 3 худших — если без выбросов ожидание отрицательное, преимущество может быть иллюзорным."
      ],
      benchmarks: [
        "Профессионалы целят в 0,3R–0,8R на сделку. При 1% риска на $100 000, 0,5R = $500/сделку. 250 дней x 2 сделки = $250 000/год (250%). Скромное ожидание, накопленное за множество сделок, даёт существенную доходность.",
        "Внимание: ниже 0,1R — маржинально, расходы могут обнулить. Выше 2R — нереалистично, обычно малая выборка или подгонка. Бэктест показывает 2R+ — проверьте на данных вне выборки."
      ],
      execution: [
        "Алгоритм: экспортируйте последние 100 сделок → классифицируйте → средние → вычтите комиссии → разделите оба нетто-средних на ваш обычный риск на сделку, чтобы выразить их в R → введите винрейт и эти значения в R в калькулятор → запишите с датой. Ежемесячно. 3 месяца снижения подряд — пауза. Сравните с <a href=\"/tp-sl-calculator/#risk-reward-calculator\">калькулятором риск/доход</a>.",
        "Разработка стратегий: рассчитайте ожидание для каждого типа сетапа отдельно. Пробои 0,8R, а возврат к среднему -0,2R — исключите убыточные сетапы для значительного улучшения."
      ],
      hygiene: [
        "Пересчитывайте каждые 30 сделок или ежемесячно. 0,6R полгода назад мог упасть до 0,2R. Отслеживайте на скользящей базе 100 сделок. Ниже 0,15R — исследуйте причины.",
        "Ведите раздельный учёт по классу актива, таймфрейму и типу стратегии. Общая цифра маскирует движущие факторы и балласт."
      ],
      validation: [
        "Проверьте проекцией вперёд. Ожидание говорит $15 000 за 100 сделок — реальный P&L должен быть в разумных пределах (+/-40%). Если отстаёт на 50%+ — оптимистичные искажения, переаудит журнала.",
        "Сверьте с официальной историей биржи. Расхождения выявляют забытые сделки, неточные цены или пропущенные комиссии. Данные биржи — истина."
      ]
    }
  },

  'sharpe-calculator': {
    en: {
      interpret: [
        "The Sharpe ratio measures risk-adjusted return by dividing excess return (portfolio return minus the risk-free rate) by portfolio standard deviation. A Sharpe ratio above 1.0 is considered good, above 2.0 is excellent, and above 3.0 is exceptional. In crypto markets, where annualized volatility often exceeds 60–80%, even well-managed portfolios may show Sharpe ratios between 0.5 and 1.5. Compare your result against traditional benchmarks: the S&P 500 historically delivers a Sharpe of roughly 0.4–0.9, so a crypto portfolio at 1.2 is genuinely outperforming on a risk-adjusted basis.",
        "A negative Sharpe ratio means your portfolio underperformed the risk-free rate, you took on significant volatility and got paid less than a Treasury bill. This happens frequently during bear markets and is not necessarily a sign of poor strategy; it may simply reflect unfavorable market conditions. Use our <a href=\"/sharpe-calculator/#sortino-calculator\">Sortino calculator</a> alongside the Sharpe to distinguish between harmful downside volatility and benign upside volatility, since the Sharpe penalizes both equally. Pair the result with our <a href=\"/sharpe-calculator/#drawdown-calculator\">drawdown calculator</a> to understand peak-to-trough losses during the measurement period."
      ],
      scenarios: [
        "Portfolio comparison: a trader holds two crypto portfolios, one with 70% BTC/30% ETH (annualized return 45%, volatility 55%) and another with 50% BTC/30% ETH/20% altcoins (return 62%, volatility 85%). The first portfolio has a Sharpe of 0.69 while the second shows 0.66, revealing that the altcoin allocation added return but slightly worsened risk efficiency. This insight helps decide whether the extra complexity and monitoring cost of altcoins is worthwhile.",
        "Strategy evaluation: a swing trader claims 120% annualized returns. Impressive, until you factor in its 95% annualized volatility and a Sharpe of only 1.16. A simpler <a href=\"/dca-calculator/\">DCA strategy</a> into BTC over the same period returned 55% with 50% volatility (Sharpe 0.94). The active strategy is only marginally better risk-adjusted, and after accounting for trading fees and tax friction, the DCA approach may actually win. Always calculate Sharpe before and after fees for honest comparison."
      ],
      checklist: [
        "Before calculating: 1) Use at least 12 months of return data, shorter periods produce unreliable Sharpe estimates due to small sample sizes. 2) Confirm returns are measured at consistent intervals (daily, weekly, or monthly) without gaps. 3) Set the risk-free rate to the current 3-month Treasury yield, approximately 4.5–5.0% annualized in 2026. 4) Use arithmetic returns for periods under one year and geometric (CAGR) for multi-year analysis.",
        "After calculating: verify the result by mental math, if your excess return is 40% and volatility is 60%, Sharpe should be approximately 0.67. If the calculator shows something wildly different, check that return and volatility inputs use the same time period. A common data error is mixing monthly returns with annualized volatility, which inflates the ratio by roughly 3.5x. Cross-reference with our <a href=\"/tp-sl-calculator/#risk-reward-calculator\">risk-reward calculator</a> to contextualize the Sharpe within individual trade setups."
      ],
      mistakes: [
        "The most dangerous mistake is comparing Sharpe ratios computed over different time periods. A 3-month Sharpe during a bull run can easily exceed 3.0, while the same strategy over 2 years might show 0.8. Always compare ratios measured over identical timeframes. Another frequent error is ignoring the annualization factor: if you input monthly returns, multiply the raw Sharpe by the square root of 12 (approximately 3.46) to annualize, failing to do so understates the ratio by nearly 3.5x.",
        "Using Sharpe as the sole decision metric is a critical error. A portfolio with a Sharpe of 1.5 but a maximum drawdown of 70% may be unacceptable for most investors, despite the attractive ratio. The Sharpe ratio assumes returns are normally distributed, but crypto returns exhibit heavy tails and skewness, a portfolio that gains 2% on most days but loses 30% twice a year can show a misleadingly high Sharpe. Supplement with the <a href=\"/sharpe-calculator/#calmar-calculator\">Calmar ratio</a> to capture drawdown risk that Sharpe misses."
      ],
      benchmarks: [
        "In traditional finance, a Sharpe ratio of 0.5 is average, 1.0 is good, and 2.0+ is hedge-fund territory. Crypto portfolios face higher volatility, so benchmark accordingly: a pure BTC buy-and-hold since 2020 has delivered an annualized Sharpe of roughly 0.7–1.1 depending on the measurement window. Diversified crypto portfolios (BTC/ETH/SOL) typically range from 0.5 to 1.3. Algorithmic market-making strategies in crypto can reach Sharpe ratios of 2.0–4.0, but these require significant infrastructure and capital.",
        "Be cautious with reported Sharpe ratios from DeFi protocols or fund managers claiming ratios above 3.0 on spot crypto strategies. These figures often reflect cherry-picked timeframes, survivorship bias, or failure to account for smart contract risk, impermanent loss, and protocol-specific risks. A realistic target for an active crypto trader managing risk properly is a Sharpe between 0.8 and 1.8 over a full market cycle (3–4 years). Values consistently above 2.0 suggest either exceptional skill or unaccounted-for tail risk."
      ],
      execution: [
        "Step-by-step workflow: 1) Export your portfolio's daily or weekly returns from your exchange or tracker. 2) Calculate the average return and standard deviation over your chosen period. 3) Subtract the annualized risk-free rate (currently ~4.8%) divided by the number of periods per year. 4) Divide excess return by standard deviation. 5) Annualize by multiplying by the square root of the number of periods per year (sqrt(365) for daily, sqrt(52) for weekly, sqrt(12) for monthly).",
        "Recalculate your Sharpe ratio monthly using a rolling 12-month window to detect strategy degradation early. Plot the rolling Sharpe on a chart, a declining trend from 1.5 to 0.6 over six months signals that market conditions have shifted or your edge is eroding. When rolling Sharpe drops below 0.5 for two consecutive months, reduce position sizes and reassess. Combine with our <a href=\"/position-size-calculator/\">position size calculator</a> to dynamically adjust allocation based on current risk-adjusted performance."
      ],
      hygiene: [
        "Recalculate the Sharpe ratio at the start of each month and after any major portfolio restructuring. Log each calculation with the date, period covered, inputs (return, volatility, risk-free rate), and result. This historical log lets you track whether your risk-adjusted returns are improving, stable, or deteriorating. Keep a spreadsheet with columns for date, rolling 3-month Sharpe, rolling 12-month Sharpe, and the market benchmark Sharpe for comparison.",
        "Update the risk-free rate input quarterly, the 3-month Treasury yield shifts with Fed policy and materially affects Sharpe calculations. In a high-rate environment (5%+), a crypto portfolio needs proportionally higher returns to show the same Sharpe as it did when rates were near zero. Also verify that your return data source accounts for exchange fees, funding rates, and any yield earned on idle capital, since omitting costs inflates the calculated Sharpe."
      ],
      validation: [
        "Cross-validate your Sharpe ratio by computing it independently in a spreadsheet: take the average of your periodic returns, subtract the periodic risk-free rate, divide by the standard deviation of returns, and annualize. Enter that annualized return and standard deviation with the same risk-free rate, and the calculator output should match to three decimals, because it simply divides the excess return you type by the volatility you type. It does not compute a standard deviation itself, so if the figures disagree, check how you derived the volatility input (the sample standard deviation, with an N-1 denominator, is correct for most portfolios with fewer than 1,000 data points).",
        "Stress-test the Sharpe by recalculating after removing the best and worst 5% of return observations. If the ratio drops dramatically (e.g., from 1.8 to 0.4), your performance is driven by a few extreme days rather than consistent edge. A robust Sharpe should remain within 30% of the original value after trimming outliers. Also verify against a benchmark: if the S&P 500 Sharpe is 0.6 for the same period and your calculator shows 0.6 for a 100% BTC portfolio, this is plausible; if it shows 3.0, something is wrong."
      ]
    },
    ru: {
      interpret: [
        "Коэффициент Шарпа измеряет доходность с поправкой на риск, деля избыточную доходность (доходность портфеля минус безрисковая ставка) на стандартное отклонение. Шарп выше 1,0 — хорошо, выше 2,0 — отлично, выше 3,0 — исключительно. На крипторынках с волатильностью 60–80% даже хорошие портфели показывают 0,5–1,5.",
        "Отрицательный Шарп — портфель показал доходность ниже безрисковой ставки. Используйте <a href=\"/ru/kalkulyator-koefficienta-sharpa/#sortino-calculator\">калькулятор Сортино</a> для различения вредной нисходящей и полезной восходящей волатильности. Дополните <a href=\"/ru/kalkulyator-koefficienta-sharpa/#drawdown-calculator\">калькулятором просадки</a> для понимания потерь от пика до дна."
      ],
      scenarios: [
        "Сравнение портфелей: 70% BTC/30% ETH (годовая доходность 45%, волатильность 55%, Шарп 0,69) против 50% BTC/30% ETH/20% альткоины (доходность 62%, волатильность 85%, Шарп 0,66). Альткоины добавили доходность, но ухудшили эффективность риска.",
        "Оценка стратегии: свинг-трейдер — 120% годовых, волатильность 95%, Шарп 1,16. DCA в BTC — 55% при 50% волатильности (Шарп 0,94). После комиссий и налогов DCA может победить."
      ],
      checklist: [
        "Перед расчётом: 1) Минимум 12 месяцев. 2) Постоянные интервалы. 3) Безрисковая ставка ~4,5–5,0%. 4) Арифметическая доходность для периодов менее года.",
        "После: проверьте устно — избыточная доходность 40%, волатильность 60% = Шарп ~0,67. Смешивание месячной доходности с годовой волатильностью завышает в ~3,5 раза."
      ],
      mistakes: [
        "Сравнение Шарпов за разные периоды — самая опасная ошибка. 3-месячный на бычьем рынке может превысить 3,0, та же стратегия за 2 года — 0,8. Игнорирование аннуализации — тоже частая ошибка.",
        "Шарп как единственный критерий — грубая ошибка. Шарп 1,5 при просадке 70% может быть неприемлем. Шарп предполагает нормальное распределение, крипто имеет тяжёлые хвосты — дополняйте <a href=\"/ru/kalkulyator-koefficienta-sharpa/#calmar-calculator\">коэффициентом Кальмара</a>."
      ],
      benchmarks: [
        "Шарп 0,5 — средний, 1,0 — хороший, 2,0+ — уровень хедж-фондов. BTC холд с 2020: ~0,7–1,1. Диверсифицированные криптопортфели: 0,5–1,3. Алгоритмический маркет-мейкинг: 2,0–4,0.",
        "Заявленные Шарпы выше 3,0 от DeFi-протоколов — часто подобранные периоды или ошибка выжившего. Реалистичная цель: 0,8–1,8 за полный цикл."
      ],
      execution: [
        "Порядок: 1) Экспорт доходностей. 2) Средняя и стандартное отклонение. 3) Вычесть периодическую безрисковую ставку. 4) Избыточная доходность / отклонение. 5) Аннуализация через корень из числа периодов.",
        "Ежемесячно с 12-месячным скользящим окном. Шарп, падающий с 1,5 до 0,6 за полгода = изменение условий. Ниже 0,5 два месяца подряд = уменьшайте позиции."
      ],
      hygiene: [
        "Пересчитывайте в начале каждого месяца и после реструктуризации. Записывайте дату, период, входные данные и результат для отслеживания динамики.",
        "Обновляйте безрисковую ставку ежеквартально. При 5%+ для того же Шарпа нужна большая доходность. Убедитесь, что данные включают комиссии, фандинг и доходность."
      ],
      validation: [
        "Перекрёстная проверка в таблице — совпадение в пределах 0,01–0,02. Для менее 1 000 точек — выборочное стандартное отклонение (N-1).",
        "Удалите лучшие и худшие 5%. Если Шарп падает с 1,8 до 0,4 — результат зависит от экстремальных дней. Устойчивый Шарп — в пределах 30% от исходного."
      ]
    }
  },

  'var-calculator': {
    en: {
      interpret: [
        "Value at Risk (VaR) estimates the maximum expected loss over a given time horizon at a specified confidence level. A daily VaR of $5,000 at 95% confidence means there is only a 5% chance your portfolio loses more than $5,000 in a single day. For a $100,000 crypto portfolio, a 95% daily VaR of 5% ($5,000) is typical during moderate volatility; during high-stress periods, this can spike to 10–15%. Compare your VaR to the <a href=\"/sharpe-calculator/#drawdown-calculator\">drawdown calculator</a> output to understand how daily losses compound into multi-week drawdowns.",
        "VaR does not tell you the worst-case scenario, it tells you the boundary that losses will stay within 95% (or 99%) of the time. The remaining 5% (or 1%) of outcomes, the tail risk, can be dramatically worse. A $5,000 daily VaR does not mean your worst day is $5,000; it could be $15,000 or more. For crypto portfolios, always supplement VaR with Conditional VaR (CVaR), which estimates the average loss in the tail. Use the <a href=\"/tp-sl-calculator/#risk-reward-calculator\">risk-reward calculator</a> to evaluate whether your expected return justifies the VaR-measured risk."
      ],
      scenarios: [
        "Portfolio risk assessment: a trader holds $80,000 in BTC and $20,000 in ETH. Historical daily volatility is 3.2% for BTC and 4.1% for ETH with 0.75 correlation. The parametric VaR at 95% confidence is approximately $4,800 daily. This means on 19 out of 20 trading days, the portfolio should not lose more than $4,800. If the trader's risk tolerance is $3,000 per day, the portfolio is oversized and needs rebalancing or hedging.",
        "Risk budgeting: a DeFi fund allocates risk capital across three strategies, yield farming, momentum trading, and arbitrage. The fund sets a total daily VaR budget of $25,000 at 99% confidence. Each strategy calculates its standalone VaR: yield farming $8,000, momentum $15,000, arbitrage $5,000. Total standalone VaR of $28,000 exceeds the budget, but diversification benefit (due to imperfect correlation) reduces combined VaR to $22,000, within budget."
      ],
      checklist: [
        "Before calculating VaR: 1) Choose your confidence level — 95% is standard for daily monitoring, 99% for stress testing. 2) Select your time horizon — 1 day for trading, 10 days for regulatory, 30 days for portfolio reviews. 3) Gather at least 250 daily returns (1 year) for historical VaR, or calculate portfolio volatility for parametric VaR. 4) Account for all positions including DeFi protocol exposures.",
        "After calculating: 1) Compare VaR to your maximum acceptable daily loss, if VaR exceeds your tolerance, reduce position sizes. 2) Check VaR as a percentage of portfolio — 2–5% daily VaR is typical for crypto; above 8% suggests dangerous concentration. 3) Supplement with CVaR to understand tail risk. 4) Recalculate weekly during volatile markets, monthly during calm periods."
      ],
      mistakes: [
        "The most critical VaR mistake in crypto is using a normal distribution assumption. Crypto returns have fat tails, extreme moves occur 3–5x more frequently than a normal distribution predicts. A parametric VaR using normal assumptions will understate true risk by 30–50% during tail events. Use historical VaR or Monte Carlo simulation with fat-tailed distributions (Student-t with 4–5 degrees of freedom) for more accurate results.",
        "Another common error is calculating VaR on a single asset when your portfolio has multiple correlated positions. If you hold BTC, ETH, and SOL, all highly correlated, individual VaR calculations will dramatically understate your true portfolio risk. You must use a correlation matrix to compute portfolio VaR. During market crashes, correlations spike toward 1.0, meaning diversification benefits collapse exactly when you need them most."
      ],
      benchmarks: [
        "Daily VaR benchmarks by asset class at 95% confidence: Bitcoin-only portfolio 3–5% ($3,000–$5,000 per $100K), diversified large-cap crypto 2.5–4%, DeFi yield positions 1.5–3% (lower because less directional), leveraged futures portfolio 8–15%. Weekly VaR is approximately daily VaR x sqrt(5), so a 4% daily VaR translates to roughly 9% weekly VaR. Monthly VaR is approximately daily x sqrt(21), around 18%.",
        "VaR ratio benchmarks: compare your portfolio's VaR to its expected return. A return-to-VaR ratio below 0.5 (annualized expected return / annualized VaR) suggests you are taking too much risk for the return generated. Crypto hedge funds typically target return-to-VaR ratios of 1.0–2.0. A BTC buy-and-hold strategy historically shows return-to-VaR around 0.8–1.2 depending on the measurement period."
      ],
      execution: [
        "Daily risk monitoring workflow: each morning, compute portfolio VaR using the previous day's closing prices and updated volatility estimates. Compare to your risk limit. If VaR exceeds your limit by more than 10%, take immediate action: reduce the largest contributing positions, add hedges, or decrease leverage. Log the VaR alongside your P&L in a daily risk report. Use the <a href=\"/position-size-calculator/\">position size calculator</a> to rescale positions that are driving VaR above budget.",
        "Stress testing with VaR: calculate VaR under three scenarios — (1) normal market using recent 30-day volatility, (2) elevated stress using 90th-percentile historical volatility, (3) extreme crisis using March 2020 or May 2021 crash volatility. If your crisis VaR exceeds 25% of portfolio value, you are vulnerable to wipeout-level losses. Set position sizes so that even crisis-VaR stays below 15–20% of equity."
      ],
      hygiene: [
        "Recalculate volatility inputs weekly during normal markets and daily during high-volatility regimes. Crypto volatility can double in 48 hours, using last month's volatility during a crash will dramatically understate current VaR. Consider exponentially weighted moving average (EWMA) volatility with a decay factor of 0.94 to give more weight to recent observations.",
        "Backtest your VaR model quarterly: count the number of days your actual losses exceeded VaR predictions. At 95% confidence, you should see breaches approximately 5% of the time (roughly 12–13 days per year). If breaches occur significantly more often, your model underestimates risk and needs recalibration. If fewer breaches occur, the model may be overly conservative, costing you opportunity."
      ],
      validation: [
        "Validate VaR by comparing parametric, historical, and Monte Carlo methods. All three should produce results within 20% of each other for well-behaved portfolios. If they diverge significantly, investigate why: fat tails favor historical over parametric, while concentrated portfolios may show Monte Carlo as most accurate. Document which method you use and why.",
        "Sanity-check VaR against recent actual losses. If your 95% daily VaR is $5,000, your worst day in the last month should be near or slightly above this level. If your worst recent day was $12,000, more than double your VaR, your model is failing and needs immediate recalibration. VaR is only useful if it accurately reflects the risk you are actually taking."
      ],
    },
    ru: {
      interpret: [
        "VaR оценивает максимальный убыток за горизонт при заданном доверии. Дневной VaR $5 000 при 95% = 5% вероятность потерять больше. Для $100 000 крипто 5% типичен при умеренной волатильности; при стрессе 10–15%.",
        "VaR не показывает наихудшее — границу 95% времени. Оставшиеся 5% могут быть гораздо хуже. Дополняйте CVaR. <a href=\"/ru/kalkulyator-tp-sl/#risk-reward-calculator\">Калькулятор риска-доходности</a> оценит оправданность."
      ],
      scenarios: [
        "Оценка: $80 000 BTC, $20 000 ETH. Волатильность 3,2% и 4,1%, корреляция 0,75. VaR 95% = ~$4 800/день. Толерантность $3 000 = портфель велик.",
        "Бюджет: DeFi-фонд $25 000 VaR 99%. Yield $8 000, моментум $15 000, арбитраж $5 000. Итого $28 000, диверсификация = $22 000."
      ],
      checklist: [
        "До: 1) 95% ежедневно, 99% стресс. 2) 1 день трейдинг, 30 обзор. 3) 250+ доходностей. 4) DeFi включить.",
        "После: 1) Допустимый убыток. 2) % — 2–5% типично, выше 8% опасно. 3) CVaR. 4) Еженедельно при волатильности."
      ],
      mistakes: [
        "Предположение нормального распределения. Тяжёлые хвосты — экстремумы в 3–5 раз чаще. Параметрический VaR занижает на 30–50%. Исторический или Монте-Карло.",
        "VaR одного актива при коррелированных позициях. Корреляционная матрица обязательна."
      ],
      benchmarks: [
        "Дневной 95%: BTC 3–5%, диверсифицированный 2,5–4%, DeFi 1,5–3%, плечевые 8–15%. Недельный = дневной x корень(5). Месячный = дневной x корень(21).",
        "Доходность/VaR <0,5 = чрезмерный риск. Фонды 1,0–2,0. BTC hold 0,8–1,2."
      ],
      execution: [
        "Ежедневно: утром VaR по закрытиям. Превышает >10% = сократить, хедж, плечо.",
        "Стресс: три сценария — нормальный, 90-й перцентиль, кризис (май 2021). Кризисный VaR >25% = уязвимость."
      ],
      hygiene: [
        "Еженедельно/ежедневно при волатильности. Может удвоиться за 48ч. EWMA 0,94.",
        "Квартальный бэктест. При 95% ~5% нарушений (~13 дней/год). Больше = модель занижает."
      ],
      validation: [
        "Параметрический, исторический, Монте-Карло. 20% согласованность. Тяжёлые хвосты = исторический.",
        "VaR vs реальные убытки. VaR $5 000, худший день $12 000 = провал."
      ],
    },
  },

  'crypto-correlation-calculator': {
    en: {
      interpret: [
        "The correlation coefficient ranges from −1 to +1. A value above +0.7 means two assets move closely together, holding both provides minimal diversification benefit. Below −0.3 means the assets tend to move in opposite directions, providing strong hedging value. Between −0.3 and +0.7 is the diversification sweet spot where assets are related enough to both benefit from crypto market growth but different enough to reduce portfolio volatility.",
        "Always check the time period used. A 30-day correlation may differ dramatically from a 365-day one. BTC and ETH show +0.85 correlation over a year but can diverge to +0.4 during altcoin seasons when ETH outperforms. Use a timeframe matching your investment horizon, short-term traders should use 30-day correlation, while long-term holders should rely on 180–365 day readings. Cross-check with our <a href=\"/profit-calculator/\">profit calculator</a> to see how correlated movements affect your portfolio returns."
      ],
      scenarios: [
        "Portfolio construction: you hold 60% BTC and 40% ETH. With a correlation of +0.87, your portfolio has almost zero diversification, it effectively behaves as a single asset. Adding 15% allocation to a low-correlation asset (gold tokenized at +0.15 correlation, or a DeFi index at +0.35) would meaningfully reduce portfolio drawdowns during BTC-led crashes.",
        "Pairs trading: two L1 tokens show +0.92 correlation over 90 days. When one temporarily drops 8% while the other drops only 2%, this 6% divergence from the historical pattern suggests the laggard may revert. Use this signal to go long the underperformer and short the outperformer, targeting convergence. Calculate position sizes with our <a href=\"/position-size-calculator/\">position size calculator</a>."
      ],
      checklist: [
        "Before relying on correlation data: 1) Verify the calculation uses at least 90 days of data, shorter windows produce unstable readings. 2) Check whether the period includes any extraordinary events (exchange collapse, regulatory announcement) that may skew the result. 3) Confirm both assets had consistent trading volume throughout the period, illiquid assets show artificially low correlation.",
        "After calculating: note that correlation is backward-looking and can shift rapidly during market stress. In the March 2020 crash, nearly all crypto assets moved to +0.95 correlation as everything sold off together. Do not assume current diversification benefits will persist during the next crisis."
      ],
      mistakes: [
        "The biggest mistake is assuming low correlation means zero risk. Two assets with +0.2 correlation can still both drop 30% in a market-wide panic, correlation measures the direction and magnitude of co-movement, not the absolute risk of either asset. A portfolio of 10 low-correlation crypto assets is still heavily exposed to systemic crypto risk.",
        "Another common error is using price correlation instead of return correlation. Price correlation between BTC at $70K and ETH at $2.3K is meaningless, always use percentage returns (daily or weekly) as the correlation input. Raw price levels create spurious correlation driven by the upward trend in both assets rather than their actual co-movement patterns."
      ],
      benchmarks: [
        "Typical crypto correlation ranges: BTC↔ETH +0.80–0.90, BTC↔large-cap alts +0.60–0.80, BTC↔small-cap alts +0.30–0.60, BTC↔stablecoins ~0.00, BTC↔gold +0.05–0.25, BTC↔S&P 500 +0.30–0.50. These ranges shift with market regimes, bull markets compress all correlations upward, bear markets show brief divergence before convergence.",
        "For meaningful diversification, target at least 20% of your portfolio in assets with under +0.5 correlation to your core holding. Academic research suggests the diversification benefit plateaus at 8–12 uncorrelated assets, beyond that, additional positions add complexity without meaningfully reducing risk."
      ],
      execution: [
        "Quarterly rebalancing workflow: 1) Calculate pairwise correlations for all portfolio holdings using 180-day returns. 2) Identify any pair above +0.85, consider reducing one position. 3) Look for assets under +0.3 correlation to your largest holding that have positive expected returns. 4) Adjust allocations using our <a href=\"/rebalancing-calculator/\">portfolio rebalancing calculator</a>.",
        "For risk management, set alerts when correlation between your two largest holdings crosses above +0.90 for 30 consecutive days. This signals your portfolio has effectively become a single-asset bet and needs diversification adjustment before the next correction."
      ],
      hygiene: [
        "Recalculate portfolio correlations monthly. Market regime changes (bull→bear, low vol→high vol) shift correlations significantly. A quarterly review is the minimum; monthly is preferred for active portfolios. Archive historical correlations to spot trends, if two assets are becoming more correlated over time, their diversification benefit is degrading.",
        "Use multiple data sources to verify correlation calculations. Different exchanges may report slightly different prices due to liquidity variations. CoinGecko, CoinMarketCap, and exchange-specific APIs may produce correlations that differ by 0.02–0.05. If sources disagree by more than 0.10, investigate the data quality."
      ],
      validation: [
        "Validate correlation results by visual inspection: plot both assets' normalized returns on the same chart. High positive correlation should look like two lines moving in tandem. If the chart shows frequent divergences but the calculator reports +0.85, check for data errors or mismatched time periods.",
        "Back-test your correlation assumptions. If you built a portfolio based on +0.3 correlation between BTC and a DeFi token, check whether that correlation held during the last 3 market drawdowns. Correlation during drawdowns matters far more than correlation during calm markets, stress-test your diversification assumptions."
      ],
    },
    ru: {
      interpret: [
        "Коэффициент корреляции варьируется от −1 до +1. Значение выше +0,7 означает, что два актива движутся вместе — удержание обоих даёт минимальную диверсификацию. Ниже −0,3 — активы движутся в противоположных направлениях, обеспечивая сильное хеджирование.",
        "Всегда проверяйте используемый период. 30-дневная корреляция может радикально отличаться от 365-дневной. BTC и ETH показывают +0,85 за год, но могут расходиться до +0,4 в сезоны альткоинов."
      ],
      scenarios: [
        "Построение портфеля: у вас 60% BTC и 40% ETH. При корреляции +0,87 портфель практически не диверсифицирован. Добавление 15% в актив с низкой корреляцией существенно снизит просадки.",
        "Парный трейдинг: два L1-токена показывают +0,92 корреляцию за 90 дней. Когда один временно падает на 8%, а другой только на 2%, расхождение в 6% сигнализирует о потенциальном возврате."
      ],
      checklist: [
        "Перед использованием данных: 1) Убедитесь, что используется минимум 90 дней данных. 2) Проверьте, включает ли период экстраординарные события. 3) Подтвердите стабильный объём торгов обоих активов.",
        "После расчёта: помните, что корреляция ретроспективна и может резко измениться в период рыночного стресса."
      ],
      mistakes: [
        "Главная ошибка — считать, что низкая корреляция означает нулевой риск. Два актива с +0,2 могут оба упасть на 30% при общей панике.",
        "Другая частая ошибка — использование корреляции цен вместо корреляции доходностей. Всегда используйте ежедневные или еженедельные процентные доходности."
      ],
      benchmarks: [
        "Типичные диапазоны: BTC↔ETH +0,80–0,90, BTC↔крупные альты +0,60–0,80, BTC↔мелкие альты +0,30–0,60, BTC↔стейблкоины ~0,00, BTC↔золото +0,05–0,25.",
        "Для значимой диверсификации направляйте минимум 20% портфеля в активы с корреляцией менее +0,5 к основному холдингу."
      ],
      execution: [
        "Ежеквартальный процесс: 1) Рассчитайте парные корреляции всех активов по 180-дневным доходностям. 2) Определите пары выше +0,85. 3) Найдите активы с корреляцией ниже +0,3 и положительной ожидаемой доходностью.",
        "Для управления рисками настройте оповещения, когда корреляция двух крупнейших позиций превышает +0,90 в течение 30 дней подряд."
      ],
      hygiene: [
        "Пересчитывайте корреляции ежемесячно. Смена рыночного режима существенно сдвигает корреляции. Архивируйте исторические данные для выявления трендов.",
        "Используйте несколько источников данных для проверки. Если источники расходятся более чем на 0,10, исследуйте качество данных."
      ],
      validation: [
        "Проверяйте визуально: постройте нормализованные доходности обоих активов на одном графике. Высокая положительная корреляция выглядит как две линии, движущиеся синхронно.",
        "Протестируйте допущения о корреляции на истории — проверьте, сохранялись ли они в последних 3 просадках рынка."
      ],
    },
  },

  'flash-loan-calculator': {
    en: {
      interpret: [
        "The flash loan calculator estimates the profitability of a flash loan arbitrage by comparing the gross profit from the spread you enter against the loan fee (typically 0.05–0.09% of borrowed amount on Aave, 0.3% on Uniswap) and the gas cost per hop multiplied by the number of hops; it has no field for DEX swap fees or slippage, so subtract those from the spread before entering it. If the net profit after all costs is negative or under $50, the opportunity is not viable, gas price spikes during execution can easily consume thin margins.",
        "The calculator's Min Profitable Spread output tells you the minimum price difference between venues needed for the flash loan to break even at the gas cost per hop you entered (gas is typed in dollars, not fetched live). If the minimum spread is 0.8% but the current arbitrage opportunity is only 0.5%, the trade loses money. This metric is your go/no-go signal. For <a href=\"/gas-calculator/\">gas cost</a> optimization, consider executing during low-gas periods (weekends, early UTC morning) when the minimum spread requirement drops."
      ],
      scenarios: [
        "DEX arbitrage: ETH is $1,500.00 on Uniswap and $1,507.80 on SushiSwap, a 0.52% spread. Flash loan 100 ETH ($150,000) from Aave: loan fee 0.05% ($75) + buy gas (~$0.05) + sell gas (~$0.05) on an ordinary December 2026 day + swap fee 0.3% ($450 on the buy side). Gross profit: 100 × $7.80 = $780. Net profit: $780 - $75 - $0.10 - $450 = $254.90. Viable, but only if execution is atomic and the spread persists through the block.",
        "Liquidation flash loan: a borrower on Aave has $50,000 in collateral with a health factor of 0.98 (undercollateralized). Flash borrow $25,000 USDC, repay the borrower's debt to claim $27,500 in collateral (10% liquidation bonus), swap collateral to USDC, repay flash loan. Gross profit: $2,500. Costs: flash loan fee $12.50 + gas ~$0.10–$0.30 on an ordinary December 2026 day + swap slippage ~$50. Net: ~$2,437 (liquidations are contested, so in practice part of this goes to priority tips). Liquidation flash loans are consistently profitable for monitored positions."
      ],
      checklist: [
        "Before executing a flash loan: 1) Verify the arbitrage opportunity exists in the current block (not a stale quote). 2) Simulate the full transaction using Tenderly or a local fork to confirm profitability. 3) Check mempool for competing bots that may front-run your transaction. 4) Ensure gas price assumptions in the calculator match current network conditions: on an ordinary December 2026 day gas is a few cents, but sell-off spikes push it several hundred times higher (0.15 to 100–367 gwei), which erases thin flash loan profits.",
        "After calculating: if the estimated profit margin is under 20% of total costs, skip the opportunity, execution risk (reverted transactions, gas waste, front-running) makes thin margins unprofitable in practice. Target opportunities where profit exceeds costs by at least 50% to account for execution variability."
      ],
      mistakes: [
        "The biggest mistake for beginners is attempting flash loan arbitrage without understanding atomic execution. A flash loan must borrow, trade, and repay within a single transaction. If any step fails, the entire transaction reverts, you lose gas but not the borrowed funds. However, failed transactions still cost gas: only about $0.05–$0.30 per attempt on an ordinary December 2026 day, but $75–$150 or more in a 100-gwei sell-off spike, so a bot that keeps firing at stale opportunities during spikes can drain hundreds of dollars in wasted gas within hours.",
        "Another critical error is ignoring MEV (Maximum Extractable Value) competition. Professional MEV bots with direct relationships to block builders will outcompete your flash loan transaction by paying higher priority fees. Unless you use private transaction submission (Flashbots Protect, MEV Blocker) or have a custom MEV strategy, most obvious arbitrage opportunities will be captured before your transaction is included. Use our <a href=\"/slippage-calculator/\">MEV calculator</a> to assess competition."
      ],
      benchmarks: [
        "Flash loan fee benchmarks: Aave V3 0.05%, dYdX 0% (but limited assets), Uniswap V3 flash swaps 0.3% (pool fee), Balancer 0% flash loans. For cost minimization, prefer Aave or Balancer for borrowing, and route swaps through the lowest-fee DEX pools available for the specific pair.",
        "Profitability benchmarks: successful flash loan arbitrages in 2025–2026 average $200–$2,000 net profit per trade for non-MEV operators. Professional MEV bots average $50–$500 per opportunity but execute 100x more frequently. The market is highly competitive, solo operators without custom infrastructure typically find 1–5 profitable opportunities per week."
      ],
      execution: [
        "Flash loan execution pipeline: 1) Monitor price feeds across 5+ DEXs for spread opportunities. 2) When spread exceeds calculated minimum, simulate the full transaction. 3) If simulation shows profit >50% above costs, submit via Flashbots Protect (prevents front-running). 4) Monitor transaction inclusion. 5) If reverted, analyze why before retrying, the opportunity may have been captured by a competing bot.",
        "For liquidation monitoring: watch Aave/Compound health factors using The Graph or direct RPC calls. When health factor drops below 1.0, calculate the liquidation bonus minus your execution costs. Submit liquidation transaction immediately, competition for liquidations is measured in milliseconds."
      ],
      hygiene: [
        "Track every flash loan attempt: timestamp, opportunity type, estimated profit, actual profit/loss, gas spent, transaction hash. This log reveals your hit rate (profitable vs failed attempts) and average profit per successful trade. If hit rate drops below 30%, your detection infrastructure is too slow or opportunity identification criteria need tightening.",
        "Keep your flash loan contracts updated with the latest protocol interfaces. Aave V3, Uniswap V4, and other protocols release upgrades that change function signatures and fee structures. An outdated contract will revert on execution, wasting gas on every attempt."
      ],
      validation: [
        "Always simulate flash loan transactions on a mainnet fork before live execution. Tenderly, Hardhat, and Foundry all support fork testing. If the simulation reverts or shows different profit than the calculator estimated, debug the discrepancy before risking gas on a live transaction. Common causes: stale price data, incorrect pool addresses, or insufficient liquidity at the quoted price.",
        "Validate your profitability tracking against on-chain data. Use Etherscan to verify that the value received in your flash loan transactions matches what your internal accounting records. MEV extraction can sometimes result in partial fills or different-than-expected swap rates that your calculator may not have predicted."
      ],
    },
    ru: {
      interpret: [
        "Калькулятор флеш-кредита оценивает прибыльность, сравнивая валовую прибыль от введённого вами спреда с комиссией (0,05–0,09% на Aave) и Стоимостью газа за хоп ($), умноженной на Количество хопов; поля для комиссий DEX и проскальзывания нет, поэтому вычтите их из спреда до ввода. Если чистая прибыль отрицательна или менее $50, возможность нежизнеспособна.",
        "Выход «Минимальный прибыльный спред» показывает минимальную ценовую разницу для выхода в ноль при введённой вами стоимости газа за хоп (газ вводится в долларах, а не подтягивается в реальном времени)."
      ],
      scenarios: [
        "DEX-арбитраж: ETH $1 500 на Uniswap и $1 507,80 на SushiSwap — спред 0,52%. Флеш-кредит 100 ETH: чистая прибыль ~$255. Жизнеспособно только при атомарном исполнении.",
        "Ликвидационный флеш-кредит: заёмщик с фактором здоровья 0,98. Занять, погасить долг, забрать залог с бонусом 10%. Чистая прибыль ~$2 437."
      ],
      checklist: [
        "Перед исполнением: 1) Убедитесь, что возможность существует в текущем блоке. 2) Симулируйте транзакцию. 3) Проверьте мемпул на конкурирующих ботов. 4) Газ должен соответствовать текущим условиям.",
        "После расчёта: если маржа <20% затрат, пропустите возможность."
      ],
      mistakes: [
        "Главная ошибка — попытка арбитража без понимания атомарного исполнения. Неудачные транзакции тратят газ (около $0,05–$0,30 за попытку в обычный день декабря 2026, но $75–$150 во всплеске до 100 gwei), повторные неудачи во время всплесков — сотни долларов.",
        "Другая ошибка — игнорирование MEV-конкуренции. Профессиональные боты опередят вашу транзакцию, заплатив более высокие приоритетные комиссии."
      ],
      benchmarks: [
        "Комиссии: Aave V3 0,05%, dYdX 0%, Uniswap V3 0,3%, Balancer 0%.",
        "Средняя прибыльность: $200–$2 000 нетто за сделку для не-MEV операторов. Рынок крайне конкурентен."
      ],
      execution: [
        "Конвейер: 1) Мониторить спреды на 5+ DEX. 2) Симулировать при превышении минимума. 3) Отправить через Flashbots Protect. 4) Мониторить включение.",
        "Для мониторинга ликвидаций: отслеживать факторы здоровья Aave/Compound."
      ],
      hygiene: [
        "Записывайте каждую попытку: время, тип, прибыль, газ. Процент успеха <30% = инфраструктура слишком медленная.",
        "Обновляйте контракты с последними интерфейсами протоколов."
      ],
      validation: [
        "Всегда симулируйте на форке мейннета перед реальным исполнением.",
        "Сверяйте учёт прибыльности с ончейн-данными."
      ],
    },
  },

  'nft-rarity-calculator': {
    en: {
      interpret: [
        "The rarity calculator scores each NFT trait against the collection's total supply (1 ÷ the trait's frequency, summed into a Rarity Score) and turns that into a Rarity Tier and an Estimated Rank, which is a rough band of the collection size rather than the item's exact position. A rank in the top 1% (e.g., #50 out of 5,000) typically commands a 3–10x price premium over floor. A rank in the top 10% commands 1.5–3x floor. Below top 20%, the rarity premium is minimal, most buyers at that level pay near floor price regardless of specific traits.",
        "Understand the difference between statistical rarity and market-valued rarity. A trait that appears in only 0.5% of the collection is statistically rare, but if the market does not find that trait aesthetically desirable, the price premium may be zero. The most valuable NFTs combine statistical rarity with community-preferred traits (specific art styles, culturally significant attributes). Cross-reference rarity scores with actual sales data, not just trait percentages."
      ],
      scenarios: [
        "Buying below rarity value: you find a Bored Ape with rarity rank #120 (top 1.2%) listed at 2x floor. Historical data shows top-1% apes sell for 5–8x floor. This represents a potential 2.5–4x return if you can find a buyer who values the rarity. Use our <a href=\"/profit-calculator/\">profit calculator</a> to estimate net profit after marketplace fees (2.5% OpenSea) and creator royalties (5–10%).",
        "Evaluating a collection launch: a new 10,000 PFP collection reveals metadata. You check rarity distribution: 50 items have 3+ rare traits (top 0.5%), 500 items have 2 rare traits (top 5%), the remaining 9,450 are common. If you can identify and mint a top-0.5% piece during the public mint at 0.08 ETH, the immediate secondary market value could be 0.5–2 ETH based on comparable collections. The rarity calculator helps identify which trait combinations to target."
      ],
      checklist: [
        "Before using rarity data for pricing: 1) Verify the rarity calculation includes ALL traits, not a cherry-picked subset. 2) Confirm the trait distribution comes from verified on-chain metadata, not a fake reveal. 3) Check whether the collection uses dynamic metadata that can change trait rarity after mint. 4) Compare the rarity tool's ranking against at least one alternative (Rarity.tools, HowRare.is, trait.xyz).",
        "After calculating rarity: correlate with actual sale prices, not just listings. A #50 ranked NFT listed at 10x floor means nothing if no sales above 3x floor have occurred in 30 days. Use marketplace analytics (OpenSea Pro, Blur analytics) to verify that rarity premiums are actually being paid, not just asked for."
      ],
      mistakes: [
        "The biggest mistake is overpaying for rarity in a declining collection. A top-1% NFT in a collection with zero trading volume is worthless regardless of its rarity score. Rarity only has value in collections with active markets and collectors who care about traits. Before buying for rarity, verify: daily trading volume exceeds 5 ETH, unique holders exceed 40% of supply, and at least 3 rare NFTs have sold above floor in the past 30 days.",
        "Another common error is using a single rarity metric without understanding the methodology. Different rarity calculators use different formulas (information entropy, trait frequency, weighted scores) and can rank the same NFT differently. Always check 2–3 rarity tools and look for consensus. If rank #50 on one tool but #500 on another, the rarity is debatable and you should not pay a premium based on the optimistic ranking alone."
      ],
      benchmarks: [
        "Rarity premium benchmarks for active collections (>10 ETH daily volume): top 0.1% (rank 1–10): 10–50x floor. Top 1% (rank 1–100 in 10K collection): 3–10x floor. Top 5%: 1.5–3x floor. Top 10%: 1.2–2x floor. Top 25%: 1.0–1.3x floor. Below top 25%: floor price. These multipliers apply to established collections; newer collections may have more volatile rarity premiums.",
        "Marketplace fee benchmarks: OpenSea 2.5%, Blur 0.5%, LooksRare 2%, Magic Eden 2%. Creator royalties: 5–10% for most collections, some set at 0%. Total friction on an NFT flip: 7.5–12.5%, meaning you need at least a 15% price increase to break even after round-trip fees. Factor these into any rarity-based purchase decision."
      ],
      execution: [
        "Rarity-based buying workflow: 1) Calculate rarity for all items in the collection. 2) Identify items ranked top-5% that are listed below the historical rarity premium. 3) Verify the listing is genuine (check seller history, not a wash trade). 4) Calculate break-even price including marketplace fees and royalties. 5) Purchase if margin of safety exceeds 30%. 6) List at rarity-appropriate price with 10% flexibility for negotiation.",
        "For collection launches: use pre-reveal trait probability analysis (if available) to estimate which mints are likely to be rare. Some minters use <a href=\"/gas-calculator/\">gas-optimized</a> batch minting to acquire multiple NFTs and keep the rarest. Post-reveal, immediately check rarity and list common mints near floor while holding rare ones for the premium to develop."
      ],
      hygiene: [
        "Update rarity data whenever new collection metadata is revealed or traits are added. Some collections release traits in phases, the rarity ranking after phase 1 may be completely different after phase 3 when new traits are introduced. Always use the most current metadata for rarity calculations.",
        "Monitor collection health metrics alongside rarity: floor price trend (declining floor erodes all rarity premiums), unique holder percentage (below 30% = concentrated ownership = manipulation risk), and royalty enforcement (collections with unenforced royalties may lose creator support and community engagement)."
      ],
      validation: [
        "Validate rarity calculations by spot-checking 5 random NFTs against the actual on-chain metadata. Verify that the trait counts you typed into the calculator match that metadata, since the calculator fetches nothing and works only from the counts you enter. Discrepancies usually mean your counts came from outdated metadata or from a different collection contract.",
        "Back-test rarity-based pricing against historical sales. If you expect a top-1% NFT to sell for 5x floor (the calculator itself outputs rarity only, no price), verify that at least 3 comparable-rank NFTs actually sold at 4–6x floor in the last 90 days. If no sales near the predicted price exist, the rarity premium is theoretical, not realized."
      ],
    },
    ru: { interpret: ["Калькулятор оценивает каждый трейт NFT относительно общего предложения коллекции. Топ-1% обычно имеет премию 3–10x над floor.", "Поймите разницу между статистической и рыночной редкостью."], scenarios: ["Покупка ниже стоимости редкости: NFT ранг #120 (топ-1,2%) по 2x floor. Исторически топ-1% продаётся за 5–8x floor.", "Оценка запуска: коллекция 10 000. 50 предметов с 3+ редкими трейтами. Минт топ-0,5% может стоить 0,5–2 ETH."], checklist: ["Перед использованием: 1) Убедитесь, что расчёт включает ВСЕ трейты. 2) Подтвердите верифицированные ончейн-метаданные.", "После: сопоставьте с реальными ценами продаж."], mistakes: ["Главная ошибка — переплата за редкость в падающей коллекции.", "Другая — использование одной метрики без понимания методологии."], benchmarks: ["Премии: топ-0,1%: 10–50x floor. Топ-1%: 3–10x. Топ-5%: 1,5–3x.", "Комиссии: OpenSea 2,5%, Blur 0,5%. Роялти: 5–10%."], execution: ["Процесс: 1) Рассчитать редкость. 2) Найти топ-5% ниже исторической премии. 3) Проверить листинг. 4) Рассчитать безубыточность.", "Для запусков: анализ вероятности трейтов до ревила."], hygiene: ["Обновляйте данные при раскрытии новых метаданных.", "Мониторьте здоровье коллекции: тренд floor, уникальные держатели, роялти."], validation: ["Проверьте 5 случайных NFT по ончейн-метаданным.", "Бэктест: убедитесь, что NFT аналогичных рангов реально продавались по прогнозной цене."] },
  },

  'leverage-calculator': {
    en: {
      interpret: [
        "The leverage calculator output shows your position value, the initial margin (collateral) it requires, and the liquidation distance, in percent, for a given leverage multiplier. At 10x leverage on a $1,000 margin deposit, you control a $10,000 position, meaning a 1% price move generates a 10% return (or loss) on your margin. If Liquidation Distance shows 10% on a long entered at $1,000 per coin, a fall to about $900 wipes out your entire deposit.",
        "Focus on Liquidation Distance above all else, it is the single most critical number for risk management. Turn it into a price yourself (entry × (1 − distance) for a long, entry × (1 + distance) for a short) and compare that level to recent support/resistance levels and the asset's average daily volatility. If BTC's 30-day average daily range is 3.5% and your liquidation distance is only 5%, you are one above-average volatile day away from liquidation. Use our <a href=\"/liquidation-calculator/\">liquidation calculator</a> for more detailed liquidation scenarios across different exchanges."
      ],
      scenarios: [
        "Conservative BTC long: you deposit $5,000 margin with 3x leverage, creating a $15,000 position at $50,000/BTC (0.3 BTC). Liquidation occurs at approximately $33,333, a 33% drop. Given BTC's max drawdown in bull markets is typically 20–30%, 3x leverage provides reasonable buffer. Your potential gain on a 20% BTC rally is $3,000 (60% on margin) versus $1,000 (20%) without leverage.",
        "High-risk altcoin trade: you use 20x leverage on $500 margin for a $10,000 SOL position at $61. Liquidation price is approximately $58, just 5% below entry. SOL regularly moves 5–8% daily, meaning liquidation within hours is likely during volatile sessions. This scenario demonstrates why leverage above 10x on altcoins is essentially gambling. Run this through our <a href=\"/position-size-calculator/\">position size calculator</a> to find the appropriate leverage for your risk tolerance."
      ],
      checklist: [
        "Before using leverage: 1) Calculate the liquidation price and compare it to the asset's 30-day low, if liquidation is closer than the recent low, reduce leverage. 2) Determine your maximum acceptable loss in dollar terms and set a stop-loss well above the liquidation price. 3) Verify the exchange's margin maintenance requirement (typically 0.5–5%) and funding rate for perpetual futures.",
        "After opening a leveraged position: set a stop-loss order immediately, never rely on manually closing during a crash. Monitor funding rates every 8 hours; if you are paying over 0.1% per period (0.3%/day), the cost erodes your margin over time. Calculate your break-even including funding costs using our <a href=\"/funding-rate-calculator/\">funding rate calculator</a>."
      ],
      mistakes: [
        "The most dangerous mistake is using maximum available leverage because it is offered. Most exchanges allow 50–125x leverage, but even professional traders rarely exceed 5–10x. At 100x, a 1% adverse move liquidates you completely. There is no stop-loss that can save you at 100x leverage during a flash crash, the position is liquidated before the stop can execute. Limit leverage to 3–5x for swing trades and 10x maximum for scalps.",
        "Another critical error is ignoring the cumulative cost of funding rates on perpetual futures. At 0.05% per 8 hours (moderate bullish market), holding a 10x leveraged long costs 0.15%/day on the full position, that is 1.5% of your margin daily, or 45% per month. Many traders are slowly liquidated by funding costs rather than price movement. Always factor funding into your holding period calculation."
      ],
      benchmarks: [
        "Professional crypto trading firms typically use 2–5x leverage for directional trades and up to 10x for hedged positions. Retail traders using above 20x have a liquidation rate exceeding 80% within 30 days according to exchange data. Target a liquidation distance of at least 2x the asset's average daily volatility: for BTC (3.5% avg daily range), minimum 7% liquidation buffer means maximum ~14x leverage.",
        "Funding rate benchmarks: neutral market 0.01% per 8 hours, bullish 0.03–0.10%, extremely bullish 0.1–0.3%, bearish −0.01% to −0.05%. At 10x leverage, a 0.05% funding rate costs 0.5% of your margin every 8 hours. Break-even daily price move needed to overcome funding: funding_rate × leverage × 3 periods = 0.05% × 10 × 3 = 1.5%/day."
      ],
      execution: [
        "Standard leverage trade workflow: 1) Determine conviction level and assign position size (1–3% of portfolio for high conviction, 0.5% for speculative). 2) Enter the full position value (margin × leverage) as Position Size in this calculator. 3) Adjust leverage until entry minus the Liquidation Distance sits below strong support (longs), or entry plus it sits above strong resistance (shorts). 4) Calculate funding cost for your expected holding period. 5) Set stop-loss at 50% of the distance to liquidation. 6) Enter the trade.",
        "Emergency deleverage procedure: if your position approaches liquidation (within 2x the stop-loss distance), add margin to push the liquidation price further out rather than closing at a large loss, but only if your original thesis remains intact. If the thesis is broken, close immediately regardless of loss size. Never average down on a leveraged position that has moved against you by more than your original stop-loss level."
      ],
      hygiene: [
        "Review your leverage exposure daily. Sum up the total notional value of all leveraged positions and compare to your total portfolio, if leveraged exposure exceeds 3x your total capital, you are overexposed. Reduce positions until total notional leverage is below 2x portfolio value for a sustainable risk profile.",
        "Track your leveraged trade performance separately from spot trades. Calculate the Sharpe ratio and win rate for leveraged positions independently. If your leveraged trade Sharpe ratio is below 0.5 over 90 days, leverage is destroying rather than enhancing your returns, reduce to spot-only trading until you identify and fix the strategy issue."
      ],
      validation: [
        "Verify the liquidation price manually: for a 10x long at $50,000 entry, liquidation occurs when unrealized loss equals margin. At 10x, a 10% move = 100% loss, so liquidation price = entry × (1 − 1/leverage) = $50,000 × 0.90 = $45,000. The calculator shows this as a 10.00% Liquidation Distance and ignores maintenance margin (typically 0.5–1%), so a real exchange liquidates slightly earlier; check its specific liquidation formula.",
        "Cross-validate leveraged P&L: a 5% price increase on a 10x long should show 50% profit on margin. If you deposited $1,000 margin at 10x and price rises 5%, your profit should be $500. The calculator deducts no trading fees (0.02–0.06% per trade) or funding costs, so if it shows a different number, check that Position Size holds the $10,000 position rather than the $1,000 margin, which would give $50."
      ],
    },
    ru: {
      interpret: [
        "Калькулятор показывает размер позиции, необходимую для неё начальную маржу (залог) и расстояние до ликвидации в процентах; цену ликвидации он не выводит. При 10x на маржу $1 000 вы контролируете позицию $10 000 — движение цены на 1% создаёт 10% доходности (или убытка) от маржи.",
        "Сфокусируйтесь на цене ликвидации — это самая критическая цифра. Сравните её с недавними уровнями поддержки/сопротивления и средней дневной волатильностью актива. Если средний дневной диапазон BTC 3,5%, а расстояние до ликвидации всего 5%, вас может ликвидировать за один волатильный день."
      ],
      scenarios: [
        "Консервативный лонг BTC: маржа $5 000 с 3x, позиция $15 000 при $50 000/BTC. Ликвидация при ~$33 333 (падение 33%). Максимальная просадка BTC на бычьем рынке обычно 20–30%, 3x даёт разумный буфер.",
        "Высокорисковая сделка с альткоином: 20x на $500 маржи, позиция SOL $10 000 при $61. Ликвидация при ~$58 — всего 5% ниже входа. SOL регулярно двигается на 5–8% в день."
      ],
      checklist: [
        "Перед использованием: 1) Рассчитайте цену ликвидации и сравните с 30-дневным минимумом. 2) Определите максимально допустимый убыток и установите стоп-лосс выше ликвидации. 3) Проверьте требование к поддерживающей марже и ставку финансирования.",
        "После открытия: немедленно установите стоп-лосс. Мониторьте ставки финансирования каждые 8 часов; если платите более 0,1% за период, расходы съедают маржу."
      ],
      mistakes: [
        "Самая опасная ошибка — использовать максимальное доступное плечо. При 100x движение в 1% ликвидирует полностью. Ограничивайте плечо до 3–5x для свинг-трейдов и 10x максимум для скальпинга.",
        "Другая критическая ошибка — игнорировать накопленную стоимость ставок финансирования. При 10x и 0,05% за 8 часов вы платите 1,5% маржи ежедневно — 45% в месяц."
      ],
      benchmarks: [
        "Профессиональные фирмы используют 2–5x для направленных сделок. У розничных трейдеров с плечом выше 20x ликвидация в 80%+ случаев за 30 дней. Для BTC (3,5% средний дневной диапазон) минимум 7% буфера = максимум ~14x.",
        "Бенчмарки финансирования: нейтральный рынок 0,01%/8ч, бычий 0,03–0,10%, экстремально бычий 0,1–0,3%. При 10x ставка 0,05% обходится в 1,5% маржи в день."
      ],
      execution: [
        "Стандартный процесс: 1) Определить размер позиции (1–3% портфеля). 2) Ввести в поле Размер позиции полную стоимость позиции (маржа × плечо). 3) Подбирать плечо, пока цена входа минус Расстояние до ликвидации не окажется ниже сильной поддержки. 4) Рассчитать стоимость финансирования. 5) Установить стоп-лосс на 50% расстояния до ликвидации.",
        "Аварийная процедура: если позиция приближается к ликвидации, добавляйте маржу только при сохранении исходного тезиса. Никогда не усредняйте убыточную позицию с плечом."
      ],
      hygiene: [
        "Ежедневно проверяйте экспозицию с плечом. Если общая экспозиция превышает 3x капитала, вы перегружены. Снижайте, пока общее плечо не опустится ниже 2x.",
        "Отслеживайте результаты с плечом отдельно. Если коэффициент Шарпа позиций с плечом ниже 0,5 за 90 дней, плечо разрушает доходность."
      ],
      validation: [
        "Ручная проверка: для 10x лонга при входе $50 000 ликвидация = вход × (1 − 1/плечо) = $50 000 × 0,90 = $45 000. Калькулятор показывает это как Расстояние до ликвидации 10,00% и не учитывает поддерживающую маржу, поэтому реальная биржа ликвидирует чуть раньше.",
        "Проверьте P&L: рост на 5% при 10x лонге = 50% прибыли от маржи. Если внесли $1 000 и цена выросла на 5%, прибыль должна быть $500."
      ],
    },
  },

  'portfolio-calculator': {
    en: {
      interpret: [
        "The portfolio calculator output shows your asset allocation percentages, total portfolio value, individual position values, and concentration risk metrics. If you hold 60% BTC, 25% ETH, and 15% SOL, a 20% BTC drawdown reduces your total portfolio by 12%, while the same SOL drawdown costs only 3%; the calculator has no drawdown input, so to see it, cut the BTC value by 20% and read the new total and weights. Understanding these weighted impacts is essential for sizing positions according to your risk tolerance.",
        "Pay special attention to correlation risk, which the output does not measure. Crypto assets are highly correlated during market crashes — BTC, ETH, and SOL may all drop 25–40% simultaneously. A portfolio that looks diversified across 5 crypto assets actually has 0.80+ correlation during downturns, meaning effective diversification is much lower than it appears. Cross-reference with our <a href=\"/profit-calculator/\">profit calculator</a> to model portfolio-wide gains and losses under different scenarios."
      ],
      scenarios: [
        "Conservative allocation: you have $50,000 to invest in crypto. Enter it as 50% BTC ($25,000), 30% ETH ($15,000), 10% stablecoins ($5,000) and 10% blue-chip altcoins ($5,000); the built-in Conservative preset is slightly different, at 50% BTC, 30% ETH and 20% stablecoins. In a 30% market crash, the crypto portion drops roughly $13,500 (27% weighted loss), but the stablecoin allocation cushions the blow. Use our <a href=\"/dca-calculator/\">DCA calculator</a> to plan systematic entry into each allocation bucket over 3–6 months rather than lump-sum investing.",
        "Rebalancing trigger scenario: your original allocation was 50/30/20 (BTC/ETH/alts), but after a BTC rally, it shifted to 65/22/13. The calculator shows your BTC concentration exceeds your target by 15 percentage points, increasing single-asset risk. Rebalancing back to target by selling $7,500 of BTC and buying ETH/alts locks in gains and restores your risk profile. Model the tax implications of rebalancing using our <a href=\"/tax-calculator/\">tax calculator</a>."
      ],
      checklist: [
        "Before allocation: 1) Define your risk tolerance, can you stomach a 50% portfolio drawdown without panic selling? If not, increase stablecoin allocation. 2) Set target percentages for each asset class. 3) Include a cash/stablecoin reserve of at least 10% for buying dips and covering gas fees. 4) Verify current prices are up-to-date, a stale price changes allocation percentages significantly.",
        "After setting allocations: document your target allocation and rebalancing rules (e.g., rebalance when any position drifts more than 5 percentage points from target). Schedule monthly portfolio reviews to check drift. Record each rebalancing transaction for tax reporting, every rebalance is a taxable event in most jurisdictions."
      ],
      mistakes: [
        "The most common mistake is over-concentrating in a single asset because of conviction bias. Holding 80%+ in one token maximizes upside but also maximizes drawdown risk. Even BTC, the most established crypto, has experienced 50–80% drawdowns in every cycle. Professional portfolio managers rarely exceed 25% in a single position. Use this calculator to quantify the drawdown impact before concentrating above 40%.",
        "Another frequent error is treating diversification across 10 different altcoins as true diversification. Most altcoins have 0.85+ correlation with BTC during crashes, meaning holding 10 altcoins provides almost no more protection than holding one. True diversification requires assets with low or negative correlation, stablecoins, short positions, or non-crypto assets. The calculator has no correlation metric, and its diversification score only counts assets and the size of the largest one, so ten altcoins at 10% each still rate Good."
      ],
      benchmarks: [
        "Common portfolio models by risk level: Conservative (40% BTC, 25% ETH, 25% stablecoins, 10% alts), max historical drawdown ~35%. Balanced (50% BTC, 30% ETH, 20% alts), max drawdown ~50%. Aggressive (30% BTC, 30% ETH, 40% small-cap alts), max drawdown ~70%. Ultra-aggressive (100% altcoins), max drawdown ~90%.",
        "Rebalancing frequency benchmarks: monthly rebalancing has historically outperformed quarterly by 2–4% annually in crypto due to high volatility creating frequent drift. However, each rebalance incurs trading fees, spread and tax implications. On-chain gas is now a minor part: an Ethereum swap costs about $0.03 on an ordinary December 2026 day and an L2 swap a fraction of a cent, though L1 swaps can cost $10–50 during sell-off spikes. Because the remaining costs are mostly a percentage of the amount traded, portfolio size no longer decides the schedule: rebalance when an asset drifts well away from target (for example 5 percentage points), and avoid spike days."
      ],
      execution: [
        "Portfolio construction workflow: 1) Determine total investment amount. 2) Choose 3–7 assets based on research (2–3 large caps, 1–2 mid caps, 1 stablecoin minimum). 3) Assign target percentages using this calculator. 4) Calculate dollar amounts per asset. 5) Execute purchases via <a href=\"/dca-calculator/\">DCA strategy</a> over 4–8 weeks. 6) Set calendar reminders for monthly rebalancing reviews. 7) Document allocation targets and rebalancing rules.",
        "Rebalancing execution: when drift exceeds 5 percentage points on any position, sell the overweight assets and buy the underweight ones. Prioritize tax-loss harvesting, if an underperforming position has unrealized losses, sell it first to offset gains from the overweight sale. Execute all rebalancing trades within the same day to maintain consistent pricing."
      ],
      hygiene: [
        "Update portfolio valuations at least weekly. Crypto prices can shift allocations significantly within days, a 15% ETH rally on a 30% ETH allocation increases that position to 34.5% of portfolio, potentially triggering a rebalancing event. Use a portfolio tracker app that auto-updates prices rather than manual spreadsheets.",
        "Review your allocation strategy quarterly against your financial goals and risk tolerance. Life changes (job loss, major purchase, retirement approaching) should trigger allocation adjustments. If you cannot check your portfolio daily during volatile markets without anxiety, your allocation is too aggressive, increase the stablecoin allocation by 10 percentage points."
      ],
      validation: [
        "Verify allocation percentages with mental math: if you have $10,000 total and want 50% BTC, that is $5,000. At $50,000/BTC, that is 0.1 BTC. The calculator works in dollars only and shows no coin quantity, so do this division yourself, and if your exchange fills a different amount, check whether fees or a price discrepancy is causing the difference. The allocation percentages must sum to exactly 100%, any deviation indicates an input error.",
        "Stress-test your allocation by modeling a 50% crash across all positions. If your worst-case portfolio value makes you uncomfortable, reduce risk by shifting 10–20% from volatile assets to stablecoins. A $50,000 aggressive portfolio dropping to $25,000 is a real possibility, if that number causes panic, you are over-allocated to risk."
      ],
    },
    ru: {
      interpret: [
        "Калькулятор показывает процентное распределение активов, общую стоимость портфеля, стоимость отдельных позиций и метрики риска концентрации. При 60% BTC, 25% ETH и 15% SOL падение BTC на 20% снижает портфель на 12%, а такое же падение SOL — лишь на 3%.",
        "Обратите внимание на корреляционный риск. Криптоактивы высококоррелированы при обвалах — BTC, ETH и SOL могут упасть на 25–40% одновременно. Портфель из 5 крипто имеет корреляцию 0,80+ при падениях."
      ],
      scenarios: [
        "Консервативное распределение: $50 000 — 50% BTC, 30% ETH, 10% стейблкоины, 10% альткоины. При обвале 30% крипто-часть падает на ~$13 500 (взвешенные 27%). Стейблкоины смягчают удар.",
        "Ребалансировка: исходное распределение 50/30/20 сместилось к 65/22/13 после ралли BTC. Продажа $7 500 BTC и покупка ETH/альтов фиксирует прибыль и восстанавливает риск-профиль."
      ],
      checklist: [
        "Перед распределением: 1) Определите толерантность к риску. 2) Установите целевые проценты по каждому активу. 3) Включите резерв стейблкоинов минимум 10%. 4) Проверьте актуальность цен.",
        "После: задокументируйте целевое распределение и правила ребалансировки. Запланируйте ежемесячные обзоры. Фиксируйте каждую ребалансировочную сделку для налогов."
      ],
      mistakes: [
        "Самая частая ошибка — чрезмерная концентрация в одном активе. 80%+ в одном токене максимизирует риск просадки. Даже BTC испытывал просадки 50–80% в каждом цикле. Ограничивайте одну позицию 25%.",
        "Другая ошибка — считать 10 разных альткоинов настоящей диверсификацией. У большинства корреляция с BTC при обвалах 0,85+."
      ],
      benchmarks: [
        "Модели по риску: Консервативный (40% BTC, 25% ETH, 25% стейблы, 10% альты) — макс просадка ~35%. Сбалансированный (50/30/20) — ~50%. Агрессивный (30/30/40) — ~70%.",
        "Ежемесячная ребалансировка исторически превосходит квартальную на 2–4% годовых в крипто. Для портфелей до $10 000 квартальная балансирует затраты и результат."
      ],
      execution: [
        "Процесс построения: 1) Определить общую сумму. 2) Выбрать 3–7 активов. 3) Назначить проценты. 4) Рассчитать суммы по активам. 5) Покупать через DCA за 4–8 недель. 6) Установить ежемесячные напоминания.",
        "Ребалансировка: при отклонении более 5 п.п. продавайте перевесы и покупайте недовесы. Приоритизируйте сбор налоговых убытков."
      ],
      hygiene: [
        "Обновляйте оценки минимум еженедельно. Ралли ETH на 15% при доле 30% поднимает позицию до 34,5%.",
        "Пересматривайте стратегию ежеквартально относительно финансовых целей. Если не можете проверять без тревоги — распределение слишком агрессивное."
      ],
      validation: [
        "Проверьте устно: $10 000, 50% BTC = $5 000. При $50 000/BTC = 0,1 BTC. Проценты должны складываться ровно в 100%.",
        "Стресс-тест: смоделируйте падение 50%. Если худший сценарий вызывает дискомфорт, переведите 10–20% из волатильных активов в стейблкоины."
      ],
    },
  },

  'lightning-network-fee-calculator': {
    en: {
      interpret: [
        "Lightning Network fees follow a base + proportional formula per hop: total = base_fee_msat + (amount_sat × ppm / 1,000,000), where ppm = parts per million of the routing fee rate. A typical 3-hop payment of 100K sats with 1000 msat base + 100 ppm per hop costs about 33 sats, roughly $0.017 at $50K BTC, vs about $0.07–0.28 on-chain at the 1–4 sat/vB that was ordinary in December 2026 (about $3.50 if a full mempool pushes rates to 50 sat/vB).",
        "Routing economics matter: nodes set their own ppm rates based on liquidity and capital risk. Cheaper paths (sub-100 ppm) usually exist via hub nodes (Strike, ACINQ, Lightning Labs). Higher fees (500-2000 ppm) appear on small or rebalancing-needed channels. The wallet's pathfinder optimizes for cost, manual routing rarely beats automated paths in modern wallets."
      ],
      scenarios: [
        "Microtransaction use case: $5 (10K sats at $50K BTC) tip via Lightning costs ~2-5 sats ($0.001-0.0025), feasible. Same payment on-chain costs roughly $0.07–0.28 in fees at December 2026's ordinary 1–4 sat/vB, about 30–280× the Lightning cost (and ~$3.50 at a 50 sat/vB spike) — Lightning enables economic models impossible with base layer Bitcoin.",
        "Strike/Wallet of Satoshi cross-payment scenario: typical 3-4 hops, 1 sat base + 200 ppm avg → 100K sat payment costs ~80 sats. Compared to on-chain at 4 sat/vB × 140 vB = 560 sats (~$0.28, the top of December 2026's ordinary range), Lightning is ~7× cheaper for a $50 payment and ~50× cheaper for a $5 one; at a 50 sat/vB spike (7,000 sats, $3.50) the gap on the $50 payment widens to ~90×."
      ],
      checklist: [
        "Before sending Lightning payment: 1) Verify destination supports Lightning (look for invoice starting with 'lnbc'). 2) Confirm channel/wallet has sufficient outgoing capacity. 3) For amounts >$100, test with a $1 sub-payment first to verify path works. 4) Check current routing fees in your wallet's settings.",
        "For receiving large amounts: ensure incoming capacity exists (channels with remote balance). Most custodial wallets handle this transparently; self-custody wallets may need to open new channels or use submarine swaps if no inbound capacity."
      ],
      mistakes: [
        "Using Lightning for amounts above your channel capacity. If you have 500K sats outbound capacity and try to send 600K sats, the payment will fail (no error tells you the cause clearly). Solutions: route via multi-part payments (MPP, supported by modern wallets) or open a larger channel.",
        "Comparing Lightning fees to on-chain dollar fees without accounting for hidden costs. Custodial wallets (Wallet of Satoshi, Strike) charge spread (0.5-2%) on conversions in addition to Lightning fees, so your $100 payment may cost $0.05 in pure LN fees but $1-2 in total custodial spread."
      ],
      benchmarks: [
        "Typical Lightning fee benchmarks (May 2026): 100K sats payment = 5-50 sats fee (0.005-0.05%), 1M sats = 30-300 sats (0.003-0.03%), $1 payment = 1-5 sats (negligible). Compared to on-chain at the 1–4 sat/vB that was ordinary in December 2026: ~$0.07–0.28 per 140-vB transaction regardless of amount, rising to ~$3.50 at a 50 sat/vB spike.",
        "Routing success rates: 95-99% for amounts under 500K sats, 80-90% for 1M-10M sats, drops sharply above 10M sats due to fragmented liquidity. For large payments, prefer on-chain or use a service that batches Lightning channels (Submarine Swap services like Lightning Loop)."
      ],
      execution: [
        "Workflow for sending: open Lightning wallet → paste invoice → review fee estimate → confirm. Modern wallets (Phoenix, Breez, Wallet of Satoshi) abstract the routing complexity, you just see total cost. For self-hosted (LND, CLN), verify pathfinder selected reasonable route in logs.",
        "For receivers: generate Lightning invoice with explicit amount when possible (avoids 'amount-less' invoices that some wallets struggle with). Set invoice expiry (default 1 hour) to avoid stale invoices being paid by mistake. Use unique invoice per payment to track receipts."
      ],
      hygiene: [
        "Monitor channel liquidity weekly: if outbound balance drops below 30% of channel size, plan rebalancing or opening new channels. Imbalanced channels reduce routing reliability and can trap funds (force-close fees can wipe out small channel balances).",
        "Update wallet software regularly — Lightning protocol still evolves with new features (BOLT12 offers, async payments, splicing). Being on outdated wallet versions can mean failed routes through nodes that adopted newer protocol features."
      ],
      validation: [
        "Quick fee math: payment 100K sats, 3 hops, 1 msat base + 100 ppm. Per hop: 1/1000 + (100K × 100/1M) = 0.001 + 10 = 10.001 sats. Total 3 hops × 10 = 30 sats fee. If your wallet shows materially different (>2× variance), it's selecting a non-optimal path, try a different time or check channel state.",
        "Post-payment validation: invoice marked 'paid' in receiver's wallet within 5 seconds (Lightning is near-instant). If status remains pending after 30+ seconds, payment may be stuck in routing, modern wallets auto-cancel after 60-120 seconds and refund."
      ],
    },
    ru: {
      interpret: [
        "Комиссии Lightning Network считаются по формуле «база + пропорциональная часть» на каждый хоп: total = base_fee_msat + (amount_sat × ppm / 1 000 000), где ppm — миллионные доли ставки маршрутизации. Типичный платёж на 100K сатоши через 3 хопа с базой 1 000 msat и 100 ppm на хоп стоит около 33 сатоши — примерно $0,017 при BTC $50K, против ~$0,07–0,28 on-chain при обычных для декабря 2026 года 1–4 sat/vB (около $3,50, если переполненный mempool поднимет ставку до 50 sat/vB).",
        "Экономика маршрутизации имеет значение: узлы устанавливают свои ppm-ставки, исходя из ликвидности и риска капитала. Более дешёвые пути (менее 100 ppm) обычно проходят через хаб-узлы (Strike, ACINQ, Lightning Labs). Более высокие комиссии (500–2000 ppm) появляются на мелких или нуждающихся в ребалансе каналах. Pathfinder кошелька оптимизирует стоимость — ручная маршрутизация редко превосходит автоматические пути современных кошельков."
      ],
      scenarios: [
        "Микротранзакции: чаевые в $5 (10K сатоши при BTC $50K) через Lightning стоят ~2–5 сатоши ($0,001–0,0025), это осуществимо. Тот же платёж on-chain стоит ~$0,07–0,28 комиссии при обычных для декабря 2026 года 1–4 sat/vB — примерно в 30–280 раз дороже Lightning (и ~$3,50 при всплеске до 50 sat/vB) — Lightning делает возможными экономические модели, недоступные на базовом слое биткоина.",
        "Сценарий перевода между Strike и Wallet of Satoshi: обычно 3–4 хопа, база 1 сатоши + 200 ppm в среднем → платёж 100K сатоши стоит ~80 сатоши. По сравнению с on-chain при 4 sat/vB × 140 vB = 560 сатоши (~$0,28, верх обычного для декабря 2026 года диапазона) Lightning примерно в 7 раз дешевле для платежа в $50 и в ~50 раз — для платежа в $5; при всплеске до 50 sat/vB (7 000 сатоши, $3,50) разница на платеже в $50 вырастает до ~90 раз."
      ],
      checklist: [
        "Перед отправкой платежа Lightning: 1) Проверьте, что получатель поддерживает Lightning (счёт начинается с «lnbc»). 2) Убедитесь, что у канала/кошелька достаточно исходящей ёмкости. 3) Для сумм >$100 сначала отправьте тестовый микроплатёж в $1, чтобы проверить маршрут. 4) Сверьтесь с текущими комиссиями маршрутизации в настройках кошелька.",
        "Для получения крупных сумм: убедитесь в наличии входящей ёмкости (каналы с удалённым балансом). Большинство кастодиальных кошельков обрабатывают это прозрачно; селф-кастодиальные могут потребовать открытия новых каналов или подводных свопов при отсутствии входящей ёмкости."
      ],
      mistakes: [
        "Использование Lightning для сумм, превышающих ёмкость канала. Если у вас 500K сатоши исходящей ёмкости и вы пытаетесь отправить 600K, платёж не пройдёт (внятной ошибки о причине не будет). Решения: маршрутизация через многокомпонентные платежи (MPP, поддерживается современными кошельками) или открытие более крупного канала.",
        "Сравнение комиссий Lightning с on-chain комиссиями в долларах без учёта скрытых издержек. Кастодиальные кошельки (Wallet of Satoshi, Strike) берут спред (0,5–2%) на конвертациях вдобавок к Lightning-комиссиям — так что ваш платёж $100 может стоить $0,05 в чистых LN-комиссиях, но $1–2 в общем кастодиальном спреде."
      ],
      benchmarks: [
        "Типичные ориентиры комиссий Lightning (май 2026): платёж 100K сатоши = 5–50 сатоши комиссии (0,005–0,05%), 1M сатоши = 30–300 сатоши (0,003–0,03%), платёж в $1 = 1–5 сатоши (пренебрежимо мало). По сравнению с on-chain при обычных для декабря 2026 года 1–4 sat/vB: ~$0,07–0,28 за транзакцию в 140 vB независимо от суммы, до ~$3,50 при всплеске до 50 sat/vB.",
        "Показатели успешности маршрутизации: 95–99% для сумм до 500K сатоши, 80–90% для 1M–10M сатоши, резко падает выше 10M сатоши из-за фрагментированной ликвидности. Для крупных платежей предпочитайте on-chain или используйте сервисы, объединяющие Lightning-каналы (сервисы подводных свопов, такие как Lightning Loop)."
      ],
      execution: [
        "Рабочий процесс отправки: откройте Lightning-кошелёк → вставьте счёт → проверьте оценку комиссии → подтвердите. Современные кошельки (Phoenix, Breez, Wallet of Satoshi) абстрагируют сложность маршрутизации — вы видите только итоговую стоимость. Для самостоятельно размещённых (LND, CLN) проверьте в логах, что pathfinder выбрал разумный маршрут.",
        "Для получателей: по возможности генерируйте счёт Lightning с явной суммой (это позволяет избежать «безсуммовых» счетов, с которыми некоторые кошельки работают плохо). Задавайте срок действия счёта (по умолчанию 1 час), чтобы избежать ошибочной оплаты устаревших счетов. Используйте уникальный счёт для каждого платежа для отслеживания поступлений."
      ],
      hygiene: [
        "Еженедельно отслеживайте ликвидность каналов: если исходящий баланс падает ниже 30% от размера канала, планируйте ребаланс или открытие новых каналов. Несбалансированные каналы снижают надёжность маршрутизации и могут блокировать средства (комиссии принудительного закрытия способны съесть мелкие балансы каналов).",
        "Регулярно обновляйте ПО кошелька — протокол Lightning продолжает развиваться (BOLT12 offers, асинхронные платежи, splicing). Использование устаревших версий может означать сбои маршрутов через узлы, перешедшие на новые возможности протокола."
      ],
      validation: [
        "Быстрая математика: платёж 100K сатоши, 3 хопа, 1 msat база + 100 ppm. На хоп: 1/1000 + (100K × 100/1M) = 0,001 + 10 = 10,001 сатоши. Итого 3 хопа × 10 = 30 сатоши комиссии. Если кошелёк показывает существенно больше (>2× отклонение), он выбирает неоптимальный путь — попробуйте другое время или проверьте состояние канала.",
        "Пост-валидация платежа: счёт помечается «оплачен» в кошельке получателя в течение 5 секунд (Lightning почти мгновенен). Если статус остаётся в ожидании более 30 секунд, платёж может застрять в маршрутизации — современные кошельки автоматически отменяют его через 60–120 секунд и возвращают средства."
      ],
    },
  },
  'looping-yield-calculator': {
    en: {
      interpret: [
        "Looping (recursive lending) amplifies yield by depositing → borrowing → re-depositing in a loop. Each iteration adds leverage. Theoretical max leverage = 1/(1−LTV). At 80% LTV: 1/(1-0.8) = 5x max. At 60% LTV: 2.5x. At 40%: 1.67x. Higher LTV = higher leverage but smaller liquidation buffer.",
        "Net APR = supply_APY × leverage − borrow_APR × (leverage − 1). At supply 8%, borrow 5%, leverage 4x: net = 32% - 15% = 17% APR. Higher than simple supply (8%) but with significant liquidation risk if collateral drops 25%+ (depending on loan-to-value drift)."
      ],
      scenarios: [
        "Conservative ETH-stETH loop: deposit $10K stETH (4% APY), borrow ETH (3% APR) at 70% LTV, swap to stETH, redeposit. After 2 loops effective leverage ~2.4x. Net APR ≈ 4% × 2.4 - 3% × 1.4 = 9.6% - 4.2% = 5.4%. Modest amplification of stETH yield with manageable de-peg risk.",
        "Aggressive ETH-USDC loop: deposit $10K ETH (3% supply), borrow USDC (8% borrow) at 75% LTV, swap to ETH, redeposit. 4 loops = 3.5x leverage. Net APR = 3% × 3.5 - 8% × 2.5 = 10.5% - 20% = -9.5% (negative carry!). Loop only profitable when borrow_APR < supply_APY, which is rare for non-correlated assets."
      ],
      checklist: [
        "Before looping: 1) Verify supply APY > borrow APR by comfortable margin (5%+ minimum). 2) Check liquidation LTV vs target LTV, target should be 10-20% below liquidation. 3) Calculate cost of liquidation event (penalty 5-10% of position) vs amplified yield. 4) Test with small $1K loop first to validate the workflow.",
        "Asset correlation matters most. ETH-stETH loop has tight correlation (rare de-peg events), safe up to 3x leverage. ETH-USDC loop requires ETH price stability, dangerous above 2x because ETH moves can liquidate before earning enough yield."
      ],
      mistakes: [
        "Looping uncorrelated assets aggressively. Borrowing ETH against BTC collateral at 4x leverage means a 20% BTC drawdown coincident with ETH rise = liquidation. The 'amplified yield' becomes amplified loss in adverse markets.",
        "Ignoring borrow rate volatility. Aave/Compound rates spike during high utilization (sometimes 30%+ APR briefly). A loop profitable at 5% borrow becomes ruinous at 25% borrow. Set alerts for rate changes and have a deleveraging plan ready."
      ],
      benchmarks: [
        "Typical looping setups (November 2026): stETH-ETH loop 2-3x → 2.5-3% net APR (low risk), ETH-USDC loop 2x → -5% to +5% APR (rate-dependent), BTC-USDC loop 2x → -3% to +7% APR. Higher leverage requires constant monitoring or automation (DeFi automation tools like DeFi Saver).",
        "Liquidation distance benchmarks: 4x leverage = liquidation if collateral drops ~22%, 3x = ~30%, 2x = ~45%. ETH 30-day historical max drawdown often 15-25% — 4x leverage on ETH-USDC is statistically borderline."
      ],
      execution: [
        "Recursive workflow: 1) Deposit collateral on Aave/Compound. 2) Borrow at target LTV (e.g., 75% of collateral value). 3) Swap borrowed to more collateral (or same if matching pair). 4) Re-deposit. 5) Repeat 3-5 times for desired leverage. Use protocols with 'one-click leverage' (Instadapp, DeFi Saver) to compress to single transaction.",
        "Risk management: set health factor alerts (warn at 1.5, deleverage at 1.3, force-exit at 1.1). Maintain 10-20% emergency liquidity in stable wallet to add collateral or repay if liquidation imminent. Never use full LTV cap as target."
      ],
      hygiene: [
        "Daily monitoring required for any leveraged position. Health factor changes with both price and accrued interest. Even at 2x leverage, ignoring for a week during volatility can result in liquidation.",
        "Tax considerations: each loop iteration may trigger taxable events (swap to different asset). In jurisdictions where wrapped tokens are non-equivalent (US treats stETH ≠ ETH), looping creates tax friction even before yield realization."
      ],
      validation: [
        "Sanity check: deposit $10K, LTV 60%, 3 loops. Each loop adds 60% of previous step. Total collateral = 10000 × (1 + 0.6 + 0.36 + 0.216) = $21,760. Total borrow = 10000 × (0.6 + 0.36 + 0.216) = $11,760. Effective leverage = 21,760 / 10,000 = 2.18x. Health factor = 21760 × 0.85 / 11760 = 1.57 (healthy).",
        "Post-loop validation: actual leverage = total_collateral_value / equity. Net APR = (collateral × supply_APY - borrow × borrow_APR) / equity. Cross-check with protocol UI which shows effective rate. Discrepancy >5% indicates miscalculation of fees or compounding."
      ],
    },
    ru: {
      interpret: [
        "Лупинг (рекурсивное кредитование) усиливает доходность через цикл: депозит → займ → реденозит. Каждая итерация добавляет плечо. Теоретическое максимальное плечо = 1/(1−LTV). При LTV 80%: 1/(1−0,8) = 5× максимум. При LTV 60%: 2,5×. При 40%: 1,67×. Выше LTV — больше плечо, но меньше буфер до ликвидации.",
        "Чистый APR = supply_APY × leverage − borrow_APR × (leverage − 1). При supply 8%, borrow 5%, плече 4×: чистый = 32% − 15% = 17% APR. Выше, чем простой supply (8%), но со значительным риском ликвидации, если залог упадёт на 25%+ (в зависимости от дрейфа LTV)."
      ],
      scenarios: [
        "Консервативный луп ETH-stETH: депозит $10K stETH (4% APY), займ ETH (3% APR) при LTV 70%, своп в stETH, реденозит. После 2 циклов эффективное плечо ~2,4×. Чистый APR ≈ 4% × 2,4 − 3% × 1,4 = 9,6% − 4,2% = 5,4%. Скромное усиление доходности stETH с управляемым риском депега.",
        "Агрессивный луп ETH-USDC: депозит $10K ETH (3% supply), займ USDC (8% borrow) при LTV 75%, своп в ETH, реденозит. 4 цикла = плечо 3,5×. Чистый APR = 3% × 3,5 − 8% × 2,5 = 10,5% − 20% = −9,5% (отрицательный кэрри!). Луп прибылен только когда borrow_APR < supply_APY, что редко для некоррелированных активов."
      ],
      checklist: [
        "Перед лупингом: 1) Проверьте, что supply APY > borrow APR с комфортным запасом (минимум 5%+). 2) Сравните LTV ликвидации с целевым — целевой должен быть на 10–20% ниже ликвидационного. 3) Рассчитайте стоимость события ликвидации (штраф 5–10% позиции) против усиленной доходности. 4) Сначала протестируйте малым лупом на $1K для проверки рабочего процесса.",
        "Корреляция активов важнее всего. Луп ETH-stETH имеет высокую корреляцию (редкие события депега) — безопасен до плеча 3×. Луп ETH-USDC требует стабильности цены ETH — опасен выше 2×, потому что движения ETH могут ликвидировать до накопления достаточной доходности."
      ],
      mistakes: [
        "Агрессивный лупинг некоррелированных активов. Заём ETH под залог BTC с плечом 4× означает, что просадка BTC на 20% одновременно с ростом ETH = ликвидация. «Усиленная доходность» становится усиленной потерей в неблагоприятных рынках.",
        "Игнорирование волатильности ставки заимствования. Ставки Aave/Compound резко скачут при высокой утилизации (иногда 30%+ APR кратковременно). Луп, прибыльный при 5% borrow, становится разрушительным при 25% borrow. Настройте оповещения об изменениях ставки и держите готовый план деливериджа."
      ],
      benchmarks: [
        "Типичные конфигурации лупинга (ноябрь 2026): луп stETH-ETH 2–3× → 2,5-3% чистого APR (низкий риск), луп ETH-USDC 2× → от −5% до +5% APR (зависит от ставок), луп BTC-USDC 2× → от −3% до +7% APR. Более высокое плечо требует постоянного мониторинга или автоматизации (инструменты автоматизации DeFi вроде DeFi Saver).",
        "Ориентиры по дистанции до ликвидации: плечо 4× = ликвидация при падении залога ~22%, 3× = ~30%, 2× = ~45%. 30-дневная максимальная историческая просадка ETH часто 15–25% — плечо 4× в ETH-USDC статистически на грани."
      ],
      execution: [
        "Рекурсивный рабочий процесс: 1) Внесите залог в Aave/Compound. 2) Возьмите займ при целевом LTV (например, 75% стоимости залога). 3) Свопните заёмное в больший залог (или в тот же актив при совпадении пары). 4) Реденозит. 5) Повторите 3–5 раз для желаемого плеча. Используйте протоколы с «лупингом в один клик» (Instadapp, DeFi Saver), чтобы сжать всё в одну транзакцию.",
        "Управление риском: настройте оповещения health factor (предупреждение при 1,5, деливеридж при 1,3, принудительный выход при 1,1). Держите 10–20% экстренной ликвидности в стейбл-кошельке, чтобы добавить залог или погасить займ при приближении ликвидации. Никогда не используйте максимум LTV как цель."
      ],
      hygiene: [
        "Ежедневный мониторинг обязателен для любой позиции с плечом. Health factor меняется и с ценой, и с начисленными процентами. Даже при плече 2× игнорирование в течение недели на волатильном рынке может привести к ликвидации.",
        "Налоговые соображения: каждая итерация лупа может создать налогооблагаемое событие (своп в другой актив). В юрисдикциях, где обёрнутые токены не эквивалентны (США трактуют stETH ≠ ETH), лупинг создаёт налоговое трение ещё до реализации доходности."
      ],
      validation: [
        "Проверка здравого смысла: депозит $10K, LTV 60%, 3 цикла. Каждый цикл добавляет 60% от предыдущего шага. Итого залог = 10 000 × (1 + 0,6 + 0,36 + 0,216) = $21 760. Итого займ = 10 000 × (0,6 + 0,36 + 0,216) = $11 760. Эффективное плечо = 21 760 / 10 000 = 2,18×. Health factor = 21 760 × 0,85 / 11 760 = 1,57 (здоровый).",
        "Пост-луп валидация: фактическое плечо = общая_стоимость_залога / собственный_капитал. Чистый APR = (залог × supply_APY − займ × borrow_APR) / собственный_капитал. Сверьтесь с UI протокола, который показывает эффективную ставку. Расхождение >5% указывает на просчёт комиссий или компаундирования."
      ],
    },
  },
  'grid-trading-calculator': {
      en: {
        interpret: [
          `The hero figure is Estimated Annual Return, a projection built from your Historical Volatility input, not a realized result. Read it beside Max Profit, which is simply Profit per Grid multiplied by your grid count, assuming every level fills both a buy and a sell. Treat both as ceilings: they only materialize if price chops up and down across your whole range. A flat tape or a clean breakout earns far less than the headline percentage suggests.`,
          `Below the hero, Profit per Grid is the dollar edge captured each completed cycle after the round-trip Trading Fee, and Required Movement (1 grid) is how far price must travel to trigger one fill. Estimated Daily Grid Fills scales that with volatility, while Total Fee Cost (round-trip) shows the drag. If Profit per Grid is small versus that fee drag, the bot is feeding the exchange more than it feeds you.`
        ],
        scenarios: [
          `The classic use case is a ranging blue-chip: load the BTC Tight Range preset to model a 20-grid bot between $45,000 and $55,000 on $10,000, and watch how Investment per Grid and Price per Grid set the cadence. Tighten the band and add grids to chase more fills per day, or widen it for a calmer, lower-frequency bot. Pair the band you pick with the <a href="/break-even-calculator/">break-even calculator</a> to confirm fees do not erase the per-grid edge.`,
          `A second workflow is comparing arithmetic versus geometric spacing on a volatile alt. Load the SOL Volatile preset, toggle Grid Type, and note that geometric keeps each step a constant percentage, which suits assets that swing 100%+ a year. Before committing capital you can size the position properly with the <a href="/position-size-calculator/">position size calculator</a> so a breakout below your Lower Price does not bag a position larger than you intended to hold.`
        ],
        checklist: [
          `Before you start the bot: 1) Set Upper Price and Lower Price around genuine support and resistance, not arbitrary round numbers. 2) Pick a grid count where Profit per Grid clearly beats your round-trip fee. 3) Enter your real maker/taker Trading Fee, since two fees apply per cycle. 4) Confirm Investment per Grid is large enough that each order clears the exchange minimum and is not dust.`,
          `After configuring: 5) Check that Required Movement (1 grid) is realistic for the asset, not smaller than its typical tick noise. 6) Use Estimated Daily Grid Fills as a sanity gauge, then halve it mentally for safety. 7) Decide in advance what you do if price breaks below Lower Price, since the bot will sit fully long with unrealized loss. 8) Re-run the math whenever you change capital or volatility assumptions.`
        ],
        mistakes: [
          `The biggest mistake is trusting Estimated Annual Return as a promise. It is derived from Historical Volatility times fill frequency, so feeding an optimistic volatility number inflates the headline while the market may trend instead of oscillate. A trending breakout leaves a grid bot either fully bought as price falls past Lower Price, or fully sold and watching the move it missed above Upper Price. Past volatility never guarantees future fills.`,
          `The second mistake is over-gridding to make the number look big. Adding grids shrinks Profit per Grid while keeping the same round-trip Trading Fee, so beyond a point each fill barely beats costs and Total Fee Cost dominates. People also set ranges far too tight, so a single ordinary candle exits the band entirely. Ignoring that capital sits idle when price parks outside the range is another quiet drag on the real return.`
        ],
        benchmarks: [
          `On liquid majors like BTC and ETH, realistic ranging windows might generate a handful of grid fills per day, and well-tuned bots in a genuinely sideways month often land in the low-single-digit to low-double-digit annualized percent area before fees, not the eye-catching figures marketing screenshots show. Anything projecting triple-digit annual return is leaning entirely on an aggressive Historical Volatility input that real markets rarely sustain.`,
          `Spot exchange fees of 0.075%–0.20% per side mean each cycle pays roughly 0.15%–0.40% round-trip, so your Profit per Grid must clear that floor with room to spare. Geometric grids on assets swinging 80%–120% a year keep step sizes proportional, while majors at 40%–60% volatility suit tighter arithmetic spacing. Compare any projected yield against simpler baselines using the <a href="/apy-apr-calculator/">APY and APR calculator</a>.`
        ],
        execution: [
          `Workflow: 1) Define the range from the chart, placing Lower Price at firm support and Upper Price at firm resistance. 2) Start with a modest grid count and read Profit per Grid against Total Fee Cost. 3) Adjust grids until each fill clears fees with margin, accepting fewer, fatter grids over many thin ones. 4) Enter realistic Historical Volatility and treat Estimated Annual Return as a ceiling, then commit only capital you would hold long across the whole range.`,
          `Once live, manage it like inventory, not a set-and-forget machine. If price approaches Lower Price you are accumulating; decide whether to add capital or pause. If it nears Upper Price you are de-risking into strength. Periodically recenter the band as the market migrates, and when you finally exit, reconcile realized profit against the calculator's Max Profit using the <a href="/profit-calculator/">profit calculator</a> to measure real versus modeled performance.`
        ],
        hygiene: [
          `Keep inputs fresh: Historical Volatility should reflect the recent regime, not a calm period scraped months ago, because a stale low number makes Estimated Annual Return look safer than it is. Re-check your Trading Fee against your current 30-day volume tier, since a fee bump quietly erodes every Profit per Grid. Update Upper and Lower Price as support and resistance shift rather than running last month's range into a new trend.`,
          `Log each rebalance with the date, the band you used, capital deployed, fills observed versus Estimated Daily Grid Fills, and realized profit versus the modeled Max Profit. Over several cycles this record exposes how often the market actually oscillated inside your range and how much fee drag really cost. That feedback loop is what lets you trust your next configuration instead of re-running the same optimistic assumptions.`
        ],
        validation: [
          `Sanity-check the spacing first: for an arithmetic grid, Price per Grid should equal (Upper Price minus Lower Price) divided by your grid count, and the Grid Levels list should step by exactly that amount. For a geometric grid each level should be a constant percentage above the last. If the displayed levels do not march evenly the way the chosen Grid Type implies, your bounds or count are mistyped.`,
          `Then validate profit: Profit per Grid is Price per Grid times your Investment per Grid divided by the mid price, reduced by twice the Trading Fee, so a higher fee should visibly shrink it and Max Profit should equal Profit per Grid times grid count. Cross-check that Total Fee Cost (round-trip) equals twice your fee times your full investment (one buy and one sell across all capital), and compare the band's downside against the <a href="/impermanent-loss-calculator/">impermanent loss calculator</a> mindset of being long the dip.`
        ],
      },
      ru: {
        interpret: [
          `Главная цифра — Оценочная годовая доходность, это проекция на основе вашего ввода Историческая волатильность, а не фактический результат. Читайте её рядом с Максимальной прибылью, которая равна Прибыли на грид, умноженной на число гридов, при допущении, что каждый уровень исполняет и покупку, и продажу. Считайте оба показателя потолком: они реализуются, только если цена ходит вверх-вниз по всему диапазону. Плоский рынок или чистый пробой приносят куда меньше, чем намекает заголовок.`,
          `Под заголовком Прибыль на грид — это долларовый выигрыш каждого завершённого цикла после двусторонней Торговой комиссии, а Требуемое движение (1 грид) — насколько должна пройти цена, чтобы вызвать одно исполнение. Оценочные дневные исполнения масштабируют это волатильностью, а Полная стоимость комиссий (туда-обратно) показывает трение. Если Прибыль на грид мала по сравнению с этим комиссионным трением, бот кормит биржу больше, чем вас.`
        ],
        scenarios: [
          `Классический сценарий — голубая фишка в диапазоне: загрузите пресет BTC Tight Range, чтобы смоделировать бот на 20 гридов между $45 000 и $55 000 на $10 000, и проследите, как Инвестиции на грид и Цена на грид задают ритм. Сужайте полосу и добавляйте гриды ради большего числа исполнений в день или расширяйте её ради более спокойного бота. Сопоставьте выбранную полосу с <a href="/break-even-calculator/">калькулятором безубыточности</a>, чтобы убедиться, что комиссии не съедают выигрыш на грид.`,
          `Второй рабочий процесс — сравнение арифметического и геометрического шага на волатильном альте. Загрузите пресет SOL Volatile, переключите Тип грида и заметьте, что геометрический держит каждый шаг в постоянном проценте, что подходит активам, колеблющимся более чем на 100% в год. Прежде чем вкладывать капитал, можно правильно рассчитать объём через <a href="/position-size-calculator/">калькулятор размера позиции</a>, чтобы пробой ниже вашей Нижней цены не оставил позицию больше, чем вы готовы держать.`
        ],
        checklist: [
          `Перед запуском бота: 1) Установите Верхнюю и Нижнюю цену на реальных поддержке и сопротивлении, а не на произвольных круглых числах. 2) Выберите число гридов, при котором Прибыль на грид явно превышает вашу двустороннюю комиссию. 3) Введите реальную мейкер/тейкер Торговую комиссию, ведь за цикл платятся две. 4) Убедитесь, что Инвестиции на грид достаточно велики, чтобы каждый ордер превышал минимум биржи и не был пылью.`,
          `После настройки: 5) Проверьте, что Требуемое движение (1 грид) реалистично для актива и не меньше его обычного тикового шума. 6) Используйте Оценочные дневные исполнения как ориентир здравого смысла, затем мысленно уменьшите вдвое для запаса. 7) Заранее решите, что делать, если цена пробьёт Нижнюю цену, ведь бот останется полностью в лонге с нереализованным убытком. 8) Пересчитывайте всё, когда меняете капитал или допущения по волатильности.`
        ],
        mistakes: [
          `Самая большая ошибка — считать Оценочную годовую доходность обещанием. Она выводится из Исторической волатильности, умноженной на частоту исполнений, поэтому оптимистичная волатильность раздувает заголовок, тогда как рынок может трендить, а не колебаться. Трендовый пробой оставляет бота либо полностью в покупке, пока цена падает ниже Нижней цены, либо полностью в продаже, наблюдая упущенное движение выше Верхней цены. Прошлая волатильность никогда не гарантирует будущих исполнений.`,
          `Вторая ошибка — чрезмерное число гридов ради красивой цифры. Добавление гридов уменьшает Прибыль на грид при той же Торговой комиссии, поэтому за некоторым порогом каждое исполнение едва превышает издержки, а Полная стоимость комиссий доминирует. Люди также задают слишком узкие диапазоны, и одна обычная свеча выходит за полосу целиком. Игнорирование того, что капитал простаивает, когда цена паркуется вне диапазона, — ещё одно тихое трение реальной доходности.`
        ],
        benchmarks: [
          `На ликвидных мейджорах вроде BTC и ETH реалистичное диапазонное окно может давать несколько исполнений гридов в день, и хорошо настроенные боты в по-настоящему боковой месяц обычно приземляются в области от низких однозначных до низких двузначных годовых процентов до комиссий, а не в броских цифрах маркетинговых скриншотов. Всё, что обещает трёхзначную годовую доходность, целиком опирается на агрессивный ввод Исторической волатильности, который реальные рынки редко выдерживают.`,
          `Спотовые комиссии 0,075%–0,20% за сторону означают, что каждый цикл платит примерно 0,15%–0,40% туда-обратно, поэтому ваша Прибыль на грид должна превышать этот порог с запасом. Геометрические гриды на активах, колеблющихся на 80%–120% в год, держат шаги пропорциональными, тогда как мейджоры при 40%–60% волатильности подходят для более плотного арифметического шага. Сравнивайте любую прогнозируемую доходность с более простыми ориентирами через <a href="/apy-apr-calculator/">калькулятор APY и APR</a>.`
        ],
        execution: [
          `Рабочий процесс: 1) Задайте диапазон по графику, поставив Нижнюю цену на твёрдую поддержку, а Верхнюю — на твёрдое сопротивление. 2) Начните со скромного числа гридов и читайте Прибыль на грид против Полной стоимости комиссий. 3) Настраивайте гриды, пока каждое исполнение не превысит комиссии с запасом, предпочитая немного толстых гридов множеству тонких. 4) Введите реалистичную Историческую волатильность и считайте Оценочную годовую доходность потолком, затем вкладывайте лишь тот капитал, который держали бы в лонге по всему диапазону.`,
          `Когда бот запущен, управляйте им как запасом, а не как машиной «настроил и забыл». Если цена приближается к Нижней цене, вы накапливаете; решите, добавлять капитал или ставить на паузу. Если она подходит к Верхней цене, вы снижаете риск на силе. Периодически перецентрируйте полосу по мере смещения рынка, а при окончательном выходе сверьте реализованную прибыль с Максимальной прибылью калькулятора через <a href="/profit-calculator/">калькулятор прибыли</a>, чтобы измерить реальность против модели.`
        ],
        hygiene: [
          `Держите данные свежими: Историческая волатильность должна отражать недавний режим, а не спокойный период многомесячной давности, потому что устаревшее низкое значение делает Оценочную годовую доходность безопаснее, чем она есть. Перепроверяйте Торговую комиссию против вашего текущего 30-дневного объёмного уровня, ведь рост комиссии тихо подъедает каждую Прибыль на грид. Обновляйте Верхнюю и Нижнюю цену по мере смещения поддержки и сопротивления, а не тащите прошлый диапазон в новый тренд.`,
          `Записывайте каждую ребалансировку с датой, использованной полосой, развёрнутым капиталом, наблюдаемыми исполнениями против Оценочных дневных исполнений и реализованной прибылью против смоделированной Максимальной прибыли. За несколько циклов эта запись показывает, как часто рынок реально колебался внутри вашего диапазона и сколько на деле стоило комиссионное трение. Эта обратная связь и позволяет доверять следующей настройке, а не повторять те же оптимистичные допущения.`
        ],
        validation: [
          `Сначала проверьте шаг: для арифметического грида Цена на грид должна равняться (Верхняя цена минус Нижняя цена), делённой на число гридов, а список Уровней грида должен шагать ровно на эту величину. Для геометрического грида каждый уровень должен быть на постоянный процент выше предыдущего. Если отображаемые уровни не идут равномерно так, как подразумевает выбранный Тип грида, ваши границы или число введены с ошибкой.`,
          `Затем проверьте прибыль: Прибыль на грид — это Цена на грид, умноженная на ваши Инвестиции на грид и делённая на среднюю цену, уменьшенная на удвоенную Торговую комиссию, поэтому более высокая комиссия должна заметно её сжимать, а Максимальная прибыль должна равняться Прибыли на грид, умноженной на число гридов. Перекрёстно проверьте, что Полная стоимость комиссий (туда-обратно) равна удвоенной комиссии, умноженной на полную инвестицию (одна покупка и одна продажа на весь капитал), и сравните риск снижения полосы с подходом «в лонге на просадке» из <a href="/impermanent-loss-calculator/">калькулятора непостоянных потерь</a>.`
        ],
      },
  },
  'inheritance-tax-calculator': {
      en: {
        interpret: [
          `The headline output is Estimated Inheritance Tax, shown beside an effective rate, that rate is tax divided by your full portfolio value, not the marginal bracket. Read it alongside Taxable Estate, which is portfolio value minus the Exemption Applied for your chosen relationship. A US child sees the $15M exemption swallow most estates to zero, while a German 'other' heir clears only €20K before progressive rates bite. The effective rate is the honest burden; the Tax Rate row is just the top bracket reached.`,
          `Net Inheritance is what the heir actually keeps, portfolio value minus Estimated Tax. Two rows reward closer reading: Step-Up Benefit (only shown for US and Germany, where basis resets to market value at death) is the embedded gain wiped out, and Unrealized Gain is portfolio value minus your Cost Basis. In no-estate-tax countries like Australia, Canada, or India the tax line reads $0, but that does not mean heirs owe nothing later when they sell. Check the <a href="/tax-calculator/">crypto tax calculator</a> for that disposal event.`
        ],
        scenarios: [
          `Cross-border estate planning is the core use: pick the US scenario preset ($15M, child) and watch tax stay near zero under the 2026 exemption, then switch Country to the UK and see 40% bite everything above the £325K nil-rate band. Toggling Relationship between spouse, child, and other on Germany shows how the €500K / €400K / €20K exemption tiers swing the bill, invaluable when deciding which heir receives which slice of a multi-coin estate.`,
          `Use it to pressure-test 'no inheritance tax' jurisdictions. Australia, Canada, and India return $0 estate tax, but the notes flag deemed disposition (Canada), inherited cost basis (Australia, India), and India's 30% sale tax. Pair that with the Unrealized Gain row to size the latent liability your heir inherits. For Brazil's flat ~8% ITCMD or Japan's progressive 10–55% scale, model how a rising portfolio value pushes the estate into higher brackets before you gift or restructure.`
        ],
        checklist: [
          `Before trusting the estimate: 1) Enter portfolio value at expected date-of-death fair market value, not today's price, crypto can swing wildly between planning and probate. 2) Pick the correct Relationship; spouse transfers are fully exempt in the UK and far cheaper in Germany. 3) Set Cost Basis accurately, since it drives both Unrealized Gain and the Step-Up Benefit. 4) Confirm the Country matches the decedent's tax residence, which is not always where the coins are held.`,
          `After calculating: 1) Read the country notes box, it states whether a step-up applies and where the real tax actually lands (estate vs heir, sale vs transfer). 2) Sanity-check that Exemption Applied never exceeds portfolio value; the calculator caps it, but a tiny estate should show full exemption and zero tax. 3) Remember Holding Period is informational context here, not a rate input. 4) Treat every figure as a simplified estimate and confirm with an estate attorney before acting.`
        ],
        mistakes: [
          `The biggest mistake is assuming a $0 tax line means zero liability. Australia, Canada, and India charge no inheritance tax, but heirs inherit the decedent's Cost Basis and owe capital gains when they sell — India at a flat 30%, Canada via deemed disposition at death. The Unrealized Gain row is your warning light: a large gap between portfolio value and cost basis is deferred tax, not forgiven tax. Model the eventual sale in the <a href="/tax-calculator/">tax calculator</a> too.`,
          `The second error is ignoring relationship class. People plug in 'other' (a friend, sibling, or unmarried partner) and are shocked by Germany's €20K exemption and 30–50% rates, or forget the UK fully exempts spouses while taxing everyone else at 40%. A third trap is entering current market price as portfolio value when the estate settles months later at a very different valuation, re-run it whenever Bitcoin moves materially, since a 30% price swing reshapes the entire bracket math.`
        ],
        benchmarks: [
          `Realistic figures by jurisdiction: the US exemption sits at $15M for 2026 (40% above it, with a step-up that can erase decades of gains), the UK nil-rate band is £325K with a flat 40% IHT, and Germany ranges 7–30% for close kin but 30–50% for distant heirs. Japan runs a ¥30M + ¥6M-per-heir basic deduction with progressive 10–55% rates. Brazil's state ITCMD typically lands around 4–8%.`,
          `Effective rate, not headline rate, is the realistic gauge. A $500K UK estate left to a child shows only £175K taxable after the £325K band, so the effective rate lands well under 40% even though the Tax Rate row reads 40%. Expect most modest estates in zero-tax countries to show 0.0% effective, but double digits arrive sooner than many assume: a UK estate left to a child crosses 10% at about £433K, a German 'other' heir at about €30K and a German child just above €1M, while a US estate needs roughly $20M.`
        ],
        execution: [
          `Workflow: 1) Estimate the portfolio's fair market value at the planning horizon, using the <a href="/converter/">crypto converter</a> to total holdings in USD. 2) Select the decedent's country of tax residence. 3) Set Relationship to the actual heir class. 4) Enter the aggregate Cost Basis so Unrealized Gain and Step-Up Benefit compute correctly. 5) Read Estimated Tax, effective rate, and Net Inheritance together, then re-run for each candidate heir.`,
          `Reuse this template per heir and per country you might relocate to. Compare the Net Inheritance figure across two or three residence scenarios before committing to a gifting or trust strategy. Where a step-up applies (US, Germany), weigh holding until death to reset basis versus gifting early; where it does not (UK, Japan, Australia), the heir carries your original Cost Basis, so a sale plan matters more. Always close by reading the notes box for jurisdiction-specific mechanics.`
        ],
        hygiene: [
          `Keep portfolio value current: crypto valuations drift fast, and an estate plan built on last year's price can over- or under-state the bill by a full tax bracket. Re-enter the figure after any material price move, and recompute the total in USD with the <a href="/converter/">converter</a> rather than trusting a stale spreadsheet. Refresh Cost Basis whenever you add to positions, since it directly drives the Unrealized Gain and Step-Up Benefit rows.`,
          `Treat the country rules as a snapshot, not gospel. The US note records that the One Big Beautiful Bill Act made the higher exemption permanent from 2026 ($15M, indexed for inflation in later years), German thresholds and rate bands shift with legislation, and Brazil's ITCMD varies by state. Date-stamp each calculation, note which exemption year you assumed, and re-verify against current statute before any irrevocable gift, trust funding, or relocation decision an estate professional will ultimately sign off on.`
        ],
        validation: [
          `Sanity-check the math by hand: the calculator computes Taxable Estate = portfolio value − Exemption Applied, then Estimated Tax = Taxable Estate × Tax Rate ÷ 100 (except for Japan, where it splits the taxable estate into equal shares per statutory heir and taxes each share with the NTA quick-calculation deduction), and effective rate = Estimated Tax ÷ portfolio value. Verify Net Inheritance equals portfolio value minus Estimated Tax. For a UK £500K estate to a child, that is (500,000 − 325,000) × 40% = £70K tax, an effective rate near 14%, confirm the rows reproduce this.`,
          `Cross-check the exemption logic against the country notes. If you select the US, Exemption Applied should jump to $15M (capped at portfolio value for smaller estates), driving tax to zero below that line. For zero-tax countries the Tax Rate and Estimated Tax must read 0, while Unrealized Gain still shows the latent gain heirs carry. If Step-Up Benefit appears, confirm the country is US or Germany; it equals portfolio value minus Cost Basis only where a basis reset applies.`
        ],
      },
      ru: {
        interpret: [
          `Главный результат — Оценочный налог на наследство, показанный рядом с эффективной ставкой: эта ставка — налог, делённый на полную стоимость портфеля, а не предельная шкала. Читайте её вместе с Налогооблагаемым наследством, которое равно стоимости портфеля минус Применённое освобождение для выбранной степени родства. Ребёнок в США видит, как освобождение $15 млн сводит большинство наследств к нулевому налогу, тогда как наследник 'прочий' в Германии получает лишь €20K до того, как вступают прогрессивные ставки. Эффективная ставка — честное бремя; строка Налоговая ставка — лишь достигнутая верхняя шкала.`,
          `Чистое наследство — это то, что наследник реально оставляет себе: стоимость портфеля минус Оценочный налог. Две строки заслуживают внимания: Выгода Step-Up (показана только для США и Германии, где база сбрасывается до рыночной стоимости на момент смерти) — это стёртый встроенный прирост, а Нереализованная прибыль — стоимость портфеля минус ваша Стоимостная база. В странах без налога на наследство, таких как Австралия, Канада или Индия, строка налога показывает $0, но это не значит, что наследники ничего не должны позже при продаже. Для этого события продажи смотрите <a href="/tax-calculator/">калькулятор крипто-налогов</a>.`
        ],
        scenarios: [
          `Трансграничное планирование наследства — основное применение: выберите пресет США ($15 млн, ребёнок) и наблюдайте, как налог остаётся около нуля под освобождением 2026 года, затем смените Страну на Великобританию и увидите, как 40% откусывают всё свыше необлагаемой полосы £325K. Переключение Степени родства между супругом, ребёнком и прочим в Германии показывает, как уровни освобождения €500K / €400K / €20K раскачивают счёт — бесценно при решении, какой наследник получит какую долю мультимонетного наследства.`,
          `Используйте его, чтобы проверить юрисдикции 'без налога на наследство'. Австралия, Канада и Индия возвращают $0 наследственного налога, но примечания отмечают условную реализацию (Канада), унаследованную стоимостную базу (Австралия, Индия) и 30% налог при продаже в Индии. Сопоставьте это со строкой Нереализованная прибыль, чтобы оценить скрытое обязательство, которое наследует ваш бенефициар. Для плоского ~8% ITCMD Бразилии или прогрессивной шкалы 10–55% Японии смоделируйте, как растущая стоимость толкает наследство в более высокие шкалы до дарения или реструктуризации.`
        ],
        checklist: [
          `Прежде чем доверять оценке: 1) Введите стоимость портфеля по ожидаемой рыночной стоимости на дату смерти, а не по сегодняшней цене — крипто может сильно колебаться между планированием и оформлением наследства. 2) Выберите верную Степень родства; передачи супругу полностью освобождены в Великобритании и гораздо дешевле в Германии. 3) Точно задайте Стоимостную базу, поскольку она определяет и Нереализованную прибыль, и Выгоду Step-Up. 4) Подтвердите, что Страна соответствует налоговому резидентству умершего, которое не всегда там, где хранятся монеты.`,
          `После расчёта: 1) Прочитайте блок примечаний страны — он указывает, применяется ли step-up и где реально возникает налог (наследство против наследника, продажа против передачи). 2) Проверьте, что Применённое освобождение никогда не превышает стоимость портфеля; калькулятор его ограничивает, но крошечное наследство должно показывать полное освобождение и нулевой налог. 3) Помните, что Период владения здесь — информационный контекст, а не входной параметр ставки. 4) Считайте каждую цифру упрощённой оценкой и подтвердите у юриста по наследству перед действиями.`
        ],
        mistakes: [
          `Главная ошибка — полагать, что строка налога $0 означает нулевое обязательство. Австралия, Канада и Индия не взимают налог на наследство, но наследники наследуют Стоимостную базу умершего и должны налог на прирост при продаже — Индия по плоским 30%, Канада через условную реализацию при смерти. Строка Нереализованная прибыль — ваша сигнальная лампа: большой разрыв между стоимостью и стоимостной базой — это отложенный налог, а не прощённый. Смоделируйте итоговую продажу также в <a href="/tax-calculator/">калькуляторе налогов</a>.`,
          `Вторая ошибка — игнорировать класс родства. Люди вводят 'прочий' (друга, брата или невенчанного партнёра) и поражаются освобождению €20K Германии и ставкам 30–50%, или забывают, что Великобритания полностью освобождает супруга, облагая всех остальных по 40%. Третья ловушка — вводить текущую рыночную цену как стоимость портфеля, когда наследство оформляется месяцами позже при совсем иной оценке — пересчитывайте всякий раз, когда биткоин существенно движется, ведь колебание в 30% переформатирует всю математику шкал.`
        ],
        benchmarks: [
          `Реалистичные цифры по юрисдикциям: освобождение США составляет $15 млн на 2026 год (40% сверх него, со step-up, способным стереть десятилетия прибыли), необлагаемая полоса Великобритании — £325K при плоском 40% IHT, а Германия идёт от 7–30% для близких родственников до 30–50% для дальних наследников. Япония применяет базовый вычет ¥30 млн + ¥6 млн на наследника с прогрессивными ставками 10–55%. Региональный ITCMD Бразилии обычно оседает около 4–8%.`,
          `Реалистичный ориентир — эффективная ставка, а не номинальная. Британское наследство $500K, оставленное ребёнку, показывает лишь £175K налогооблагаемых после полосы £325K, поэтому эффективная ставка оказывается заметно ниже 40%, даже если строка Налоговая ставка показывает 40%. Ожидайте, что большинство скромных наследств в безналоговых странах покажут 0,0% эффективных, но двузначные ставки наступают раньше, чем многие думают: британское наследство ребёнку переходит 10% примерно на £433K, наследник 'прочий' в Германии — примерно на €30K, немецкий ребёнок — чуть выше €1 млн, а наследству в США для этого нужно около $20 млн.`
        ],
        execution: [
          `Рабочий процесс: 1) Оцените рыночную стоимость портфеля на горизонте планирования, используя <a href="/converter/">крипто-конвертер</a> для суммирования активов в USD. 2) Выберите страну налогового резидентства умершего. 3) Установите Степень родства на реальный класс наследника. 4) Введите совокупную Стоимостную базу, чтобы Нереализованная прибыль и Выгода Step-Up считались верно. 5) Читайте Оценочный налог, эффективную ставку и Чистое наследство вместе, затем пересчитайте для каждого кандидата-наследника.`,
          `Переиспользуйте этот шаблон для каждого наследника и каждой страны, куда вы могли бы переехать. Сравните цифру Чистого наследства в двух-трёх сценариях резидентства, прежде чем выбрать стратегию дарения или траста. Где применяется step-up (США, Германия), взвесьте удержание до смерти ради сброса базы против раннего дарения; где нет (Великобритания, Япония, Австралия), наследник несёт вашу исходную Стоимостную базу, поэтому план продажи важнее. Всегда завершайте чтением блока примечаний для механики конкретной юрисдикции.`
        ],
        hygiene: [
          `Держите стоимость портфеля актуальной: крипто-оценки быстро дрейфуют, и план наследства, построенный на прошлогодней цене, может завысить или занизить счёт на целую налоговую шкалу. Перевводите цифру после любого существенного движения цены и пересчитывайте итог в USD через <a href="/converter/">конвертер</a>, а не доверяйте устаревшей таблице. Обновляйте Стоимостную базу всякий раз, когда добавляете к позициям, поскольку она напрямую определяет строки Нереализованная прибыль и Выгода Step-Up.`,
          `Считайте правила стран моментальным снимком, а не догмой. Примечание по США фиксирует, что One Big Beautiful Bill Act сделал повышенное освобождение постоянным с 2026 года ($15 млн, далее с индексацией на инфляцию), немецкие пороги и шкалы ставок смещаются с законодательством, а ITCMD Бразилии варьируется по штатам. Ставьте дату на каждый расчёт, отмечайте, какой год освобождения вы предположили, и перепроверяйте по действующему законодательству перед любым безотзывным дарением, финансированием траста или решением о переезде, которое в итоге подпишет специалист по наследству.`
        ],
        validation: [
          `Проверьте математику вручную: калькулятор вычисляет Налогооблагаемое наследство = стоимость портфеля − Применённое освобождение, затем Оценочный налог = Налогооблагаемое наследство × Налоговая ставка ÷ 100 (кроме Японии: там налогооблагаемое наследство делится на равные доли по числу законных наследников, и каждая доля облагается с вычетом по таблице быстрого расчёта NTA), и эффективная ставка = Оценочный налог ÷ стоимость портфеля. Подтвердите, что Чистое наследство равно стоимости портфеля минус Оценочный налог. Для британского наследства £500K ребёнку это (500 000 − 325 000) × 40% = £70K налога, эффективная ставка около 14% — убедитесь, что строки это воспроизводят.`,
          `Сверьте логику освобождения с примечаниями страны. Если выбрать США, Применённое освобождение должно подскочить до $15 млн (ограничено стоимостью портфеля для меньших наследств), сводя налог к нулю ниже этой черты. Для безналоговых стран Налоговая ставка и Оценочный налог должны показывать 0, тогда как Нереализованная прибыль всё равно отображает скрытый прирост, который несут наследники. Если появляется Выгода Step-Up, подтвердите, что страна — США или Германия; она равна стоимости портфеля минус Стоимостная база только там, где применяется сброс базы.`
        ],
      },
  },
  'options-calculator': {
      en: {
        interpret: [
          `The hero number is P&L at Expiry (Current Spot): what your call or put pays out if price stays exactly where it is today, after the premium you paid. A green plus means the option is already in profit at this spot; red means the premium has not been earned back. Read it beside Break-Even Price, which is strike plus premium for a call and strike minus premium for a put, spot must clear that line before the trade makes money.`,
          `Max Loss is simply the total premium you risk, the most a long option can cost you. Max Profit shows Unlimited for a call and a capped figure for a put, since a put can only profit until spot hits zero. Intrinsic Value is how deep the option is in-the-money right now; Time Value is the rest of the premium, the part that decays to zero by expiry. A high Time Value relative to Intrinsic Value tells you most of your cost is pure optionality you will lose if price stalls. Check the <a href="/break-even-calculator/">break-even calculator</a> if the break-even feels far from spot.`
        ],
        scenarios: [
          `Sizing a directional bet: you think BTC rallies over the next month, so you load the BTC Call ATM preset, set spot, strike, the premium quoted on Deribit, and 30 days. The Payoff at Expiry table then shows P&L across a -50% to +50% move grid, so you instantly see how far price must run for the trade to clear break-even and how much you make at +20% versus +50%. Use it to decide whether the premium is worth the move you actually expect.`,
          `Comparing structures before you commit: run a near-the-money call against a cheaper out-of-the-money one and watch how Max Loss shrinks but Break-Even Price drifts further away. The ETH Put OTM preset models a downside hedge, five contracts protecting spot exposure. Pair this with the <a href="/position-size-calculator/">position size calculator</a> to keep total premium a sane fraction of your book, and the <a href="/options-calculator/#covered-call-calculator">covered call calculator</a> when you would rather sell premium than buy it.`
        ],
        checklist: [
          `Before buying: 1) Set Option Type correctly, a call profits on the way up, a put on the way down. 2) Enter the live premium from the order book, not a stale mid-quote. 3) Confirm Contracts matches the unit your venue uses (one BTC option is one BTC of exposure). 4) Check that Break-Even Price is a move you genuinely expect within Days to Expiry, not a number you would need a miracle to reach.`,
          `After calculating: 5) Read Max Loss as cash you can lose in full and confirm it fits your risk budget. 6) Scan the Payoff at Expiry rows to see profit at realistic moves, ignoring the extreme tails. 7) Note how much of the premium is Time Value, that is the portion theta erodes daily. 8) If you are buying purely on a directional view, sanity-check the same trade with the <a href="/tp-sl-calculator/#risk-reward-calculator">risk-reward calculator</a> to confirm the payoff justifies the premium at risk.`
        ],
        mistakes: [
          `The most common error is reading P&L at Expiry as today's mark-to-market. This calculator shows payoff only at expiry; before then an option also moves with implied volatility and time decay, which the static snapshot does not price into your live position. A second trap is ignoring Time Value: buying a richly priced out-of-the-money option means most of the premium is decay that vanishes if spot does not move fast enough.`,
          `Treating Max Profit Unlimited as a realistic expectation is another mistake, uncapped upside on a call requires an extreme move, and the Payoff table makes the modest gains at normal moves obvious. Finally, do not confuse contracts with notional: five ETH puts is five ETH of exposure, so the premium and Max Loss scale with the contract count. Verify the multiplier your exchange applies before trusting the dollar figures, and never assume the listed premium survives a wide bid-ask spread.`
        ],
        benchmarks: [
          `For liquid crypto majors, 30-day at-the-money implied volatility typically runs roughly 40-70% for BTC and 50-85% for ETH, spiking far higher around catalysts. At-the-money options often cost on the order of 3-6% of spot for a one-month tenor, which is why an ATM BTC call near 50,000 might be quoted around 2,200-2,600. Out-of-the-money options are cheaper but need a larger move to clear break-even, so a low premium is not automatically a good deal.`,
          `Use the presets as anchors: BTC Call ATM at 30 days, ETH Put OTM at 14 days, and a deep in-the-money call where Intrinsic Value dominates and Time Value is thin. As a rule of thumb, a healthy long-option trade keeps Break-Even Price within a move you would assign meaningful probability over the holding period. If break-even demands a one-month move larger than the asset's recent realized range, the premium is likely too rich relative to the edge.`
        ],
        execution: [
          `Reusable workflow: 1) Pick Call or Put from your directional thesis. 2) Enter spot, the live strike and premium, contract count, Days to Expiry, and the implied volatility shown on your venue. 3) Confirm Break-Even Price is reachable and Max Loss fits your budget. 4) Walk the Payoff at Expiry table to read profit at the move you actually expect, not the tails. 5) Only then place the order, and size premium so a full loss is survivable.`,
          `Repeat the run whenever the quote changes: option premiums move continuously, so re-enter the current premium before each decision rather than trusting an old screenshot. If you are layering legs into a defined-risk structure, model each leg here and net the payoffs, or step up to the <a href="/options-calculator/#iron-condor-calculator">iron condor calculator</a> for a four-leg spread. Log the trade's break-even and Max Loss so you can compare modeled payoff against the realized result later.`
        ],
        hygiene: [
          `Keep inputs honest by pulling the premium and implied volatility straight from the live order book at the moment you decide, both drift fast, and a premium that is even a few percent stale will shift Break-Even Price and Max Loss enough to change the trade. Re-enter spot too; crypto can move several percent in minutes, and an outdated spot makes Intrinsic Value and Time Value misleading.`,
          `Match Days to Expiry to the exact contract you intend to trade, not a rounded number: every figure here is an at-expiry value, so the field does not move them, but time value decay is non-linear and accelerates into the final week, so the days you really have decide how realistic Break-Even Price is. Confirm the contract multiplier and quoting convention of your specific venue, since one BTC option on one exchange may not equal one on another. Periodically reconcile the calculator's Max Loss against the actual cash debited so your assumptions stay grounded.`
        ],
        validation: [
          `Sanity-check the core numbers by hand. Break-Even Price should equal strike plus premium for a call and strike minus premium for a put, if it does not, an input is wrong. Max Loss should equal premium times contract count exactly, and Intrinsic Value plus Time Value should add back to the premium per contract. If those identities do not hold, recheck whether Option Type, spot, or strike were entered as you intended.`,
          `Cross-check the Payoff at Expiry table against the formula: at any listed spot, a call pays max(spot minus strike, 0) minus premium, scaled by contracts, and a put pays max(strike minus spot, 0) minus premium. The zero-percent row should match the P&L at Expiry hero exactly. For a directional comparison against simply holding the coin, run the same move through the <a href="/profit-calculator/">profit calculator</a> to see whether the option's leverage truly beats spot at your expected price.`
        ],
      },
      ru: {
        interpret: [
          `Главный показатель — P&L на экспирации (текущий спот): сколько ваш колл или пут выплатит, если цена останется ровно там, где сегодня, после уплаченной премии. Зелёный плюс означает, что опцион уже в прибыли при этом споте; красный — что премия ещё не отбита. Читайте его рядом с ценой безубыточности, которая равна страйк плюс премия для колла и страйк минус премия для пута — спот должен пересечь эту линию, прежде чем сделка начнёт приносить деньги.`,
          `Максимальный убыток — это просто вся премия, которой вы рискуете, наибольшая стоимость длинного опциона. Максимальная прибыль показывает «Без ограничений» для колла и ограниченную цифру для пута, ведь пут прибылен лишь пока спот не дойдёт до нуля. Внутренняя стоимость — насколько опцион сейчас в деньгах; временная стоимость — остаток премии, та часть, что обнуляется к экспирации. Высокая временная стоимость относительно внутренней говорит, что почти вся ваша затрата — чистая опциональность, которую вы потеряете, если цена застрянет. Сверьтесь с <a href="/break-even-calculator/">калькулятором безубыточности</a>, если безубыток далеко от спота.`
        ],
        scenarios: [
          `Калибровка направленной ставки: вы считаете, что BTC вырастет за месяц, поэтому загружаете пресет BTC Call ATM, задаёте спот, страйк, котируемую на Deribit премию и 30 дней. Таблица выплат на экспирации показывает P&L по сетке от -50% до +50%, так что вы сразу видите, насколько должна сдвинуться цена, чтобы пройти безубыток, и сколько вы зарабатываете при +20% против +50%. Используйте её, чтобы решить, стоит ли премия того движения, которого вы реально ждёте.`,
          `Сравнение конструкций до входа: прогоните колл около денег против более дешёвого вне денег и смотрите, как максимальный убыток сжимается, а цена безубыточности отдаляется. Пресет ETH Put OTM моделирует хедж от снижения — пять контрактов, защищающих спотовую экспозицию. Сочетайте это с <a href="/position-size-calculator/">калькулятором размера позиции</a>, чтобы суммарная премия была разумной долей портфеля, и с <a href="/options-calculator/#covered-call-calculator">калькулятором покрытого колла</a>, когда вы предпочли бы продавать премию, а не покупать.`
        ],
        checklist: [
          `Перед покупкой: 1) Правильно задайте тип опциона — колл прибылен на росте, пут на падении. 2) Введите живую премию из стакана, а не устаревшую среднюю котировку. 3) Убедитесь, что контракты соответствуют единице вашей площадки (один опцион на BTC — это один BTC экспозиции). 4) Проверьте, что цена безубыточности — это движение, которого вы реально ждёте в пределах дней до экспирации, а не цифра, требующая чуда.`,
          `После расчёта: 5) Воспринимайте максимальный убыток как наличные, которые можно потерять целиком, и убедитесь, что он умещается в ваш бюджет риска. 6) Просмотрите строки выплат на экспирации, чтобы увидеть прибыль при реалистичных движениях, игнорируя крайние хвосты. 7) Отметьте, какая доля премии — временная стоимость: её тета размывает ежедневно. 8) Если вы покупаете чисто из направленного взгляда, проверьте ту же сделку <a href="/tp-sl-calculator/#risk-reward-calculator">калькулятором риск-прибыль</a>, чтобы убедиться, что выплата оправдывает рискуемую премию.`
        ],
        mistakes: [
          `Самая частая ошибка — читать P&L на экспирации как сегодняшнюю переоценку. Этот калькулятор показывает выплату только на экспирации; до неё опцион также движется с подразумеваемой волатильностью и временным распадом, которые статичный снимок не закладывает в вашу живую позицию. Вторая ловушка — игнорировать временную стоимость: покупка дорогого опциона вне денег означает, что почти вся премия — это распад, который испаряется, если спот не двинется достаточно быстро.`,
          `Считать максимальную прибыль «Без ограничений» реалистичным ожиданием — ещё одна ошибка: неограниченный рост колла требует экстремального движения, а таблица выплат делает скромные приросты при обычных движениях очевидными. Наконец, не путайте контракты с номиналом: пять путов ETH — это пять ETH экспозиции, поэтому премия и максимальный убыток масштабируются с числом контрактов. Проверьте множитель вашей биржи, прежде чем доверять долларовым цифрам, и никогда не считайте, что указанная премия переживёт широкий спред.`
        ],
        benchmarks: [
          `Для ликвидных крипто-мейджоров 30-дневная подразумеваемая волатильность около денег обычно держится примерно в 40-70% для BTC и 50-85% для ETH, резко взлетая возле катализаторов. Опционы около денег часто стоят порядка 3-6% от спота для месячного срока, поэтому ATM-колл BTC у 50 000 может котироваться около 2200-2600. Опционы вне денег дешевле, но требуют большего движения для прохождения безубытка, так что низкая премия не автоматически выгодная сделка.`,
          `Используйте пресеты как ориентиры: BTC Call ATM на 30 дней, ETH Put OTM на 14 дней и глубоко в деньгах колл, где внутренняя стоимость доминирует, а временная тонкая. Как правило, здоровая сделка по длинному опциону держит цену безубыточности в пределах движения, которому вы присвоили бы заметную вероятность за срок удержания. Если безубыток требует месячного движения больше недавнего реализованного диапазона актива, премия, вероятно, слишком дорога относительно преимущества.`
        ],
        execution: [
          `Повторяемый рабочий процесс: 1) Выберите колл или пут по вашей направленной гипотезе. 2) Введите спот, живой страйк и премию, число контрактов, дни до экспирации и подразумеваемую волатильность с вашей площадки. 3) Убедитесь, что цена безубыточности достижима, а максимальный убыток умещается в бюджет. 4) Пройдите по таблице выплат на экспирации, чтобы прочесть прибыль при том движении, которого реально ждёте, а не на хвостах. 5) Только затем выставляйте ордер и калибруйте премию так, чтобы полный убыток был переносимым.`,
          `Повторяйте расчёт при каждом изменении котировки: премии опционов движутся непрерывно, поэтому вводите текущую премию заново перед каждым решением, а не доверяйте старому скриншоту. Если вы набираете ноги в конструкцию с определённым риском, моделируйте каждую ногу здесь и складывайте выплаты или переходите к <a href="/options-calculator/#iron-condor-calculator">калькулятору железного кондора</a> для спреда из четырёх ног. Логируйте безубыток и максимальный убыток сделки, чтобы позже сравнить смоделированную выплату с фактическим результатом.`
        ],
        hygiene: [
          `Держите ввод честным, забирая премию и подразумеваемую волатильность прямо из живого стакана в момент решения — оба быстро смещаются, и даже на несколько процентов устаревшая премия сдвинет цену безубыточности и максимальный убыток достаточно, чтобы изменить сделку. Вводите заново и спот; крипта может сдвинуться на несколько процентов за минуты, и устаревший спот делает внутреннюю и временную стоимость обманчивыми.`,
          `Сопоставляйте дни до экспирации точному контракту, которым собираетесь торговать, а не округлённому числу: все цифры калькулятора считаются на момент экспирации, поэтому это поле их не меняет, но распад временной стоимости нелинеен и ускоряется в последнюю неделю, и именно реальный остаток дней решает, насколько достижима цена безубыточности. Подтверждайте множитель и конвенцию котировки именно вашей площадки, поскольку один опцион на BTC на одной бирже может не равняться такому же на другой. Периодически сверяйте максимальный убыток калькулятора с фактически списанными деньгами, чтобы ваши допущения оставались обоснованными.`
        ],
        validation: [
          `Проверьте ключевые числа вручную. Цена безубыточности должна равняться страйк плюс премия для колла и страйк минус премия для пута — если нет, какой-то ввод неверен. Максимальный убыток должен точно равняться премии, умноженной на число контрактов, а внутренняя стоимость плюс временная должны складываться в премию на контракт. Если эти тождества не держатся, перепроверьте, так ли введены тип опциона, спот или страйк, как вы хотели.`,
          `Сверьте таблицу выплат на экспирации с формулой: при любом указанном споте колл платит max(спот минус страйк, 0) минус премия, масштабированное на контракты, а пут платит max(страйк минус спот, 0) минус премия. Строка нуля процентов должна точно совпадать с главным P&L на экспирации. Для направленного сравнения против простого удержания монеты прогоните то же движение через <a href="/profit-calculator/">калькулятор прибыли</a> и посмотрите, действительно ли плечо опциона обыгрывает спот при вашей ожидаемой цене.`
        ],
      },
  },
  'perpetual-futures-calculator': {
      en: {
        interpret: [
          `The hero figure is Net P&L, your Unrealized P&L minus the Funding Cost Total minus the Trading Fees Total, paired with ROE, the return measured against margin (position size divided by leverage), not against notional. A +15% ROE on 10x leverage means the price moved only about 1.5% in your favor before costs. Read Net P&L and ROE together: a green Unrealized P&L can still flip to a red Net P&L once funding and two taker fees are subtracted.`,
          `Liquidation Price tells you how far the market can move against you before margin is wiped, and Effective Leverage shows how your real leverage drifts as the position gains or loses. The Funding Cost by Day table breaks the per-8h drain into daily and cumulative columns. If you trade with leverage elsewhere, the <a href="/liquidation-calculator/">liquidation calculator</a> cross-checks that liquidation distance against your stop placement.`
        ],
        scenarios: [
          `Use it to size a directional swing before entering: set Direction, Entry Price, Exit Price, and Leverage, then watch how Net P&L and ROE respond as you nudge leverage from 5x to 20x. A SOL Long 20x over 8 hours shows a big ROE but a Liquidation Price uncomfortably close to entry, the calculator makes that trade-off visible so you can step leverage down to a survivable level instead of chasing the headline return.`,
          `It also exposes the cost of holding. Run a position over 168 hours with a 0.01% funding rate and the Funding Cost Total quietly compounds across 21 funding periods, often eating an otherwise winning trade. Compare a flat funding assumption here against the live signal from the <a href="/funding-rate-calculator/">funding rate calculator</a> before committing to any multi-day perp hold.`
        ],
        checklist: [
          `Before opening: 1) Pick Direction and confirm whether you pay or receive funding, longs pay shorts when the rate is positive. 2) Enter Position Size as notional, not margin; the tool derives margin as size divided by leverage. 3) Set realistic Maker and Taker fees, since both entry and exit legs here charge the taker rate. 4) Check the Liquidation Price sits well outside your invalidation level, not just barely beyond it.`,
          `After calculating: confirm ROE is computed on margin, so a small notional move is amplified by leverage. Verify the Holding Period covers your real plan, funding accrues every 8 hours whether the trade works or not. If Net P&L is positive but thin, ask whether one funding spike or a single wider fill would erase it, and size down until the cushion above break-even is comfortable.`
        ],
        mistakes: [
          `The biggest error is confusing ROE with raw price return. ROE is Net P&L over margin, so 20x leverage multiplies a 1% price move into roughly 20% ROE, and the same multiplier applies to losses and to liquidation distance. Traders also forget that funding never stops: a flat 0.01% rate over a week is 0.21% of notional, which can outweigh a marginal Unrealized P&L on a slow-moving position.`,
          `A second mistake is ignoring the fee structure. This calculator charges the Taker Fee on both entry and exit, so a 0.05% taker rate costs 0.10% of notional round-trip before funding even starts. Setting Position Size to your margin instead of your notional also silently understates exposure, fees, funding, and the real distance to your Liquidation Price.`
        ],
        benchmarks: [
          `Funding on major perps (BTC, ETH) typically sits near 0.01% per 8 hours in neutral markets, about 0.03% daily or roughly 11% annualized if it never reset, but can spike to 0.05–0.1%+ during crowded one-sided moves. Taker fees on large venues run roughly 0.04–0.06% per leg, so a two-leg round-trip costs about 0.08–0.12% of notional before any price move.`,
          `Liquidation distance scales inversely with leverage: at 10x a long liquidates roughly 9–10% below entry, at 20x near 4–5%, and at 50x under 2%, before maintenance margin and fees tighten it further. Treat any ROE above 100% on a single trade as a leverage-and-luck artifact, and use the <a href="/leverage-calculator/">leverage calculator</a> to confirm the multiple you actually want to run.`
        ],
        execution: [
          `Workflow: 1) Load a Quick Scenario near your idea, then overwrite Entry and Exit with your real levels. 2) Set Leverage so the Liquidation Price clears your technical invalidation with room to spare. 3) Enter the current funding rate and a realistic Holding Period. 4) Read Net P&L, ROE, and Funding Cost Total together. 5) Only proceed if the trade survives one adverse funding period plus full round-trip taker fees.`,
          `Re-run the model whenever the funding rate flips or your exit target moves. Because Effective Leverage rises as the position loses, a trade that started at 10x can behave like much higher leverage near the Liquidation Price, so plan your stop with the <a href="/position-size-calculator/">position size calculator</a> and treat the displayed liquidation level as a hard backstop, never a stop-loss.`
        ],
        hygiene: [
          `Keep the funding input current: rates reset every 8 hours and the figure shown on most exchanges is for a single period, so confirm you are entering the per-8h rate the tool expects, not a daily or annualized number. Refresh Entry and Exit to live marks rather than stale screenshots, and update Maker and Taker fees whenever your 30-day volume bumps you into a new fee tier.`,
          `Log each closed trade: entered leverage, realized funding versus the projected Funding Cost Total, actual fills versus your taker assumption, and Net P&L versus the estimate. Over a few dozen trades the gap reveals how often funding ran hotter than 0.01% and how much slippage your fills carry, usually a sobering correction to the on-screen ROE.`
        ],
        validation: [
          `Sanity-check the core math by hand: Unrealized P&L equals notional times the price move, where the move is (exit − entry) / entry for a long and (entry − exit) / entry for a short. Funding Cost Total equals notional times the rate times holding hours divided by 8, and Trading Fees Total equals notional times the taker rate, twice. If those three reconcile, Net P&L is simply the first minus the other two.`,
          `Verify ROE against margin, not size: ROE equals Net P&L divided by (size / leverage), times 100. Then confirm the Liquidation Price direction makes sense, it must sit below entry for a long and above entry for a short, roughly 1/leverage away adjusted for fees. Cross-check the break-even implied here with the <a href="/break-even-calculator/">break-even calculator</a> when funding makes the true breakeven drift from entry.`
        ],
      },
      ru: {
        interpret: [
          `Главный показатель — Net P&L (чистая прибыль/убыток): ваш Unrealized P&L минус Funding Cost Total минус Trading Fees Total — рядом с ROE, доходностью, измеренной относительно маржи (размер позиции делённый на плечо), а не относительно номинала. ROE +15% при плече 10x означает, что цена сдвинулась в вашу пользу всего примерно на 1,5% до издержек. Читайте Net P&L и ROE вместе: зелёный Unrealized P&L может стать красным Net P&L после вычета фандинга и двух тейкерских комиссий.`,
          `Liquidation Price показывает, насколько рынок может пойти против вас до обнуления маржи, а Effective Leverage — как ваше реальное плечо смещается при прибыли или убытке позиции. Таблица Funding Cost by Day разбивает 8-часовой расход на дневную и накопительную колонки. Если вы торгуете с плечом где-то ещё, <a href="/liquidation-calculator/">калькулятор ликвидации</a> сверяет эту дистанцию с размещением вашего стопа.`
        ],
        scenarios: [
          `Используйте его, чтобы рассчитать направленный свинг до входа: задайте Direction, Entry Price, Exit Price и Leverage, затем смотрите, как реагируют Net P&L и ROE при росте плеча с 5x до 20x. SOL Long 20x на 8 часов показывает большой ROE, но Liquidation Price некомфортно близко к входу — калькулятор делает этот компромисс наглядным, чтобы снизить плечо до выживаемого уровня, а не гнаться за громким результатом.`,
          `Он также вскрывает стоимость удержания. Прогоните позицию на 168 часов при фандинге 0,01%, и Funding Cost Total тихо накапливается за 21 период фандинга, нередко съедая выигрышную сделку. Сравните допущение о фиксированном фандинге здесь с живым сигналом из <a href="/funding-rate-calculator/">калькулятора фандинга</a> перед многодневным удержанием перпа.`
        ],
        checklist: [
          `Перед открытием: 1) Выберите Direction и подтвердите, платите вы фандинг или получаете — лонги платят шортам, когда ставка положительная. 2) Вводите Position Size как номинал, а не маржу; инструмент выводит маржу как размер делённый на плечо. 3) Задайте реалистичные Maker и Taker комиссии, поскольку здесь и вход, и выход берут тейкерскую ставку. 4) Проверьте, что Liquidation Price находится далеко за вашим уровнем инвалидации, а не едва за ним.`,
          `После расчёта: убедитесь, что ROE считается на марже, поэтому небольшое движение номинала усиливается плечом. Проверьте, что Holding Period покрывает ваш реальный план — фандинг начисляется каждые 8 часов, сработает сделка или нет. Если Net P&L положителен, но тонок, спросите, не сотрёт ли его один всплеск фандинга или одно более широкое исполнение, и уменьшайте размер, пока запас над безубытком не станет комфортным.`
        ],
        mistakes: [
          `Самая большая ошибка — путать ROE с чистой ценовой доходностью. ROE — это Net P&L делённый на маржу, так что плечо 20x превращает движение цены на 1% примерно в 20% ROE — и тот же множитель применяется к убыткам и к дистанции до ликвидации. Трейдеры также забывают, что фандинг не останавливается: фиксированные 0,01% за неделю — это 0,21% номинала, что может перевесить незначительный Unrealized P&L на медленной позиции.`,
          `Вторая ошибка — игнорировать структуру комиссий. Этот калькулятор берёт Taker Fee и на входе, и на выходе, так что тейкерская ставка 0,05% стоит 0,10% номинала за круг ещё до начала фандинга. Установка Position Size как вашей маржи вместо номинала также незаметно занижает экспозицию, комиссии, фандинг и реальную дистанцию до Liquidation Price.`
        ],
        benchmarks: [
          `Фандинг на крупных перпах (BTC, ETH) обычно около 0,01% за 8 часов на нейтральных рынках — примерно 0,03% в день или около 11% годовых, если бы он не сбрасывался — но может подскочить до 0,05–0,1%+ при перегруженных однонаправленных движениях. Тейкерские комиссии на крупных площадках около 0,04–0,06% за ногу, так что двусторонний круг стоит примерно 0,08–0,12% номинала до любого движения цены.`,
          `Дистанция до ликвидации обратно пропорциональна плечу: при 10x лонг ликвидируется примерно на 9–10% ниже входа, при 20x около 4–5%, а при 50x менее 2%, прежде чем поддерживающая маржа и комиссии сожмут её сильнее. Любой ROE выше 100% на одной сделке считайте артефактом плеча и удачи, и используйте <a href="/leverage-calculator/">калькулятор плеча</a>, чтобы подтвердить нужный вам множитель.`
        ],
        execution: [
          `Рабочий процесс: 1) Загрузите Quick Scenario близкий к вашей идее, затем перепишите Entry и Exit реальными уровнями. 2) Задайте Leverage так, чтобы Liquidation Price проходила за вашей технической инвалидацией с запасом. 3) Введите текущую ставку фандинга и реалистичный Holding Period. 4) Читайте Net P&L, ROE и Funding Cost Total вместе. 5) Действуйте только если сделка переживёт один неблагоприятный период фандинга плюс полные тейкерские комиссии за круг.`,
          `Пересчитывайте модель всякий раз, когда фандинг меняет знак или сдвигается цель выхода. Поскольку Effective Leverage растёт при убытке позиции, сделка, начатая на 10x, может вести себя как гораздо большее плечо вблизи Liquidation Price — поэтому планируйте стоп с <a href="/position-size-calculator/">калькулятором размера позиции</a> и считайте показанный уровень ликвидации жёстким рубежом, а не стоп-лоссом.`
        ],
        hygiene: [
          `Держите ввод фандинга актуальным: ставки сбрасываются каждые 8 часов, а показанная на большинстве бирж цифра относится к одному периоду, поэтому убедитесь, что вводите ожидаемую инструментом ставку за 8 часов, а не дневную или годовую. Обновляйте Entry и Exit до живых котировок вместо устаревших скриншотов и меняйте Maker и Taker комиссии, когда ваш 30-дневный объём переводит вас в новый уровень комиссий.`,
          `Записывайте каждую закрытую сделку: использованное плечо, реализованный фандинг против спрогнозированного Funding Cost Total, фактические исполнения против тейкерского допущения и Net P&L против оценки. За несколько десятков сделок разрыв покажет, как часто фандинг был жарче 0,01% и сколько проскальзывания несут ваши исполнения — обычно отрезвляющая поправка к ROE на экране.`
        ],
        validation: [
          `Проверьте основную математику вручную: Unrealized P&L равен номиналу, умноженному на движение цены, где движение — (exit − entry) / entry для лонга и (entry − exit) / entry для шорта. Funding Cost Total равен номиналу, умноженному на ставку, умноженному на часы удержания и делённому на 8, а Trading Fees Total — номиналу, умноженному на тейкерскую ставку, дважды. Если эти три сходятся, Net P&L — это просто первый минус два других.`,
          `Сверяйте ROE с маржой, а не с размером: ROE равен Net P&L делённому на (размер / плечо), умноженному на 100. Затем подтвердите, что направление Liquidation Price логично — она должна быть ниже входа для лонга и выше входа для шорта, примерно на 1/плечо с поправкой на комиссии. Сверяйте подразумеваемый здесь безубыток с <a href="/break-even-calculator/">калькулятором безубытка</a>, когда фандинг сдвигает реальный безубыток от входа.`
        ],
      },
  },
  'polymarket-odds-calculator': {
      en: {
        interpret: [
          `The hero number is Profit If You Win, your shares minus your stake, with the decimal-odds multiplier, EV%, and a rating (Strong +EV, Positive EV, Marginal, or Negative EV) underneath. Treat that rating as the real verdict: it compares your YES probability estimate against the market price, not just the headline payout. A large profit on a 0.10 long shot still earns a Negative EV badge if your edge does not justify the odds.`,
          `Below the hero, read Implied probability as the market's price-as-percentage, then Your edge vs market, your estimate minus the implied probability. Positive edge is the whole case for the bet. Cross-check Kelly bet size (% bankroll) against a disciplined stake plan; if Kelly reads near zero or negative, the market has no exploitable gap. For pure position sizing, pair this with the <a href="/trade-expectancy-calculator/#kelly-calculator">Kelly criterion calculator</a>.`
        ],
        scenarios: [
          `Pricing a directional bet is the core use: enter the YES market price (say 0.65), your own YES probability estimate, and a stake. The calculator returns Shares purchased, Payout if win, Profit if win, Loss if lose, and the EV that says whether your view beats the crowd. Flip Bet Side to NO when you think the favorite is overpriced; the engine recomputes shares against the 1 − YES price automatically.`,
          `Locking a profit is the second workflow: fill the optional Hedge at Future YES Price field after the market has moved in your favor. It shows the Hedge bet required on the opposite side and the Locked profit (both outcomes), so you can size a hedge that pays the same whether YES or NO resolves. Before committing real size, sanity-check stake fractions with the <a href="/position-size-calculator/">position size calculator</a>.`
        ],
        checklist: [
          `Before betting: 1) Confirm the YES price is the live executable price, not a stale mid. 2) Set your YES probability estimate from independent research, never from the market price you are trying to beat. 3) Check that Your edge vs market is comfortably positive, not within a rounding error. 4) Read the Kelly bet size and stake at most a fraction of it, since full Kelly is brutally volatile on binary outcomes.`,
          `Before hedging: 1) Enter the current YES price in the Hedge at Future YES Price field, whichever side you hold (the tool works out the opposite side's price itself), and confirm Locked profit (both outcomes) is genuinely positive. 2) Account for the taker fee Polymarket charges when you buy in most categories (it never charges on winnings), which this snapshot does not subtract. 3) Verify market liquidity can fill both your entry and your hedge without moving the price. 4) Re-run the numbers if the YES price drifts before you place either leg.`
        ],
        mistakes: [
          `The biggest mistake is anchoring your probability estimate to the market price itself, then your edge is mechanically near zero and EV is meaningless. The whole point is an independent forecast. The second is staking full Kelly: on a binary market a single loss at full Kelly can erase a large share of bankroll, so most disciplined bettors use a quarter or half of the Kelly bet size this tool reports.`,
          `Another error is ignoring fees and resolution risk. The Profit if win row is gross; Polymarket charges a taker fee when you buy in most categories (about 1.4% of the stake on a 0.65 politics share, nothing on winnings) and UMA disputes can delay or flip resolution, so a thin +EV edge can vanish. Finally, do not confuse the Implied probability (price) with your true probability, the difference is the edge, and treating them as the same number defeats the calculator's purpose entirely.`
        ],
        benchmarks: [
          `On liquid election or sports markets, edges over the price are usually small: a genuine 2–5% gap between your estimate and the Implied probability is already a strong, tradeable signal, and anything claiming a 20%+ edge on a heavily traded market almost always means a wrong probability estimate. Decimal odds of 1.54 on a 0.65 favorite and around 2.00 on a coin flip are the everyday reference points.`,
          `Kelly bet size climbs faster than most bettors expect, because on a binary share it equals your edge divided by (1 − your side's price): a 4-point edge on a 0.65 YES (decimal odds near 1.54, a 69% estimate) reads 11.43% of bankroll, and the same 4 points on a 0.50 coin flip reads 8.00%, which is why fractional Kelly is the norm. Expect American odds around −186 on a 0.65 YES and roughly even-money near 0.50. Treat any EV% above +10% (the Strong +EV band) on a deep market with healthy skepticism.`
        ],
        execution: [
          `Workflow: 1) Form a probability estimate before opening the market, then enter the live YES price and your stake. 2) Read Your edge vs market and EV%; proceed only if both are clearly positive. 3) Take the Kelly bet size, halve or quarter it, and set that as your stake. 4) Place the bet on the chosen side. 5) Log the entry price, your estimate, and the EV the tool showed.`,
          `To manage the position: 1) Watch the market price as new information arrives. 2) When it moves your way, enter the current YES price in the Hedge at Future YES Price field, whichever side you hold. 3) If Locked profit (both outcomes) is still positive after the taker fee on the hedge leg, place the hedge to bank a guaranteed return. 4) Otherwise hold to resolution. Compare the risk-reward of holding versus hedging with the <a href="/tp-sl-calculator/#risk-reward-calculator">risk/reward calculator</a>.`
        ],
        hygiene: [
          `Your probability estimate is the only input that is truly yours, keep it honest and dated. Re-enter the YES price each session, because Polymarket prices move continuously and a number from yesterday makes every downstream row (edge, EV, Kelly) wrong. When fresh news drops, update your estimate first, then re-read whether the edge still survives the new market price.`,
          `Maintain a betting log: market, date, entry YES price, your estimate, the EV% and Kelly fraction shown, your actual stake, and the resolved outcome. Over dozens of bets, comparing realized return against the modeled EV reveals whether your probability estimates are genuinely calibrated or systematically over-confident, the single most important hygiene check for any prediction-market bettor.`
        ],
        validation: [
          `Sanity-check the core arithmetic yourself: Shares purchased equals stake divided by your side's price, and each share resolves to $1, so Payout if win equals shares and Profit if win equals payout minus stake. Implied probability is just the side price times 100. If those tie out, the headline figures are trustworthy; convert any stake or share amounts you doubt with the <a href="/converter/">crypto converter</a>.`,
          `Validate the EV with the textbook formula: EV equals your side's true probability times Profit if win, minus (1 − that probability) times Loss if lose. Your edge vs market is simply your probability minus the implied probability, and Kelly follows f = (b·p − q) / b with b = decimal odds − 1. EV and edge always carry the same sign, because both come down to your estimate versus the price: if edge reads zero, EV reads zero too, which usually means you typed the market price in as your estimate, so fix the estimate before trusting the verdict.`
        ],
      },
      ru: {
        interpret: [
          `Главное число — Прибыль при выигрыше (ваши доли минус ставка), а под ним множитель десятичного коэффициента, EV% и рейтинг (Strong +EV, Positive EV, Marginal или Negative EV). Считайте этот рейтинг настоящим вердиктом: он сравнивает вашу оценку вероятности ДА с рыночной ценой, а не просто выплату. Крупная прибыль на маловероятном 0,10 всё равно получит метку Negative EV, если ваше преимущество не оправдывает коэффициент.`,
          `Ниже читайте Подразумеваемую вероятность как рыночную цену в процентах, затем Ваше преимущество против рынка — вашу оценку минус подразумеваемую вероятность. Положительное преимущество — это весь смысл ставки. Сверьте Размер ставки по Келли (% банка) с дисциплинированным планом ставок; если Келли около нуля или отрицательный, эксплуатируемого зазора нет. Для определения размера сочетайте это с <a href="/trade-expectancy-calculator/#kelly-calculator">калькулятором критерия Келли</a>.`
        ],
        scenarios: [
          `Оценка направленной ставки — основной сценарий: введите рыночную цену ДА (например, 0,65), свою оценку вероятности ДА и ставку. Калькулятор выдаёт Купленные доли, Выплату при выигрыше, Прибыль при выигрыше, Убыток при проигрыше и EV, который говорит, превосходит ли ваш взгляд толпу. Переключите Сторону ставки на НЕТ, когда фаворит кажется переоценённым; движок автоматически пересчитывает доли против цены 1 − ДА.`,
          `Фиксация прибыли — второй сценарий: заполните необязательное поле Хедж по будущей цене ДА после движения рынка в вашу пользу. Оно показывает Требуемую ставку хеджа на противоположной стороне и Зафиксированную прибыль (оба исхода), чтобы вы рассчитали хедж, дающий одинаковую выплату при любом исходе. Прежде чем рисковать реальным капиталом, проверьте доли ставки <a href="/position-size-calculator/">калькулятором размера позиции</a>.`
        ],
        checklist: [
          `Перед ставкой: 1) Убедитесь, что цена ДА — это живая исполняемая цена, а не устаревшая середина. 2) Задайте оценку вероятности из независимого анализа, никогда — из цены, которую пытаетесь обыграть. 3) Проверьте, что Ваше преимущество против рынка уверенно положительное, а не в пределах погрешности округления. 4) Прочтите Размер ставки по Келли и ставьте не более его доли, ведь полный Келли крайне волатилен на бинарных исходах.`,
          `Перед хеджем: 1) Введите текущую цену ДА в поле Хедж по будущей цене YES, на какой бы стороне вы ни стояли (цену противоположной стороны инструмент считает сам), и убедитесь, что Зафиксированная прибыль (оба исхода) действительно положительная. 2) Учтите тейкерскую комиссию, которую Polymarket берёт при покупке в большинстве категорий (с выигрыша комиссии нет); этот снимок её не вычитает. 3) Проверьте, что ликвидность рынка позволяет исполнить и вход, и хедж без сдвига цены. 4) Пересчитайте, если цена ДА сместится до размещения любой из ног.`
        ],
        mistakes: [
          `Главная ошибка — привязать оценку вероятности к самой рыночной цене: тогда преимущество механически почти нулевое, а EV бессмысленен. Весь смысл — независимый прогноз. Вторая — ставить полный Келли: на бинарном рынке один проигрыш по полному Келли может стереть большую часть банка, поэтому большинство дисциплинированных игроков используют четверть или половину Размера ставки по Келли, что показывает инструмент.`,
          `Ещё одна ошибка — игнорировать комиссии и риск разрешения. Строка Прибыль при выигрыше — валовая; Polymarket берёт тейкерскую комиссию при покупке в большинстве категорий (около 1,4% ставки на политической акции по 0,65; с выигрыша — ничего), а споры UMA могут задержать или перевернуть разрешение, так что тонкое преимущество +EV может исчезнуть. Наконец, не путайте Подразумеваемую вероятность (цену) с вашей истинной вероятностью — разница и есть преимущество, а считать их одним числом полностью лишает калькулятор смысла.`
        ],
        benchmarks: [
          `На ликвидных выборных или спортивных рынках преимущества над ценой обычно малы: настоящий зазор в 2–5% между вашей оценкой и Подразумеваемой вероятностью — это уже сильный, торгуемый сигнал, а любое заявление о преимуществе 20%+ на активно торгуемом рынке почти всегда означает неверную оценку вероятности. Десятичные коэффициенты 1,54 на фаворите 0,65 и около 2,00 на броске монеты — повседневные ориентиры.`,
          `Размер ставки по Келли растёт быстрее, чем обычно ждут, потому что на бинарной доле он равен вашему преимуществу, делённому на (1 − цена вашей стороны): 4 пункта преимущества на ДА по 0,65 (десятичный коэффициент около 1,54, оценка 69%) дают 11,43% банка, а те же 4 пункта на броске монеты по 0,50 — 8,00%, поэтому дробный Келли — норма. Ожидайте американский коэффициент около −186 на ДА 0,65 и почти равные шансы около 0,50. Относитесь скептически к любому EV% выше +10% (полоса Strong +EV) на глубоком рынке.`
        ],
        execution: [
          `Процесс: 1) Сформируйте оценку вероятности до открытия рынка, затем введите живую цену ДА и свою ставку. 2) Прочтите Ваше преимущество против рынка и EV%; продолжайте, только если оба явно положительны. 3) Возьмите Размер ставки по Келли, разделите пополам или на четыре и задайте это как ставку. 4) Разместите ставку на выбранную сторону. 5) Запишите цену входа, свою оценку и показанный EV.`,
          `Для управления позицией: 1) Следите за ценой по мере поступления новой информации. 2) Когда она движется в вашу пользу, введите текущую цену ДА в поле Хедж по будущей цене YES, на какой бы стороне вы ни стояли. 3) Если Зафиксированная прибыль (оба исхода) остаётся положительной после тейкерской комиссии на ноге хеджа, разместите хедж, чтобы зафиксировать гарантированную доходность. 4) Иначе держите до разрешения. Сравните соотношение риск/доходность удержания и хеджа с <a href="/tp-sl-calculator/#risk-reward-calculator">калькулятором риск/доходность</a>.`
        ],
        hygiene: [
          `Ваша оценка вероятности — единственный по-настоящему ваш ввод: держите её честной и датированной. Заново вводите цену ДА в каждой сессии, ведь цены Polymarket движутся непрерывно, и вчерашнее число делает неверной каждую производную строку (преимущество, EV, Келли). Когда выходит свежая новость, сначала обновите оценку, затем проверьте, выживает ли преимущество при новой рыночной цене.`,
          `Ведите журнал ставок: рынок, дата, цена входа ДА, ваша оценка, показанные EV% и доля Келли, ваша фактическая ставка и итоговый исход. На десятках ставок сравнение реализованной доходности с смоделированным EV показывает, действительно ли ваши оценки вероятности калиброваны или систематически переоценены — важнейшая проверка гигиены для любого игрока рынков предсказаний.`
        ],
        validation: [
          `Проверьте базовую арифметику сами: Купленные доли равны ставке, делённой на цену вашей стороны, и каждая доля разрешается в $1, поэтому Выплата при выигрыше равна долям, а Прибыль при выигрыше — выплате минус ставка. Подразумеваемая вероятность — это просто цена стороны умножить на 100. Если сходится, главные цифры надёжны; переведите любые суммы или доли, в которых сомневаетесь, <a href="/converter/">крипто-конвертером</a>.`,
          `Проверьте EV учебной формулой: EV равен истинной вероятности вашей стороны умножить на Прибыль при выигрыше, минус (1 − эта вероятность) умножить на Убыток при проигрыше. Ваше преимущество против рынка — это просто ваша вероятность минус подразумеваемая, а Келли следует f = (b·p − q) / b, где b = десятичный коэффициент − 1. EV и преимущество всегда одного знака, ведь оба зависят от того, где ваша оценка относительно цены: если преимущество равно нулю, то и EV равен нулю, и чаще всего это значит, что вы ввели рыночную цену как свою оценку, — исправьте оценку, прежде чем доверять вердикту.`
        ],
      },
  },
  'tax-loss-harvesting-calculator': {
      en: {
        interpret: [
          `The hero figure is Estimated Tax Savings, the dollars you keep, not the size of your loss. Read it next to Total Harvestable Losses: the savings equal the deductible portion multiplied by your tax bracket. A coin only feeds that number if its Current Value sits below its Cost Basis and no wash sale flags it. The Position Breakdown shows each coin's unrealized gain or loss, so check which red lines actually became a Harvestable Loss row.`,
          `Total Unrealized Gains matters as much as losses here. Harvested losses first offset those gains dollar-for-dollar, and only up to $3,000 of any net loss spills over against ordinary income in one year. So the savings shown can come from cancelling a gain or from that capped deduction. Cross-check the gains side with the <a href="/profit-calculator/">profit calculator</a> so you know exactly what you are offsetting before you sell.`
        ],
        scenarios: [
          `A bear-market portfolio is the headline use case: you are deep red on BTC, ETH, and SOL, and want to know how much of that paper loss converts to cash savings. Load up to five positions with buy price, current price, and quantity, set your Tax Bracket and Filing Status, and the Estimated Tax Savings hero tells you the realistic benefit of selling now versus holding.`,
          `The mixed-bag scenario is more common: one big winner sitting on a gain, a couple of losers underwater. Here harvesting is about offsetting that taxable gain rather than chasing the $3,000 deduction. Enter every lot, watch Total Harvestable Losses absorb Total Unrealized Gains, then plan rebuys with the <a href="/dca-calculator/">DCA calculator</a> so you re-enter exposure without tripping the wash sale window.`
        ],
        checklist: [
          `Before you sell: 1) Enter the real cost basis per lot, including fees, not the round number you remember. 2) Pull a live current price for each coin. 3) Set the correct Tax Bracket and Filing Status, since the savings scale directly with the bracket. 4) Open the optional Sell date and Re-buy date fields on any position you plan to repurchase so the tool can flag a wash sale.`,
          `After calculating: confirm which positions actually produced a Harvestable Loss row, a coin in profit contributes nothing. If a Wash sale triggered banner appears, that loss is disallowed and excluded from the total, so push the planned rebuy past 30 days. Note that net losses above gains are capped at $3,000 per year against ordinary income; the rest carries forward, which this single-year snapshot does not model.`
        ],
        mistakes: [
          `The biggest mistake is harvesting a position you intend to rebuy immediately. Selling for the loss then buying back within 30 days triggers the wash sale check, the loss is disallowed and rolled into the new cost basis, and your Estimated Tax Savings on that lot drops to zero. The calculator flags this only if you fill in both the Sell date and Re-buy date, so use those fields when a rebuy is planned.`,
          `The second error is overstating the deduction. Many users assume all losses reduce ordinary income, but losses first cancel gains and only up to $3,000 of the remainder is deductible per year. Entering a guessed cost basis is just as costly, if your buy price is wrong, the unrealized loss and every downstream figure, including tax savings, is wrong by the same margin.`
        ],
        benchmarks: [
          `Realistic US federal brackets run 12%, 22%, 24%, 32%, 35%, and 37%, which are the presets here, so a $10,000 harvestable loss saves roughly $2,400 at the 24% bracket once it offsets gains. The annual ordinary-income deduction cap is fixed at $3,000 whether you file Single or Married, so net losses beyond your gains plus $3,000 produce no extra savings this year, they carry forward instead.`,
          `In a typical bear year, a diversified crypto book might show 20–50% of positions underwater enough to harvest. Wash sale windows are 30 days before and after the sale in jurisdictions that apply the rule. Remember US crypto is currently classified as property, not a security, so the strict wash sale rule may not bind, confirm with the <a href="/tax-calculator/">crypto tax calculator</a> and a professional for your region.`
        ],
        execution: [
          `Workflow: 1) List every lot you might sell, one per position, with accurate buy price, current price, and quantity. 2) Set Tax Bracket and Filing Status. 3) Read Total Harvestable Losses and how much of it offsets Total Unrealized Gains. 4) For any coin you want to keep exposure to, enter Sell date and Re-buy date to test the wash sale check. 5) Sell only the lots whose Harvestable Loss survives that check.`,
          `Sequence the harvest so the larger losses land in years with larger gains to offset. Capture the loss now, then re-establish the position after 30 days, or rotate into a similar-but-not-identical asset to stay invested. Size that re-entry with the <a href="/position-size-calculator/">position size calculator</a> so you rebuild exposure deliberately rather than dumping the full proceeds back in at once.`
        ],
        hygiene: [
          `Cost basis is the input that decays fastest. Update each position's buy price from your actual fills and fees, not memory, and refresh the current price right before you act, a stale quote can flip a Harvestable Loss into a small gain and erase the whole rationale. Keep one row per tax lot rather than blending averages, because partial-lot selling changes which losses you can actually realize.`,
          `Re-run the tool whenever your bracket changes, and at year-end before the December selling deadline; the $3,000 cap is built in and Filing Status does not move the result, so if the law changes the cap, the tool's figure will not follow. Log the harvested amount, the gains it offset, and the planned rebuy date for each lot so next year you can verify the wash sale window cleared. Treat the snapshot as a single-year view; carryforward losses need to be tracked separately across tax years.`
        ],
        validation: [
          `Sanity-check the math by hand: for each red position, Harvestable Loss should equal cost basis minus current value, where cost basis is buy price times quantity. Total Harvestable Losses is just those summed across positions that are not wash-sale flagged. If a coin shows a loss in the breakdown but no Harvestable Loss row, a wash sale disallowed it, confirm the date gap is 30 days or less.`,
          `Verify the savings figure: it equals the effective deduction times your bracket. The effective deduction is your gains offset plus the smaller of net losses or $3,000. So at a 24% bracket, $5,000 of harvestable loss against $2,000 of gains deducts $2,000 plus the $3,000 cap, saving about $1,200. Cross-check your overall liability with the <a href="/tax-calculator/">tax calculator</a> before treating the number as final.`
        ],
      },
      ru: {
        interpret: [
          `Главный показатель — Оценочная налоговая экономия, то есть доллары, которые вы оставляете себе, а не размер вашего убытка. Читайте его рядом с Общими убытками к фиксации: экономия равна вычитаемой части, умноженной на вашу налоговую ставку. Монета питает это число только если её Текущая стоимость ниже Себестоимости и ни один wash sale её не помечает. Разбивка по позициям показывает нереализованную прибыль или убыток каждой монеты, поэтому проверьте, какие красные строки действительно стали строкой Убыток к фиксации.`,
          `Общая нереализованная прибыль здесь важна не меньше убытков. Зафиксированные убытки сначала компенсируют эту прибыль доллар за доллар, и лишь до 3000 долларов любого чистого убытка переносится против обычного дохода за год. Поэтому показанная экономия может идти от обнуления прибыли или от этого ограниченного вычета. Сверьте сторону прибыли с <a href="/profit-calculator/">калькулятором прибыли</a>, чтобы знать, что именно вы компенсируете перед продажей.`
        ],
        scenarios: [
          `Портфель медвежьего рынка — основной случай: вы глубоко в минусе по BTC, ETH и SOL и хотите знать, сколько этого бумажного убытка превращается в денежную экономию. Загрузите до пяти позиций с ценой покупки, текущей ценой и количеством, задайте Налоговую ставку и Статус подачи, и Оценочная налоговая экономия покажет реальную выгоду продажи сейчас против удержания.`,
          `Смешанный сценарий встречается чаще: один крупный победитель в прибыли и пара проигравших под водой. Здесь фиксация убытков нужна для компенсации этой налогооблагаемой прибыли, а не для погони за вычетом в 3000 долларов. Введите каждый лот, посмотрите, как Общие убытки к фиксации поглощают Общую нереализованную прибыль, затем планируйте обратные покупки с <a href="/dca-calculator/">калькулятором DCA</a>, чтобы войти заново, не задев окно wash sale.`
        ],
        checklist: [
          `Перед продажей: 1) Введите реальную себестоимость по каждому лоту, включая комиссии, а не круглое число по памяти. 2) Возьмите живую текущую цену каждой монеты. 3) Задайте правильную Налоговую ставку и Статус подачи, так как экономия напрямую масштабируется со ставкой. 4) Откройте необязательные поля Дата продажи и Дата обратной покупки на любой позиции, которую планируете выкупить, чтобы инструмент мог пометить wash sale.`,
          `После расчёта: подтвердите, какие позиции действительно дали строку Убыток к фиксации — монета в прибыли не вносит ничего. Если появляется баннер wash sale сработал, этот убыток не допускается и исключается из суммы, поэтому отодвиньте планируемый выкуп за пределы 30 дней. Учтите, что чистые убытки сверх прибыли ограничены 3000 долларов в год против обычного дохода; остаток переносится, что этот одногодичный снимок не моделирует.`
        ],
        mistakes: [
          `Главная ошибка — фиксировать позицию, которую вы намерены сразу выкупить. Продажа ради убытка и обратная покупка в течение 30 дней запускает проверку wash sale, убыток не допускается и добавляется к новой себестоимости, а ваша Оценочная налоговая экономия по этому лоту падает до нуля. Калькулятор помечает это только если вы заполните и Дату продажи, и Дату обратной покупки, поэтому используйте эти поля, когда планируете выкуп.`,
          `Вторая ошибка — завышать вычет. Многие полагают, что все убытки снижают обычный доход, но убытки сначала обнуляют прибыль, и лишь до 3000 долларов остатка вычитается за год. Ввести угаданную себестоимость столь же дорого — если цена покупки неверна, нереализованный убыток и каждый производный показатель, включая налоговую экономию, ошибочны на ту же величину.`
        ],
        benchmarks: [
          `Реалистичные федеральные ставки США — 12%, 22%, 24%, 32%, 35% и 37%, это пресеты здесь, поэтому убыток к фиксации в 10 000 долларов экономит примерно 2400 долларов на ставке 24% после компенсации прибыли. Годовой лимит вычета против обычного дохода зафиксирован на 3000 долларов независимо от того, подаёте ли вы как Холостой или Женатый, поэтому чистые убытки сверх вашей прибыли плюс 3000 долларов не дают дополнительной экономии в этом году — они переносятся.`,
          `В типичный медвежий год диверсифицированная криптокнига может показывать 20–50% позиций достаточно глубоко под водой для фиксации. Окна wash sale составляют 30 дней до и после продажи в юрисдикциях, применяющих правило. Помните, что крипто в США сейчас классифицируется как имущество, а не ценная бумага, поэтому строгое правило может не действовать — уточните в <a href="/tax-calculator/">крипто-налоговом калькуляторе</a> и у специалиста для вашего региона.`
        ],
        execution: [
          `Рабочий процесс: 1) Перечислите каждый лот, который можете продать, по одному на позицию, с точной ценой покупки, текущей ценой и количеством. 2) Задайте Налоговую ставку и Статус подачи. 3) Прочтите Общие убытки к фиксации и сколько из них компенсирует Общую нереализованную прибыль. 4) Для любой монеты, по которой хотите сохранить экспозицию, введите Дату продажи и Дату обратной покупки, чтобы проверить wash sale. 5) Продавайте только лоты, чей Убыток к фиксации переживает эту проверку.`,
          `Выстраивайте фиксацию так, чтобы более крупные убытки попадали в годы с более крупной прибылью для компенсации. Зафиксируйте убыток сейчас, затем восстановите позицию через 30 дней или перейдите в похожий, но не идентичный актив, чтобы остаться в рынке. Рассчитайте этот повторный вход с <a href="/position-size-calculator/">калькулятором размера позиции</a>, чтобы восстанавливать экспозицию обдуманно, а не вкладывать всю выручку разом.`
        ],
        hygiene: [
          `Себестоимость — вход, устаревающий быстрее всего. Обновляйте цену покупки каждой позиции из реальных исполнений и комиссий, а не по памяти, и обновляйте текущую цену прямо перед действием — устаревшая котировка может превратить Убыток к фиксации в небольшую прибыль и стереть весь смысл. Держите одну строку на налоговый лот, а не смешивайте средние, потому что частичная продажа лота меняет, какие убытки вы реально можете зафиксировать.`,
          `Перезапускайте инструмент при изменении вашей ставки и в конце года до декабрьского срока продажи; лимит в 3000 долларов зашит в расчёт, а Статус подачи на результат не влияет, поэтому если закон изменит лимит, цифра инструмента за ним не последует. Записывайте зафиксированную сумму, компенсированную прибыль и планируемую дату выкупа по каждому лоту, чтобы в следующем году подтвердить, что окно wash sale закрылось. Считайте снимок одногодичным; перенесённые убытки нужно отслеживать отдельно между налоговыми годами.`
        ],
        validation: [
          `Проверьте математику вручную: для каждой красной позиции Убыток к фиксации должен равняться себестоимости минус текущая стоимость, где себестоимость — цена покупки умножить на количество. Общие убытки к фиксации — это просто их сумма по позициям, не помеченным wash sale. Если монета показывает убыток в разбивке, но без строки Убыток к фиксации, его отклонил wash sale — подтвердите, что разрыв дат составляет 30 дней или меньше.`,
          `Проверьте показатель экономии: он равен эффективному вычету, умноженному на вашу ставку. Эффективный вычет — это ваша компенсация прибыли плюс меньшее из чистых убытков или 3000 долларов. Так на ставке 24% убыток к фиксации в 5000 долларов против 2000 долларов прибыли вычитает 2000 плюс лимит 3000 долларов, экономя около 1200 долларов. Сверьте общую обязанность с <a href="/tax-calculator/">налоговым калькулятором</a>, прежде чем считать число окончательным.`
        ],
      },
  },
  'validator-calculator': {
      en: {
        interpret: [
          `The headline is Annual Net Profit, your net rewards in USD minus the operating costs (the monthly hardware fee × 12). Read it alongside the ROI percentage right beneath it, which divides that profit by your Stake Value (stake × token price). A green +ROI on a large stake can still be a thin yield, so judge the percentage, not just the dollar figure. The Break-Even row shows how many months of net profit it takes to recoup your annual server cost.`,
          `Below the hero, Gross Rewards is stake × APY × uptime in tokens, and Net Rewards (after commission) strips the commission slice. Watch the Slashing Probability (1 yr) and Expected slash loss rows, these are tail risks the profit number ignores. The Self-Stake vs Delegate block compares your solo Net Profit to Delegate Rewards at a flat 10% fee, telling you whether running infrastructure beats simply delegating your <a href="/staking-calculator/">staked tokens</a>.`
        ],
        scenarios: [
          `Solo Ethereum staking is the classic case: pick Ethereum, enter 32 ETH, the ETH price, ~2.8% APY, and your $50/month VPS at 99.5% uptime, with commission at 0% since you take all the rewards. The calculator shows whether modest ETH yield clears server costs, and the Break-Even row tells you when the node pays for its hosting. Compare the Self-Stake Net Profit against Delegate Rewards to see if running hardware is even worth it versus a pool.`,
          `Professional operators use it differently: load the SOL Validator preset (50,000 SOL, ~7% APY, $300/month hardware, 8% commission) to model a node that earns a fee on delegated stake. Bump the stake and tweak commission to find the delegation volume where margins turn healthy. The DOT Nominator preset shows the no-hardware, delegation-only path on Polkadot. For the dollar yield in isolation, cross-check with the <a href="/apy-apr-calculator/">APY calculator</a>.`
        ],
        checklist: [
          `Before committing capital: 1) Pick the right Network so the slashing-risk and slash-loss estimates match your chain. 2) Use a realistic APY, not the headline marketing rate, staking yields fall as more validators join. 3) Enter the true all-in monthly hardware cost (VPS, backups, monitoring, not just the base instance). 4) Set commission to 0% for solo staking, or your real fee if you accept delegations. 5) Use an honest uptime figure; 99.5% is good, 100% is optimistic.`,
          `After calculating: confirm Annual Net Profit is positive and that the ROI percentage beats what you'd earn by simply delegating, shown in the Self-Stake vs Delegate block. Check the Break-Even row is comfortably under a year. Read the Slashing Probability and Expected slash loss as a worst-case haircut, if a single slash event would erase several years of profit, the leverage of running solo may not be worth it versus a managed pool.`
        ],
        mistakes: [
          `The biggest mistake is plugging in a too-high APY. Staking rewards dilute as total staked supply grows, so last year's rate overstates forward yield, the defaults here (ETH 2.8%, SOL 6.8%, ATOM 17%) are deliberately conservative. The second is forgetting that hardware cost is entered per month but charged annually inside the model: a $300/month box is $3,600 in Operating Costs, which can quietly turn a positive gross yield into a negative Net Profit on a small stake.`,
          `Another error is ignoring the slashing rows. The profit figure assumes nothing goes wrong, but the Expected slash loss line prices a small annual chance of penalty, far higher on Cosmos and Polkadot (~1.5–2%/yr) than Ethereum. Finally, don't confuse commission direction: it's the cut you take from delegators' rewards, so a solo staker keeps 100% and must set it to 0%, while an operator's commission raises their take but doesn't change a delegator's own yield.`
        ],
        benchmarks: [
          `Realistic post-cycle staking yields cluster by chain: Ethereum ~2.5–4%, Solana ~6–8%, Avalanche ~6–7%, Polkadot ~12–15%, and Cosmos ~15–18%. Higher nominal APYs on inflationary chains partly compensate for token dilution, so a 17% ATOM yield is not three times richer than 6% ETH in real terms. Solo validator hardware runs roughly $20–100/month on a reliable VPS; a high-throughput Solana node needs $200–400/month of dedicated bandwidth and NVMe.`,
          `Validator commission typically sits between 5% and 10% on most networks, which is why the Delegate Rewards row models a flat 10% fee. Slashing is rare but real: Ethereum solo penalties are tiny (well under 0.1%/yr probability here), while Cosmos and Polkadot carry materially higher rates and steeper loss fractions. For bare-metal setups, fold your power draw into the cost using the <a href="/mining-calculator/">electricity cost calculator</a> before trusting the Net Profit figure.`
        ],
        execution: [
          `Workflow: 1) Select the Network to anchor slashing assumptions. 2) Enter your real stake size and the current token price so Stake Value and ROI are grounded. 3) Set APY from a recent on-chain dashboard, not a marketing page. 4) Add your all-in monthly hosting cost and a conservative uptime. 5) Read Annual Net Profit, ROI, and Break-Even together, then check the Self-Stake vs Delegate block to confirm running a node beats delegating.`,
          `Treat the run as a go/no-go gate. If Net Profit is negative or Break-Even exceeds a year on a stake you'd hold anyway, delegating is usually the rational choice, the Delegate Rewards row quantifies that alternative directly. If you do proceed, re-run the model whenever the token price or network APY shifts meaningfully, since both move the ROI denominator and the reward stream at the same time.`
        ],
        hygiene: [
          `Keep the inputs fresh: token price and APY are the two fastest-moving assumptions, and both feed every dollar figure on the page. Pull APY from a live validator dashboard rather than the cached default, because real yields drift down as more stake comes online. Log your actual monthly server invoices so the Operating Costs line reflects backups, monitoring, and bandwidth overages, not just the advertised base instance price.`,
          `Revisit your uptime and commission assumptions quarterly. A few days of downtime over a year quietly shaves the uptime multiplier off Gross Rewards, and a commission change reshapes Net Rewards for any delegated stake. When you compare solo economics against a pool, periodically refresh the Delegate Rewards comparison too, since pool fees and your own <a href="/profit-calculator/">staking ROI</a> both shift with market conditions.`
        ],
        validation: [
          `Sanity-check the math by hand: Gross Rewards in tokens equals stake × (APY/100) × (uptime/100), and Net Rewards multiplies that by (1 − commission/100). Multiply Net Rewards by the token price, subtract Operating Costs (monthly hardware × 12), and you should land on the Annual Net Profit shown. ROI is simply that profit divided by Stake Value (stake × price), expressed as a percentage, verify it moves inversely when you raise the stake at a fixed dollar profit.`,
          `Cross-check the Break-Even row: it equals Operating Costs divided by monthly net profit, so it should equal twelve when your annual net profit roughly matches your annual hosting bill. If Break-Even reads a dash, your monthly net profit is zero or negative and the node never recoups its cost. For the underlying compounding of reinvested rewards, confirm the headline against a <a href="/break-even-calculator/">break-even calculator</a> to triangulate the payback period.`
        ],
      },
      ru: {
        interpret: [
          `Главный результат — Годовая чистая прибыль: ваши чистые вознаграждения в USD минус операционные расходы (месячная плата за оборудование × 12). Читайте её вместе с процентом ROI прямо под ней, который делит эту прибыль на Стоимость стейка (стейк × цена токена). Зелёный +ROI на крупном стейке всё равно может быть тонкой доходностью, поэтому оценивайте процент, а не только сумму в долларах. Строка Окупаемость показывает, сколько месяцев чистой прибыли нужно, чтобы вернуть годовую стоимость сервера.`,
          `Под главным блоком Валовые вознаграждения — это стейк × APY × аптайм в токенах, а Чистые вознаграждения (после комиссии) убирают долю комиссии. Следите за строками Вероятность слэшинга (1 год) и Ожидаемый убыток от слэшинга — это хвостовые риски, которые цифра прибыли игнорирует. Блок Соло-стейк vs Делегирование сравнивает вашу соло-Чистую прибыль с Вознаграждениями делегирования при фиксированной комиссии 10%, показывая, выгоднее ли держать инфраструктуру, чем просто делегировать свои <a href="/staking-calculator/">застейканные токены</a>.`
        ],
        scenarios: [
          `Соло-стейкинг Ethereum — классический случай: выберите Ethereum, введите 32 ETH, цену ETH, ~2,8% APY и ваш VPS за $50/мес при аптайме 99,5%, комиссия 0%, так как все вознаграждения ваши. Калькулятор показывает, покрывает ли скромная доходность ETH стоимость сервера, а строка Окупаемость говорит, когда нода окупает свой хостинг. Сравните Чистую прибыль соло-стейка с Вознаграждениями делегирования, чтобы понять, стоит ли вообще держать оборудование против пула.`,
          `Профессиональные операторы используют его иначе: загрузите пресет SOL Validator (50 000 SOL, ~7% APY, $300/мес оборудование, 8% комиссии), чтобы смоделировать ноду, зарабатывающую комиссию на делегированном стейке. Увеличивайте стейк и подстраивайте комиссию, чтобы найти объём делегирования, при котором маржа становится здоровой. Пресет DOT Nominator показывает путь без оборудования, только делегирование, на Polkadot. Для доходности в долларах отдельно сверьтесь с <a href="/apy-apr-calculator/">калькулятором APY</a>.`
        ],
        checklist: [
          `Перед вложением капитала: 1) Выберите правильную Сеть, чтобы оценки слэшинга соответствовали вашей цепочке. 2) Используйте реалистичный APY, а не маркетинговую ставку — доходность падает по мере прихода новых валидаторов. 3) Введите реальную полную месячную стоимость оборудования (VPS, бэкапы, мониторинг, а не только базовый инстанс). 4) Поставьте комиссию 0% для соло-стейкинга или вашу реальную комиссию, если принимаете делегирование. 5) Используйте честный аптайм; 99,5% хорошо, 100% оптимистично.`,
          `После расчёта: убедитесь, что Годовая чистая прибыль положительна и процент ROI превышает то, что вы бы получили простым делегированием, показанным в блоке Соло-стейк vs Делегирование. Проверьте, что строка Окупаемость комфортно ниже года. Читайте Вероятность слэшинга и Ожидаемый убыток как худший вариант потерь — если одно событие слэшинга стирает несколько лет прибыли, рычаг соло-запуска может не оправдаться против управляемого пула.`
        ],
        mistakes: [
          `Главная ошибка — ввести слишком высокий APY. Стейкинговые вознаграждения размываются по мере роста общего застейканного предложения, поэтому прошлогодняя ставка завышает будущую доходность — значения по умолчанию здесь (ETH 2,8%, SOL 6,8%, ATOM 17%) намеренно консервативны. Вторая — забыть, что стоимость оборудования вводится за месяц, но берётся в модели за год: машина за $300/мес — это $3 600 в Операционных расходах, что может тихо превратить положительную валовую доходность в отрицательную Чистую прибыль на малом стейке.`,
          `Ещё одна ошибка — игнорировать строки слэшинга. Цифра прибыли предполагает, что всё идёт гладко, но строка Ожидаемый убыток от слэшинга оценивает небольшой годовой шанс штрафа — гораздо выше на Cosmos и Polkadot (~1,5–2%/год), чем на Ethereum. Наконец, не путайте направление комиссии: это доля, которую вы берёте из вознаграждений делегаторов, поэтому соло-стейкер оставляет 100% и должен поставить 0%, тогда как комиссия оператора повышает его долю, но не меняет собственную доходность делегатора.`
        ],
        benchmarks: [
          `Реалистичная доходность стейкинга группируется по цепочкам: Ethereum ~2,5–4%, Solana ~6–8%, Avalanche ~6–7%, Polkadot ~12–15% и Cosmos ~15–18%. Более высокие номинальные APY на инфляционных цепочках частично компенсируют размытие токена, поэтому 17% ATOM не в три раза богаче 6% ETH в реальном выражении. Оборудование соло-валидатора стоит примерно $20–100/мес на надёжном VPS; высокопроизводительной ноде Solana нужно $200–400/мес выделенного канала и NVMe.`,
          `Комиссия валидатора обычно лежит между 5% и 10% в большинстве сетей, поэтому строка Вознаграждения делегирования моделирует фиксированную комиссию 10%. Слэшинг редок, но реален: соло-штрафы Ethereum крошечные (здесь сильно ниже 0,1%/год), тогда как Cosmos и Polkadot несут заметно более высокие ставки и более крутые доли потерь. Для bare-metal-сборок включите своё энергопотребление в стоимость через <a href="/mining-calculator/">калькулятор стоимости электроэнергии</a>, прежде чем доверять цифре Чистой прибыли.`
        ],
        execution: [
          `Рабочий процесс: 1) Выберите Сеть, чтобы закрепить допущения по слэшингу. 2) Введите реальный размер стейка и текущую цену токена, чтобы Стоимость стейка и ROI имели основу. 3) Задайте APY из свежей он-чейн панели, а не маркетинговой страницы. 4) Добавьте полную месячную стоимость хостинга и консервативный аптайм. 5) Читайте Годовую чистую прибыль, ROI и Окупаемость вместе, затем проверьте блок Соло-стейк vs Делегирование, чтобы подтвердить, что запуск ноды выгоднее делегирования.`,
          `Относитесь к расчёту как к воротам go/no-go. Если Чистая прибыль отрицательна или Окупаемость превышает год на стейке, который вы бы держали в любом случае, делегирование обычно рациональнее — строка Вознаграждения делегирования прямо измеряет эту альтернативу. Если продолжаете, пересчитывайте модель каждый раз, когда цена токена или APY сети существенно меняются, поскольку оба одновременно двигают знаменатель ROI и поток вознаграждений.`
        ],
        hygiene: [
          `Держите данные свежими: цена токена и APY — две самые быстро меняющиеся переменные, и обе питают каждую долларовую цифру на странице. Берите APY с живой панели валидатора, а не из кэшированного значения по умолчанию, потому что реальная доходность снижается по мере прихода нового стейка. Логируйте реальные месячные счета за сервер, чтобы строка Операционных расходов отражала бэкапы, мониторинг и перерасход трафика, а не только заявленную базовую цену инстанса.`,
          `Пересматривайте допущения по аптайму и комиссии ежеквартально. Несколько дней простоя за год тихо срезают множитель аптайма из Валовых вознаграждений, а изменение комиссии перестраивает Чистые вознаграждения для любого делегированного стейка. Когда сравниваете соло-экономику с пулом, периодически обновляйте и сравнение Вознаграждений делегирования, поскольку и комиссии пула, и ваш собственный <a href="/profit-calculator/">ROI стейкинга</a> меняются с рыночными условиями.`
        ],
        validation: [
          `Проверьте математику вручную: Валовые вознаграждения в токенах = стейк × (APY/100) × (аптайм/100), а Чистые вознаграждения умножают это на (1 − комиссия/100). Умножьте Чистые вознаграждения на цену токена, вычтите Операционные расходы (месячное оборудование × 12) — и вы должны получить показанную Годовую чистую прибыль. ROI — это просто та прибыль, делённая на Стоимость стейка (стейк × цена), в процентах; убедитесь, что он движется обратно при росте стейка с фиксированной долларовой прибылью.`,
          `Сверьте строку Окупаемость: она равна Операционным расходам, делённым на месячную чистую прибыль, поэтому должна давать двенадцать, когда ваша годовая чистая прибыль примерно совпадает с годовым счётом за хостинг. Если Окупаемость показывает прочерк, ваша месячная чистая прибыль равна нулю или отрицательна, и нода никогда не окупает свою стоимость. Для базового сложного процента реинвестированных вознаграждений подтвердите главную цифру через <a href="/break-even-calculator/">калькулятор окупаемости</a>, чтобы триангулировать срок окупаемости.`
        ],
      },
  },
};
