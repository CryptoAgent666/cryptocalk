import type { CategorySlug } from './category-hubs';
import type { Lang } from '../i18n/utils';
import type { FaqItem } from '../utils/faq-schema';

/**
 * Text of the category pages: which calculator answers which question, and two questions people really ask.
 * Rewritten on 2026-12-28: the old essays still described calculators retired on 2026-12-11 (HODL vs Trade, Timestamp
 * Converter, Electricity Cost, Crypto Salary, GameFi ROI, MEV Protection…). Name only tools that exist.
 */
export interface CategoryGuide {
  guide: string[];
  faq: FaqItem[];
}

export const CATEGORY_GUIDE: Record<CategorySlug, Record<Lang, CategoryGuide>> = {
  'profit-loss': {
    en: {
      guide: [
        'Start with the Profit Calculator: enter a buy price, a sell price and an amount to see what is left after fees. Its Reverse ROI tab answers the opposite question, the price a coin has to reach for the profit you want.',
        'The Break-Even Calculator is for a position that went wrong or barely moved. The What If Calculator looks back at a past purchase. The NFT page counts the costs people forget: marketplace fee, royalty and gas.',
      ],
      faq: [
        { q: 'How much does a coin have to rise to recover a 50% loss?', a: 'By 100%. The gain you need is the loss divided by what is left: 20% down needs 25% up, 50% down needs 100% up, and 80% down needs 400% up.' },
        { q: 'Do fees matter on a small trade?', a: 'Percentage fees take the same share of any trade. At 0.1% per side, buying and selling costs about 0.2% of the amount; at 0.9% per side it is about 1.8%, so the price has to rise that much before you earn anything.' },
      ],
    },
    ru: {
      guide: [
        'Начните с калькулятора прибыли: введите цену покупки, цену продажи и сумму, и он покажет, что останется после комиссий. Вкладка «Обратный ROI» отвечает на встречный вопрос: до какой цены должна дойти монета ради нужной прибыли.',
        'Калькулятор точки безубыточности пригодится, когда позиция ушла в минус или почти не сдвинулась. «Что если» считает давнюю покупку. Страница NFT учитывает расходы, о которых забывают: комиссию площадки, роялти и газ.',
      ],
      faq: [
        { q: 'На сколько должна вырасти монета, чтобы отыграть падение на 50%?', a: 'На 100%. Нужный рост равен убытку, делённому на остаток: после −20% нужно +25%, после −50% — +100%, после −80% — +400%.' },
        { q: 'Важны ли комиссии на маленькой сделке?', a: 'Процентная комиссия забирает одну и ту же долю любой сделки. При 0,1% за сторону покупка и продажа обойдутся примерно в 0,2% суммы, при 0,9% — примерно в 1,8%. На столько цена должна вырасти, прежде чем появится прибыль.' },
      ],
    },
  },
  converters: {
    en: {
      guide: [
        'For the price of a coin in dollars, euros or another coin, use the Crypto Converter. For amounts in satoshis or gwei, the Satoshi and Gwei converters show every unit side by side together with the dollar value.',
        'The second tab of the Satoshi page covers the units of ETH, SOL and USDT. The Hashrate Converter is for mining: it turns the H/s, TH/s and EH/s of device specifications and network charts into one another.',
      ],
      faq: [
        { q: 'How many satoshis are in one bitcoin?', a: 'One hundred million. A satoshi is 0.00000001 BTC, so at a bitcoin price of $50,000 one dollar buys 2,000 satoshis.' },
        { q: 'What is a gwei?', a: 'A billionth of an ether. Gas prices on Ethereum are quoted in gwei: a plain transfer uses 21,000 units of gas, so at 1 gwei it costs 21,000 gwei, or 0.000021 ETH.' },
      ],
    },
    ru: {
      guide: [
        'Цену монеты в долларах, евро или другой монете покажет криптоконвертер. Для сумм в сатоши и gwei есть отдельные конвертеры: они выводят сразу все единицы и стоимость в долларах.',
        'На второй вкладке страницы сатоши — единицы ETH, SOL и USDT. Конвертер хешрейта нужен майнерам: он переводит друг в друга H/s, TH/s и EH/s из характеристик устройств и графиков сети.',
      ],
      faq: [
        { q: 'Сколько сатоши в одном биткоине?', a: 'Сто миллионов. Сатоши — это 0,00000001 BTC, поэтому при цене биткоина $50 000 один доллар равен 2 000 сатоши.' },
        { q: 'Что такое gwei?', a: 'Миллиардная доля эфира. В gwei указывают цену газа в Ethereum: обычный перевод тратит 21 000 единиц газа, значит при 1 gwei он стоит 21 000 gwei, или 0,000021 ETH.' },
      ],
    },
  },
  mining: {
    en: {
      guide: [
        'Use the Bitcoin Mining Calculator when you already know your miner and electricity price. The ASIC page compares models, including Litecoin, Dash and Zcash machines, and its second tab shows how long the equipment takes to pay for itself. The GPU page does the same for graphics cards and ranks coins for your card.',
        'Before you buy hardware, check two things that change later: network difficulty and the halving. A payback period that runs past the next halving has to be counted with half the block reward.',
      ],
      faq: [
        { q: 'How often does bitcoin mining difficulty change?', a: 'Every 2,016 blocks, about once in two weeks. If blocks came faster than one in ten minutes, difficulty goes up; if slower, it goes down. Your share of the reward moves the opposite way.' },
        { q: 'When is the next bitcoin halving?', a: 'At block 1,050,000, expected around April 2028. The block reward drops from 3.125 to 1.5625 BTC.' },
      ],
    },
    ru: {
      guide: [
        'Если вы уже знаете своё устройство и цену электричества, берите калькулятор майнинга биткоина. Страница ASIC сравнивает модели, включая машины для Litecoin, Dash и Zcash, а на второй вкладке считает срок окупаемости. Страница GPU делает то же для видеокарт и подсказывает, какую монету выгоднее добывать.',
        'Перед покупкой оборудования проверьте то, что изменится потом: сложность сети и халвинг. Если срок окупаемости заходит за следующий халвинг, остаток нужно считать с половинной наградой.',
      ],
      faq: [
        { q: 'Как часто меняется сложность майнинга биткоина?', a: 'Каждые 2 016 блоков, примерно раз в две недели. Если блоки находили чаще, чем раз в десять минут, сложность растёт, если реже — падает. Ваша доля награды меняется в обратную сторону.' },
        { q: 'Когда следующий халвинг биткоина?', a: 'На блоке 1 050 000, ориентировочно в апреле 2028 года. Награда за блок снизится с 3,125 до 1,5625 BTC.' },
      ],
    },
  },
  'defi-yield': {
    en: {
      guide: [
        'For staking, start with the Staking Rewards Calculator; its tabs cover liquid staking and restaking. For a liquidity pool, take the fees from the Uniswap page and compare them with the Impermanent Loss Calculator at the same price move. Yield Farming adds gas for harvesting to that sum.',
        'Loans, looping and flash loans add liquidation or execution risk. Look first at how far the price can fall before the position closes, and only then at the yield.',
      ],
      faq: [
        { q: 'What is the difference between APR and APY?', a: 'APR leaves out compounding and APY includes it. A 12% APR compounded daily is a 12.75% APY. When you compare two offers, convert both to the same one.' },
        { q: 'What is impermanent loss?', a: 'The gap between a pool position and simply holding the two coins. If one coin doubles against the other, a standard 50/50 pool ends up 5.7% behind holding, before fees.' },
      ],
    },
    ru: {
      guide: [
        'Для стейкинга начните с калькулятора вознаграждений: на его вкладках есть ликвидный стейкинг и рестейкинг. Для пула ликвидности возьмите комиссии со страницы Uniswap и сравните их с калькулятором непостоянных потерь при том же движении цены. Калькулятор фарминга добавит к этому газ на сбор наград.',
        'Займы, лупинг и флеш-займы добавляют риск ликвидации или сорванной сделки. Сначала смотрите, какое падение цены выдержит позиция, и только потом — на доходность.',
      ],
      faq: [
        { q: 'Чем APR отличается от APY?', a: 'APR не учитывает реинвестирование, APY учитывает. APR 12% с ежедневным начислением — это APY 12,75%. Сравнивая два предложения, приводите оба к одному виду.' },
        { q: 'Что такое непостоянные потери?', a: 'Это разница между позицией в пуле и простым хранением двух монет. Если одна монета подорожала к другой вдвое, обычный пул 50/50 отстанет от хранения на 5,7% без учёта комиссий.' },
      ],
    },
  },
  'tax-reporting': {
    en: {
      guide: [
        'The Crypto Tax Calculator has the rates, allowances and holding periods of 19 countries and four ways to decide which coins were sold first. Its page lists where each rate comes from. Tax Loss Harvesting shows what a loss you realise saves in the United States.',
        'Tokens you did not buy have their own pages. Airdrop counts the tax on receipt and on sale, Vesting shows how many tokens unlock each month, and Inheritance covers eight countries. All results are estimates, not tax advice.',
      ],
      faq: [
        { q: 'Is swapping one coin for another taxable?', a: 'It depends on the country. In the United States and the United Kingdom a swap counts as a sale of the first coin. In France and Poland tax applies only when you leave crypto for ordinary money, goods or services.' },
        { q: 'Does the wash-sale rule apply to crypto in the US?', a: 'Not to coins you hold directly, for now. Shares of a crypto ETF are securities, so for them the 30-day rule does apply.' },
      ],
    },
    ru: {
      guide: [
        'В налоговом калькуляторе — ставки, льготы и сроки владения 19 стран и четыре способа определить, какие монеты проданы первыми. На странице указано, откуда взята каждая ставка. «Сбор налоговых убытков» показывает, сколько сэкономит зафиксированный убыток в США.',
        'Для токенов, которые вы не покупали, есть свои страницы. Аирдроп считает налог при получении и при продаже, вестинг — сколько токенов разблокируется каждый месяц, наследство — восемь стран. Все результаты — оценка, а не налоговая консультация.',
      ],
      faq: [
        { q: 'Облагается ли налогом обмен одной монеты на другую?', a: 'Зависит от страны. В США и Великобритании обмен считается продажей первой монеты. Во Франции и Польше налог возникает только при выходе в обычные деньги, товары или услуги.' },
        { q: 'Действует ли в США правило wash sale для криптовалюты?', a: 'Для монет, которыми вы владеете напрямую, пока нет. Доли крипто-ETF — это ценные бумаги, и на них правило 30 дней распространяется.' },
      ],
    },
  },
  investment: {
    en: {
      guide: [
        'The DCA Calculator replays regular purchases on real past prices and puts the result next to one purchase on the first day. The What If Calculator does the same for a single purchase.',
        'For coins you already hold, the Allocation page shows how far each share has moved from its target, and Rebalancing turns that into amounts to buy and sell. Market Cap is a check on price targets. Stock-to-Flow and the Rainbow Chart are models fitted to past prices: context, not a forecast.',
      ],
      faq: [
        { q: 'Is DCA better than buying at once?', a: 'It depends on what the price does next. In a rising market one early purchase usually wins, because all the money works from the first day. In a falling market regular purchases end up with a lower average price.' },
        { q: 'Why does market cap matter more than the coin price?', a: 'Because the supply differs. A coin at $0.01 with 100 billion tokens and a coin at $100 with 10 million tokens are both worth $1 billion, so the cheap one has no more room to grow than the expensive one.' },
      ],
    },
    ru: {
      guide: [
        'DCA-калькулятор повторяет регулярные покупки на реальных прошлых ценах и ставит рядом разовую покупку в первый день. «Что если» делает то же для одной покупки.',
        'Для монет, которые у вас уже есть, калькулятор портфеля покажет отклонение от целевых долей, а ребалансировка — сколько купить и продать. Капитализация помогает проверить ценовые цели. Stock-to-Flow и радужный график — модели, подогнанные под прошлые цены: это контекст, а не прогноз.',
      ],
      faq: [
        { q: 'Что лучше: DCA или покупка сразу на всю сумму?', a: 'Зависит от того, куда пойдёт цена. На растущем рынке обычно выигрывает одна ранняя покупка: все деньги работают с первого дня. На падающем регулярные покупки дают более низкую среднюю цену.' },
        { q: 'Почему капитализация важнее цены монеты?', a: 'Потому что у монет разное предложение. Монета по $0,01 при 100 млрд токенов и монета по $100 при 10 млн токенов стоят одинаково — $1 млрд. У дешёвой не больше места для роста, чем у дорогой.' },
      ],
    },
  },
  'trading-tools': {
    en: {
      guide: [
        'Before a trade: Position Size turns your risk and stop distance into an amount, TP/SL sets the exits, and Liquidation shows where the exchange would close a leveraged position. If the liquidation price is closer than your stop, the stop never gets a chance to work.',
        'While it is open: Funding Rate counts the cost of holding a perpetual. Afterwards: Trade Expectancy tells whether your win rate and average win are enough to make money, and the Sharpe page compares results by the risk taken. Their tabs cover Kelly sizing, risk of ruin and drawdown recovery.',
      ],
      faq: [
        { q: 'How do I calculate position size?', a: 'Divide the money you are ready to lose by the distance to your stop. With a $10,000 account, 1% risk and a stop 4% below entry, that is $100 ÷ 4% = a $2,500 position.' },
        { q: 'What is a good Sharpe ratio?', a: 'Above 1 is usually called acceptable and above 2 very good. The number means little on a short record: a few months of a rising market can show 3 for a strategy that later loses money.' },
      ],
    },
    ru: {
      guide: [
        'Перед сделкой: калькулятор размера позиции переводит риск и расстояние до стопа в сумму, TP/SL задаёт выходы, калькулятор ликвидации показывает, где биржа закроет позицию с плечом. Если цена ликвидации ближе стопа, стоп не успеет сработать.',
        'Пока сделка открыта, калькулятор финансирования считает стоимость удержания. После — математическое ожидание покажет, хватает ли доли прибыльных сделок и среднего выигрыша для заработка, а страница Шарпа сравнит результаты с учётом риска. На вкладках — критерий Келли, риск разорения и выход из просадки.',
      ],
      faq: [
        { q: 'Как рассчитать размер позиции?', a: 'Разделите сумму, которую готовы потерять, на расстояние до стопа. При счёте $10 000, риске 1% и стопе на 4% ниже входа получается $100 ÷ 4% = позиция $2 500.' },
        { q: 'Какой коэффициент Шарпа считается хорошим?', a: 'Выше 1 обычно называют приемлемым, выше 2 — очень хорошим. На короткой истории число мало что значит: за несколько месяцев роста рынка 3 может показать и стратегия, которая потом теряет деньги.' },
      ],
    },
  },
  'gas-fees': {
    en: {
      guide: [
        'A swap can cost three separate things: network gas, the pool or exchange fee, and price impact. The Gas Fee Calculator covers the first, the Exchange Fee Comparator and the Slippage Calculator the other two. For a move between networks, compare bridges before you send.',
        'On an ordinary day in December 2026 Ethereum gas was about 0.15 gwei, a few cents for a swap, so the pool fee and price impact mattered more. On 5 December it briefly passed 360 gwei, and then gas was the largest cost by far.',
      ],
      faq: [
        { q: 'Why does gas jump so quickly?', a: 'Ethereum raises the base fee by up to 12.5% with every block that is more than half full and lowers it the same way when blocks are emptier. A new block comes every 12 seconds, so a rush of transactions multiplies the fee within minutes.' },
        { q: 'What is slippage?', a: 'The difference between the price you were quoted and the price you got. It grows with your share of the pool: in a constant-product pool, an order equal to 1% of the coins on one side gets a price about 1% worse.' },
      ],
    },
    ru: {
      guide: [
        'У обмена бывает три отдельных расхода: газ сети, комиссия пула или биржи и влияние на цену. Первый считает калькулятор газа, остальные — сравнение комиссий бирж и калькулятор проскальзывания. Перед переводом между сетями сравните мосты.',
        'В обычный день декабря 2026 года газ в Ethereum стоил около 0,15 gwei, то есть несколько центов за обмен, и важнее были комиссия пула и влияние на цену. 5 декабря он ненадолго превысил 360 gwei, и тогда главным расходом стал газ.',
      ],
      faq: [
        { q: 'Почему цена газа так быстро растёт?', a: 'Ethereum повышает базовую комиссию до 12,5% с каждым блоком, заполненным больше чем наполовину, и так же снижает её, когда блоки свободнее. Новый блок появляется каждые 12 секунд, поэтому наплыв транзакций умножает комиссию за считаные минуты.' },
        { q: 'Что такое проскальзывание?', a: 'Разница между обещанной ценой и той, по которой прошла сделка. Она растёт с вашей долей в пуле: в пуле с постоянным произведением обмен на 1% монет одной стороны получит цену примерно на 1% хуже.' },
      ],
    },
  },
};
