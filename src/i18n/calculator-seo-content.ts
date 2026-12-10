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
    es: {
      quickAnswer: 'Introduce cualquier cantidad de criptomoneda para convertir entre monedas y divisas fiat al instante con precios en tiempo real de CoinGecko. Por ejemplo, 1 BTC ≈ $50.000 USD (diciembre de 2026).',
      how: [
      `El Conversor Cripto traduce cualquier cantidad de criptomoneda a una de 10 monedas fiat usando precios de mercado en tiempo real. Selecciona tu activo de origen, escribe un importe, elige la moneda objetivo y el resultado se actualiza al instante. Úsalo antes de colocar una orden para confirmar exactamente cuánto equivale tu posición objetivo, eliminando errores aritméticos manuales.`,
      `Para dimensionar una orden, abre el conversor junto con el formulario de orden de tu exchange, introduce la cantidad de monedas que piensas comprar o vender y copia su valor en fiat directamente en tu ticket de trading. El conversor soporta más de 500 criptomonedas y 10 monedas fiat (USD, EUR, GBP, JPY, AUD, CAD, BRL, TRY, INR y RUB), siendo útil para conversiones spot, cálculos de facturas y contabilidad de cartera.`
      ],
      inputs: [
      `Los dos campos requeridos son la moneda de origen y la moneda de destino. El origen es siempre una criptomoneda (elígela de la lista o búscala por nombre o ticker: BTC, ETH, SOL, USDT) y el destino, una de las 10 monedas fiat (USD, EUR, GBP, JPY, entre otras). El campo de importe acepta cualquier valor decimal. Los precios se obtienen en vivo desde CoinGecko cada vez que cambias la moneda o la divisa; pulsa Actualizar para ver el último tipo.`,
      `El conversor muestra tasas de mercado medio, no tasas ajustadas por spread bid/ask. Tu ejecución real incluirá un spread y posiblemente comisiones maker/taker. Para un equivalente preciso después de comisiones, aplica la tasa de tu exchange al resultado, o usa la Calculadora de Ganancias que incluye un campo dedicado para comisiones.`
      ],
    },
    pt: {
      quickAnswer: 'Insira qualquer quantidade de criptomoeda para converter entre moedas e moedas fiat instantaneamente com preços em tempo real do CoinGecko. Por exemplo, 1 BTC ≈ $50.000 USD (dezembro de 2026).',
      how: [
      `O Conversor Cripto traduz qualquer valor de criptomoeda para uma de 10 moedas fiat usando preços de mercado em tempo real. Selecione seu ativo de origem, insira um valor, escolha a moeda de destino e o resultado é atualizado instantaneamente. Use-o antes de fazer um pedido para confirmar exatamente quanto equivale sua posição desejada.`,
      `Para dimensionar uma ordem, abra o conversor junto ao formulário de ordem da sua exchange, insira a quantidade de moedas que pretende comprar ou vender e copie o valor em fiat diretamente para o ticket de negociação. O conversor suporta mais de 500 criptomoedas e 10 moedas fiat (USD, EUR, GBP, JPY, AUD, CAD, BRL, TRY, INR e RUB).`
      ],
      inputs: [
      `Os dois campos obrigatórios são a moeda de origem e a moeda de destino. A origem é sempre uma criptomoeda (escolha na lista ou busque por nome ou ticker: BTC, ETH, SOL) e o destino, uma das 10 moedas fiat (USD, EUR, BRL, entre outras). O campo de valor aceita qualquer decimal. Os preços são obtidos ao vivo do CoinGecko sempre que você troca a moeda ou a divisa; toque em Atualizar para ver a cotação mais recente.`,
      `O conversor exibe taxas de mercado médio, não taxas ajustadas pelo spread bid/ask. Sua execução real incluirá um spread e possivelmente taxas maker/taker. Para um equivalente preciso após taxas, aplique a taxa da sua exchange ao resultado obtido.`
      ],
    },
    tr: {
      quickAnswer: 'Herhangi bir kripto para miktarını girerek CoinGecko gerçek zamanlı fiyatlarıyla coinler ve fiat para birimleri arasında anında dönüştürün. Örneğin, 1 BTC ≈ $50.000 USD (Aralık 2026).',
      how: [
      `Kripto Dönüştürücü, gerçek zamanlı piyasa fiyatlarını kullanarak herhangi bir kripto para miktarını 10 fiat para biriminden birine çevirir. Kaynak varlığınızı seçin, bir miktar girin, hedef para birimini belirleyin ve sonuç anında güncellenir. Bir emir vermeden önce, hedef pozisyonunuzun tam karşılığını doğrulamak için kullanın.`,
      `Bir emri boyutlandırmak için dönüştürücüyü exchange emir formuyla birlikte açın, alıp satmayı planladığınız coin miktarını girin ve fiat karşılığını doğrudan işlem biletinize kopyalayın. Dönüştürücü 500'den fazla kripto parayı ve 10 fiat para birimini (USD, EUR, GBP, JPY, AUD, CAD, BRL, TRY, INR ve RUB) destekler.`
      ],
      inputs: [
      `İki gerekli alan kaynak para birimi ve hedef para birimidir. Kaynak her zaman bir kripto paradır (listeden seçin ya da adına veya tickerına göre arayın: BTC, ETH, SOL), hedef ise 10 fiat para biriminden biridir (USD, EUR, TRY ve diğerleri). Miktar alanı herhangi bir ondalık değeri destekler. Fiyatlar CoinGecko'dan canlı olarak alınır.`,
      `Dönüştürücü, bid/ask spread'i ayarlanmış oranlar değil, orta piyasa oranlarını gösterir. Gerçek işleminiz bir spread ve olası maker/taker ücretlerini içerecektir. Ücret sonrası kesin karşılık için, exchange ücret oranınızı dönüştürülen sonuca uygulayın.`
      ],
    },
    hi: {
      quickAnswer: 'CoinGecko के रियल-टाइम प्राइस का उपयोग करके किसी भी क्रिप्टोकरेंसी राशि को कॉइन और फिएट करेंसी के बीच तुरंत कन्वर्ट करें। उदाहरण: 1 BTC ≈ $50,000 USD (दिसंबर 2026)।',
      how: [
      `क्रिप्टो कन्वर्टर रियल-टाइम मार्केट प्राइस का उपयोग करके किसी भी क्रिप्टोकरेंसी को 10 फिएट करेंसी में से किसी एक में बदलता है। अपना सोर्स एसेट चुनें, राशि टाइप करें, टार्गेट करेंसी चुनें और रिजल्ट तुरंत अपडेट हो जाता है। ऑर्डर देने से पहले इसका उपयोग करें।`,
      `ऑर्डर का साइज तय करने के लिए, कन्वर्टर को अपने एक्सचेंज ऑर्डर फॉर्म के साथ खोलें, जितनी कॉइन खरीदना या बेचना चाहते हैं वह मात्रा दर्ज करें और उसकी फिएट वैल्यू सीधे ट्रेड टिकट में कॉपी करें। कन्वर्टर 500+ क्रिप्टोकरेंसी और 10 फिएट करेंसी (USD, EUR, GBP, JPY, AUD, CAD, BRL, TRY, INR और RUB) सपोर्ट करता है।`
      ],
      inputs: [
      `दो जरूरी इनपुट सोर्स करेंसी और टार्गेट करेंसी हैं। सोर्स हमेशा एक क्रिप्टोकरेंसी होती है (लिस्ट से चुनें या नाम या टिकर से खोजें: BTC, ETH, SOL), और टार्गेट 10 फिएट करेंसी में से एक होती है (USD, EUR, INR आदि)। प्राइस CoinGecko से लाइव फेच होते हैं।`,
      `कन्वर्टर मिड-मार्केट रेट दिखाता है, bid/ask स्प्रेड-एडजस्टेड रेट नहीं। आपके असली एक्जीक्यूशन में स्प्रेड और maker/taker फीस शामिल होगी। सटीक after-fee इक्विवेलेंट के लिए, कन्वर्टेड आउटपुट पर अपनी एक्सचेंज फीस लगाएं।`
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
    es: {
      quickAnswer: 'Ganancia cripto = (Precio de Venta − Precio de Compra) × Cantidad − Comisiones. Comprar 0,5 BTC a $60.000 y vender a $72.000 con 0,1% de comisiones genera $5.934 de beneficio neto (19,76% ROI).',
      how: [
      `La Calculadora de Ganancias Cripto calcula tu beneficio o pérdida exacta de cualquier operación considerando el precio de entrada, precio de salida, tamaño de posición y comisiones. Comienza seleccionando modo Largo o Corto, luego busca tu moneda para autocompletar el precio de mercado actual o escribe un precio personalizado.`,
      `Introduce los precios de entrada y salida, especifica tu inversión o cantidad, añade los porcentajes de comisión y la calculadora devuelve al instante la ganancia o pérdida neta tras comisiones, el ROI, el total invertido y el retorno total, las comisiones de entrada, de salida y totales, y los precios de compra y venta efectivos. Ejecuta dos escenarios seguidos — primero con tu precio objetivo y luego con tu nivel de stop-loss — para comparar el potencial alcista frente al riesgo bajista.`
      ],
      inputs: [
      `El precio de entrada y el precio de salida son los inputs principales; el precio de salida solo se rellena con el precio en tiempo real de CoinGecko cuando eliges una moneda en el buscador opcional de criptomoneda, y si lo dejas en blanco no se muestra ningún resultado. El campo de inversión acepta un importe en dólares, mientras que el modo de cantidad acepta el número de tokens. Los campos de comisión toman valores porcentuales.`,
      `Para posiciones cortas, introduce el precio al que abriste el corto como 'entrada' y tu objetivo de cierre como 'salida'. Los campos de precio efectivo muestran tu precio de costo real y precio de salida neto después de todas las comisiones.`
      ],
    },
    pt: {
      quickAnswer: 'Lucro cripto = (Preço de Venda − Preço de Compra) × Quantidade − Taxas. Comprar 0,5 BTC a $60.000 e vender a $72.000 com 0,1% de taxas gera $5.934 de lucro líquido (19,76% ROI).',
      how: [
      `A Calculadora de Lucro Cripto calcula seu lucro ou prejuízo exato de qualquer negociação considerando preço de entrada, saída, tamanho da posição e taxas. Comece selecionando modo Compra ou Venda, depois pesquise sua moeda para preencher automaticamente o preço atual ou digite um preço personalizado.`,
      `Insira os preços de entrada e saída, especifique seu investimento ou quantidade, adicione as porcentagens de taxa e a calculadora retorna instantaneamente o lucro ou prejuízo líquido após taxas, o ROI, o total investido e o retorno total, as taxas de entrada, de saída e totais, e os preços de compra e venda efetivos. Execute dois cenários — primeiro com seu preço alvo e depois com seu stop-loss — para comparar potencial de alta com risco de queda.`
      ],
      inputs: [
      `Preço de entrada e preço de saída são os inputs principais; o preço de saída só é preenchido com o preço ao vivo do CoinGecko quando você escolhe uma moeda na busca opcional de criptomoeda, e deixá-lo em branco não mostra nenhum resultado. O campo de investimento aceita um valor em dólar, enquanto o modo de quantidade aceita o número de tokens. Os campos de taxa aceitam valores percentuais.`,
      `Para posições vendidas, insira o preço que você abriu a venda como 'entrada' e seu alvo de fechamento como 'saída'. Os campos de preço efetivo revelam sua base de custo real e preço de saída líquido após todas as taxas.`
      ],
    },
    tr: {
      quickAnswer: 'Kripto kârı = (Satış Fiyatı − Alış Fiyatı) × Miktar − Ücretler. 0,5 BTC\'yi $60.000\'den alıp $72.000\'den %0,1 ücretle satmak $5.934 net kâr sağlar (%19,76 ROI).',
      how: [
      `Kripto Kâr Hesaplayıcısı, giriş fiyatı, çıkış fiyatı, pozisyon büyüklüğü ve işlem ücretlerini dikkate alarak herhangi bir işlemden elde edeceğiniz kâr veya zararı hesaplar. Long veya Short modunu seçin, ardından güncel piyasa fiyatını otomatik doldurmak için coin'inizi arayın veya özel bir fiyat girin.`,
      `Giriş ve çıkış fiyatlarını, yatırım tutarını veya miktarı girin, exchange ücret yüzdelerinizi ekleyin; hesaplayıcı ücretler sonrası net kâr veya zararı, ROI'yi, toplam yatırılan tutarı ve toplam getiriyi, giriş, çıkış ve toplam ücretleri ve efektif alış ve satış fiyatlarını anında gösterir. Hedef çıkış fiyatınızla ve stop-loss seviyenizle iki senaryo çalıştırın.`
      ],
      inputs: [
      `Giriş fiyatı ve çıkış fiyatı temel girdilerdir; çıkış fiyatı yalnızca isteğe bağlı kripto para aramasında bir coin seçtiğinizde CoinGecko canlı fiyatıyla otomatik doldurulur, boş bırakılırsa sonuç gösterilmez. Yatırım alanı dolar tutarı kabul ederken miktar modu token sayısını kabul eder. Ücret alanları exchange'inizin maker veya taker oranıyla eşleşen yüzde değerlerini alır.`,
      `Short pozisyonlar için short'u açtığınız fiyatı 'giriş', kapanış hedefinizi 'çıkış' olarak girin. Efektif fiyat alanları, tüm ücretler dahil gerçek maliyet bazını ve net çıkış fiyatını gösterir.`
      ],
    },
    hi: {
      quickAnswer: 'क्रिप्टो प्रॉफिट = (बिक्री मूल्य − खरीद मूल्य) × मात्रा − फीस। 0.5 BTC को $60,000 पर खरीदकर $72,000 पर 0.1% फीस के साथ बेचने पर $5,934 नेट प्रॉफिट मिलता है (19.76% ROI)।',
      how: [
      `क्रिप्टो प्रॉफिट कैलकुलेटर एंट्री प्राइस, एग्जिट प्राइस, पोजीशन साइज और ट्रेडिंग फीस को ध्यान में रखते हुए किसी भी ट्रेड का सटीक प्रॉफिट या लॉस कैलकुलेट करता है। Long या Short मोड चुनें, फिर अपनी कॉइन सर्च करें।`,
      `एंट्री और एग्जिट प्राइस दर्ज करें, इनवेस्टमेंट या क्वांटिटी बताएं, एक्सचेंज फीस परसेंटेज जोड़ें — कैलकुलेटर तुरंत फीस के बाद नेट प्रॉफिट या लॉस, ROI, कुल निवेश और कुल रिटर्न, एंट्री, एग्जिट और कुल फीस, तथा इफेक्टिव खरीद व बिक्री मूल्य दिखाएगा।`
      ],
      inputs: [
      `एंट्री प्राइस और एग्जिट प्राइस मुख्य इनपुट हैं; एग्जिट प्राइस में CoinGecko का लाइव प्राइस तभी भरता है जब आप वैकल्पिक क्रिप्टोकरेंसी सर्च में कोई कॉइन चुनते हैं, और इसे खाली छोड़ने पर कोई रिजल्ट नहीं दिखता। इनवेस्टमेंट फील्ड डॉलर अमाउंट स्वीकार करता है, क्वांटिटी मोड टोकन नंबर स्वीकार करता है।`,
      `Short पोजीशन के लिए, जिस प्राइस पर शॉर्ट ओपन किया वह 'एंट्री' में और क्लोजिंग टार्गेट 'एग्जिट' में डालें। इफेक्टिव प्राइस फील्ड सभी फीस के बाद असली कॉस्ट बेसिस दिखाते हैं।`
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
    es: {
      quickAnswer: 'Introduce tu hash rate, consumo eléctrico y coste de electricidad para estimar los ingresos diarios de minería de Bitcoin. A 140 TH/s (un Antminer S19 XP, 3.010 W) y $0,06/kWh, los ingresos son de unos $3,03/día, muy por debajo de los aproximadamente $4,33/día de electricidad (una pérdida de unos $1,30/día), con la dificultad y el precio de diciembre de 2026 (BTC ~$50.000).',
      how: [
      `La Calculadora de Minería muestra si tu configuración de hardware es rentable comparando los ingresos diarios estimados con tus costos de electricidad y operativos. Introduce tu hashrate, consumo de energía en vatios, tarifa eléctrica por kWh y porcentaje de comisión del pool para obtener proyecciones de ganancias o pérdidas.`,
      `Úsala para evaluar compras de hardware antes de adquirirlas: introduce las especificaciones y el precio del ASIC que estás considerando y tu tarifa eléctrica local para ver el período de recuperación de la inversión. El precio de Bitcoin se obtiene en tiempo real y no se puede editar; para simular un precio un 30% más bajo, toma el 70% de los ingresos en USD y réstale el costo de electricidad.`
      ],
      inputs: [
      `El hashrate se introduce en TH/s, la unidad que reportan los mineros ASIC de Bitcoin; al elegir un modelo en la lista Minero ASIC se rellenan su hashrate, su consumo y su costo de hardware. El consumo de energía en vatios proviene de las especificaciones del hardware; añade un 10-15% de sobrecarga por ineficiencia de la fuente de alimentación. La tarifa eléctrica es tu tarifa de facturación en $/kWh.`,
      `La comisión del pool varía típicamente entre 0% y 2%. La dificultad de red se obtiene en tiempo real y la recompensa por bloque está fijada en 3,125 BTC; ninguna de las dos se puede editar, así que las proyecciones asumen las condiciones actuales de la red.`
      ],
    },
    pt: {
      quickAnswer: 'Insira seu hash rate, consumo de energia e custo de eletricidade para estimar a receita diária de mineração de Bitcoin. A 140 TH/s (um Antminer S19 XP, 3.010 W) e $0,06/kWh, a receita é de cerca de $3,03/dia, bem abaixo dos aproximadamente $4,33/dia de energia (um prejuízo de cerca de $1,30/dia), com a dificuldade e o preço de dezembro de 2026 (BTC ~$50.000).',
      how: [
      `A Calculadora de Mineração mostra se sua configuração de hardware é lucrativa comparando a receita diária estimada com seus custos de eletricidade e operacionais. Insira seu hashrate, consumo de energia em watts, tarifa de eletricidade por kWh e porcentagem de taxa do pool.`,
      `Use-a para avaliar compras de hardware: insira as especificações e o preço do ASIC que está considerando e sua tarifa elétrica local para ver o período de retorno do investimento. O preço do Bitcoin vem ao vivo e não pode ser editado; para simular um preço 30% mais baixo, pegue 70% da receita em USD e subtraia o custo de eletricidade.`
      ],
      inputs: [
      `O hashrate é inserido em TH/s, a unidade que os mineradores ASIC de Bitcoin reportam; escolher um modelo na lista Minerador ASIC preenche o hashrate, o consumo e o custo de hardware. O consumo de energia em watts vem das especificações do hardware; adicione 10-15% de overhead para ineficiência da fonte de alimentação.`,
      `A taxa do pool varia tipicamente de 0% a 2%. A dificuldade de rede vem de dados ao vivo e a recompensa de bloco é fixa em 3,125 BTC; nenhuma das duas pode ser editada, então as projeções assumem as condições atuais da rede.`
      ],
    },
    tr: {
      quickAnswer: 'Hash rate, güç tüketimi ve elektrik maliyetinizi girerek günlük Bitcoin madencilik gelirini tahmin edin. 140 TH/s (3.010 W\'lık bir Antminer S19 XP) ve $0,06/kWh ile günlük gelir yaklaşık $3,03\'tür ve Aralık 2026 zorluk ve fiyatında (BTC ~$50.000) günde yaklaşık $4,33\'lük elektrik faturasının çok altında kalır (günde yaklaşık $1,30 zarar).',
      how: [
      `Madencilik Hesaplayıcısı, tahmini günlük geliri elektrik ve operasyonel maliyetlerinizle karşılaştırarak donanım kurulumunuzun kârlı olup olmadığını gösterir. Hashrate'inizi, watt cinsinden güç tüketiminizi, kWh başına elektrik tarifinizi ve havuz ücreti yüzdesini girin.`,
      `Donanım satın almadan önce değerlendirmek için kullanın: düşündüğünüz ASIC'in özelliklerini ve fiyatını, yerel elektrik tarifinizle birlikte girerek geri ödeme süresini görün. Bitcoin fiyatı canlı olarak alınır ve düzenlenemez; %30 daha düşük bir fiyatı test etmek için USD gelirinin %70'ini alıp elektrik maliyetini çıkarın.`
      ],
      inputs: [
      `Hashrate, Bitcoin ASIC madencilerinin raporladığı birim olan TH/s cinsinden girilir; ASIC Madenci listesinden bir model seçmek hashrate, güç tüketimi ve donanım maliyetini otomatik doldurur. Watt cinsinden güç tüketimi donanım özelliklerinden gelir; güç kaynağı verimsizliği için %10-15 ek yük ekleyin.`,
      `Havuz ücreti genellikle %0 ile %2 arasında değişir. Ağ zorluğu canlı verilerden alınır, blok ödülü ise 3,125 BTC olarak sabittir; ikisi de düzenlenemez, bu yüzden projeksiyonlar bugünkü ağ koşullarını varsayar.`
      ],
    },
    hi: {
      quickAnswer: 'अपना हैश रेट, बिजली खपत और बिजली लागत दर्ज करके दैनिक Bitcoin माइनिंग राजस्व का अनुमान लगाएं। 140 TH/s (Antminer S19 XP, 3,010 W) और $0.06/kWh पर दिसंबर 2026 की डिफिकल्टी और कीमत (BTC ~$50,000) पर राजस्व लगभग $3.03/दिन है, जो लगभग $4.33/दिन के बिजली बिल से काफी कम है (लगभग $1.30/दिन का घाटा)।',
      how: [
      `माइनिंग कैलकुलेटर अनुमानित दैनिक राजस्व की तुलना आपकी बिजली और परिचालन लागत से करके दिखाता है कि आपका हार्डवेयर सेटअप लाभदायक है या नहीं। अपना हैशरेट, वाट में पावर कंजम्प्शन, प्रति kWh बिजली दर और पूल फीस प्रतिशत दर्ज करें।`,
      `हार्डवेयर खरीदने से पहले मूल्यांकन के लिए उपयोग करें: जिस ASIC पर विचार कर रहे हैं उसकी स्पेसिफिकेशन और कीमत तथा अपनी स्थानीय बिजली दर दर्ज करें। Bitcoin मूल्य लाइव आता है और बदला नहीं जा सकता; 30% कम मूल्य की जांच के लिए USD राजस्व का 70% लें और उसमें से बिजली लागत घटाएं।`
      ],
      inputs: [
      `हैशरेट TH/s में दर्ज होता है, यही यूनिट Bitcoin ASIC माइनर्स रिपोर्ट करते हैं; ASIC माइनर लिस्ट से कोई मॉडल चुनने पर उसका हैशरेट, बिजली खपत और हार्डवेयर लागत अपने आप भर जाते हैं। वाट में पावर कंजम्प्शन हार्डवेयर स्पेक्स से आता है; PSU अक्षमता के लिए 10-15% ओवरहेड जोड़ें।`,
      `पूल फीस आमतौर पर 0% से 2% के बीच होती है। नेटवर्क डिफिकल्टी लाइव डेटा से आती है और ब्लॉक रिवॉर्ड 3.125 BTC पर तय है; इनमें से किसी को बदला नहीं जा सकता, इसलिए अनुमान आज की नेटवर्क स्थिति मानकर चलते हैं।`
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
    es: {
      quickAnswer: 'El promediado del costo en dólares distribuye tu inversión cripto en intervalos regulares. Un estudio de Vanguard demostró que el DCA reduce el riesgo a la baja hasta un 30% frente a la inversión en suma global durante mercados volátiles.',
      how: [
      `La Calculadora DCA realiza un backtest de una estrategia de promediado del costo en dólares contra datos históricos de precios reales, mostrando exactamente cómo habría funcionado un plan de compras recurrentes durante tu período elegido. Selecciona una criptomoneda, establece una fecha de inicio, elige una frecuencia de compra y introduce tu importe de compra recurrente.`,
      `Usa los botones predefinidos para monedas populares y horizontes temporales para explorar rápidamente diferentes escenarios. Compara un DCA mensual en Bitcoin durante 3 años contra uno semanal para entender cómo afecta la frecuencia al precio promedio de entrada.`
      ],
      inputs: [
      `Los inputs clave son la criptomoneda, la fecha de inicio, la frecuencia de compra y el importe de compra recurrente en USD. La calculadora utiliza datos históricos de precios OHLC para simular precios de compra reales en cada fecha programada.`,
      `La cobertura de la fecha de inicio depende de cuándo se listó el activo. Si estableces una fecha de inicio anterior al listado de una moneda, la simulación comienza desde la fecha de listado real.`
      ],
    },
    pt: {
      quickAnswer: 'O custo médio em dólar distribui seu investimento cripto em intervalos regulares. Um estudo da Vanguard mostrou que o DCA reduz o risco de queda em até 30% comparado ao investimento de soma única em mercados voláteis.',
      how: [
      `A Calculadora DCA faz um backtest de uma estratégia de custo médio em dólar contra dados históricos de preços reais, mostrando exatamente como um plano de compras recorrentes teria se saído durante o período escolhido. Selecione uma criptomoeda, defina uma data de início, escolha uma frequência de compra e insira seu valor de compra recorrente.`,
      `Use os botões predefinidos para moedas populares e horizontes de tempo para explorar rapidamente diferentes cenários. Compare um DCA mensal em Bitcoin ao longo de 3 anos com um semanal para entender como a frequência afeta o preço médio de entrada.`
      ],
      inputs: [
      `Os inputs principais são a criptomoeda, data de início, frequência de compra e valor de compra recorrente em USD. A calculadora usa dados históricos de preços OHLC para simular preços de compra reais em cada data programada.`,
      `A cobertura da data de início depende de quando o ativo foi listado. Se você definir uma data de início antes da listagem de uma moeda, a simulação começa a partir da data de listagem real.`
      ],
    },
    tr: {
      quickAnswer: 'Dolar maliyet ortalaması, kripto yatırımınızı düzenli aralıklara yayar. Vanguard araştırması, DCA\'nın volatil piyasalarda toplu yatırıma göre düşüş riskini %30\'a kadar azalttığını göstermiştir.',
      how: [
      `DCA Hesaplayıcısı, gerçek tarihsel fiyat verilerine karşı bir dolar maliyet ortalaması stratejisinin geriye dönük testini yaparak, seçtiğiniz dönem boyunca tekrarlayan bir satın alma planının nasıl performans gösterdiğini gösterir. Bir kripto para seçin, başlangıç tarihi belirleyin, satın alma sıklığı seçin ve tekrarlayan satın alma tutarınızı girin.`,
      `Farklı senaryoları hızla keşfetmek için popüler coinler ve zaman dilimleri için hazır ayar düğmelerini kullanın. 3 yıl boyunca Bitcoin'e yapılan aylık DCA'yı haftalık DCA ile karşılaştırarak sıklığın ortalama giriş fiyatını nasıl etkilediğini anlayın.`
      ],
      inputs: [
      `Temel girdiler kripto para, başlangıç tarihi, satın alma sıklığı ve USD cinsinden tekrarlayan satın alma tutarıdır. Hesaplayıcı, her planlanan tarihte gerçek satın alma fiyatlarını simüle etmek için tarihsel OHLC fiyat verilerini kullanır.`,
      `Başlangıç tarihi kapsamı varlığın ne zaman listelendiğine bağlıdır. Bir madeni paranın listelenmesinden önce bir başlangıç tarihi belirlerseniz, simülasyon gerçek listeleme tarihinden başlar.`
      ],
    },
    hi: {
      quickAnswer: 'डॉलर-कॉस्ट एवरेजिंग आपके क्रिप्टो निवेश को नियमित अंतराल पर फैलाती है। Vanguard के अध्ययन से पता चला कि DCA अस्थिर बाजारों में एकमुश्त निवेश की तुलना में डाउनसाइड रिस्क को 30% तक कम करता है।',
      how: [
      `DCA कैलकुलेटर वास्तविक ऐतिहासिक मूल्य डेटा के खिलाफ डॉलर-कॉस्ट एवरेजिंग रणनीति का बैकटेस्ट करता है, दिखाता है कि आपके चुने गए अवधि में एक आवर्ती खरीद योजना कैसे प्रदर्शन करती। एक क्रिप्टोकरेंसी चुनें, स्टार्ट डेट सेट करें, खरीद फ्रीक्वेंसी चुनें और आवर्ती खरीद राशि दर्ज करें।`,
      `अलग-अलग परिदृश्यों को जल्दी एक्सप्लोर करने के लिए लोकप्रिय कॉइन और टाइम होराइजन के लिए प्रीसेट बटन का उपयोग करें। 3 साल में Bitcoin में मासिक DCA की तुलना साप्ताहिक DCA से करें।`
      ],
      inputs: [
      `मुख्य इनपुट हैं क्रिप्टोकरेंसी, स्टार्ट डेट, खरीद फ्रीक्वेंसी, और USD में आवर्ती खरीद राशि। कैलकुलेटर प्रत्येक शेड्यूल्ड डेट पर वास्तविक खरीद मूल्यों को सिमुलेट करने के लिए ऐतिहासिक OHLC मूल्य डेटा का उपयोग करता है।`,
      `स्टार्ट डेट कवरेज इस बात पर निर्भर करती है कि एसेट कब लिस्ट हुई। अगर आप किसी कॉइन की लिस्टिंग से पहले की तारीख सेट करते हैं, तो सिमुलेशन वास्तविक लिस्टिंग डेट से शुरू होती है।`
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
    es: {
      quickAnswer: 'Impuestos cripto en EE.UU.: ganancias a corto plazo (menos de 1 año) gravadas al 10–37%, a largo plazo al 0–20%. Usa esta calculadora para estimar tu obligación fiscal, incluyendo base de costo y período de tenencia.',
      how: [
      `La Calculadora de Impuestos Cripto estima el impuesto de una sola venta de criptomonedas con reglas predefinidas para 17 países. Elige tu país, tu tramo de ingresos y el período de tenencia, e introduce el precio de compra por moneda, el precio de venta por moneda y la cantidad para obtener la ganancia o pérdida de capital, el impuesto estimado, las tasas aplicable y efectiva y los ingresos después de impuestos.`,
      `Úsala para prepararte para la temporada fiscal introduciendo tus ventas más grandes una a una y viendo cuál genera la mayor obligación fiscal. Si el tramo elegido tiene tasas distintas a corto y a largo plazo, el panel Corto Plazo vs Largo Plazo muestra cuánto podrías ahorrar manteniendo más tiempo.`
      ],
      inputs: [
      `Cada cálculo solo necesita el precio de compra por moneda, el precio de venta por moneda y la cantidad, en la moneda del país seleccionado. No hay campos de tasa impositiva ni fechas: la tasa sale del país y del tramo de ingresos que eliges, y tú mismo indicas el período de tenencia, que alterna entre la tasa a corto y a largo plazo de ese tramo.`,
      `No hay campo de comisiones, así que para resultados precisos suma las comisiones de la compra al precio de compra y resta las de la venta del precio de venta, ya que reducen tu ganancia imponible. FIFO es el método contable predeterminado, pero los botones FIFO, LIFO y HIFO solo etiquetan el resultado: cada cálculo usa un único precio de compra, así que el método no cambia el impuesto. Siempre consulta a un profesional fiscal cualificado.`
      ],
    },
    pt: {
      quickAnswer: 'Impostos cripto nos EUA: ganhos de curto prazo (menos de 1 ano) tributados a 10–37%, de longo prazo a 0–20%. Use esta calculadora para estimar sua obrigação fiscal, incluindo base de custo e período de detenção.',
      how: [
      `A Calculadora de Impostos Cripto estima o imposto de uma única venda de criptomoedas com regras predefinidas para 17 países. Escolha seu país, sua faixa de renda e o período de detenção e insira o preço de compra por moeda, o preço de venda por moeda e a quantidade para obter o ganho ou a perda de capital, o imposto estimado, as taxas aplicável e efetiva e a receita após impostos.`,
      `Use-a para se preparar para a temporada fiscal inserindo suas maiores vendas uma a uma e vendo qual delas gera a maior obrigação fiscal. Se a faixa escolhida tiver taxas diferentes de curto e de longo prazo, o painel Curto Prazo vs Longo Prazo mostra quanto você pode economizar mantendo por mais tempo.`
      ],
      inputs: [
      `Cada cálculo precisa apenas do preço de compra por moeda, do preço de venda por moeda e da quantidade, na moeda do país selecionado. Não há campos de alíquota nem datas: a taxa vem do país e da faixa de renda que você escolhe, e você mesmo indica o período de detenção, que alterna entre a taxa de curto e a de longo prazo dessa faixa.`,
      `Não há campo de taxas, então, para resultados precisos, some as taxas da compra ao preço de compra e subtraia as da venda do preço de venda, pois elas reduzem seu ganho tributável. FIFO é o método contábil padrão, mas os botões FIFO, LIFO e HIFO apenas rotulam o resultado: cada cálculo usa um único preço de compra, então o método não altera o imposto. Sempre consulte um profissional fiscal qualificado.`
      ],
    },
    tr: {
      quickAnswer: 'ABD kripto vergisi: kısa vadeli kazançlar (1 yıldan az elde tutma) %10–37, uzun vadeli kazançlar %0–20 oranında vergilendirilir. Maliyet tabanı ve elde tutma süresini dahil ederek vergi yükümlülüğünüzü hesaplayın.',
      how: [
      `Kripto Vergi Hesaplayıcısı, 17 ülke için hazır kurallarla tek bir kripto satışının vergisini tahmin eder. Ülkenizi, gelir diliminizi ve elde tutma sürenizi seçin; ardından birim başına alış fiyatını, birim başına satış fiyatını ve miktarı girerek sermaye kazancını veya kaybını, tahmini vergiyi, uygulanabilir ve efektif oranları ve vergi sonrası geliri görün.`,
      `Vergi dönemine hazırlanmak için büyük satışlarınızı tek tek girin ve hangisinin en büyük vergi yükümlülüğünü oluşturduğunu görün. Seçilen dilimde kısa ve uzun vadeli oranlar farklıysa, Kısa Vadeli vs Uzun Vadeli paneli daha uzun tutmanın ne kadar tasarruf sağlayabileceğini gösterir.`
      ],
      inputs: [
      `Her hesaplama için yalnızca birim başına alış fiyatı, birim başına satış fiyatı ve miktar gerekir; tutarlar seçilen ülkenin para birimindedir. Vergi oranı alanı ve tarih alanı yoktur: oran seçtiğiniz ülkeden ve gelir diliminden gelir, elde tutma süresini ise kendiniz seçersiniz ve bu seçim o dilimin kısa ve uzun vadeli oranı arasında geçiş yapar.`,
      `Ücret alanı yoktur; doğru sonuçlar için alımda ödenen ücretleri alış fiyatına ekleyin, satışta ödenenleri satış fiyatından düşün, çünkü bunlar vergilendirilebilir kazancınızı azaltır. Varsayılan muhasebe yöntemi FIFO'dur, ancak FIFO, LIFO ve HIFO düğmeleri yalnızca sonucu etiketler: her hesaplama tek bir alış fiyatı kullandığından yöntem vergiyi değiştirmez.`
      ],
    },
    hi: {
      quickAnswer: 'US क्रिप्टो टैक्स: शॉर्ट-टर्म गेन (1 वर्ष से कम होल्डिंग) पर 10–37% टैक्स, लॉन्ग-टर्म गेन पर 0–20%। कॉस्ट बेसिस और होल्डिंग पीरियड सहित अपनी टैक्स देनदारी का अनुमान लगाने के लिए इस कैलकुलेटर का उपयोग करें।',
      how: [
      `क्रिप्टो टैक्स कैलकुलेटर 17 देशों के पहले से तय नियमों के आधार पर किसी एक क्रिप्टो बिक्री पर टैक्स का अनुमान लगाता है। अपना देश, आय वर्ग और धारण अवधि चुनें, फिर प्रति सिक्का खरीद मूल्य, प्रति सिक्का बिक्री मूल्य और मात्रा दर्ज करें — आपको कैपिटल गेन या लॉस, अनुमानित टैक्स, लागू और प्रभावी दर, और टैक्स के बाद की आय दिखेगी।`,
      `टैक्स सीजन की तैयारी के लिए अपनी बड़ी बिक्रियां एक-एक करके दर्ज करें और देखें कि किस पर सबसे बड़ी टैक्स देनदारी बनती है। अगर चुने गए आय वर्ग में शॉर्ट-टर्म और लॉन्ग-टर्म दरें अलग हैं, तो अल्पकालिक vs दीर्घकालिक पैनल दिखाता है कि ज्यादा समय तक रखने से कितनी बचत हो सकती है।`
      ],
      inputs: [
      `हर कैलकुलेशन के लिए सिर्फ प्रति सिक्का खरीद मूल्य, प्रति सिक्का बिक्री मूल्य और मात्रा चाहिए, जो चुने गए देश की करेंसी में दर्ज होते हैं। कोई टैक्स रेट फील्ड या तारीख नहीं है: दर आपके चुने हुए देश और आय वर्ग से आती है, और धारण अवधि आप खुद चुनते हैं, जो उस वर्ग की शॉर्ट-टर्म और लॉन्ग-टर्म दर के बीच बदलती है।`,
      `कोई फीस फील्ड नहीं है, इसलिए सटीक परिणामों के लिए खरीद की फीस को खरीद मूल्य में जोड़ें और बिक्री की फीस को बिक्री मूल्य से घटाएं, क्योंकि वे आपके कर योग्य लाभ को कम करती हैं। डिफ़ॉल्ट लेखा पद्धति FIFO है, लेकिन FIFO, LIFO और HIFO बटन सिर्फ रिजल्ट पर लेबल लगाते हैं: हर कैलकुलेशन एक ही खरीद मूल्य लेता है, इसलिए पद्धति से टैक्स नहीं बदलता।`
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
    es: {
      quickAnswer: 'Modela escenarios hipotéticos de cripto: "¿Y si hubiera comprado $1.000 de BTC en 2020?" Introduce cualquier activo, importe y fecha histórica para ver cuánto valdría tu cartera hoy.',
      how: [
      `La Calculadora ¿Y Si? responde la pregunta clásica: '¿Cuánto valdría mi inversión hoy si hubiera comprado X en la fecha Y?' Introduce tu importe de inversión en USD, elige una criptomoneda y una fecha de compra pasada, y pulsa Calcular para ver el valor actual, la ganancia o pérdida y el ROI.`,
      `Úsala para explorar oportunidades perdidas o evaluar decisiones pasadas. Seis escenarios rápidos, como BTC en 2013 o ETH en 2015, se calculan con un solo clic.`
      ],
      inputs: [
      `Los inputs requeridos son la criptomoneda, la fecha de compra (elígela en el campo de fecha o con los botones de hace 1 a 10 años) y el importe de inversión en USD. El precio actual se obtiene en vivo de CoinGecko.`,
      `La herramienta solo mira hacia atrás: no hay ningún campo para un precio actual o futuro personalizado. Para análisis histórico, usa el selector de fechas para seleccionar una fecha pasada específica.`
      ],
    },
    pt: {
      quickAnswer: 'Modele cenários hipotéticos de cripto: "E se eu tivesse comprado $1.000 de BTC em 2020?" Insira qualquer ativo, valor e data histórica para ver quanto sua carteira valeria hoje.',
      how: [
      `A Calculadora E Se? responde a pergunta clássica: 'Quanto valeria meu investimento hoje se eu tivesse comprado X na data Y?' Insira o valor do investimento em USD, escolha uma criptomoeda e uma data de compra no passado e toque em Calcular para ver o valor atual, o lucro ou prejuízo e o ROI.`,
      `Use-a para explorar oportunidades perdidas ou avaliar decisões passadas. Seis cenários rápidos, como BTC em 2013 ou ETH em 2015, são calculados com um clique.`
      ],
      inputs: [
      `Os inputs necessários são a criptomoeda, a data de compra (no campo de data ou pelos botões de 1 a 10 anos atrás) e o valor do investimento em USD. O preço atual é obtido ao vivo do CoinGecko quando você toca em Calcular.`,
      `A ferramenta só olha para trás: não há campo para um preço atual ou futuro personalizado. Para análise histórica, use o seletor de datas para selecionar uma data específica do passado.`
      ],
    },
    tr: {
      quickAnswer: 'Varsayımsal kripto senaryolarını modelleyin: "2020\'de $1.000\'lık BTC alsaydım ne olurdu?" Herhangi bir varlık, tutar ve tarihi girerek portföyünüzün bugün ne kadar değer olacağını görün.',
      how: [
      `Ya Öyle Olsaydı Hesaplayıcısı klasik soruyu yanıtlar: 'X'i Y tarihinde satın almış olsaydım, yatırımım bugün ne kadar değer olurdu?' USD cinsinden yatırım tutarınızı girin, bir kripto para ve geçmiş bir satın alma tarihi seçin, ardından Hesapla'ya basarak mevcut değeri, kâr veya zararı ve ROI'yi görün.`,
      `Kaçırılan fırsatları keşfetmek veya geçmiş kararları değerlendirmek için kullanın. 2013'te BTC veya 2015'te ETH gibi altı hızlı senaryo tek tıkla hesaplanır.`
      ],
      inputs: [
      `Gerekli girdiler kripto para, satın alma tarihi (tarih alanından veya 1 ila 10 yıl önce düğmeleriyle seçilir) ve USD cinsinden yatırım tutarıdır. Mevcut fiyat CoinGecko'dan canlı olarak alınır.`,
      `Araç yalnızca geriye bakar: özel bir güncel veya gelecek fiyat girilecek alan yoktur. Tarihsel analiz için tarih seçiciyi kullanarak belirli bir geçmiş tarihi seçin.`
      ],
    },
    hi: {
      quickAnswer: 'काल्पनिक क्रिप्टो परिदृश्य मॉडल करें: "अगर मैंने 2020 में $1,000 का BTC खरीदा होता तो?" कोई भी एसेट, राशि और ऐतिहासिक तिथि दर्ज करके देखें कि आज आपका पोर्टफोलियो कितना होता।',
      how: [
      `What If कैलकुलेटर क्लासिक सवाल का जवाब देता है: 'अगर मैंने X को Y तारीख पर खरीदा होता तो मेरा निवेश आज कितना होता?' USD में अपनी निवेश राशि दर्ज करें, एक क्रिप्टोकरेंसी और पिछली कोई खरीद तिथि चुनें, फिर गणना करें दबाएं।`,
      `छूटे हुए अवसरों को एक्सप्लोर करने या पिछले निर्णयों का मूल्यांकन करने के लिए उपयोग करें।`
      ],
      inputs: [
      `जरूरी इनपुट हैं क्रिप्टोकरेंसी, खरीद तिथि और USD में निवेश राशि। वर्तमान मूल्य CoinGecko से लाइव फेच होता है।`,
      `यह टूल सिर्फ पीछे देखता है: कस्टम वर्तमान या भविष्य की कीमत डालने का कोई फील्ड नहीं है; तिथि चुनने पर उस दिन का ऐतिहासिक मूल्य अपने आप लिया जाता है।`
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
    es: {
      quickAnswer: 'Tamaño de posición = (Saldo × % Riesgo) / (Entrada − Stop Loss). Arriesgando el 2% de una cuenta de $10.000 con una distancia de stop de $500 resulta en 0,4 BTC ($200 ÷ $500), una posición de $20.000 con entrada a $50.000 — esto te mantiene en el juego a largo plazo.',
      how: [
      `La Calculadora de Tamaño de Posición te dice exactamente cuántas monedas o dólares desplegar por operación según cuánto de tu cuenta estás dispuesto a arriesgar. Introduce tu saldo de cuenta, tu porcentaje de riesgo por operación, tu precio de entrada y tu precio de stop-loss.`,
      `Úsala antes de cada operación para mantener una disciplina de riesgo consistente. Para operaciones con stops ajustados cerca de la entrada, el tamaño de posición será mayor; para operaciones con stops amplios, será menor.`
      ],
      inputs: [
      `El saldo de cuenta es tu capital total de trading en USD. El porcentaje de riesgo es la porción máxima de tu cuenta que perderás si la operación alcanza el stop-loss. El precio de entrada es tu precio de compra planificado y el stop-loss es el precio al que saldrás si la operación va mal.`,
      `La distancia entre entrada y stop-loss es la variable de riesgo clave. Un stop que está un 5% por debajo de la entrada requiere el doble del tamaño de posición comparado con un stop al 10% para lograr el mismo riesgo en dólares.`
      ],
    },
    pt: {
      quickAnswer: 'Tamanho da posição = (Saldo × % Risco) / (Entrada − Stop Loss). Arriscando 2% de uma conta de $10.000 com distância de stop de $500, a posição é de 0,4 BTC ($200 ÷ $500), ou $20.000 com entrada a $50.000 — isso mantém você no jogo a longo prazo.',
      how: [
      `A Calculadora de Tamanho de Posição diz exatamente quantas moedas ou dólares implantar por negociação com base em quanto de sua conta você está disposto a arriscar. Insira seu saldo de conta, porcentagem de risco por negociação, preço de entrada e stop-loss.`,
      `Use-a antes de cada negociação para manter disciplina de risco consistente. Para negociações com stops próximos à entrada, o tamanho da posição será maior; para negociações com stops amplos, será menor.`
      ],
      inputs: [
      `O saldo da conta é seu capital total de negociação em USD. A porcentagem de risco é a porção máxima da sua conta que você perderá se a negociação atingir o stop-loss.`,
      `A distância entre entrada e stop-loss é a variável de risco chave. Um stop 5% abaixo da entrada requer o dobro do tamanho de posição comparado a um stop 10% abaixo para alcançar o mesmo risco em dólar.`
      ],
    },
    tr: {
      quickAnswer: 'Pozisyon boyutu = (Hesap Bakiyesi × Risk %) / (Giriş − Stop Loss). $10.000\'lık bir hesabın %2\'sini $500 stop mesafesiyle riske atmak 0,4 BTC ($200 ÷ $500), yani $50.000 girişte $20.000\'lık pozisyon anlamına gelir — bu sizi uzun vadede oyunda tutar.',
      how: [
      `Pozisyon Boyutu Hesaplayıcısı, hesabınızın ne kadarını riske atmak istediğinize göre işlem başına tam olarak kaç coin veya dolar konuşlandıracağınızı söyler. Hesap bakiyenizi, işlem başına risk yüzdenizi, giriş fiyatınızı ve stop-loss fiyatınızı girin.`,
      `Tutarlı risk disiplinini korumak için her işlemden önce kullanın. Girişe yakın sıkı stopu olan işlemler için pozisyon boyutu daha büyük olacak; geniş stoplu işlemler için daha küçük olacaktır.`
      ],
      inputs: [
      `Hesap bakiyesi USD cinsinden toplam işlem sermayenizdir. Risk yüzdesi, işlem stop-loss'a ulaşırsa hesabınızın kaybedileceği maksimum kısmıdır. Giriş fiyatı planladığınız alış fiyatı, stop-loss ise işlem ters giderse çıkacağınız fiyattır.`,
      `Giriş ve stop-loss arasındaki mesafe temel risk değişkenidir. Girişin %5 altındaki bir stop, aynı dolar riskini elde etmek için %10 altındaki bir stop ile karşılaştırıldığında iki katı pozisyon boyutu gerektirir.`
      ],
    },
    hi: {
      quickAnswer: 'पोजीशन साइज = (अकाउंट बैलेंस × रिस्क %) / (एंट्री − स्टॉप लॉस)। $10,000 अकाउंट का 2% $500 स्टॉप दूरी के साथ रिस्क करने का मतलब है 0.4 BTC ($200 ÷ $500), यानी $50,000 एंट्री पर $20,000 की पोजीशन — यह आपको लंबे समय तक गेम में रखता है।',
      how: [
      `पोजीशन साइज कैलकुलेटर आपको बताता है कि आप अपने अकाउंट का कितना हिस्सा रिस्क करने को तैयार हैं, उसके आधार पर प्रति ट्रेड कितने कॉइन या डॉलर लगाने हैं। अपना अकाउंट बैलेंस, प्रति ट्रेड रिस्क प्रतिशत, एंट्री प्राइस और स्टॉप-लॉस प्राइस दर्ज करें।`,
      `हर ट्रेड से पहले सुसंगत रिस्क डिसिप्लिन बनाए रखने के लिए इसका उपयोग करें। एंट्री के करीब टाइट स्टॉप वाले ट्रेड के लिए पोजीशन साइज बड़ा होगा; वाइड स्टॉप वाले ट्रेड के लिए छोटा।`
      ],
      inputs: [
      `अकाउंट बैलेंस USD में आपकी कुल ट्रेडिंग कैपिटल है। रिस्क प्रतिशत आपके अकाउंट का वह अधिकतम हिस्सा है जो ट्रेड स्टॉप-लॉस हिट होने पर खो जाएगा।`,
      `एंट्री और स्टॉप-लॉस के बीच की दूरी मुख्य रिस्क वेरिएबल है। एंट्री के 5% नीचे स्टॉप के लिए समान डॉलर रिस्क हासिल करने के लिए 10% नीचे स्टॉप की तुलना में दोगुने पोजीशन साइज की आवश्यकता होती है।`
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
    es: {
      quickAnswer: 'Precio de liquidación = Precio de Entrada × (1 − 1/Apalancamiento) para largos, o Precio de Entrada × (1 + 1/Apalancamiento) para cortos. Con 10x en un long de BTC a $50.000, la liquidación ocurre a ~$45.000.',
      how: [
      `La Calculadora de Liquidación te indica el precio exacto al que tu posición apalancada será cerrada forzosamente por el exchange. Introduce tu precio de entrada, multiplicador de apalancamiento y si eres largo o corto.`,
      `Úsala antes de abrir cualquier posición apalancada para establecer stop-losses apropiados por encima del nivel de liquidación. Si el precio de liquidación está incómodamente cerca del precio de mercado actual, reduce tu apalancamiento o aumenta tu margen.`
      ],
      inputs: [
      `El precio de entrada es el precio al que abres la posición. El multiplicador de apalancamiento determina cuánto está amplificada tu exposición. Para el modo de margen cruzado, el precio de liquidación se basa en el saldo total de tu cuenta.`,
      `La tasa de margen de mantenimiento varía según el exchange y el activo. Si no estás seguro de la tasa de tu exchange, consulta la página de especificaciones del contrato.`
      ],
    },
    pt: {
      quickAnswer: 'Preço de liquidação = Preço de Entrada × (1 − 1/Alavancagem) para compras, ou Preço de Entrada × (1 + 1/Alavancagem) para vendas. Com 10x em um long de BTC a $50.000, a liquidação ocorre a ~$45.000.',
      how: [
      `A Calculadora de Liquidação informa o preço exato no qual sua posição alavancada será fechada forçosamente pela exchange. Insira seu preço de entrada, multiplicador de alavancagem e se você está comprado ou vendido.`,
      `Use-a antes de abrir qualquer posição alavancada para definir stop-losses apropriados acima do nível de liquidação. Se o preço de liquidação estiver perigosamente próximo ao preço de mercado atual, reduza sua alavancagem ou aumente sua margem.`
      ],
      inputs: [
      `O preço de entrada é o preço no qual você abre a posição. O multiplicador de alavancagem determina o quanto sua exposição está amplificada.`,
      `A taxa de margem de manutenção varia por exchange e ativo. Se não tiver certeza da taxa da sua exchange, verifique a página de especificações do contrato.`
      ],
    },
    tr: {
      quickAnswer: 'Likidasyon fiyatı = Giriş Fiyatı × (1 − 1/Kaldıraç) long için, Giriş Fiyatı × (1 + 1/Kaldıraç) short için. $50.000 BTC long pozisyonda 10x kaldıraçla likidasyon ~$45.000\'da gerçekleşir.',
      how: [
      `Likidasyon Hesaplayıcısı, kaldıraçlı pozisyonunuzun exchange tarafından zorla kapatılacağı tam fiyatı söyler. Giriş fiyatınızı, kaldıraç çarpanını ve long mu short mu olduğunuzu girin.`,
      `Herhangi bir kaldıraçlı pozisyon açmadan önce likidasyon seviyesinin üzerinde uygun stop-loss'lar belirlemek için kullanın. Likidasyon fiyatı mevcut piyasa fiyatına çok yakınsa kaldıracınızı azaltın veya teminatınızı artırın.`
      ],
      inputs: [
      `Giriş fiyatı, pozisyonu açtığınız fiyattır. Kaldıraç çarpanı, maruziyetinizin ne kadar büyütüldüğünü belirler. Çapraz marj modu için likidasyon fiyatı toplam hesap bakiyenize göre hesaplanır.`,
      `Bakım marjı oranı exchange ve varlığa göre değişir. Exchange oranınızdan emin değilseniz, sözleşme özellikleri sayfasını kontrol edin.`
      ],
    },
    hi: {
      quickAnswer: 'लिक्विडेशन प्राइस = एंट्री प्राइस × (1 − 1/लीवरेज) लॉन्ग के लिए, या एंट्री प्राइस × (1 + 1/लीवरेज) शॉर्ट के लिए। $50,000 BTC लॉन्ग पर 10x लीवरेज के साथ लिक्विडेशन ~$45,000 पर होता है।',
      how: [
      `लिक्विडेशन कैलकुलेटर आपको वह सटीक मूल्य बताता है जिस पर एक्सचेंज आपकी लीवरेज्ड पोजीशन को जबरदस्ती बंद कर देगा। अपना एंट्री प्राइस, लीवरेज मल्टीप्लायर और Long या Short दर्ज करें।`,
      `किसी भी लीवरेज्ड पोजीशन खोलने से पहले लिक्विडेशन लेवल के ऊपर उचित स्टॉप-लॉस सेट करने के लिए इसका उपयोग करें।`
      ],
      inputs: [
      `एंट्री प्राइस वह मूल्य है जिस पर आप पोजीशन खोलते हैं। लीवरेज मल्टीप्लायर निर्धारित करता है कि आपका एक्सपोजर कितना बढ़ा हुआ है।`,
      `मेंटेनेंस मार्जिन रेट एक्सचेंज और एसेट के अनुसार अलग-अलग होती है। अगर आप अपने एक्सचेंज की दर के बारे में अनिश्चित हैं, तो कॉन्ट्रैक्ट स्पेसिफिकेशन पेज देखें।`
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
    es: {
      quickAnswer: 'Pago de funding = Tamaño de Posición × Tasa de Funding. Con un long de $10.000 y una tasa de 0,01% (cada 8 horas), pagas $1 por intervalo — $3/día o ~$1.095/año.',
      how: [
      `La Calculadora de Tasa de Funding calcula el costo o ingreso de mantener una posición de futuros perpetuos en el tiempo. Los pagos de funding se intercambian entre largos y cortos cada 8 horas. Introduce el tamaño de tu posición y la tasa de funding actual.`,
      `Úsala para evaluar si mantener una posición perpetua larga o corta es rentable para tu horizonte temporal. Para operaciones mantenidas durante semanas o meses, el funding acumulado puede erosionar significativamente las ganancias.`
      ],
      inputs: [
      `El tamaño de posición en USD y el porcentaje de tasa de funding son los dos inputs principales. Las tasas de funding se cotizan como tasas de 8 horas en la mayoría de los exchanges.`,
      `Las tasas cambian cada 8 horas según las condiciones del mercado, por lo que el costo proyectado asume una tasa constante igual a la tasa actual.`
      ],
    },
    pt: {
      quickAnswer: 'Pagamento de funding = Tamanho da Posição × Taxa de Funding. Com um long de $10.000 e taxa de 0,01% (a cada 8 horas), você paga $1 por intervalo — $3/dia ou ~$1.095/ano.',
      how: [
      `A Calculadora de Taxa de Funding calcula o custo ou receita de manter uma posição de futuros perpétuos ao longo do tempo. Os pagamentos de funding são trocados entre comprados e vendidos a cada 8 horas.`,
      `Use-a para avaliar se manter uma posição perpétua comprada ou vendida é econômico para seu horizonte de tempo. Para negociações mantidas por semanas ou meses, o funding acumulado pode corroer significativamente os lucros.`
      ],
      inputs: [
      `Tamanho da posição em USD e a porcentagem da taxa de funding são os dois inputs principais. As taxas de funding são cotadas como taxas de 8 horas na maioria das exchanges.`,
      `As taxas mudam a cada 8 horas com base nas condições do mercado, portanto o custo projetado assume uma taxa constante igual à taxa atual.`
      ],
    },
    tr: {
      quickAnswer: 'Finansman ödemesi = Pozisyon Büyüklüğü × Finansman Oranı. $10.000 long pozisyon ve %0,01 oran (her 8 saatte) ile aralık başına $1 ödersiniz — günde $3 veya yılda ~$1.095.',
      how: [
      `Finansman Oranı Hesaplayıcısı, sürekli vadeli işlem pozisyonunu zaman içinde tutmanın maliyetini veya gelirini hesaplar. Finansman ödemeleri çoğu borsada her 8 saatte bir uzun ve kısa pozisyonlar arasında değiş tokuş edilir.`,
      `Uzun veya kısa sürekli vadeli işlem pozisyonu tutmanın zaman diliminiz için uygun maliyetli olup olmadığını değerlendirmek için kullanın.`
      ],
      inputs: [
      `USD cinsinden pozisyon büyüklüğü ve finansman oranı yüzdesi iki ana girdilerdir. Finansman oranları çoğu borsada 8 saatlik oranlar olarak verilir.`,
      `Oranlar piyasa koşullarına göre her 8 saatte bir değişir, bu nedenle öngörülen maliyet mevcut orana eşit sabit bir oran varsayar.`
      ],
    },
    hi: {
      quickAnswer: 'फंडिंग पेमेंट = पोजीशन साइज × फंडिंग रेट। $10,000 के लॉन्ग और 0.01% रेट (हर 8 घंटे) के साथ, आप प्रति अंतराल $1 भुगतान करते हैं — $3/दिन या ~$1,095/वर्ष।',
      how: [
      `फंडिंग रेट कैलकुलेटर समय के साथ पर्पेचुअल फ्यूचर्स पोजीशन रखने की लागत या आय की गणना करता है। फंडिंग पेमेंट हर 8 घंटे में लॉन्ग और शॉर्ट के बीच एक्सचेंज होती है।`,
      `यह मूल्यांकन करने के लिए उपयोग करें कि लॉन्ग या शॉर्ट पर्पेचुअल पोजीशन रखना आपके समय क्षितिज के लिए लागत-प्रभावी है या नहीं।`
      ],
      inputs: [
      `USD में पोजीशन साइज और फंडिंग रेट प्रतिशत दो मुख्य इनपुट हैं। अधिकांश एक्सचेंजों पर फंडिंग रेट 8-घंटे की दर के रूप में उद्धृत की जाती है।`,
      `रेट हर 8 घंटे में बाजार की स्थितियों के आधार पर बदलती है, इसलिए अनुमानित लागत वर्तमान दर के बराबर स्थिर दर मानती है।`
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
    es: {
      quickAnswer: 'Estima tus recompensas de staking según APY, duración y comisiones de validador. ETH rinde ~3,2% APY; SOL ~7%; ATOM ~13%. El auto-compounding puede incrementar los rendimientos efectivos un 5–15%.',
      how: [
      `La Calculadora de Recompensas de Staking muestra cuántos ingresos pasivos generará tu criptomoneda en staking con el tiempo basándose en el APY anual actual. Introduce tu cantidad en staking, el APY ofrecido por tu validador o pool y tu duración prevista de staking.`,
      `Úsala para comparar diferentes opciones de staking: introduce la misma cantidad con diferentes tasas APY de varios validadores o plataformas para encontrar la opción más rentable.`
      ],
      inputs: [
      `El monto de staking se introduce en dólares, no en tokens; si eliges una moneda en Selección Rápida o en el buscador, su precio en vivo rellena el campo Precio del Token y el monto y las recompensas se muestran también en tokens. El APY (Rendimiento Porcentual Anual) ya tiene en cuenta el interés compuesto, mientras que el APR no lo hace.`,
      `No hay campo de precio al final del período: las recompensas se proyectan en dólares al valor actual y el Precio del Token solo las convierte a tokens, así que no se modela ninguna subida o bajada de precio.`
      ],
    },
    pt: {
      quickAnswer: 'Estime suas recompensas de staking com base no APY, duração e taxas de validador. ETH rende ~3,2% APY; SOL ~7%; ATOM ~13%. O auto-compounding pode aumentar os retornos efetivos em 5–15%.',
      how: [
      `A Calculadora de Recompensas de Staking mostra quanto renda passiva sua criptomoeda em staking irá gerar ao longo do tempo com base no APY anual atual. Insira seu valor em staking, o APY oferecido pelo seu validador ou pool e a duração pretendida de staking.`,
      `Use-a para comparar diferentes opções de staking: insira o mesmo valor com diferentes taxas APY de vários validadores ou plataformas para encontrar a opção mais rentável.`
      ],
      inputs: [
      `O valor em staking é informado em dólares, não em tokens; ao escolher uma moeda na Seleção Rápida ou na busca, o preço ao vivo preenche o campo Preço do Token e o valor e as recompensas aparecem também em tokens. O APY (Rendimento Percentual Anual) já considera o capitalização composta, enquanto o APR não.`,
      `Não há campo de preço no fim do período: as recompensas são projetadas em dólares pelo valor atual e o Preço do Token só as converte em tokens, portanto nenhuma valorização ou queda de preço é modelada.`
      ],
    },
    tr: {
      quickAnswer: 'APY, süre ve doğrulayıcı ücretlerine göre staking ödüllerinizi tahmin edin. ETH staking ~%3,2 APY; SOL ~%7; ATOM ~%13 verir. Otomatik bileşik, efektif getirileri %5–15 artırabilir.',
      how: [
      `Staking Ödülleri Hesaplayıcısı, stake edilmiş kripto paranızın mevcut yıllık yüzde getirisi (APY) bazında zaman içinde ne kadar pasif gelir üreteceğini gösterir.`,
      `Farklı staking seçeneklerini karşılaştırmak için kullanın: aynı tutarı çeşitli doğrulayıcılar veya platformlardan farklı APY oranlarıyla girin.`
      ],
      inputs: [
      `Staking tutarı token olarak değil, dolar olarak girilir; Hızlı Seçim'den veya aramadan bir coin seçtiğinizde canlı fiyatı Token Fiyatı alanını doldurur ve tutar ile ödüller token cinsinden de gösterilir. APY (Yıllık Yüzde Getirisi) zaten bileşik faizi hesaba katarken APR bunu yapmaz.`,
      `Dönem sonu fiyatı alanı yoktur: ödüller bugünkü değerle dolar cinsinden öngörülür ve Token Fiyatı yalnızca bunları token sayısına çevirir, yani fiyat artışı veya düşüşü modellenmez.`
      ],
    },
    hi: {
      quickAnswer: 'APY, अवधि और वैलिडेटर फीस के आधार पर अपने स्टेकिंग रिवॉर्ड का अनुमान लगाएं। ETH स्टेकिंग ~3.2% APY देता है; SOL ~7%; ATOM ~13%। ऑटो-कंपाउंडिंग प्रभावी रिटर्न को 5–15% तक बढ़ा सकती है।',
      how: [
      `स्टेकिंग रिवॉर्ड्स कैलकुलेटर दिखाता है कि वर्तमान वार्षिक प्रतिशत उपज (APY) के आधार पर आपकी स्टेक की गई क्रिप्टोकरेंसी समय के साथ कितनी पैसिव इनकम जनरेट करेगी।`,
      `विभिन्न स्टेकिंग विकल्पों की तुलना करने के लिए इसका उपयोग करें: सबसे फायदेमंद विकल्प खोजने के लिए विभिन्न वैलिडेटर या प्लेटफॉर्म से अलग-अलग APY दरों के साथ समान राशि दर्ज करें।`
      ],
      inputs: [
      `स्टेकिंग राशि टोकन में नहीं, डॉलर (USD) में दर्ज होती है; त्वरित चयन या सर्च से कोई कॉइन चुनने पर उसका लाइव मूल्य टोकन मूल्य फील्ड में भर जाता है और राशि व रिवॉर्ड टोकन में भी दिखते हैं। APY (वार्षिक प्रतिशत उपज) पहले से ही कंपाउंडिंग को ध्यान में रखती है जबकि APR नहीं।`,
      `अवधि के अंत की कीमत का कोई फील्ड नहीं है: रिवॉर्ड आज के मूल्य पर डॉलर में अनुमानित होते हैं और टोकन मूल्य उन्हें सिर्फ टोकन संख्या में बदलता है, इसलिए कीमत में बढ़त या गिरावट मॉडल नहीं होती।`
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
    es: {
      quickAnswer: 'Precio de equilibrio = Precio de Compra × (1 + % Comisión Total). Al comprar BTC a $50.000 con 0,2% de comisiones totales, necesitas que el precio llegue a $50.100 solo para empatar.',
      how: [
      `La Calculadora de Punto de Equilibrio encuentra el precio exacto al que una operación se vuelve rentable después de todos los costos. En el modo Punto de Equilibrio de Trade, elige largo o corto e introduce tu precio de entrada, el tamaño de posición en USD y las comisiones de entrada y de salida por separado, y la calculadora devuelve el precio mínimo de salida necesario para alcanzar el punto de equilibrio.`,
      `Úsala para establecer objetivos de beneficio mínimos realistas. Muchos traders olvidan que las comisiones del exchange del 0.1% en cada sentido significan que necesitas un movimiento de precio del 0.2% solo para cubrir costos.`
      ],
      inputs: [
      `El precio de entrada es tu precio de compra o precio de apertura de corto. La comisión de entrada y la de salida van en campos separados (0,1% cada una por defecto) y la calculadora las suma para obtener el costo de ida y vuelta.`,
      `Para posiciones cortas, el precio de equilibrio está por debajo del precio de entrada — la calculadora ajusta la dirección automáticamente.`
      ],
    },
    pt: {
      quickAnswer: 'Preço de equilíbrio = Preço de Compra × (1 + % Taxa Total). Ao comprar BTC a $50.000 com 0,2% de taxas totais, o preço precisa chegar a $50.100 apenas para empatar.',
      how: [
      `A Calculadora de Ponto de Equilíbrio encontra o preço exato em que uma negociação se torna lucrativa após todos os custos. No modo Ponto de Equilíbrio da Operação, escolha comprado ou vendido e insira o preço de entrada, o tamanho da posição em USD e as taxas de entrada e de saída separadamente, e a calculadora retorna o preço mínimo de saída necessário para atingir o ponto de equilíbrio.`,
      `Use-a para definir alvos mínimos de lucro realistas. Muitos traders esquecem que taxas de exchange de 0,1% em cada direção significam que você precisa de um movimento de preço de 0,2% apenas para cobrir custos.`
      ],
      inputs: [
      `O preço de entrada é seu preço de compra ou preço de abertura de venda. A taxa de entrada e a de saída ficam em campos separados (0,1% cada por padrão) e a calculadora as soma para obter o custo de ida e volta.`,
      `Para posições vendidas, o preço de equilíbrio está abaixo do preço de entrada — a calculadora ajusta a direção automaticamente.`
      ],
    },
    tr: {
      quickAnswer: 'Başa baş fiyatı = Alış Fiyatı × (1 + Toplam Ücret %). BTC\'yi $50.000\'den %0,2 toplam ücretle aldıktan sonra, sadece başa baş olmak için fiyatın $50.100\'e ulaşması gerekir.',
      how: [
      `Başa Baş Hesaplayıcısı, tüm maliyetlerden sonra bir işlemin kârlı hale geldiği tam fiyatı bulur. İşlem Başa Baş Noktası modunda long veya short seçin; giriş fiyatını, USD cinsinden pozisyon büyüklüğünü ve giriş ile çıkış ücretlerini ayrı ayrı girin.`,
      `Gerçekçi minimum kâr hedefleri belirlemek için kullanın. Birçok trader, her yönde %0.1 exchange ücreti sadece maliyetleri karşılamak için %0.2'lik bir fiyat hareketine ihtiyaç duyduğunuzu unutur.`
      ],
      inputs: [
      `Giriş fiyatı alış fiyatınız veya short açma fiyatınızdır. Giriş ücreti ve çıkış ücreti ayrı alanlardır (varsayılan olarak her biri %0,1) ve hesaplayıcı gidiş-dönüş maliyeti için ikisini toplar.`,
      `Short pozisyonlar için başa baş fiyatı giriş fiyatının altındadır — hesaplayıcı yönü otomatik olarak ayarlar.`
      ],
    },
    hi: {
      quickAnswer: 'ब्रेक-ईवन प्राइस = खरीद मूल्य × (1 + कुल फीस %)। BTC को $50,000 पर 0.2% कुल फीस के साथ खरीदने के बाद, सिर्फ ब्रेक-ईवन के लिए प्राइस को $50,100 तक पहुंचना होगा।',
      how: [
      `ब्रेक-ईवन कैलकुलेटर वह सटीक मूल्य खोजता है जिस पर सभी लागतों के बाद एक ट्रेड लाभदायक बन जाती है। ट्रेड ब्रेक-ईवन मोड में Long या Short चुनें, फिर एंट्री प्राइस, USD में पोजीशन साइज और एंट्री व एग्जिट फीस प्रतिशत अलग-अलग दर्ज करें।`,
      `यथार्थवादी न्यूनतम प्रॉफिट टार्गेट सेट करने के लिए इसका उपयोग करें। कई ट्रेडर भूल जाते हैं कि प्रत्येक दिशा में 0.1% एक्सचेंज फीस का मतलब है केवल लागत को कवर करने के लिए 0.2% मूल्य चाल की जरूरत है।`
      ],
      inputs: [
      `एंट्री प्राइस आपका खरीद मूल्य या शॉर्ट ओपन प्राइस है। एंट्री फीस और एग्जिट फीस अलग-अलग फील्ड हैं (डिफ़ॉल्ट रूप से प्रत्येक 0.1%), और कैलकुलेटर राउंड-ट्रिप लागत के लिए दोनों को जोड़ता है।`,
      `Short पोजीशन के लिए, ब्रेक-ईवन प्राइस एंट्री प्राइस से नीचे है — कैलकुलेटर दिशा स्वचालित रूप से एडजस्ट करता है।`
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
    es: {
      quickAnswer: 'La pérdida impermanente ocurre al proveer liquidez en AMMs. Si un token se duplica mientras el otro permanece estable, pierdes ~5,7% comparado con solo holdear. La pérdida crece con la divergencia de precios.',
      how: [
      `La Calculadora de Pérdida Impermanente cuantifica la diferencia de valor entre mantener tokens en un pool de liquidez versus simplemente mantenerlos en una cartera. Introduce la liquidez total que aportas en USD y el cambio de precio en porcentaje del Token A y del Token B; el pool se supone repartido 50/50.`,
      `Úsala antes de proporcionar liquidez para entender tu peor escenario. Si ETH triplica su precio, podrías esperar ganancias sustanciales, pero la pérdida impermanente reduce tus ganancias versus simplemente mantener ETH.`
      ],
      inputs: [
      `Los cambios de precio son los inputs clave y se introducen en porcentaje: si ETH comienza en $2,000 y quieres modelarlo a $4,000, eso es un cambio de precio de 2×, así que introduce 100% para ese token. Para un pool 50/50, un aumento de precio de 2× en un activo causa aproximadamente un 5.7% de pérdida impermanente.`,
      `La liquidez total proporcionada, en USD, se usa para calcular el impacto absoluto en dólares junto con el porcentaje; no hay campos de cantidad de tokens.`
      ],
    },
    pt: {
      quickAnswer: 'A perda impermanente ocorre ao fornecer liquidez em AMMs. Se um token dobra enquanto o outro fica estável, você perde ~5,7% comparado a simplesmente manter. A perda cresce com a divergência de preços.',
      how: [
      `A Calculadora de Perda Impermanente quantifica a diferença de valor entre manter tokens em um pool de liquidez versus simplesmente mantê-los em uma carteira. Insira a liquidez total que você fornece em USD e a variação de preço em porcentagem do Token A e do Token B; o pool é considerado 50/50.`,
      `Use-a antes de fornecer liquidez para entender seu pior cenário. Se o ETH triplicar de preço, você pode esperar ganhos substanciais, mas a perda impermanente reduz seus ganhos versus simplesmente manter ETH.`
      ],
      inputs: [
      `As variações de preço são os inputs chave e são informadas em porcentagem: se o ETH começa em $2.000 e você quer modelá-lo a $4.000, isso é uma mudança de preço de 2×, então insira 100% para esse token.`,
      `A liquidez total fornecida, em USD, é usada para calcular o impacto absoluto em dólar junto com a porcentagem; não há campos de quantidade de tokens.`
      ],
    },
    tr: {
      quickAnswer: 'Geçici kayıp, AMM\'lere likidite sağlarken oluşur. Bir token ikiye katlanırken diğeri sabit kalırsa, sadece tutmaya kıyasla ~%5,7 kaybedersiniz. Kayıp, fiyat farklılaşmasıyla büyür.',
      how: [
      `Kalıcı Olmayan Kayıp Hesaplayıcısı, tokenları bir likidite havuzunda tutmak ile onları bir cüzdanda tutmak arasındaki değer farkını hesaplar.`,
      `Likidite sağlamadan önce en kötü senaryonuzu anlamak için kullanın.`
      ],
      inputs: [
      `Temel girdiler yüzde olarak girilen fiyat değişimleridir: ETH $2.000'den başlayıp $4.000'i modellemek istiyorsanız, bu 2× fiyat değişimidir, yani o token için %100 girin.`,
      `USD cinsinden sağlanan toplam likidite, yüzdeyle birlikte mutlak dolar etkisini hesaplamak için kullanılır; token miktarı alanı yoktur.`
      ],
    },
    hi: {
      quickAnswer: 'इम्परमानेंट लॉस AMM में लिक्विडिटी प्रदान करते समय होता है। यदि एक टोकन दोगुना हो जाए जबकि दूसरा स्थिर रहे, तो आप सिर्फ होल्ड करने की तुलना में ~5.7% खो देते हैं। नुकसान मूल्य विचलन के साथ बढ़ता है।',
      how: [
      `इम्परमानेंट लॉस कैलकुलेटर लिक्विडिटी पूल में टोकन रखने और केवल वॉलेट में रखने के बीच मूल्य अंतर की मात्रा निर्धारित करता है।`,
      `लिक्विडिटी प्रदान करने से पहले अपने सबसे खराब परिदृश्य को समझने के लिए इसका उपयोग करें।`
      ],
      inputs: [
      `मुख्य इनपुट प्रतिशत में दर्ज मूल्य परिवर्तन हैं: अगर ETH $2,000 से शुरू होता है और आप इसे $4,000 पर मॉडल करना चाहते हैं, तो यह 2× मूल्य परिवर्तन है, इसलिए उस टोकन के लिए 100% दर्ज करें।`,
      `USD में कुल प्रदान की गई लिक्विडिटी प्रतिशत के साथ पूर्ण डॉलर प्रभाव की गणना के लिए उपयोग होती है; टोकन मात्रा का कोई फील्ड नहीं है।`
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
    es: {
      quickAnswer: 'APY = (1 + APR/n)^n − 1, donde n = períodos de capitalización. Un APR del 12% capitalizado diariamente equivale a un 12,75% APY — cuanto más frecuente la capitalización, mayor tu rendimiento efectivo.',
      how: [
      `La Calculadora APY/APR convierte entre Rendimiento Porcentual Anual (compuesto) y Tasa Porcentual Anual (simple) en cualquier frecuencia de composición. Las plataformas a menudo citan APR o APY sin distinguirlos claramente.`,
      `Introduce un APY para encontrar el APR equivalente, o introduce un APR con tu frecuencia de composición para encontrar el APY. Úsala al comparar protocolos que citan diferentes métricas.`
      ],
      inputs: [
      `Introduce APR o APY — la calculadora resuelve el que falta. La frecuencia de composición puede ser diaria, semanal, mensual, trimestral o anual.`,
      `Para composición continua, APY = e^APR - 1. Siempre verifica qué convención usa tu plataforma.`
      ],
    },
    pt: {
      quickAnswer: 'APY = (1 + APR/n)^n − 1, onde n = períodos de capitalização. Um APR de 12% capitalizado diariamente equivale a 12,75% APY — quanto mais frequente a capitalização, maior o rendimento efetivo.',
      how: [
      `A Calculadora APY/APR converte entre Rendimento Percentual Anual (composto) e Taxa Percentual Anual (simples) em qualquer frequência de capitalização.`,
      `Insira um APY para encontrar o APR equivalente, ou insira um APR com sua frequência de capitalização para encontrar o APY.`
      ],
      inputs: [
      `Insira APR ou APY — a calculadora resolve o que falta. A frequência de capitalização pode ser diária, semanal, mensal, trimestral ou anual.`,
      `Para capitalização contínua, APY = e^APR - 1. Sempre verifique qual convenção sua plataforma usa.`
      ],
    },
    tr: {
      quickAnswer: 'APY = (1 + APR/n)^n − 1, burada n = bileşik dönem sayısı. Günlük bileşikle %12 APR, %12,75 APY\'ye eşittir — bileşik ne kadar sık olursa, efektif getiriniz o kadar yüksek olur.',
      how: [
      `APY/APR Hesaplayıcısı, herhangi bir bileşik sıklığında Yıllık Yüzde Getirisi (bileşik) ve Yıllık Yüzde Oranı (basit) arasında dönüşüm yapar.`,
      `Bir APY girerek eşdeğer APR'yi bulun veya bileşik sıklığınızla bir APR girerek APY'yi bulun.`
      ],
      inputs: [
      `APR veya APY girin — hesaplayıcı eksik olanı çözer. Bileşik sıklığı günlük, haftalık, aylık, üç aylık veya yıllık olarak ayarlanabilir.`,
      `Sürekli bileşik için APY = e^APR - 1. Platformunuzun hangi kuralı kullandığını her zaman doğrulayın.`
      ],
    },
    hi: {
      quickAnswer: 'APY = (1 + APR/n)^n − 1, जहाँ n = कंपाउंडिंग पीरियड। 12% APR दैनिक कंपाउंडिंग के साथ 12.75% APY के बराबर होता है — कंपाउंडिंग जितनी बार, आपकी प्रभावी उपज उतनी अधिक।',
      how: [
      `APY/APR कैलकुलेटर किसी भी कंपाउंडिंग फ्रीक्वेंसी पर वार्षिक प्रतिशत उपज (कंपाउंडेड) और वार्षिक प्रतिशत दर (सरल) के बीच रूपांतरित करता है।`,
      `APY दर्ज करें तो समकक्ष APR मिलता है, या अपनी कंपाउंडिंग फ्रीक्वेंसी के साथ APR दर्ज करें तो APY मिलती है।`
      ],
      inputs: [
      `APR या APY दर्ज करें — कैलकुलेटर लापता को हल करता है। कंपाउंडिंग फ्रीक्वेंसी दैनिक, साप्ताहिक, मासिक, तिमाही या वार्षिक पर सेट की जा सकती है।`,
      `निरंतर कंपाउंडिंग के लिए, APY = e^APR - 1। हमेशा सत्यापित करें कि आपका प्लेटफॉर्म कौन सा कन्वेंशन उपयोग करता है।`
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
    es: {
      quickAnswer: 'Capitalización de mercado = Precio × Oferta Circulante. Si un token cotiza a $5 con 100M de oferta, la capitalización es $500M. La valoración completamente diluida (FDV) incluye la oferta máxima — útil para detectar proyectos sobrevalorados.',
      how: [
      `La Calculadora de Capitalización de Mercado determina la capitalización de mercado a partir de un precio y suministro, o el precio que resultaría de una capitalización de mercado dada.`,
      `Usa el cálculo inverso para responder '¿a qué precio estaría mi moneda si tuviera la capitalización de mercado de Bitcoin?'`
      ],
      inputs: [
      `El suministro circulante es el número de tokens actualmente en circulación pública. Capitalización de mercado = precio × suministro circulante.`,
      `Para tokens con suministro bloqueado significativo, usa la valoración completamente diluida (FDV) para una comparación más conservadora: FDV = precio × suministro máximo.`
      ],
    },
    pt: {
      quickAnswer: 'Capitalização de mercado = Preço × Oferta Circulante. Se um token é negociado a $5 com 100M de oferta, a capitalização é $500M. A avaliação totalmente diluída (FDV) inclui a oferta máxima — útil para identificar projetos supervalorizados.',
      how: [
      `A Calculadora de Capitalização de Mercado determina a capitalização de mercado a partir de um preço e fornecimento, ou o preço que resultaria de uma dada capitalização de mercado.`,
      `Use o cálculo inverso para responder 'a que preço estaria minha moeda se tivesse a capitalização de mercado do Bitcoin?'`
      ],
      inputs: [
      `O fornecimento circulante é o número de tokens atualmente em circulação pública. Capitalização de mercado = preço × fornecimento circulante.`,
      `Para tokens com fornecimento bloqueado significativo, use a avaliação totalmente diluída (FDV): FDV = preço × fornecimento máximo.`
      ],
    },
    tr: {
      quickAnswer: 'Piyasa değeri = Fiyat × Dolaşımdaki Arz. Bir token $5\'dan ve 100M arz ile işlem görüyorsa, piyasa değeri $500M\'dir. Tam seyreltilmiş değerleme (FDV) maksimum arzı dahil eder — aşırı değerlenmiş projeleri tespit etmek için kullanışlıdır.',
      how: [
      `Piyasa Değeri Hesaplayıcısı, bir fiyat ve arzdan piyasa değerini veya belirli bir piyasa değerinden elde edilen fiyatı belirler.`,
      `Ters hesaplama için kullanın: 'Bitcoin'in piyasa değerine sahip olsaydı madenim ne fiyatta olurdu?'`
      ],
      inputs: [
      `Dolaşımdaki arz, şu anda kamuya açık dolaşımda olan token sayısıdır. Piyasa değeri = fiyat × dolaşımdaki arz.`,
      `Kilitli arzı olan tokenlar için daha muhafazakâr bir karşılaştırma için tam seyreltilmiş değerlemeyi (FDV) kullanın: FDV = fiyat × maksimum arz.`
      ],
    },
    hi: {
      quickAnswer: 'मार्केट कैप = प्राइस × सर्कुलेटिंग सप्लाई। यदि कोई टोकन $5 पर 100M सप्लाई के साथ ट्रेड कर रहा है, तो मार्केट कैप $500M है। फुली डाइल्यूटेड वैल्यूएशन (FDV) में मैक्स सप्लाई शामिल होती है — ओवरवैल्यूड प्रोजेक्ट्स पहचानने में उपयोगी।',
      how: [
      `मार्केट कैप कैलकुलेटर किसी मूल्य और सप्लाई से मार्केट कैपिटलाइजेशन निर्धारित करता है, या दिए गए मार्केट कैप से परिणामी मूल्य।`,
      `रिवर्स कैलकुलेशन के लिए उपयोग करें: 'अगर मेरे कॉइन के पास Bitcoin का मार्केट कैप होता तो क्या कीमत होती?'`
      ],
      inputs: [
      `सर्कुलेटिंग सप्लाई वह टोकन की संख्या है जो वर्तमान में सार्वजनिक सर्कुलेशन में है। मार्केट कैप = प्राइस × सर्कुलेटिंग सप्लाई।`,
      `महत्वपूर्ण लॉक्ड सप्लाई वाले टोकन के लिए, अधिक रूढ़िवादी तुलना के लिए फुली डाइल्यूटेड वैल्यूएशन (FDV) का उपयोग करें।`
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
    es: {
      quickAnswer: 'Crecimiento compuesto: Final = Inicial × (1 + Tasa/n)^(n×t). $5.000 compuestos al 10% anual durante 5 años se convierten en $8.053 — 61% de retorno total frente al 50% con interés simple.',
      how: [
      `La Calculadora de Interés Compuesto proyecta el crecimiento de una tenencia de criptomonedas en el tiempo asumiendo la reinversión periódica de ganancias a una tasa fija.`,
      `Úsala para modelar rendimientos de staking, yield farming o préstamos durante períodos de varios años.`
      ],
      inputs: [
      `El principal es tu importe de inversión inicial en USD. La tasa anual es el porcentaje esperado de ganancia por año. La frecuencia de composición determina con qué frecuencia se reinvierten las ganancias.`,
      `Para criptomonedas, las tasas son muy variables — la calculadora asume una tasa constante que es una simplificación. Usa estimaciones conservadoras para evitar proyecciones demasiado optimistas.`
      ],
    },
    pt: {
      quickAnswer: 'Crescimento composto: Final = Inicial × (1 + Taxa/n)^(n×t). $5.000 compostos a 10% ao ano durante 5 anos tornam-se $8.053 — 61% de retorno total versus 50% com juros simples.',
      how: [
      `A Calculadora de Juros Compostos projeta o crescimento de uma participação em criptomoeda ao longo do tempo assumindo reinvestimento periódico de ganhos a uma taxa fixa.`,
      `Use-a para modelar retornos de staking, yield farming ou empréstimos durante períodos de vários anos.`
      ],
      inputs: [
      `O principal é seu valor de investimento inicial em USD. A taxa anual é o percentual esperado de ganho por ano. A frequência de capitalização determina com que frequência os ganhos são reinvestidos.`,
      `Para criptomoedas, as taxas são altamente variáveis — a calculadora assume uma taxa constante que é uma simplificação.`
      ],
    },
    tr: {
      quickAnswer: 'Bileşik büyüme: Final = Başlangıç × (1 + Oran/n)^(n×t). $5.000 yıllık %10 ile 5 yıl bileşiklendiğinde $8.053 olur — basit faizle %50\'ye karşı %61 toplam getiri.',
      how: [
      `Bileşik Faiz Hesaplayıcısı, belirli bir oranda kazançların periyodik olarak yeniden yatırılmasını varsayarak bir kripto para varlığının zaman içindeki büyümesini tahmin eder.`,
      `Staking, yield farming veya borç verme getirilerini çok yıllık dönemler için modellemek üzere kullanın.`
      ],
      inputs: [
      `Anapara, USD cinsinden başlangıç yatırım tutarınızdır. Yıllık oran, yıllık beklenen kazanç yüzdesidir. Bileşik sıklığı, kazançların ne sıklıkta yeniden yatırıldığını belirler.`,
      `Kripto para için oranlar oldukça değişkendir — hesaplayıcı sabit bir oran varsayar. Aşırı iyimser projeksiyonlardan kaçınmak için muhafazakâr tahminler kullanın.`
      ],
    },
    hi: {
      quickAnswer: 'कंपाउंड ग्रोथ: फाइनल = इनिशियल × (1 + रेट/n)^(n×t)। $5,000 को 10% वार्षिक पर 5 वर्षों तक कंपाउंड करने पर $8,053 बनता है — सिंपल इंटरेस्ट के 50% की तुलना में 61% कुल रिटर्न।',
      how: [
      `कंपाउंड इंटरेस्ट कैलकुलेटर एक निश्चित दर पर लाभ के आवधिक पुनर्निवेश मानते हुए समय के साथ क्रिप्टोकरेंसी होल्डिंग के विकास को प्रोजेक्ट करता है।`,
      `बहु-वर्षीय अवधियों में स्टेकिंग, यील्ड फार्मिंग या लेंडिंग रिटर्न मॉडल करने के लिए इसका उपयोग करें।`
      ],
      inputs: [
      `प्रिंसिपल USD में आपकी शुरुआती निवेश राशि है। वार्षिक दर प्रति वर्ष अपेक्षित प्रतिशत लाभ है।`,
      `क्रिप्टोकरेंसी के लिए, दरें अत्यधिक परिवर्तनशील होती हैं — कैलकुलेटर एक स्थिर दर मानता है जो एक सरलीकरण है।`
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
    es: {
      quickAnswer: 'Convierte entre Bitcoin y satoshis al instante. 1 BTC = 100.000.000 satoshis. A $50.000/BTC (diciembre de 2026), un satoshi equivale a $0,0005 — útil para micropagos y pagos de Lightning Network.',
      how: [
      `El Conversor de Satoshi traduce cantidades de Bitcoin entre satoshis y BTC, y convierte ambas unidades a su equivalente actual en USD o EUR.`,
      `Úsalo al leer cantidades de transacciones de Bitcoin cotizadas en satoshis, o al establecer tasas de comisión cotizadas en sat/vByte.`
      ],
      inputs: [
      `Elige el Modo de Entrada (Satoshi, BTC o USD), introduce un valor y se calculan automáticamente los satoshis, los BTC y su valor en moneda fiat.`,
      `Los valores de satoshi son siempre números enteros ya que 1 satoshi es la unidad Bitcoin indivisible más pequeña. El precio de BTC se carga desde CoinGecko al abrir la página y puedes recargarlo con el botón Actualizar.`
      ],
    },
    pt: {
      quickAnswer: 'Converta entre Bitcoin e satoshis instantaneamente. 1 BTC = 100.000.000 satoshis. A $50.000/BTC (dezembro de 2026), um satoshi equivale a $0,0005 — útil para microtransações e pagamentos Lightning Network.',
      how: [
      `O Conversor de Satoshi traduz quantias de Bitcoin entre satoshis e BTC, e converte ambas as unidades para seu equivalente atual em USD ou EUR.`,
      `Use-o ao ler valores de transações Bitcoin cotados em satoshis, ou ao definir taxas de comissão cotadas em sat/vByte.`
      ],
      inputs: [
      `Escolha o Modo de Entrada (Satoshi, BTC ou USD), insira um valor e os satoshis, os BTC e o valor em moeda fiat são calculados automaticamente.`,
      `Os valores de satoshi são sempre números inteiros já que 1 satoshi é a menor unidade indivisível do Bitcoin.`
      ],
    },
    tr: {
      quickAnswer: 'Bitcoin ve satoshi arasında anında dönüştürün. 1 BTC = 100.000.000 satoshi. $50.000/BTC\'de (Aralık 2026) bir satoshi $0,0005\'e eşittir — mikro işlemler ve Lightning Network ödemeleri için kullanışlıdır.',
      how: [
      `Satoshi Dönüştürücüsü, Bitcoin miktarlarını satoshi ve BTC arasında dönüştürür ve her iki birimi de güncel USD veya EUR karşılığına çevirir.`,
      `Lightning Network ve zincir üstü yazıtlarda satoshi cinsinden belirtilen Bitcoin işlem tutarlarını okurken kullanın.`
      ],
      inputs: [
      `Giriş Modunu (Satoshi, BTC veya USD) seçin ve bir değer girin; satoshi, BTC ve fiat karşılığı otomatik olarak hesaplanır.`,
      `Satoshi değerleri her zaman tam sayıdır çünkü 1 satoshi en küçük bölünemez Bitcoin birimidir.`
      ],
    },
    hi: {
      quickAnswer: 'Bitcoin और satoshis के बीच तुरंत कन्वर्ट करें। 1 BTC = 100,000,000 satoshis। $50,000/BTC पर (दिसंबर 2026), एक satoshi = $0.0005 — माइक्रो-ट्रांजेक्शन और Lightning Network पेमेंट के लिए उपयोगी।',
      how: [
      `सतोशी कन्वर्टर Bitcoin राशियों को satoshis और BTC के बीच ट्रांसलेट करता है, और दोनों को उनके वर्तमान USD या EUR इक्विवेलेंट में कन्वर्ट करता है।`,
      `Lightning Network और ऑन-चेन इंस्क्रिप्शन में satoshis में उद्धृत Bitcoin ट्रांजेक्शन राशियों को पढ़ते समय इसका उपयोग करें।`
      ],
      inputs: [
      `इनपुट मोड (Satoshi, BTC या USD) चुनें, एक मूल्य दर्ज करें, और satoshi, BTC तथा फिएट मूल्य स्वचालित रूप से भर जाते हैं।`,
      `Satoshi मान हमेशा पूर्ण संख्याएं होती हैं क्योंकि 1 satoshi सबसे छोटी अविभाज्य Bitcoin इकाई है।`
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
    es: {
      quickAnswer: 'Convierte entre ETH, Gwei y Wei al instante. 1 ETH = 1.000.000.000 Gwei = 10^18 Wei. Con gas a 0,15 Gwei, un nivel típico en diciembre de 2026, y ETH a $1.500, una transferencia estándar de 21.000 de gas cuesta unos $0,005; en un pico de 100 Gwei durante una caída del mercado cuesta unos $3,15.',
      how: [
      `El Conversor de Gwei traduce las unidades de precio de gas de Ethereum entre wei, gwei y ETH, muestra el valor actual en USD de la cantidad e incluye una tabla de referencia con el costo de transacciones típicas entre 1 y 100 gwei.`,
      `Úsalo cuando MetaMask u otra cartera muestre un precio de gas en gwei y quieras entender el costo real en dólares.`
      ],
      inputs: [
      `Introduce un precio de gas en gwei para ver los equivalentes en wei y ETH y su valor en USD; la tabla Referencia de Costo de Gas muestra cuánto cuestan una transferencia de 21.000 de gas y otras seis operaciones a 0,05, 0,15, 1, 10, 50 y 100 gwei (0,05–0,15 es un día normal en diciembre de 2026; 10–100, un pico durante una caída del mercado).`,
      `El conversor no tiene un campo de límite de gas: la comisión total es precio del gas × límite de gas, así que multiplícalos tú mismo o consulta la tabla de referencia, que aplica un límite típico a cada operación. Una transferencia ETH estándar usa exactamente 21,000 de gas.`
      ],
    },
    pt: {
      quickAnswer: 'Converta entre ETH, Gwei e Wei instantaneamente. 1 ETH = 1.000.000.000 Gwei = 10^18 Wei. Com gas a 0,15 Gwei, um nível típico em dezembro de 2026, e ETH a $1.500, uma transferência padrão de 21.000 gas custa cerca de $0,005; num pico de 100 Gwei durante uma queda do mercado custa cerca de $3,15.',
      how: [
      `O Conversor de Gwei traduz unidades de preço de gas do Ethereum entre wei, gwei e ETH, e converte qualquer denominação para seu custo atual em USD.`,
      `Use-o quando MetaMask ou sua carteira mostrar um preço de gas em gwei e você quiser entender o custo real em dólares.`
      ],
      inputs: [
      `Insira um preço de gas em gwei para ver os equivalentes em wei e ETH e o valor em USD; a tabela Referência de Custo de Gas mostra quanto custam uma transferência de 21.000 de gas e outras seis operações a 0,05, 0,15, 1, 10, 50 e 100 gwei (0,05–0,15 é um dia comum em dezembro de 2026; 10–100, um pico durante uma queda do mercado).`,
      `O conversor não tem um campo de limite de gas: a taxa total é preço do gas × limite de gas, então multiplique os dois por conta própria ou consulte a tabela de referência, que aplica um limite típico a cada operação.`
      ],
    },
    tr: {
      quickAnswer: 'ETH, Gwei ve Wei arasında anında dönüştürün. 1 ETH = 1.000.000.000 Gwei = 10^18 Wei. Aralık 2026 için tipik olan 0,15 Gwei gas fiyatı ve $1.500/ETH ile standart 21.000 gas transferi yaklaşık $0,005\'tir; piyasa satışındaki 100 Gwei\'lik bir sıçramada yaklaşık $3,15\'e çıkar.',
      how: [
      `Gwei Dönüştürücüsü, Ethereum gas fiyatı birimlerini wei, gwei ve ETH arasında dönüştürür, miktarın güncel USD değerini gösterir ve tipik işlemlerin 1 ile 100 gwei arasındaki maliyetini bir referans tablosunda sunar.`,
      `MetaMask veya cüzdanınız gwei cinsinden bir gas fiyatı gösterdiğinde ve gerçek dolar maliyetini anlamak istediğinizde kullanın.`
      ],
      inputs: [
      `Wei ve ETH eşdeğerlerini ve USD değerini görmek için gwei cinsinden bir gas fiyatı girin; Gas Maliyet Referansı tablosu, 21.000 gas'lık bir ETH transferinin ve altı işlemin daha 0,05, 0,15, 1, 10, 50 ve 100 gwei'de ne kadar tuttuğunu gösterir (0,05–0,15 Aralık 2026'da olağan bir gün; 10–100 ise satış dalgasındaki bir zirve).`,
      `Dönüştürücüde gas limiti alanı yoktur: toplam ücret gas fiyatı × gas limitidir, bu yüzden ikisini kendiniz çarpın veya her işleme tipik bir limit uygulayan referans tablosuna bakın. Standart bir ETH transferi tam olarak 21.000 gas kullanır.`
      ],
    },
    hi: {
      quickAnswer: 'ETH, Gwei और Wei के बीच तुरंत कन्वर्ट करें। 1 ETH = 1,000,000,000 Gwei = 10^18 Wei। दिसंबर 2026 की typical 0.15 Gwei गैस प्राइस और $1,500/ETH पर, स्टैंडर्ड 21,000-गैस ट्रांसफर की लागत लगभग $0.005 है; sell-off के दौरान 100 Gwei के spike पर यह लगभग $3.15 हो जाती है।',
      how: [
      `Gwei कन्वर्टर Ethereum गैस प्राइस यूनिट को wei, gwei और ETH के बीच ट्रांसलेट करता है, राशि का वर्तमान USD मूल्य दिखाता है, और 1 से 100 gwei तक के गैस प्राइस पर सामान्य ट्रांजेक्शन की लागत की एक संदर्भ तालिका देता है।`,
      `इसका उपयोग तब करें जब MetaMask या आपका वॉलेट gwei में गैस प्राइस दिखाए और आप वास्तविक डॉलर लागत समझना चाहें।`
      ],
      inputs: [
      `wei और ETH इक्विवेलेंट तथा USD मूल्य देखने के लिए gwei में गैस प्राइस दर्ज करें; गैस लागत संदर्भ तालिका दिखाती है कि 21,000 गैस वाला ETH ट्रांसफर और छह अन्य ऑपरेशन 0.05, 0.15, 1, 10, 50 और 100 gwei पर कितने के पड़ते हैं (दिसंबर 2026 में 0.05–0.15 सामान्य दिन है; 10–100 बिकवाली के दौरान का उछाल)।`,
      `कन्वर्टर में गैस लिमिट का फ़ील्ड नहीं है: कुल फीस = गैस प्राइस × गैस लिमिट, इसलिए दोनों को खुद गुणा करें या संदर्भ तालिका देखें, जो हर ऑपरेशन पर एक सामान्य लिमिट लागू करती है। एक स्टैंडर्ड ETH ट्रांसफर ठीक 21,000 गैस का उपयोग करता है।`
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
    es: {
      quickAnswer: 'Comisión de gas Ethereum = Precio del Gas (Gwei) × Límite de Gas × Precio ETH. Una transferencia ETH estándar (21.000 gas) a 0,15 Gwei y ETH a $1.500 cuesta unos $0,005. Con la tarifa base de ~0,05–0,2 Gwei de un día normal de diciembre de 2026 un swap DeFi cuesta apenas unos centavos; hace falta un pico de 10–20 Gwei para que un swap complejo llegue a $2–9, y en las caídas bruscas del mercado la tarifa base ha saltado brevemente a decenas o cientos de Gwei (367 Gwei el 5 de diciembre de 2026).',
      how: [
      `La Calculadora de Gas estima la comisión total de transacción en USD para transacciones en Ethereum y redes compatibles con EVM.`,
      `Úsala para comparar costos de transacción entre diferentes redes: introduce el mismo límite de gas con el precio del token nativo para Polygon, BNB Chain o Arbitrum.`
      ],
      inputs: [
      `El precio del gas en gwei es el precio que estás dispuesto a pagar por unidad de gas. El límite de gas es el máximo de gas que puede consumir tu transacción: 21,000 para transferencias ETH, 65,000 para transferencias ERC-20.`,
      `El precio ETH se rellena automáticamente desde CoinGecko. La comisión total = precio de gas × límite de gas ÷ 10⁹ × precio ETH en USD.`
      ],
    },
    pt: {
      quickAnswer: 'Taxa de gas Ethereum = Preço do Gas (Gwei) × Limite de Gas × Preço ETH. Uma transferência ETH padrão (21.000 gas) a 0,15 Gwei e ETH a $1.500 custa cerca de $0,005. Com a taxa base de ~0,05–0,2 Gwei de um dia comum de dezembro de 2026 um swap DeFi custa só alguns centavos; é preciso um pico de 10–20 Gwei para um swap complexo chegar a $2–9, e em quedas fortes do mercado a taxa base já saltou por pouco tempo para dezenas ou centenas de Gwei (367 Gwei em 5 de dezembro de 2026).',
      how: [
      `A Calculadora de Gas estima a taxa de transação total em USD para transações Ethereum e redes compatíveis com EVM.`,
      `Use-a para comparar custos de transação entre diferentes redes: insira o mesmo limite de gas com o preço do token nativo para Polygon, BNB Chain ou Arbitrum.`
      ],
      inputs: [
      `O preço do gas em gwei é o preço que você está disposto a pagar por unidade de gas. O limite de gas é o máximo de gas que sua transação pode consumir.`,
      `O preço ETH é preenchido automaticamente do CoinGecko. A taxa total = preço do gas × limite de gas ÷ 10⁹ × preço ETH em USD.`
      ],
    },
    tr: {
      quickAnswer: 'Ethereum gas ücreti = Gas Fiyatı (Gwei) × Gas Limiti × ETH Fiyatı. Standart bir ETH transferi (21.000 gas) 0,15 Gwei ve $1.500 ETH ile yaklaşık $0,005\'tir. Aralık 2026\'da sıradan bir gündeki ~0,05–0,2 Gwei taban ücretle bir DeFi swap\'ı yalnızca birkaç sente mal olur; karmaşık bir swap\'ın $2–9\'a çıkması için 10–20 Gwei\'lik bir zirve gerekir, sert satışlarda ise taban ücret kısa süreliğine onlarca hatta yüzlerce Gwei\'ye fırladı (5 Aralık 2026\'da 367 Gwei).',
      how: [
      `Gas Hesaplayıcısı, Ethereum ve EVM uyumlu ağ işlemleri için USD cinsinden toplam işlem ücretini tahmin eder.`,
      `Farklı ağlar arasındaki işlem maliyetlerini karşılaştırmak için kullanın: Polygon, BNB Chain veya Arbitrum için yerel token fiyatıyla aynı gas limitini girin.`
      ],
      inputs: [
      `Gwei cinsinden gas fiyatı, gas birimi başına ödemeye razı olduğunuz fiyattır. Gas limiti, işleminizin tüketebileceği maksimum gas miktarıdır.`,
      `ETH fiyatı CoinGecko'dan otomatik doldurulur. Toplam ücret = gas fiyatı × gas limiti ÷ 10⁹ × USD cinsinden ETH fiyatı.`
      ],
    },
    hi: {
      quickAnswer: 'Ethereum गैस फीस = गैस प्राइस (Gwei) × गैस लिमिट × ETH प्राइस। स्टैंडर्ड ETH ट्रांसफर (21,000 gas) 0.15 Gwei और $1,500 ETH पर लगभग $0.005 खर्च करता है। दिसंबर 2026 में सामान्य दिन की ~0.05–0.2 Gwei बेस फीस पर एक DeFi स्वैप केवल कुछ सेंट का होता है; जटिल स्वैप को $2–9 तक पहुँचने के लिए 10–20 Gwei का उछाल चाहिए, और बाज़ार में तेज़ बिकवाली के समय बेस फीस थोड़ी देर के लिए दसियों या सैकड़ों Gwei तक पहुँच जाती है (5 दिसंबर 2026 को 367 Gwei)।',
      how: [
      `गैस कैलकुलेटर Ethereum और EVM-compatible नेटवर्क ट्रांजेक्शन के लिए USD में कुल ट्रांजेक्शन फीस का अनुमान लगाता है।`,
      `विभिन्न नेटवर्क पर ट्रांजेक्शन लागत की तुलना करने के लिए इसका उपयोग करें: Polygon, BNB Chain, या Arbitrum के लिए नेटिव टोकन मूल्य के साथ समान गैस लिमिट दर्ज करें।`
      ],
      inputs: [
      `gwei में गैस प्राइस वह मूल्य है जो आप गैस की प्रति यूनिट के लिए भुगतान करने को तैयार हैं। गैस लिमिट आपके ट्रांजेक्शन की अधिकतम गैस खपत है।`,
      `ETH प्राइस CoinGecko से स्वचालित रूप से भरती है। कुल फीस = गैस प्राइस × गैस लिमिट ÷ 10⁹ × USD में ETH प्राइस।`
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
    es: {
      quickAnswer: 'El halving de Bitcoin reduce la recompensa por bloque cada 210.000 bloques (~4 años). Tras el halving de abril 2024, la recompensa cayó de 6,25 a 3,125 BTC. El próximo halving se espera alrededor de marzo-abril de 2028.',
      how: [
      `La Calculadora de Halving de Bitcoin cuenta regresivamente el tiempo y los bloques restantes estimados hasta el próximo evento de halving de Bitcoin, cuando la recompensa de bloque pagada a los mineros se reduce a la mitad.`,
      `Úsala para rastrear el ciclo de halvings para cronometrar decisiones de inversión. La tasa de inflación de Bitcoin se reduce a la mitad en cada halving.`
      ],
      inputs: [
      `La cuenta regresiva no requiere entradas: la calculadora estima la altura de bloque actual a partir del halving de abril de 2024 (bloque 840.000) a razón de 144 bloques por día, sin consultarla en la red, y calcula los bloques restantes hasta el próximo halving (ocurre cada 210.000 bloques). El Análisis de Impacto en Minería usa Tu hashrate (TH/s), el Costo de Electricidad por kWh, el Consumo de Energía en vatios y el Precio actual de BTC (autocompletado desde CoinGecko) para comparar tus ingresos y tu beneficio neto diarios antes y después del halving.`,
      `Los bloques de Bitcoin no se minan a una tasa perfectamente uniforme. El halving de 2024 (bloque 840,000) redujo la recompensa de 6.25 a 3.125 BTC por bloque.`
      ],
    },
    pt: {
      quickAnswer: 'O halving do Bitcoin corta a recompensa por bloco a cada 210.000 blocos (~4 anos). Após o halving de abril de 2024, a recompensa caiu de 6,25 para 3,125 BTC. O próximo halving é esperado por volta de março-abril de 2028.',
      how: [
      `A Calculadora de Halving do Bitcoin conta regressivamente o tempo e os blocos restantes estimados até o próximo evento de halving do Bitcoin, quando a recompensa de bloco paga aos mineradores é reduzida pela metade.`,
      `Use-a para acompanhar o ciclo de halvings para cronometrar decisões de investimento.`
      ],
      inputs: [
      `A contagem regressiva não exige entradas: a calculadora estima a altura atual do bloco a partir do halving de abril de 2024 (bloco 840.000), à razão de 144 blocos por dia, sem consultá-la na rede, e calcula os blocos restantes até o próximo halving (ocorre a cada 210.000 blocos). A Análise de Impacto na Mineração usa Seu hashrate (TH/s), o Custo de Eletricidade por kWh, o Consumo de Energia em watts e o Preço atual do BTC (preenchido automaticamente pelo CoinGecko) para comparar sua receita e seu lucro líquido diários antes e depois do halving.`,
      `Os blocos Bitcoin não são minerados a uma taxa perfeitamente uniforme. O halving de 2024 (bloco 840.000) reduziu a recompensa de 6,25 para 3,125 BTC por bloco.`
      ],
    },
    tr: {
      quickAnswer: 'Bitcoin halving, her 210.000 blokta (~4 yıl) blok ödülünü yarıya indirir. Nisan 2024 halvinginden sonra ödül 6,25\'ten 3,125 BTC\'ye düştü. Bir sonraki halving Mart-Nisan 2028 civarında bekleniyor.',
      how: [
      `Bitcoin Halving Hesaplayıcısı, madencilere ödenen blok ödülünün yarıya indirildiği bir sonraki Bitcoin halving etkinliğine kadar kalan tahmini süreyi ve blokları geri sayar.`,
      `Yatırım kararlarını zamanlamak için halving döngüsünü takip etmek üzere kullanın.`
      ],
      inputs: [
      `Geri sayım için giriş gerekmez: hesaplayıcı mevcut blok yüksekliğini ağdan okumaz, Nisan 2024 halvinginden (blok 840.000) itibaren günde 144 blok varsayımıyla tahmin eder ve bir sonraki halvinge kadar kalan blokları hesaplar (her 210.000 blokta bir gerçekleşir). Madencilik Etki Analizi ise Hashrate'iniz (TH/s), kWh başına Elektrik Maliyeti, watt cinsinden Güç Tüketimi ve CoinGecko'dan otomatik doldurulan Güncel BTC fiyatı ile halving öncesi ve sonrası günlük gelirinizi ve net kârınızı karşılaştırır.`,
      `Bitcoin blokları mükemmel biçimde eşit bir hızda üretilmez. 2024 halvinginde (blok 840.000) ödül 6.25'ten 3.125 BTC'ye düşürüldü.`
      ],
    },
    hi: {
      quickAnswer: 'Bitcoin हाल्विंग हर 210,000 ब्लॉक (~4 साल) पर ब्लॉक रिवॉर्ड को आधा करता है। अप्रैल 2024 हाल्विंग के बाद रिवॉर्ड 6.25 से 3.125 BTC हो गई। अगला हाल्विंग मार्च-अप्रैल 2028 के आसपास अपेक्षित है।',
      how: [
      `Bitcoin हाल्विंग कैलकुलेटर अगले Bitcoin हाल्विंग इवेंट तक बचे अनुमानित समय और ब्लॉक की काउंटडाउन करता है, जब माइनर्स को भुगतान की गई ब्लॉक रिवॉर्ड आधी हो जाती है।`,
      `निवेश निर्णयों के समय के लिए हाल्विंग साइकिल ट्रैक करने के लिए इसका उपयोग करें।`
      ],
      inputs: [
      `काउंटडाउन के लिए किसी इनपुट की ज़रूरत नहीं: कैलकुलेटर वर्तमान ब्लॉक हाइट नेटवर्क से नहीं लेता, बल्कि अप्रैल 2024 हाल्विंग (ब्लॉक 840,000) से प्रतिदिन 144 ब्लॉक मानकर उसका अनुमान लगाता है और अगले हाल्विंग तक शेष ब्लॉक की गणना करता है (हर 210,000 ब्लॉक पर होता है)। माइनिंग प्रभाव विश्लेषण आपकी हैशरेट (TH/s), प्रति kWh बिजली लागत, वाट में बिजली खपत और CoinGecko से स्वतः भरे गए वर्तमान BTC मूल्य के आधार पर हाल्विंग से पहले और बाद की आपकी दैनिक आय और शुद्ध लाभ की तुलना करता है।`,
      `Bitcoin ब्लॉक पूरी तरह से एकसमान दर पर माइन नहीं होते। 2024 हाल्विंग (ब्लॉक 840,000) ने रिवॉर्ड 6.25 से 3.125 BTC प्रति ब्लॉक तक कम कर दिया।`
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
    es: {
      quickAnswer: 'Ganancia NFT = Precio de Venta − (Precio de Compra + Gas + Comisión del Marketplace). Vender un NFT por 2 ETH que costó 1,2 ETH con 2,5% de comisión genera 0,75 ETH de ganancia neta.',
      how: [
      `La Calculadora de Ganancias NFT calcula la ganancia o pérdida neta de comprar y vender un NFT después de contabilizar las comisiones del marketplace, costos de gas y regalías.`,
      `Úsala antes de listar un NFT para determinar el precio mínimo de venta necesario para llegar al punto de equilibrio o alcanzar un objetivo de ganancia.`
      ],
      inputs: [
      `El Precio de Compra es lo que pagaste por el NFT en ETH, sin el gas: el gas de la compra y el de la venta se introducen en dólares en los dos campos de Costo de Gas. Las comisiones del marketplace varían según la plataforma (OpenSea: ~1%, Blur: 0.5%, Magic Eden: ~2%).`,
      `Las tarifas de gas para la transacción de venta dependen de la red. Para colecciones que se negocian en varios marketplaces, compara las estructuras de comisiones con diferentes porcentajes.`
      ],
    },
    pt: {
      quickAnswer: 'Lucro NFT = Preço de Venda − (Preço de Compra + Gas + Taxa do Marketplace). Vender um NFT por 2 ETH que custou 1,2 ETH com 2,5% de taxa resulta em 0,75 ETH de lucro líquido.',
      how: [
      `A Calculadora de Lucro NFT calcula o ganho ou perda líquida de comprar e vender um NFT após contabilizar taxas de marketplace, custos de gas e royalties.`,
      `Use-a antes de listar um NFT para determinar o preço mínimo de venda necessário para atingir o ponto de equilíbrio ou uma meta de lucro.`
      ],
      inputs: [
      `O Preço de Compra é o que você pagou pelo NFT em ETH, sem o gas: o gas da compra e o da venda entram em dólares nos dois campos de Custo de Gas. A taxa de marketplace varia por plataforma (OpenSea: ~1%, Blur: 0,5%, Magic Eden: ~2%).`,
      `As taxas de gas para a transação de venda dependem da rede. Para coleções negociadas em múltiplos marketplaces, compare as estruturas de taxas.`
      ],
    },
    tr: {
      quickAnswer: 'NFT kârı = Satış Fiyatı − (Alış Fiyatı + Gas + Marketplace Ücreti). 1,2 ETH\'ye alınan bir NFT\'yi 2 ETH\'ye %2,5 marketplace ücreti ile satmak, ücretler sonrası 0,75 ETH net kâr sağlar.',
      how: [
      `NFT Kâr Hesaplayıcısı, bir NFT'yi alıp satmaktan elde edilen net kazanç veya kaybı marketplace ücretleri, gas maliyetleri ve telif hakları dahil ederek hesaplar.`,
      `Minimum satış fiyatını belirlemek için bir NFT'yi listelemeden önce kullanın.`
      ],
      inputs: [
      `Alış Fiyatı, NFT için ödediğiniz ETH tutarıdır ve gas'ı içermez: alış ve satış için ödenen gas, dolar cinsinden iki ayrı Gas Maliyeti alanına girilir. Marketplace ücreti platforma göre değişir (OpenSea: ~%1, Blur: %0.5, Magic Eden: ~%2).`,
      `Satış işlemi için gas ücretleri ağa bağlıdır. Birden fazla marketplace'te işlem gören koleksiyonlar için farklı ücret yapılarını karşılaştırın.`
      ],
    },
    hi: {
      quickAnswer: 'NFT प्रॉफिट = बिक्री मूल्य − (खरीद मूल्य + Gas + मार्केटप्लेस फीस)। 1.2 ETH में खरीदे गए NFT को 2 ETH में 2.5% मार्केटप्लेस फीस के साथ बेचने पर फीस के बाद 0.75 ETH नेट प्रॉफिट मिलता है।',
      how: [
      `NFT प्रॉफिट कैलकुलेटर मार्केटप्लेस फीस, गैस कॉस्ट और रॉयल्टी का हिसाब लगाने के बाद NFT खरीदने और बेचने से नेट लाभ या हानि की गणना करता है।`,
      `न्यूनतम बिक्री मूल्य निर्धारित करने के लिए NFT लिस्ट करने से पहले इसका उपयोग करें।`
      ],
      inputs: [
      `खरीद मूल्य वह राशि है जो आपने NFT के लिए ETH में चुकाई, गैस के बिना: खरीद और बिक्री की गैस डॉलर में दो अलग गैस लागत फ़ील्ड में दर्ज होती है। मार्केटप्लेस फीस प्लेटफॉर्म के अनुसार भिन्न होती है।`,
      `बिक्री ट्रांजेक्शन के लिए गैस फीस नेटवर्क पर निर्भर है। कई मार्केटप्लेस पर ट्रेड होने वाले कलेक्शन के लिए, अलग-अलग फीस प्रतिशत का उपयोग करके फीस स्ट्रक्चर की तुलना करें।`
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
    es: {
      quickAnswer: 'Estima la rentabilidad de minería GPU para Ethereum Classic, Ravencoin y otras monedas PoW. Con la red de diciembre de 2026, una RTX 4090 genera unos $0,20/día brutos en Ravencoin o Ergo y unos $0,04/día en Ethereum Classic, menos que su electricidad a $0,10/kWh ($0,84–1,08/día): solo sale a cuenta con luz por debajo de unos $0,02/kWh.',
      how: [
      `La Calculadora de Minería GPU estima la rentabilidad para cuatro monedas minables por GPU: Ethereum Classic, Kaspa, Ravencoin y Ergo.`,
      `Úsala para comparar la minería de diferentes monedas con la misma configuración de GPU. Los precios de las monedas vienen de datos en vivo y no se pueden editar, así que toma un Beneficio Neto ajustado como una advertencia: una caída del 20% en el precio recorta los Ingresos un 20%, mientras el costo de Electricidad no cambia.`
      ],
      inputs: [
      `El hashrate de la GPU debe coincidir con el algoritmo específico utilizado por la moneda objetivo. Consulta bases de datos de benchmarks como WhatToMine para hashrates específicos del algoritmo.`,
      `La comisión del pool varía según el pool. La calculadora rellena automáticamente la dificultad de red y el precio de la moneda con datos en tiempo real.`
      ],
    },
    pt: {
      quickAnswer: 'Estime a lucratividade de mineração GPU para Ethereum Classic, Ravencoin e outras moedas PoW. Com a rede de dezembro de 2026, uma RTX 4090 gera cerca de $0,20/dia brutos em Ravencoin ou Ergo e cerca de $0,04/dia em Ethereum Classic, menos que a sua energia a $0,10/kWh ($0,84–1,08/dia): só compensa com eletricidade abaixo de uns $0,02/kWh.',
      how: [
      `A Calculadora de Mineração GPU estima a lucratividade para quatro moedas mineráveis por GPU: Ethereum Classic, Kaspa, Ravencoin e Ergo.`,
      `Use-a para comparar a mineração de diferentes moedas com a mesma configuração de GPU.`
      ],
      inputs: [
      `O hashrate da GPU deve corresponder ao algoritmo específico usado pela moeda alvo. Consulte bases de dados de benchmarks como WhatToMine para hashrates específicos do algoritmo.`,
      `A taxa de pool varia por pool. A calculadora preenche automaticamente a dificuldade da rede e o preço da moeda com dados ao vivo.`
      ],
    },
    tr: {
      quickAnswer: 'Ethereum Classic, Ravencoin ve diğer PoW coinler için GPU madencilik kârlılığını tahmin edin. Aralık 2026 ağ koşullarında bir RTX 4090, Ravencoin veya Ergo\'da günde brüt yaklaşık $0,20, Ethereum Classic\'te yaklaşık $0,04 üretir; bu, $0,10/kWh\'te elektrik maliyetinin ($0,84–1,08/gün) altındadır ve başabaş için elektriğin yaklaşık $0,02/kWh\'in altında olması gerekir.',
      how: [
      `GPU Madencilik Hesaplayıcısı, GPU ile madenciliği yapılabilen dört coin için kârlılığı tahmin eder: Ethereum Classic, Kaspa, Ravencoin ve Ergo.`,
      `Aynı GPU kurulumunda farklı coinlerin madenciliğini karşılaştırmak için kullanın.`
      ],
      inputs: [
      `GPU hashrate, hedef coin tarafından kullanılan belirli algoritmaya eşleşmelidir. Algoritma spesifik hashrateler için WhatToMine gibi kıyaslama veritabanlarına bakın.`,
      `Havuz ücreti havuza göre değişir. Hesaplayıcı en popüler GPU coinleri için ağ zorluğu ve coin fiyatını canlı verilerle otomatik doldurur.`
      ],
    },
    hi: {
      quickAnswer: 'Ethereum Classic, Ravencoin और अन्य PoW कॉइन के लिए GPU माइनिंग प्रॉफिटेबिलिटी का अनुमान लगाएं। दिसंबर 2026 की नेटवर्क स्थिति में RTX 4090 Ravencoin या Ergo पर रोज़ लगभग $0.20 और Ethereum Classic पर लगभग $0.04 ग्रॉस कमाता है, जो $0.10/kWh पर उसकी बिजली ($0.84–1.08/दिन) से कम है; ब्रेक-ईवन के लिए बिजली लगभग $0.02/kWh से सस्ती होनी चाहिए।',
      how: [
      `GPU माइनिंग कैलकुलेटर चार GPU-माइनेबल कॉइन के लिए लाभप्रदता का अनुमान लगाता है: Ethereum Classic, Kaspa, Ravencoin और Ergo।`,
      `एक ही GPU सेटअप के साथ विभिन्न कॉइन माइन करने की तुलना करने के लिए इसका उपयोग करें।`
      ],
      inputs: [
      `GPU हैशरेट टार्गेट कॉइन द्वारा उपयोग किए गए विशिष्ट एल्गोरिदम से मेल खाना चाहिए। अपने GPU मॉडल के लिए एल्गोरिदम-विशिष्ट हैशरेट के लिए WhatToMine जैसे बेंचमार्क डेटाबेस देखें।`,
      `पूल फीस पूल के अनुसार अलग-अलग होती है। कैलकुलेटर सबसे लोकप्रिय GPU कॉइन के लिए नेटवर्क डिफिकल्टी और कॉइन प्राइस को लाइव डेटा से स्वचालित रूप से भरता है।`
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
    es: {
      quickAnswer: 'Compara comisiones de trading entre exchanges principales para tu tamaño de operación. Una diferencia de 0,1% en una operación de $100.000 ahorra $100. Binance cobra 0,1% base; Coinbase Advanced 0,5–0,9% con el precio de entrada en EE. UU., y más en su pantalla de compra simple.',
      how: [
      `La Calculadora de Comisiones de Exchange compara el costo de comisiones de trading en múltiples exchanges de criptomonedas para un tamaño de operación dado.`,
      `Úsala cuando decidas dónde ejecutar una operación grande: una diferencia de comisión del 0.1% en una operación de $100,000 son $100 en costo directo.`
      ],
      inputs: [
      `El importe de la operación es el valor total de tu orden en USD. Selecciona comisiones de maker para órdenes limitadas que añaden liquidez al libro de órdenes y comisiones de taker para órdenes de mercado.`,
      `Algunos exchanges ofrecen estructuras de comisiones planas, descuentos por volumen por niveles o descuentos basados en tokens.`
      ],
    },
    pt: {
      quickAnswer: 'Compare taxas de negociação entre exchanges principais para seu tamanho de operação. Uma diferença de 0,1% em uma operação de $100.000 economiza $100. Binance cobra 0,1% base; Coinbase Advanced 0,5–0,9% no preço de entrada nos EUA, e mais na tela de compra simples.',
      how: [
      `A Calculadora de Taxas de Exchange compara o custo de taxas de negociação em múltiplas exchanges de criptomoedas para um determinado tamanho de negociação.`,
      `Use-a ao decidir onde executar uma negociação grande: uma diferença de taxa de 0,1% em uma negociação de $100.000 é $100 em custo direto.`
      ],
      inputs: [
      `O valor da negociação é o valor total do seu pedido em USD. Selecione taxas de maker para ordens limitadas que adicionam liquidez ao livro de ordens e taxas de taker para ordens de mercado.`,
      `Algumas exchanges oferecem estruturas de taxas planas, descontos por volume em camadas ou descontos baseados em tokens.`
      ],
    },
    tr: {
      quickAnswer: 'İşlem büyüklüğünüz için büyük borsalardaki işlem ücretlerini karşılaştırın. $100.000\'lık bir işlemde %0,1 ücret farkı $100 tasarruf sağlar. Binance baz %0,1; Coinbase Advanced ABD giriş fiyatında %0,5–0,9 alır, basit alım ekranında daha fazlası.',
      how: [
      `Exchange Ücretleri Hesaplayıcısı, belirli bir işlem boyutu için birden fazla kripto para borsasındaki işlem ücreti maliyetini karşılaştırır.`,
      `Büyük bir işlemi nerede gerçekleştireceğinize karar verirken kullanın: 100.000 dolarlık bir işlemde %0.1 ücret farkı doğrudan 100 dolar maliyettir.`
      ],
      inputs: [
      `İşlem tutarı, USD cinsinden siparişinizin toplam değeridir. Sipariş defterine likidite ekleyen limit emirleri için maker ücretlerini, likiditeyi kaldıran piyasa emirleri için taker ücretlerini seçin.`,
      `Bazı borsalar sabit ücret yapıları, katmanlı hacim indirimleri veya token tabanlı indirimler sunar.`
      ],
    },
    hi: {
      quickAnswer: 'अपने ट्रेड साइज के लिए प्रमुख एक्सचेंजों पर ट्रेडिंग फीस की तुलना करें। $100,000 ट्रेड पर 0.1% फीस अंतर $100 बचाता है। Binance बेस 0.1% लेता है; Coinbase Advanced US entry pricing पर 0.5–0.9%, और simple buy screen पर इससे ज़्यादा।',
      how: [
      `एक्सचेंज फीस कैलकुलेटर दी गई ट्रेड साइज के लिए कई क्रिप्टोकरेंसी एक्सचेंज पर ट्रेडिंग फीस लागत की तुलना करता है।`,
      `बड़ा ट्रेड कहां एक्जीक्यूट करना है यह तय करते समय इसका उपयोग करें: $100,000 ट्रेड पर 0.1% फीस अंतर $100 की प्रत्यक्ष लागत है।`
      ],
      inputs: [
      `ट्रेड अमाउंट USD में आपके ऑर्डर का कुल मूल्य है। ऑर्डर बुक में लिक्विडिटी जोड़ने वाले लिमिट ऑर्डर के लिए मेकर फीस और मार्केट ऑर्डर के लिए टेकर फीस चुनें।`,
      `कुछ एक्सचेंज फ्लैट फीस स्ट्रक्चर, टियर्ड वॉल्यूम डिस्काउंट, या टोकन-आधारित डिस्काउंट प्रदान करते हैं।`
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
    es: {
      quickAnswer: 'Calcula calendarios de vesting de tokens y valores de desbloqueo. Un vesting de 4 años con cliff de 1 año y desbloqueos mensuales libera 0% durante 12 meses, luego ~2,78% mensual durante los 36 meses restantes.',
      how: [
      `La Calculadora de Vesting muestra el calendario de desbloqueo de tokens para un proyecto cripto, desglosando exactamente cuántos tokens estarán disponibles en cada hito de vesting.`,
      `Úsala antes de participar en un ICO, IDO o ronda de tokens para entender cuándo serán líquidos tus tokens.`
      ],
      inputs: [
      `La asignación total es el número de tokens que recibirás. El período de cliff es la duración inicial de bloqueo durante la cual no se liberan tokens. La duración del vesting es el tiempo total durante el que se liberan los tokens después del cliff.`,
      `El porcentaje de desbloqueo en el TGE es la porción liberada inmediatamente en el lanzamiento. El Precio del Token se introduce siempre a mano (por defecto $0,50) y solo sirve para pasar los desbloqueos a dólares: usa el precio de mercado si el token ya cotiza, o el precio de la ronda si aún no cotiza.`
      ],
    },
    pt: {
      quickAnswer: 'Calcule cronogramas de vesting de tokens e valores de desbloqueio. Um vesting de 4 anos com cliff de 1 ano e desbloqueios mensais libera 0% por 12 meses, depois ~2,78% mensal nos 36 meses restantes.',
      how: [
      `A Calculadora de Vesting mostra o cronograma de desbloqueio de tokens para um projeto cripto, detalhando exatamente quantos tokens ficam disponíveis em cada marco de vesting.`,
      `Use-a antes de participar de um ICO, IDO ou rodada de tokens para entender quando seus tokens serão líquidos.`
      ],
      inputs: [
      `A alocação total é o número de tokens que você receberá. O período de cliff é a duração inicial de bloqueio durante a qual nenhum token é liberado. A duração do vesting é o tempo total ao longo do qual os tokens são liberados após o cliff.`,
      `A porcentagem de desbloqueio no TGE é a porção liberada imediatamente no lançamento. O Preço do Token é sempre digitado manualmente (padrão de $0,50) e serve apenas para converter os desbloqueios em dólares: use o preço de mercado se o token já é negociado, ou o preço da rodada se ainda não for.`
      ],
    },
    tr: {
      quickAnswer: 'Token vesting takvimlerini ve kilit açma değerlerini hesaplayın. 1 yıl cliff\'li 4 yıllık vesting ve aylık kilitlerin açılması: 12 ay boyunca %0, ardından kalan 36 ay boyunca aylık ~%2,78 serbest bırakılır.',
      how: [
      `Vesting Hesaplayıcısı, bir kripto proje için token kilit açma programını gösterir ve her vesting kilometre taşında tam olarak kaç tokenın kullanılabilir hale geldiğini ayrıştırır.`,
      `Token'larınızın ne zaman likit olacağını anlamak için bir ICO, IDO veya token turuna katılmadan önce kullanın.`
      ],
      inputs: [
      `Toplam tahsisat alacağınız token sayısıdır. Cliff süresi, hiçbir tokenın serbest bırakılmadığı ilk kilit süresidir. Vesting süresi, clifften sonra tokenların serbest bırakıldığı toplam süredir.`,
      `TGE kilit açma yüzdesi, başlatmada hemen serbest bırakılan kısımdır. Token Fiyatı her zaman elle girilir (varsayılan 0,50 dolar) ve yalnızca kilidi açılan tokenları dolara çevirmek için kullanılır: listelenmiş bir token için piyasa fiyatını, listelenmemiş bir token için tur fiyatını girin.`
      ],
    },
    hi: {
      quickAnswer: 'टोकन वेस्टिंग शेड्यूल और अनलॉक वैल्यू की गणना करें। 1 वर्ष की क्लिफ और मासिक अनलॉक के साथ 4 वर्ष का वेस्टिंग: 12 महीने तक 0% रिलीज, फिर शेष 36 महीनों में ~2.78% मासिक।',
      how: [
      `वेस्टिंग कैलकुलेटर किसी क्रिप्टो प्रोजेक्ट के लिए टोकन अनलॉक शेड्यूल दिखाता है, प्रत्येक वेस्टिंग मील स्टोन पर कितने टोकन उपलब्ध होते हैं यह विस्तार से बताता है।`,
      `ICO, IDO, या टोकन राउंड में भाग लेने से पहले यह समझने के लिए इसका उपयोग करें कि आपके टोकन कब लिक्विड होंगे।`
      ],
      inputs: [
      `कुल आवंटन टोकन की वह संख्या है जो आपको मिलेगी। क्लिफ पीरियड वह प्रारंभिक लॉकअप अवधि है जिसके दौरान कोई टोकन रिलीज नहीं होते।`,
      `TGE अनलॉक प्रतिशत वह हिस्सा है जो लॉन्च पर तुरंत रिलीज होता है। टोकन मूल्य हमेशा हाथ से दर्ज किया जाता है (डिफ़ॉल्ट $0.50) और केवल अनलॉक को डॉलर मूल्य में बदलने के लिए उपयोग होता है: लिस्टेड टोकन के लिए मौजूदा बाज़ार भाव और अनलिस्टेड टोकन के लिए राउंड प्राइस दर्ज करें।`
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
    es: {
      quickAnswer: 'Margen requerido = Tamaño de Posición / Apalancamiento. Abrir una posición de $50.000 en BTC con 10x requiere $5.000 de margen. Tu ratio de margen (equity/posición) determina qué tan cerca estás de la liquidación.',
      how: [
      `La Calculadora de Margen calcula el margen inicial requerido, el margen libre, el nivel de margen y el precio de margin call para cualquier posición cripto apalancada.`,
      `Úsala para planificar posiciones que usen una porción definida del margen de tu cuenta.`
      ],
      inputs: [
      `El saldo de cuenta es el patrimonio total de tu cuenta de margen. El tamaño de posición es el valor nocional de la operación. El margen inicial = tamaño de posición / apalancamiento.`,
      `La relación de margen desencadena una llamada de margen cuando supera el 100%. Un movimiento adverso del 1% con apalancamiento de 10× consume el 10% del margen de tu posición.`
      ],
    },
    pt: {
      quickAnswer: 'Margem necessária = Tamanho da Posição / Alavancagem. Abrir uma posição de $50.000 em BTC com 10x requer $5.000 de margem. Sua proporção de margem (patrimônio/posição) determina quão perto você está da liquidação.',
      how: [
      `A Calculadora de Margem calcula a margem inicial necessária, a margem livre, o nível de margem e o preço de margin call para qualquer posição cripto alavancada.`,
      `Use-a para planejar posições que usem uma porção definida da margem da sua conta.`
      ],
      inputs: [
      `O saldo da conta é o patrimônio total da sua conta de margem. O tamanho da posição é o valor nocional da negociação. Margem inicial = tamanho da posição / alavancagem.`,
      `A proporção de margem aciona uma chamada de margem quando excede 100%.`
      ],
    },
    tr: {
      quickAnswer: 'Gerekli marj = Pozisyon Büyüklüğü / Kaldıraç. 10x kaldıraçla $50.000\'lık BTC pozisyonu açmak $5.000 marj gerektirir. Marj oranınız (öz sermaye/pozisyon) likidasyona ne kadar yakın olduğunuzu belirler.',
      how: [
      `Marj Hesaplayıcısı, herhangi bir kaldıraçlı kripto pozisyonu için gerekli başlangıç marjını, serbest marjı, marj seviyesini ve margin call fiyatını hesaplar.`,
      `Hesabınızın marjının belirli bir kısmını kullanan pozisyonları planlamak için kullanın.`
      ],
      inputs: [
      `Hesap bakiyesi toplam marj hesabı öz sermayenizdir. Pozisyon büyüklüğü işlemin nominal değeridir. Başlangıç marjı = pozisyon büyüklüğü / kaldıraç.`,
      `Marj oranı %100'ü aştığında marj çağrısını tetikler. 10× kaldıraçla %1'lik olumsuz bir hareket pozisyon marjınızın %10'unu tüketir.`
      ],
    },
    hi: {
      quickAnswer: 'आवश्यक मार्जिन = पोजीशन साइज / लीवरेज। 10x लीवरेज पर $50,000 BTC पोजीशन खोलने के लिए $5,000 मार्जिन चाहिए। आपका मार्जिन अनुपात (इक्विटी/पोजीशन) बताता है कि आप लिक्विडेशन से कितने करीब हैं।',
      how: [
      `मार्जिन कैलकुलेटर किसी भी लीवरेज्ड क्रिप्टो पोजीशन के लिए आवश्यक प्रारंभिक मार्जिन, मुक्त मार्जिन, मार्जिन स्तर और मार्जिन कॉल मूल्य की गणना करता है।`,
      `अपने अकाउंट मार्जिन के एक परिभाषित हिस्से का उपयोग करने वाली पोजीशन की योजना बनाने के लिए इसका उपयोग करें।`
      ],
      inputs: [
      `अकाउंट बैलेंस आपका कुल मार्जिन अकाउंट इक्विटी है। पोजीशन साइज ट्रेड का नॉशनल वैल्यू है। प्रारंभिक मार्जिन = पोजीशन साइज / लीवरेज।`,
      `मार्जिन अनुपात 100% से अधिक होने पर मार्जिन कॉल ट्रिगर होती है। 10× लीवरेज के साथ 1% प्रतिकूल चाल आपके पोजीशन मार्जिन का 10% खपत करती है।`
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
    es: {
      quickAnswer: 'El rebalanceo de cartera restaura las asignaciones objetivo. Si tu distribución 60/40 BTC/ETH se desplazó a 70/30 tras un rally de BTC, rebalancear implica vender el 10% del valor en BTC a ETH.',
      how: [
      `La Calculadora de Rebalanceo de Cartera muestra cómo restaurar tu asignación de activos objetivo después de que los movimientos del mercado hayan causado que tus pesos reales se desvíen.`,
      `Úsala trimestralmente o cuando cualquier activo se desvíe más del 5% de su objetivo.`
      ],
      inputs: [
      `Para cada activo en tu cartera, introduce el valor de mercado actual y tu porcentaje de asignación objetivo. No hay un umbral de desviación: cualquier desvío, por pequeño que sea, genera una operación en el plan.`,
      `Con Agregar activo puedes añadir todas las filas que necesites (mínimo dos), y el Total de objetivos del resultado indica si tus porcentajes suman 100%; si no, la calculadora los ajusta de forma proporcional.`
      ],
    },
    pt: {
      quickAnswer: 'O rebalanceamento de portfólio restaura as alocações alvo. Se sua distribuição 60/40 BTC/ETH desviou para 70/30 após alta do BTC, rebalancear significa vender 10% do valor em BTC para ETH.',
      how: [
      `A Calculadora de Rebalanceamento de Portfólio mostra como restaurar sua alocação de ativos alvo após movimentos de mercado terem causado desvio dos seus pesos reais.`,
      `Use-a trimestralmente ou sempre que qualquer ativo desviar mais de 5% do seu alvo.`
      ],
      inputs: [
      `Para cada ativo no seu portfólio, insira o valor de mercado atual e sua porcentagem de alocação alvo.`,
      `Com Adicionar ativo você inclui quantas linhas precisar (no mínimo duas), e o Total de alvos no resultado mostra se as porcentagens somam 100%; se não somarem, a calculadora as ajusta proporcionalmente.`
      ],
    },
    tr: {
      quickAnswer: 'Portföy yeniden dengeleme hedef dağılımları geri yükler. %60/40 BTC/ETH dağılımınız BTC rallisi sonrası %70/30\'a kaydıysa, yeniden dengeleme BTC değerinin %10\'unu ETH\'ye satmak anlamına gelir.',
      how: [
      `Portföy Yeniden Dengeleme Hesaplayıcısı, piyasa hareketleri gerçek ağırlıklarınızın hedeften sapmasına neden olduktan sonra hedef varlık dağılımınızı nasıl geri yükleyeceğinizi gösterir.`,
      `Üç ayda bir veya herhangi bir varlık hedefinden %5'ten fazla saptığında kullanın.`
      ],
      inputs: [
      `Portföyünüzdeki her varlık için mevcut piyasa değerini ve hedef tahsis yüzdesini girin.`,
      `Varlık ekle ile istediğiniz kadar satır ekleyebilirsiniz (en az iki gerekir); sonuçtaki Hedefler toplamı yüzdelerinizin %100 edip etmediğini gösterir, etmiyorsa hesaplayıcı bunları orantılı olarak ölçekler.`
      ],
    },
    hi: {
      quickAnswer: 'पोर्टफोलियो रीबैलेंसिंग टार्गेट एलोकेशन रिस्टोर करती है। अगर आपका 60/40 BTC/ETH स्प्लिट BTC रैली के बाद 70/30 हो गया, तो रीबैलेंसिंग का मतलब BTC वैल्यू का 10% बेचकर ETH में डालना है।',
      how: [
      `पोर्टफोलियो रीबैलेंसिंग कैलकुलेटर दिखाता है कि बाजार की चालों के बाद आपका टार्गेट एसेट एलोकेशन कैसे रिस्टोर करें।`,
      `तिमाही या जब भी कोई एसेट अपने लक्ष्य से 5% से अधिक विचलित हो तब इसका उपयोग करें।`
      ],
      inputs: [
      `अपने पोर्टफोलियो में प्रत्येक एसेट के लिए वर्तमान बाजार मूल्य और अपना लक्ष्य आवंटन प्रतिशत दर्ज करें।`,
      `एसेट जोड़ें से आप जितनी चाहें उतनी पंक्तियाँ जोड़ सकते हैं (कम से कम दो ज़रूरी हैं), और परिणाम में लक्ष्य कुल बताता है कि आपके प्रतिशत 100% बनते हैं या नहीं; अगर नहीं, तो कैलकुलेटर उन्हें अनुपात में समायोजित कर देता है।`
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
    es: {
      quickAnswer: 'Establece niveles de take-profit y stop-loss según tu tolerancia al riesgo. Para un long de BTC a $50.000 con R:R de 2:1, un stop-loss de $48.000 implica que tu take-profit debe estar en $54.000.',
      how: [
      `La Calculadora de Take Profit / Stop Loss te ayuda a establecer niveles de salida precisos para tus operaciones: a partir del precio de entrada, el precio de stop-loss y el ratio riesgo:recompensa, calcula el precio exacto del take-profit y el beneficio o la pérdida potencial en dólares.`,
      `Úsala para precalcular niveles de salida antes de entrar en una posición, luego coloca las órdenes inmediatamente después de abrir la operación.`
      ],
      inputs: [
      `El precio de entrada es el precio de apertura de tu posición. El precio de stop-loss es donde sales si la operación va en tu contra; los botones de 1%, 2%, 3% y 5% lo colocan a esa distancia de la entrada. El ratio riesgo:recompensa fija el take-profit automáticamente (con 1:2 queda al doble de distancia que el stop), y el tamaño de posición en USD convierte esas distancias en beneficio y pérdida potenciales.`,
      `Para posiciones cortas, el take profit está por debajo del precio de entrada y el stop-loss está por encima — activa el modo Long/Short y las direcciones porcentuales se invierten automáticamente.`
      ],
    },
    pt: {
      quickAnswer: 'Defina níveis de take-profit e stop-loss com base na sua tolerância ao risco. Para um long de BTC a $50.000 com R:R de 2:1, um stop-loss de $48.000 significa que seu take-profit deve estar em $54.000.',
      how: [
      `A Calculadora de Take Profit / Stop Loss ajuda você a definir níveis precisos de saída para suas negociações.`,
      `Use-a para pré-calcular níveis de saída antes de entrar em uma posição, depois coloque as ordens imediatamente após abrir a negociação.`
      ],
      inputs: [
      `O preço de entrada é o preço de abertura da sua posição. O preço de stop-loss é onde você sai se a operação for contra você; os botões de 1%, 2%, 3% e 5% o colocam a essa distância da entrada. A razão risco:recompensa define o take-profit automaticamente (com 1:2 ele fica ao dobro da distância do stop), e o tamanho da posição em USD converte essas distâncias em lucro e perda potenciais.`,
      `Para posições vendidas, o take profit está abaixo do preço de entrada e o stop-loss está acima — alterne o modo Long/Short e as direções de porcentagem se invertem automaticamente.`
      ],
    },
    tr: {
      quickAnswer: 'Risk toleransınıza göre take-profit ve stop-loss seviyelerini belirleyin. $50.000\'den BTC long pozisyonda 2:1 R:R ile $48.000 stop-loss, take-profit\'in $54.000\'de olması gerektiği anlamına gelir.',
      how: [
      `Take Profit / Stop Loss Hesaplayıcısı, işlemleriniz için kesin çıkış seviyeleri belirlemenize yardımcı olur: giriş fiyatı, stop-loss fiyatı ve risk:ödül oranından tam take-profit fiyatını ve dolar cinsinden potansiyel kâr ile zararı hesaplar.`,
      `Pozisyona girmeden önce çıkış seviyelerini önceden hesaplamak için kullanın, ardından işlemi açtıktan hemen sonra emirleri verin.`
      ],
      inputs: [
      `Giriş fiyatı pozisyon açma fiyatınızdır. Stop-loss fiyatı, işlem aleyhinize giderse çıkacağınız seviyedir; %1, %2, %3 ve %5 düğmeleri onu girişten o kadar uzağa yerleştirir. Risk:ödül oranı take-profit'i otomatik belirler (1:2'de TP, stop'un iki katı uzaklıktadır); USD cinsinden pozisyon büyüklüğü ise bu mesafeleri potansiyel kâr ve zarara çevirir.`,
      `Short pozisyonlar için take profit giriş fiyatının altında, stop-loss ise üzerindedir — Long/Short modunu açın ve yüzde yönleri otomatik olarak tersine döner.`
      ],
    },
    hi: {
      quickAnswer: 'अपनी रिस्क टॉलरेंस के आधार पर टेक-प्रॉफिट और स्टॉप-लॉस लेवल सेट करें। $50,000 पर BTC लॉन्ग में 2:1 R:R के साथ, $48,000 स्टॉप-लॉस का मतलब है आपका टेक-प्रॉफिट $54,000 पर होना चाहिए।',
      how: [
      `टेक प्रॉफिट / स्टॉप लॉस कैलकुलेटर आपको अपने ट्रेड के लिए सटीक एग्जिट लेवल सेट करने में मदद करता है।`,
      `पोजीशन में प्रवेश करने से पहले एग्जिट लेवल की पूर्व-गणना करने के लिए इसका उपयोग करें, फिर ट्रेड खोलने के तुरंत बाद ऑर्डर दें।`
      ],
      inputs: [
      `एंट्री प्राइस आपका पोजीशन ओपन प्राइस है। स्टॉप-लॉस प्राइस वह स्तर है जहां ट्रेड आपके खिलाफ जाने पर आप निकलते हैं; 1%, 2%, 3% और 5% बटन इसे एंट्री से उतनी दूरी पर रख देते हैं। जोखिम:पुरस्कार अनुपात टेक-प्रॉफिट अपने-आप तय करता है (1:2 पर TP स्टॉप से दोगुनी दूरी पर होता है), और USD में पोजीशन साइज इन दूरियों को संभावित लाभ और नुकसान में बदल देता है।`,
      `Short पोजीशन के लिए, टेक प्रॉफिट एंट्री प्राइस से नीचे और स्टॉप-लॉस ऊपर है — Long/Short मोड टॉगल करें और प्रतिशत दिशाएं स्वचालित रूप से उल्टी हो जाती हैं।`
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
    es: {
      quickAnswer: 'Estima el valor en dólares de airdrops de tokens según la cantidad asignada y el precio esperado del token. Si calificas para 1.000 tokens a $2,50 cada uno, tu airdrop vale $2.500 antes de impuestos.',
      how: [
      `La Calculadora de Airdrop valora tu asignación de tokens de airdrop en USD basándose en el precio de mercado actual, calcula tu ganancia o pérdida desde que lo recibiste y estima el impuesto sobre la renta y sobre las ganancias de capital según la jurisdicción fiscal elegida.`,
      `Úsala para decidir si te conviene conservar o vender un airdrop una vez descontados los impuestos; el gas no es un dato de entrada, así que tenlo en cuenta por separado.`
      ],
      inputs: [
      `La cantidad de tokens es el número de tokens en tu asignación de airdrop. El precio actual del token se obtiene automáticamente para tokens listados o se introduce manualmente.`,
      `La jurisdicción fiscal ofrece cinco opciones (EE.UU., Reino Unido, Alemania, Australia y Canadá): cada una aplica un tipo aproximado de impuesto sobre la renta al valor al recibir y, solo si vendiste con ganancia, un tipo de ganancias de capital sobre esa ganancia. La calculadora no pide el gas ni los costos de las actividades de calificación, así que réstalos tú para conocer tu rendimiento real.`
      ],
    },
    pt: {
      quickAnswer: 'Estime o valor em dólares de airdrops de tokens com base na quantidade alocada e no preço esperado do token. Se você qualifica para 1.000 tokens a $2,50 cada, seu airdrop vale $2.500 antes dos impostos.',
      how: [
      `A Calculadora de Airdrop avalia sua alocação de tokens de airdrop em USD com base no preço de mercado atual, calcula seu lucro ou prejuízo desde o recebimento e estima o imposto de renda e o imposto sobre ganhos de capital conforme a jurisdição fiscal escolhida.`,
      `Use-a para decidir se vale a pena manter ou vender um airdrop depois de descontados os impostos; o gas não é um dado de entrada, então considere esse custo à parte.`
      ],
      inputs: [
      `A quantidade de tokens é o número de tokens em sua alocação de airdrop. O preço atual do token é obtido automaticamente para tokens listados.`,
      `A jurisdição fiscal oferece cinco opções (EUA, Reino Unido, Alemanha, Austrália e Canadá): cada uma aplica uma alíquota aproximada de imposto de renda ao valor no recebimento e, só se você vendeu com lucro, uma alíquota de ganhos de capital sobre esse lucro. A calculadora não pede o gas nem os custos das atividades de qualificação, então subtraia-os você mesmo para ver seu retorno real.`
      ],
    },
    tr: {
      quickAnswer: 'Tahsis miktarı ve beklenen token fiyatına göre token airdrop\'larının dolar değerini tahmin edin. 1.000 tokena $2,50\'den hak kazanırsanız, airdrop\'unuzun vergi öncesi değeri $2.500\'dür.',
      how: [
      `Airdrop Hesaplayıcısı, mevcut piyasa fiyatına göre airdrop token tahsisinizi USD cinsinden değerlendirir, aldığınızdan bu yana kâr veya zararınızı hesaplar ve seçtiğiniz vergi yetki alanına göre gelir vergisi ile sermaye kazancı vergisini tahmin eder.`,
      `Vergiler düşüldükten sonra bir airdrop'u tutmanın mı yoksa satmanın mı mantıklı olduğuna karar vermek için kullanın; gas bir girdi değildir, bu yüzden talep maliyetini ayrıca hesaba katın.`
      ],
      inputs: [
      `Token miktarı, airdrop tahsisinizdeki token sayısıdır. Mevcut token fiyatı listelenen tokenlar için otomatik olarak alınır.`,
      `Vergi yetki alanı beş seçenek sunar (ABD, Birleşik Krallık, Almanya, Avustralya, Kanada): her biri alındığındaki değere yaklaşık bir gelir vergisi oranı ve yalnızca kârla sattıysanız bu kâra bir sermaye kazancı oranı uygular. Hesaplayıcı gas'ı veya nitelendirme faaliyetlerinin maliyetini sormaz; gerçek getirinizi görmek için bunları kendiniz çıkarın.`
      ],
    },
    hi: {
      quickAnswer: 'आवंटन राशि और अपेक्षित टोकन मूल्य के आधार पर टोकन एयरड्रॉप का डॉलर मूल्य अनुमानित करें। यदि आप $2.50 प्रत्येक पर 1,000 टोकन के लिए योग्य हैं, तो आपका एयरड्रॉप टैक्स-पूर्व $2,500 मूल्य का है।',
      how: [
      `एयरड्रॉप कैलकुलेटर वर्तमान बाजार मूल्य के आधार पर आपके एयरड्रॉप टोकन आवंटन को USD में मूल्यांकित करता है, प्राप्ति के बाद से आपका लाभ या नुकसान निकालता है, और चुने गए कर क्षेत्राधिकार के अनुसार आयकर व पूंजीगत लाभ कर का अनुमान लगाता है।`,
      `टैक्स घटाने के बाद एयरड्रॉप को रखना या बेचना फायदेमंद है या नहीं, यह तय करने के लिए इसका उपयोग करें; गैस इनपुट नहीं है, इसलिए क्लेम की लागत अलग से जोड़ें।`
      ],
      inputs: [
      `टोकन क्वांटिटी आपके एयरड्रॉप आवंटन में टोकन की संख्या है। लिस्टेड टोकन के लिए वर्तमान टोकन प्राइस स्वचालित रूप से फेच होती है।`,
      `कर क्षेत्राधिकार में पांच विकल्प हैं (अमेरिका, ब्रिटेन, जर्मनी, ऑस्ट्रेलिया, कनाडा): हर विकल्प प्राप्ति पर मूल्य पर अनुमानित आयकर दर लगाता है और, केवल मुनाफे पर बेचने की स्थिति में, उस मुनाफे पर पूंजीगत लाभ दर। कैलकुलेटर गैस या योग्यता गतिविधियों की लागत नहीं पूछता, इसलिए अपना वास्तविक रिटर्न देखने के लिए उन्हें खुद घटाएं।`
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
    es: {
      quickAnswer: 'Compara la rentabilidad de ASIC entre modelos y algoritmos. Con BTC a $50.000 y dificultad de 145T (diciembre de 2026), el Antminer S21 Pro (234 TH/s, 3.510W) genera unos $5/día brutos, que apenas cubren la luz a $0,06/kWh (unos −$0,04/día tras un 1% de pool); a $0,04/kWh deja unos $1,65/día netos. El ROI depende del precio de BTC y la dificultad.',
      how: [
      `La Calculadora de Minería ASIC estima la rentabilidad para Bitcoin y otras monedas minables por ASIC basándose en el hashrate y consumo de energía de tu hardware.`,
      `Úsala antes de comprar hardware ASIC para ver cuánto tarda una máquina en pagarse con el precio de la moneda y la dificultad de red actuales, que la calculadora carga de una fuente de datos de red en vivo. Con BTC a $50.000 (diciembre de 2026), un S21 Pro de $4.500 ya no cubre su electricidad a $0,06/kWh, e incluso a $0,04/kWh necesita unos 2.700 días, cerca de siete años y medio, para recuperarse. No hay campo para el precio de la moneda, pero los ingresos son proporcionales al hashrate y la electricidad solo depende de la potencia: si introduces la mitad de tu hashrate con la misma potencia, verás el resultado con la mitad del precio.`
      ],
      inputs: [
      `El hashrate para los mineros ASIC SHA-256 se mide en TH/s. El consumo de energía es el TDP nominal de la hoja de especificaciones del fabricante — añade un 10% por ineficiencia de la fuente de alimentación.`,
      `El costo de hardware se usa para calcular el período de recuperación. La calculadora no modela el próximo halving: la dificultad de red, la recompensa por bloque y el precio de la moneda vienen de la fuente en vivo (o de una instantánea fechada si la fuente no responde), no de tus datos, y la recuperación supone que se mantienen en el nivel actual. Para Bitcoin, la <a href="/halving-calculator/">calculadora de halving</a> muestra tu beneficio diario actual y posterior al halving lado a lado. La tabla Comparación ASIC ordena los 11 modelos predefinidos por beneficio diario a tu tarifa eléctrica.`
      ],
    },
    pt: {
      quickAnswer: 'Compare a lucratividade ASIC entre modelos e algoritmos. Com BTC a $50.000 e dificuldade de 145T (dezembro de 2026), o Antminer S21 Pro (234 TH/s, 3.510W) gera cerca de $5/dia brutos, que mal cobrem a energia a $0,06/kWh (cerca de −$0,04/dia após 1% de pool); a $0,04/kWh rende cerca de $1,65/dia líquidos. O ROI depende do preço do BTC e da dificuldade.',
      how: [
      `A Calculadora de Mineração ASIC estima a lucratividade para Bitcoin e outras moedas mineráveis por ASIC com base no hashrate e consumo de energia do seu hardware.`,
      `Use-a antes de comprar hardware ASIC para ver quanto tempo uma máquina leva para se pagar com o preço da moeda e a dificuldade de rede atuais, que a calculadora carrega de uma fonte de dados de rede ao vivo. Com BTC a $50.000 (dezembro de 2026), um S21 Pro de $4.500 já não cobre a eletricidade a $0,06/kWh e, mesmo a $0,04/kWh, leva cerca de 2.700 dias, uns sete anos e meio, para se pagar. Não há campo para o preço da moeda, mas a receita é proporcional ao hashrate e a eletricidade depende só da potência: ao inserir metade do seu hashrate com a mesma potência, você vê o resultado com metade do preço.`
      ],
      inputs: [
      `O hashrate para mineradores ASIC SHA-256 é medido em TH/s. O consumo de energia é o TDP nominal da folha de especificações do fabricante — adicione 10% para ineficiência da fonte de alimentação.`,
      `O custo do hardware é usado para calcular o período de retorno. A calculadora não modela o próximo halving: a dificuldade da rede, a recompensa de bloco e o preço da moeda vêm da fonte ao vivo (ou de um instantâneo datado se a fonte estiver fora do ar), não dos seus dados, e o período de retorno supõe que eles fiquem no nível atual. Para o Bitcoin, a <a href="/halving-calculator/">calculadora de halving</a> mostra seu lucro diário atual e pós-halving lado a lado. A tabela Comparação ASIC ordena os 11 modelos predefinidos por lucro diário na sua tarifa de energia.`
      ],
    },
    tr: {
      quickAnswer: 'Modeller ve algoritmalar arasında ASIC kârlılığını karşılaştırın. BTC $50.000 ve zorluk 145T iken (Aralık 2026) Antminer S21 Pro (234 TH/s, 3.510W) günde yaklaşık $5 brüt kazanır; bu, $0,06/kWh\'de elektriği ancak karşılar (%1 havuz ücretinden sonra yaklaşık −$0,04/gün), $0,04/kWh\'de ise günde yaklaşık $1,65 net bırakır. ROI, BTC fiyatı ve zorluğa bağlıdır.',
      how: [
      `ASIC Madencilik Hesaplayıcısı, Bitcoin ve diğer ASIC ile madencilik yapılabilir coinler için donanımınızın hashrate ve güç tüketimine göre kârlılığı tahmin eder.`,
      `Bir makinenin, hesaplayıcının canlı ağ veri akışından aldığı güncel coin fiyatı ve ağ zorluğuyla kendini ne kadar sürede amorti ettiğini görmek için ASIC donanımı satın almadan önce kullanın. BTC $50.000 iken (Aralık 2026) $4.500'lük bir S21 Pro $0,06/kWh'de elektrik maliyetini artık karşılamaz; $0,04/kWh'de bile kendini ödemesi yaklaşık 2.700 gün, yani yedi buçuk yıl kadar sürer. Coin fiyatı için bir alan yoktur, ancak gelir hashrate ile doğru orantılıdır ve elektrik yalnızca güç değerine bağlıdır: aynı güçle hashrate'inizin yarısını girerseniz, coin fiyatı yarıya indiğindeki sonucu görürsünüz.`
      ],
      inputs: [
      `SHA-256 ASIC madencileri için hashrate TH/s olarak ölçülür. Güç tüketimi üreticinin özellik sayfasındaki nominal TDP'dir — güç kaynağı verimsizliği için %10 ekleyin.`,
      `Donanım maliyeti geri ödeme süresini hesaplamak için kullanılır. Hesaplayıcı bir sonraki halving'i modellemez: ağ zorluğu, blok ödülü ve coin fiyatı sizin girdilerinizden değil, canlı veri akışından (akış kapalıysa tarihli bir anlık görüntüden) gelir ve geri ödeme süresi bunların bugünkü seviyede kaldığını varsayar. Bitcoin için <a href="/halving-calculator/">halving hesaplayıcısı</a>, mevcut ve halving sonrası günlük kârınızı yan yana gösterir. ASIC Karşılaştırması tablosu 11 hazır modeli elektrik tarifenize göre günlük kâra göre sıralar.`
      ],
    },
    hi: {
      quickAnswer: 'मॉडल और एल्गोरिदम के बीच ASIC प्रॉफिटेबिलिटी की तुलना करें। BTC $50,000 और 145T डिफिकल्टी पर (दिसंबर 2026) Antminer S21 Pro (234 TH/s, 3,510W) रोज़ लगभग $5 ग्रॉस कमाता है, जो $0.06/kWh पर बिजली का खर्च मुश्किल से निकालता है (1% पूल फीस के बाद लगभग −$0.04/दिन); $0.04/kWh पर यह लगभग $1.65/दिन नेट देता है। ROI BTC प्राइस और डिफिकल्टी पर निर्भर करता है।',
      how: [
      `ASIC माइनिंग कैलकुलेटर आपके हार्डवेयर के रेटेड हैशरेट और पावर कंजम्प्शन के आधार पर Bitcoin और अन्य ASIC-माइनेबल कॉइन के लिए लाभप्रदता का अनुमान लगाता है।`,
      `ASIC हार्डवेयर खरीदने से पहले इसका उपयोग करें, ताकि पता चले कि आज की कॉइन कीमत और नेटवर्क डिफिकल्टी पर मशीन अपनी लागत कितने समय में निकालती है — ये दोनों कैलकुलेटर लाइव नेटवर्क डेटा फ़ीड से लेता है। BTC $50,000 पर (दिसंबर 2026) $4,500 का S21 Pro $0.06/kWh पर अपनी बिजली का खर्च भी नहीं निकाल पाता, और $0.04/kWh पर भी उसे अपनी कीमत लौटाने में लगभग 2,700 दिन, यानी करीब साढ़े सात साल लगते हैं। कॉइन कीमत के लिए कोई फ़ील्ड नहीं है, लेकिन राजस्व हैशरेट के सीधे अनुपात में बदलता है और बिजली केवल पावर पर निर्भर करती है: उसी पावर के साथ अपना आधा हैशरेट दर्ज करें, तो आधी कॉइन कीमत वाला नतीजा दिखेगा।`
      ],
      inputs: [
      `SHA-256 ASIC माइनर्स के लिए हैशरेट TH/s में मापा जाता है। पावर कंजम्प्शन निर्माता की स्पेक शीट से नॉमिनल TDP है — PSU अक्षमता के लिए 10% जोड़ें।`,
      `हार्डवेयर लागत पेबैक पीरियड की गणना के लिए उपयोग की जाती है। कैलकुलेटर अगली हाल्विंग को मॉडल नहीं करता: नेटवर्क डिफिकल्टी, ब्लॉक रिवॉर्ड और कॉइन कीमत आपके इनपुट से नहीं, बल्कि लाइव फ़ीड से आती हैं (फ़ीड बंद हो तो तारीख वाले स्नैपशॉट से), और ब्रेक-ईवन यह मानकर निकलता है कि वे आज के स्तर पर बनी रहेंगी। Bitcoin के लिए <a href="/halving-calculator/">हाल्विंग कैलकुलेटर</a> आपका मौजूदा और हाल्विंग के बाद का दैनिक मुनाफ़ा साथ-साथ दिखाता है। ASIC तुलना तालिका सभी 11 प्रीसेट मॉडल को आपकी बिजली दर पर दैनिक लाभ के क्रम में दिखाती है।`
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
    es: { quickAnswer: 'P&amp;L apalancado = Cambio de Precio % × Apalancamiento × Tamaño de Posición. Un aumento del 5% con apalancamiento 10x genera un 50% de retorno sobre el colateral — pero una caída del 10% activa la liquidación.', how: [`La Calculadora de Apalancamiento muestra el beneficio, la pérdida y la distancia a liquidación amplificados para una operación cripto apalancada. Introduce el tamaño total de la posición en USD, el apalancamiento (de 1x a 125x en los preajustes), el precio de entrada, la dirección y un cambio de precio en porcentaje para ver el resultado magnificado junto al mismo movimiento sin apalancamiento.`, `Úsala antes de abrir cualquier posición apalancada en exchanges como Binance, Bybit o dYdX. Un long 10x que se mueve un 5% en contra pierde el 50% de tu colateral, y un 10% activa la liquidación.`], inputs: [`El tamaño de posición es el valor total de la operación en dólares, no tu depósito; la calculadora lo divide entre el apalancamiento para obtener el margen inicial (colateral), que es tu pérdida máxima posible. El multiplicador determina cuánto mayor es tu posición efectiva. El precio de entrada es donde abres la operación. La dirección (largo o corto) determina qué movimiento es rentable.`, `La distancia a liquidación indica cuánto, en porcentaje, puede moverse el precio en tu contra antes de perder el margen (100% dividido entre el apalancamiento); la herramienta no muestra un precio de liquidación. La tasa de margen de mantenimiento varía por exchange — típicamente 0,4-1% en plataformas principales. El calculador no incluye el margen de mantenimiento ni las comisiones, así que un exchange real te liquida algo antes.`] },
    pt: { quickAnswer: 'P&amp;L alavancado = Variação de Preço % × Alavancagem × Tamanho da Posição. Uma alta de 5% com alavancagem 10x gera 50% de retorno sobre o colateral — mas uma queda de 10% aciona a liquidação.', how: [`A Calculadora de Alavancagem mostra o lucro, a perda e a distância até a liquidação amplificados para uma operação cripto alavancada. Insira o tamanho total da posição em USD, a alavancagem (de 1x a 125x nos atalhos), o preço de entrada, a direção e uma variação de preço em porcentagem para ver o resultado magnificado ao lado do mesmo movimento sem alavancagem.`, `Use-a antes de abrir qualquer posição alavancada em exchanges como Binance, Bybit ou dYdX. Um long 10x que se move 5% contra você perde 50% do colateral, e 10% aciona liquidação.`], inputs: [`O tamanho da posição é o valor total da operação em dólares, não o seu depósito; a calculadora o divide pela alavancagem para obter a margem inicial (colateral), que é sua perda máxima possível. O multiplicador determina quão maior é sua posição efetiva. O preço de entrada é onde você abre a operação. A direção (compra ou venda) determina qual movimento é lucrativo.`, `A distância até a liquidação mostra quanto, em porcentagem, o preço pode se mover contra você antes de a margem acabar (100% dividido pela alavancagem); a ferramenta não mostra um preço de liquidação. A taxa de margem de manutenção varia por exchange — tipicamente 0,4-1% em plataformas principais. A calculadora não inclui a margem de manutenção nem as taxas, então uma exchange real liquida a posição um pouco antes.`] },
    tr: { quickAnswer: 'Kaldıraçlı K/Z = Fiyat Değişimi % × Kaldıraç × Pozisyon Büyüklüğü. 10x kaldıraçla %5 fiyat artışı teminat üzerinden %50 getiri sağlar — ancak %10 düşüş likidasyonu tetikler.', how: [`Kaldıraç Hesaplayıcı, kaldıraçlı bir kripto işlemi için büyütülmüş kâr, zarar ve likidasyon mesafesini gösterir. Toplam pozisyon büyüklüğünü USD olarak, kaldıracı (hazır seçeneklerde 1x-125x), giriş fiyatını, yönü ve yüzde olarak fiyat değişimini girerek büyütülmüş sonucu kaldıraçsız aynı hareketle yan yana görün.`, `Binance, Bybit veya dYdX gibi borsalarda kaldıraçlı pozisyon açmadan önce kullanın. %5 aleyhe hareket eden 10x long, teminatınızın %50'sini kaybeder; %10 hareket likidasyonu tetikler.`], inputs: [`Pozisyon büyüklüğü, yatırdığınız tutar değil işlemin toplam dolar değeridir; hesaplayıcı bunu kaldıraca bölerek başlangıç marjını (teminat) bulur ve bu, mümkün olan maksimum kaybınızdır. Kaldıraç çarpanı, efektif pozisyonunuzun teminata göre ne kadar büyük olduğunu belirler.`, `Likidasyon mesafesi, marjınız bitmeden önce fiyatın aleyhinize yüzde kaç hareket edebileceğini gösterir (%100 bölü kaldıraç); araç bir likidasyon fiyatı göstermez. Bakım marjı oranı borsaya göre değişir — genellikle %0,4-1. Hesaplayıcı bakım marjını ve işlem ücretlerini hesaba katmaz, bu nedenle gerçek bir borsa pozisyonu biraz daha erken kapatır.`] },
    hi: { quickAnswer: 'लीवरेज्ड P&amp;L = प्राइस चेंज % × लीवरेज × पोजीशन साइज। 10x लीवरेज के साथ 5% प्राइस राइज कोलैटरल पर 50% रिटर्न देता है — लेकिन 10% गिरावट लिक्विडेशन ट्रिगर करती है।', how: [`लीवरेज कैलकुलेटर लीवरेज्ड क्रिप्टो ट्रेड के लिए बढ़ा हुआ प्रॉफिट, लॉस और लिक्विडेशन दूरी दिखाता है। USD में कुल पोजीशन साइज, लीवरेज (प्रीसेट में 1x से 125x), एंट्री प्राइस, दिशा और प्रतिशत में प्राइस चेंज दर्ज करें, और बिना लीवरेज वाली उसी चाल के साथ बढ़ा हुआ परिणाम देखें।`, `Binance, Bybit या dYdX जैसे एक्सचेंज पर कोई भी लीवरेज्ड पोजीशन खोलने से पहले उपयोग करें। 10x लॉन्ग जो 5% विपरीत चलता है, आपके कोलैटरल का 50% खो देता है।`], inputs: [`पोजीशन साइज ट्रेड का कुल डॉलर मूल्य है, आपकी जमा राशि नहीं; कैलकुलेटर इसे लीवरेज से भाग देकर प्रारंभिक मार्जिन (कोलैटरल) निकालता है, जो आपका अधिकतम संभव नुकसान है। लीवरेज मल्टीप्लायर निर्धारित करता है कि आपकी इफेक्टिव पोजीशन कितनी बड़ी है।`, `लिक्विडेशन दूरी बताती है कि मार्जिन खत्म होने से पहले प्राइस आपके खिलाफ कितने प्रतिशत चल सकता है (100% भाग लीवरेज); टूल कोई लिक्विडेशन प्राइस नहीं दिखाता। मेंटेनेंस मार्जिन रेट एक्सचेंज के अनुसार भिन्न होता है — आमतौर पर प्रमुख प्लेटफॉर्म पर 0.4-1%।`] },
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
    es: {
      quickAnswer: 'Retorno de yield farming = Principal × ((1 + APY)^(días/365) − 1) − Costos de Gas, antes de la pérdida impermanente. Farming de $10.000 al 50% APY por 30 días genera ~$339 (el APY ya incluye la capitalización, así que no es 50% × 30/365 = $411). En un día normal de diciembre de 2026 el gas de Ethereum para entrar, salir y unas pocas cosechas cuesta bastante menos de $1, así que quedan ~$338 netos, pero las mismas transacciones durante un pico de 100 gwei en una caída podrían costar ~$150.',
      how: [
      `La Calculadora de Yield Farming proyecta los retornos de depositar liquidez en protocolos DeFi que ofrecen recompensas de tokens adicionales además de las comisiones base de trading.`,
      `Úsala para comparar diferentes oportunidades de farming entre protocolos.`
      ],
      inputs: [
      `El importe de depósito es tu capital total en la posición de farming. El APY/APR del pool es una sola tasa que reúne las comisiones de trading y las recompensas de incentivos; el selector APY/APR indica si la cifra ya está compuesta (APY) o debe componerse a diario (APR).`,
      `No hay un campo para el precio del token de recompensa, así que si las recompensas se pagan en un token de gobernanza nativo que puede depreciarse, introduce una tasa más baja para ver el escenario negativo; la pérdida impermanente esperada se descuenta como porcentaje del depósito.`
      ],
    },
    pt: {
      quickAnswer: 'Retorno de yield farming = Principal × ((1 + APY)^(dias/365) − 1) − Custos de Gas, antes da perda impermanente. Farming de $10.000 a 50% APY por 30 dias gera ~$339 (o APY já inclui a capitalização, então não é 50% × 30/365 = $411). Num dia normal de dezembro de 2026 o gas do Ethereum para entrar, sair e algumas colheitas custa bem menos de $1, sobrando ~$338 líquidos, mas as mesmas transações durante um pico de 100 gwei numa queda poderiam custar ~$150.',
      how: [
      `A Calculadora de Yield Farming projeta os retornos de depositar liquidez em protocolos DeFi que oferecem recompensas adicionais de tokens além das taxas base de negociação.`,
      `Use-a para comparar diferentes oportunidades de farming entre protocolos.`
      ],
      inputs: [
      `O valor do depósito é seu capital total na posição de farming. O APY/APR do pool é uma única taxa que reúne as taxas de negociação e as recompensas de incentivo; o seletor APY/APR indica se o número já é composto (APY) ou deve ser composto diariamente (APR).`,
      `Não há campo para o preço do token de recompensa; se as recompensas forem pagas em um token de governança nativo que pode se desvalorizar, insira uma taxa menor para ver o cenário negativo. A perda impermanente esperada é descontada como porcentagem do depósito.`
      ],
    },
    tr: {
      quickAnswer: 'Yield farming getirisi = Anapara × ((1 + APY)^(gün/365) − 1) − Gas Maliyetleri (geçici kayıp hariç). $10.000\'ı %50 APY\'de 30 gün farming yapmak ~$339 kazandırır (APY bileşik faizi zaten içerir; yani %50 × 30/365 = $411 değildir). Aralık 2026\'da sıradan bir günde giriş, çıkış ve birkaç hasat için Ethereum gas\'ı $1\'ın çok altındadır, net ~$338 kalır; ancak aynı işlemler satış dalgasındaki 100 gwei\'lik bir ani yükselişte ~$150 tutabilir.',
      how: [
      `Yield Farming Hesaplayıcısı, temel işlem ücretlerinin üzerine ek token ödülleri sunan DeFi protokollerine likidite yatırmanın getirilerini tahmin eder.`,
      `Protokoller arasındaki farklı farming fırsatlarını karşılaştırmak için kullanın.`
      ],
      inputs: [
      `Depozit tutarı, farming pozisyonundaki toplam sermayenizdir. Havuz APY/APR'si, işlem ücretlerini ve teşvik ödüllerini birlikte kapsayan tek bir orandır; APY/APR anahtarı, rakamın zaten bileşik olduğunu (APY) mu yoksa günlük bileşik hesaplanması gerektiğini (APR) mi belirtir.`,
      `Ödül tokenının fiyatı için bir alan yoktur; ödüller değer kaybedebilecek yerel yönetim tokenlarıyla ödeniyorsa olumsuz senaryoyu görmek için daha düşük bir oran girin. Beklenen geçici kayıp, yatırım tutarının yüzdesi olarak düşülür.`
      ],
    },
    hi: {
      quickAnswer: 'यील्ड फार्मिंग रिटर्न = प्रिंसिपल × ((1 + APY)^(दिन/365) − 1) − गैस कॉस्ट (इम्परमानेंट लॉस से पहले)। $10,000 को 50% APY पर 30 दिन फार्मिंग करने पर ~$339 मिलता है (APY में कंपाउंडिंग पहले से शामिल है, इसलिए यह 50% × 30/365 = $411 नहीं है)। दिसंबर 2026 के सामान्य दिन एंट्री, एग्ज़िट और कुछ हार्वेस्ट के लिए Ethereum गैस $1 से काफ़ी कम है, यानी ~$338 नेट, लेकिन बिकवाली के 100 gwei स्पाइक में यही लेनदेन ~$150 के हो सकते हैं।',
      how: [
      `यील्ड फार्मिंग कैलकुलेटर DeFi प्रोटोकॉल में लिक्विडिटी डिपॉजिट करने से रिटर्न का अनुमान लगाता है जो बेस ट्रेडिंग फीस के ऊपर अतिरिक्त टोकन रिवॉर्ड प्रदान करते हैं।`,
      `प्रोटोकॉल के बीच विभिन्न फार्मिंग अवसरों की तुलना करने के लिए इसका उपयोग करें।`
      ],
      inputs: [
      `डिपॉजिट राशि फार्मिंग पोजीशन में आपकी कुल पूंजी है। पूल APY/APR एक ही दर है जिसमें ट्रेडिंग फीस और इंसेंटिव रिवॉर्ड दोनों शामिल हैं; APY/APR टॉगल बताता है कि आंकड़ा पहले से चक्रवृद्धि (APY) है या उसे रोज़ाना चक्रवृद्धि करना है (APR)।`,
      `रिवॉर्ड टोकन की कीमत के लिए कोई फील्ड नहीं है; अगर रिवॉर्ड ऐसे नेटिव गवर्नेंस टोकन में मिलते हैं जिनका मूल्य घट सकता है, तो नुकसान वाला परिदृश्य देखने के लिए कम दर दर्ज करें। अपेक्षित अस्थायी हानि जमा राशि के प्रतिशत के रूप में घटाई जाती है।`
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
    es: {
      quickAnswer: 'Interés de préstamo cripto = Principal × APR × (Plazo/12). Pedir prestados $20.000 con colateral BTC al 8% APR por 12 meses cuesta $1.600 en intereses. Compara ratios LTV entre plataformas.',
      how: [
      `La Calculadora de Préstamo Cripto calcula el costo de interés, el precio de liquidación y la dinámica LTV para un préstamo respaldado por criptomonedas.`,
      `Úsala antes de tomar un préstamo cripto en plataformas como Nexo, Aave o Compound para entender el costo real y el riesgo del apalancamiento.`
      ],
      inputs: [
      `El valor del colateral (USD) es el valor en dólares del cripto que das como garantía; lo introduces tú. La relación préstamo-valor (LTV) fija cuánto pides: el monto del préstamo es el valor del colateral por el LTV, así que un 50% sobre $10.000 da un préstamo de $5.000. La relación LTV debe mantenerse por debajo del 50-80% según la plataforma.`,
      `La tasa de interés anual varía según la plataforma y el tipo de colateral. El campo de LTV de mantenimiento muestra a qué ratio LTV el prestamista liquidará.`
      ],
    },
    pt: {
      quickAnswer: 'Juros de empréstimo cripto = Principal × APR × (Prazo/12). Tomar emprestado $20.000 com colateral BTC a 8% APR por 12 meses custa $1.600 em juros. Compare razões LTV entre plataformas.',
      how: [
      `A Calculadora de Empréstimo Cripto calcula o custo de juros, o preço de liquidação e a dinâmica LTV para um empréstimo garantido por criptomoeda.`,
      `Use-a antes de fazer um empréstimo cripto em plataformas como Nexo, Aave ou Compound para entender o custo real e o risco da alavancagem.`
      ],
      inputs: [
      `O valor do colateral (USD) é o valor em dólares do cripto que você dá como garantia; você mesmo o digita. A relação empréstimo-valor (LTV) define quanto você toma: o valor do empréstimo é o valor do colateral vezes o LTV, então 50% sobre $10.000 dá um empréstimo de $5.000. A relação LTV deve permanecer abaixo de 50-80% dependendo da plataforma.`,
      `A taxa de juros anual varia por plataforma e tipo de colateral. O campo de LTV de manutenção mostra em que proporção LTV o credor liquidará.`
      ],
    },
    tr: {
      quickAnswer: 'Kripto teminatlı kredi faizi = Anapara × APR × (Vade/12). BTC teminatıyla $20.000 borçlanmak %8 APR\'de 12 ayda $1.600 faize mal olur. Platformlar arasında LTV oranlarını karşılaştırın.',
      how: [
      `Kripto Kredi Hesaplayıcısı, kripto para destekli bir kredi için faiz maliyetini, likidasyon fiyatını ve LTV dinamiklerini hesaplar.`,
      `Nexo, Aave veya Compound gibi platformlarda kripto kredi almadan önce kaldıracın gerçek maliyetini ve riskini anlamak için kullanın.`
      ],
      inputs: [
      `Teminat değeri (USD), güvence olarak verdiğiniz kripto paranın dolar değeridir ve bunu kendiniz girersiniz. Kredi-değer oranı (LTV) ne kadar borç aldığınızı belirler: kredi tutarı teminat değeri çarpı LTV'dir, yani 10.000 dolar üzerinde %50, 5.000 dolarlık kredi demektir. LTV oranı platforma bağlı olarak %50-80'in altında kalmalıdır.`,
      `Yıllık faiz oranı platforma ve teminat türüne göre değişir. Bakım LTV alanı, borç verenin hangi LTV oranında likide edeceğini gösterir.`
      ],
    },
    hi: {
      quickAnswer: 'क्रिप्टो-बैक्ड लोन ब्याज = प्रिंसिपल × APR × (अवधि/12)। BTC कोलैटरल पर $20,000 उधार 8% APR पर 12 महीने के लिए $1,600 ब्याज खर्च करता है। प्लेटफॉर्म पर LTV अनुपात की तुलना करें।',
      how: [
      `क्रिप्टो लोन कैलकुलेटर क्रिप्टोकरेंसी-बैक्ड लोन के लिए ब्याज लागत, लिक्विडेशन प्राइस और LTV डायनामिक्स की गणना करता है।`,
      `Nexo, Aave, या Compound जैसे प्लेटफॉर्म पर क्रिप्टो लोन लेने से पहले लीवरेज की वास्तविक लागत और जोखिम समझने के लिए इसका उपयोग करें।`
      ],
      inputs: [
      `कोलैटरल मूल्य (USD) उस क्रिप्टो का डॉलर मूल्य है जिसे आप सुरक्षा के रूप में गिरवी रखते हैं; इसे आप खुद दर्ज करते हैं। LTV तय करता है कि आप कितना उधार लेते हैं: लोन राशि = कोलैटरल मूल्य × LTV, यानी $10,000 पर 50% से $5,000 का लोन मिलता है। LTV अनुपात प्लेटफॉर्म के आधार पर 50-80% से नीचे रहना चाहिए।`,
      `वार्षिक ब्याज दर प्लेटफॉर्म और कोलैटरल प्रकार के अनुसार भिन्न होती है। मेंटेनेंस LTV फील्ड दिखाता है कि किस LTV अनुपात पर लेंडर लिक्विडेट करेगा।`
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
    es: {
      quickAnswer: 'Valor del pip = (Un Pip / Tipo de Cambio) × Tamaño de Posición. Para una posición de 100.000 EUR/USD, un pip (0,0001) = $10. Usa los valores de pip para fijar stop-losses y take-profits precisos.',

      how: [
      `La Calculadora de Pips determina el valor monetario de un movimiento de precio (pip) para pares de trading de criptomonedas, traduciendo cambios de precio brutos en ganancias o pérdidas en dólares para el tamaño de tu posición.`,
      `Úsala junto con la Calculadora de Tamaño de Posición para convertir la distancia de tu stop-loss en pips a una cantidad de riesgo en dólares.`
      ],
      inputs: [
      `El par de trading especifica las monedas base y cotización. El tamaño de posición puede introducirse en USD o en monedas, con el selector USD/Monedas. El tamaño del pip es el incremento mínimo de precio para ese par.`,
      `Para futuros perpetuos, el valor del pip también depende del tamaño del contrato y si es un contrato lineal (con margen en USDT) o inverso (con margen en la moneda base).`
      ],
    },
    pt: {
      quickAnswer: 'Valor do pip = (Um Pip / Taxa de Câmbio) × Tamanho da Posição. Para uma posição de 100.000 EUR/USD, um pip (0,0001) = $10. Use valores de pip para definir stop-losses e take-profits precisos.',

      how: [
      `A Calculadora de Pips determina o valor monetário de um movimento de preço (pip) para pares de negociação de criptomoeda, traduzindo mudanças brutas de preço em lucro ou perda em dólar para seu tamanho de posição.`,
      `Use-a junto com a Calculadora de Tamanho de Posição para converter a distância do seu stop-loss em pips para um valor de risco em dólar.`
      ],
      inputs: [
      `O par de negociação especifica as moedas base e cotação. O tamanho da posição pode ser informado em USD ou em moedas, com o seletor USD/Moedas. O tamanho do pip é o incremento mínimo de preço para esse par.`,
      `Para futuros perpétuos, o valor do pip também depende do tamanho do contrato e se é um contrato linear (com margem em USDT) ou inverso (com margem na moeda base).`
      ],
    },
    tr: {
      quickAnswer: 'Pip değeri = (Bir Pip / Döviz Kuru) × Pozisyon Büyüklüğü. 100.000 EUR/USD pozisyonu için bir pip (0,0001) = $10. Doğru stop-loss ve take-profit belirlemek için pip değerlerini kullanın.',

      how: [
      `Pip Hesaplayıcısı, ham fiyat değişikliklerini pozisyon büyüklüğünüz için dolar kâr veya zararına dönüştürerek kripto para işlem çiftleri için bir fiyat hareketinin (pip) parasal değerini belirler.`,
      `Stop-loss mesafenizi pip cinsinden dolar risk tutarına dönüştürmek için Pozisyon Büyüklüğü Hesaplayıcısı ile birlikte kullanın.`
      ],
      inputs: [
      `İşlem çifti, temel ve kotasyon para birimlerini belirtir. Pozisyon büyüklüğü, USD/Coinler anahtarıyla USD veya coin cinsinden girilebilir. Pip büyüklüğü, bu çift için minimum fiyat artışıdır.`,
      `Sürekli vadeli işlemler için pip değeri aynı zamanda sözleşme büyüklüğüne ve bunun doğrusal (USDT teminatlı) veya ters (coin teminatlı) sözleşme olup olmadığına da bağlıdır.`
      ],
    },
    hi: {
      quickAnswer: 'पिप वैल्यू = (एक पिप / एक्सचेंज रेट) × पोजीशन साइज। 100,000 EUR/USD पोजीशन के लिए, एक पिप (0.0001) = $10। सटीक स्टॉप-लॉस और टेक-प्रॉफिट सेट करने के लिए पिप वैल्यू का उपयोग करें।',

      how: [
      `पिप कैलकुलेटर क्रिप्टोकरेंसी ट्रेडिंग पेयर के लिए प्राइस मूवमेंट (पिप) का मौद्रिक मूल्य निर्धारित करता है, कच्चे मूल्य परिवर्तनों को आपके पोजीशन साइज के लिए डॉलर प्रॉफिट या लॉस में ट्रांसलेट करता है।`,
      `अपने स्टॉप-लॉस दूरी को पिप में डॉलर रिस्क अमाउंट में कन्वर्ट करने के लिए पोजीशन साइज कैलकुलेटर के साथ इसका उपयोग करें।`
      ],
      inputs: [
      `ट्रेडिंग पेयर बेस और कोट करेंसी निर्दिष्ट करती है। पोजीशन साइज USD/कॉइन्स टॉगल से USD या कॉइन्स में दर्ज की जा सकती है। पिप साइज उस पेयर के लिए न्यूनतम मूल्य वृद्धि है।`,
      `पर्पेचुअल फ्यूचर्स के लिए, पिप वैल्यू कॉन्ट्रैक्ट साइज और यह लीनियर (USDT-margined) या इनवर्स (coin-margined) कॉन्ट्रैक्ट है इस पर भी निर्भर करती है।`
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
    es: { quickAnswer: 'Distribuye tu portafolio cripto entre múltiples activos con porcentajes objetivo. Un portafolio equilibrado podría ser 40% BTC, 25% ETH, 15% SOL, 20% stablecoins — ajusta según tu tolerancia al riesgo.', how: [`La Calculadora de Portafolio planifica tu asignación cripto sumando el valor de tus activos y comparando la proporción real de cada uno con el objetivo que fijas. Añade cada activo con su nombre, su valor actual en dólares y un porcentaje objetivo, o empieza con los presets Conservador, Equilibrado o Agresivo.`, `Úsala para evaluar la diversificación e identificar riesgo de concentración. La puntuación de diversificación califica la cartera como Pobre, Moderado o Bueno según el número de activos y el peso del mayor: para Bueno hacen falta al menos cuatro activos y ninguno con 50% o más. Prueba escenarios cambiando el valor en dólares de cada activo.`], inputs: [`Para cada tenencia, introduce el nombre del activo, su valor actual en dólares y el porcentaje objetivo. El calculador no obtiene precios: usa los valores que escribes. Puedes añadir activos ilimitados.`, `La inversión total es el monto en dólares que los presets y escenarios rápidos reparten entre los activos según sus porcentajes objetivo, que deben sumar 100%. La tabla de asignación muestra el valor, el % actual, el % objetivo y cuánto añadir o retirar de cada activo para rebalancear; no hay campo de precio de compra, así que no se calculan ROI ni ganancias.`] },
    pt: { quickAnswer: 'Distribua seu portfólio cripto entre múltiplos ativos com porcentagens alvo. Um portfólio equilibrado pode ser 40% BTC, 25% ETH, 15% SOL, 20% stablecoins — ajuste conforme sua tolerância ao risco.', how: [`A Calculadora de Portfólio planeja sua alocação cripto somando o valor dos seus ativos e comparando a participação real de cada um com a meta que você define. Adicione cada ativo com nome, valor atual em dólares e uma porcentagem meta, ou comece pelos presets Conservador, Equilibrado ou Agressivo.`, `Use-a para avaliar diversificação e identificar risco de concentração. A pontuação de diversificação classifica a carteira como Fraco, Moderado ou Bom conforme o número de ativos e o peso do maior: para Bom são necessários pelo menos quatro ativos e nenhum com 50% ou mais. Teste cenários alterando o valor em dólares de cada ativo.`], inputs: [`Para cada posição, insira o nome do ativo, seu valor atual em dólares e a porcentagem meta. A calculadora não busca preços: usa os valores que você digita. Você pode adicionar ativos ilimitados.`, `O investimento total é o valor em dólares que os presets e cenários rápidos distribuem entre os ativos conforme as porcentagens meta, que devem somar 100%. A tabela de alocação mostra o valor, o % real, o % meta e quanto adicionar ou retirar de cada ativo para rebalancear; não há campo de preço de compra, então ROI e lucros não são calculados.`] },
    tr: { quickAnswer: 'Kripto portföyünüzü hedef yüzdelerle birden fazla varlığa dağıtın. Dengeli bir portföy: %40 BTC, %25 ETH, %15 SOL, %20 stablecoin olabilir — risk toleransınıza göre ayarlayın.', how: [`Portföy Hesaplayıcı, varlıklarınızın değerini toplayıp her birinin gerçek payını belirlediğiniz hedefle karşılaştırarak kripto dağılımınızı tek yerden planlar. Her varlığı adı, dolar cinsinden güncel değeri ve hedef yüzdesiyle ekleyin ya da Muhafazakâr, Dengeli veya Agresif öntanımlılarla başlayın.`, `Çeşitlendirmeyi değerlendirmek ve konsantrasyon riskini belirlemek için kullanın. Çeşitlendirme puanı, varlık sayısına ve en büyük varlığın payına göre dağılımı Zayıf, Orta veya İyi olarak değerlendirir: İyi için en az dört varlık gerekir ve hiçbiri %50 veya üzerinde olmamalıdır.`], inputs: [`Her varlık için adını, dolar cinsinden güncel değerini ve hedef yüzdesini girin. Hesaplayıcı fiyat çekmez; yazdığınız değerleri kullanır. Sınırsız varlık ekleyebilirsiniz.`, `Toplam yatırım, öntanımlıların ve hızlı senaryoların hedef yüzdelere göre varlıklara dağıttığı dolar tutarıdır; hedef yüzdelerin toplamı %100 olmalıdır. Dağılım tablosu her varlığın değerini, gerçek ve hedef yüzdesini ve yeniden dengelemek için eklenecek veya çıkarılacak tutarı gösterir; alış fiyatı alanı olmadığından ROI ve kâr hesaplanmaz.`] },
    hi: { quickAnswer: 'लक्ष्य प्रतिशत के साथ अपने क्रिप्टो पोर्टफोलियो को कई एसेट्स में आवंटित करें। एक संतुलित पोर्टफोलियो: 40% BTC, 25% ETH, 15% SOL, 20% स्टेबलकॉइन हो सकता है — अपनी जोखिम सहनशीलता के अनुसार समायोजित करें।', how: [`पोर्टफोलियो कैलकुलेटर आपकी होल्डिंग्स का मूल्य जोड़कर और हर एसेट के वास्तविक हिस्से की तुलना आपके तय लक्ष्य से करके आपके क्रिप्टो आवंटन की योजना एक जगह बनाता है। हर एसेट को नाम, डॉलर में वर्तमान मूल्य और लक्ष्य प्रतिशत के साथ जोड़ें, या रूढ़िवादी, संतुलित या आक्रामक प्रीसेट से शुरू करें।`, `डायवर्सिफिकेशन का मूल्यांकन और कंसंट्रेशन रिस्क की पहचान के लिए उपयोग करें। विविधीकरण स्कोर एसेट्स की संख्या और सबसे बड़े एसेट के हिस्से के आधार पर पोर्टफोलियो को खराब, मध्यम या अच्छा बताता है: अच्छा के लिए कम से कम चार एसेट्स चाहिए और कोई भी 50% या उससे अधिक नहीं होना चाहिए।`], inputs: [`प्रत्येक होल्डिंग के लिए एसेट का नाम, डॉलर में उसका वर्तमान मूल्य और लक्ष्य प्रतिशत दर्ज करें। कैलकुलेटर कोई प्राइस फेच नहीं करता; यह आपके दर्ज किए गए मूल्यों का उपयोग करता है। आप असीमित एसेट्स जोड़ सकते हैं।`, `कुल निवेश वह डॉलर राशि है जिसे प्रीसेट और त्वरित परिदृश्य लक्ष्य प्रतिशत के अनुसार एसेट्स में बांटते हैं; लक्ष्य प्रतिशत का योग 100% होना चाहिए। आवंटन तालिका हर एसेट का मूल्य, वास्तविक %, लक्ष्य % और रीबैलेंस के लिए जोड़ी या घटाई जाने वाली राशि दिखाती है; खरीद मूल्य का फील्ड नहीं है, इसलिए ROI या मुनाफा नहीं गिना जाता।`] },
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
    es: {
      quickAnswer: 'La dificultad de minería de Bitcoin se ajusta cada 2.016 bloques (~2 semanas). Dificultad en octubre de 2026: ~133T. Un aumento del 10% en la dificultad reduce los ingresos diarios de minería aproximadamente un 10% para la misma tasa de hash.',

      how: [
      `La Calculadora de Dificultad de Minería muestra qué le hace un ajuste de dificultad de Bitcoin del tamaño que esperas a la dificultad de la red y a tus ingresos de minería: introduces la dificultad actual, el cambio esperado y tus ingresos diarios, y obtienes la dificultad proyectada, los ingresos diarios proyectados y el delta de ingresos mensual.`,
      `Úsala para anticipar cambios de ingresos antes del próximo ajuste de dificultad.`
      ],
      inputs: [
      `La dificultad actual (T) es la dificultad de la red Bitcoin en billones, que escribes o eliges entre 100T y 170T (133T por defecto, el nivel de octubre de 2026); no se obtiene nada de la red, así que consulta la cifra del día en un explorador de bloques. Los ingresos diarios actuales (USD) son lo que gana tu equipo por día con esa dificultad, y tu participación en la red (fracción), por ejemplo 0,0025 = 0,25%, solo se muestra como porcentaje y no cambia el cálculo.`,
      `El cambio de dificultad esperado (%) es tu propia estimación del próximo ajuste (de −10% a +15% en los preajustes, +8% por defecto): la calculadora multiplica la dificultad por (1 + cambio) y divide tus ingresos diarios por el mismo factor.`
      ],
    },
    pt: {
      quickAnswer: 'A dificuldade de mineração do Bitcoin ajusta-se a cada 2.016 blocos (~2 semanas). Dificuldade em outubro de 2026: ~133T. Um aumento de 10% na dificuldade reduz a receita diária de mineração em aproximadamente 10% para a mesma taxa de hash.',

      how: [
      `A Calculadora de Dificuldade de Mineração mostra o que um ajuste de dificuldade do Bitcoin do tamanho que você espera faz com a dificuldade da rede e com sua receita de mineração: você informa a dificuldade atual, a mudança esperada e sua receita diária, e obtém a dificuldade projetada, a receita diária projetada e o delta de receita mensal.`,
      `Use-a para antecipar mudanças de receita antes do próximo ajuste de dificuldade.`
      ],
      inputs: [
      `A dificuldade atual (T) é a dificuldade da rede Bitcoin em trilhões, digitada ou escolhida entre 100T e 170T (padrão 133T, o nível de outubro de 2026); nada é obtido da rede, então confira o valor do dia em um explorador de blocos. A receita diária atual (USD) é o que seu equipamento ganha por dia nessa dificuldade, e sua participação na rede (fração), por exemplo 0,0025 = 0,25%, aparece apenas como porcentagem e não altera o cálculo.`,
      `A mudança de dificuldade esperada (%) é a sua própria estimativa do próximo ajuste (de −10% a +15% nos atalhos, +8% por padrão): a calculadora multiplica a dificuldade por (1 + mudança) e divide sua receita diária pelo mesmo fator.`
      ],
    },
    tr: {
      quickAnswer: 'Bitcoin madencilik zorluğu her 2.016 blokta (~2 hafta) ayarlanır. Ekim 2026 zorluğu: ~133T. %10 zorluk artışı aynı hash oranı için günlük madencilik gelirini yaklaşık %10 azaltır.',

      how: [
      `Madencilik Zorluğu Hesaplayıcısı, beklediğiniz büyüklükteki bir Bitcoin zorluk ayarlamasının ağ zorluğunu ve madencilik gelirinizi nasıl etkileyeceğini gösterir: mevcut zorluğu, beklenen değişimi ve günlük gelirinizi girersiniz; tahmini zorluk, tahmini günlük gelir ve aylık gelir deltası hesaplanır.`,
      `Bir sonraki zorluk ayarlamasından önce gelir değişikliklerini öngörmek için kullanın.`
      ],
      inputs: [
      `Mevcut zorluk (T), Bitcoin ağ zorluğunun trilyon cinsinden değeridir; elle girilir veya 100T ile 170T arasındaki hazır değerlerden seçilir (varsayılan 133T, Ekim 2026 düzeyi). Ağdan hiçbir veri çekilmez, bu yüzden güncel değeri bir blok gezgininden kontrol edin. Mevcut günlük gelir (USD), ekipmanınızın bu zorlukta günde kazandığı tutardır; ağ payınız (kesir), örneğin 0,0025 = %0,25, yalnızca yüzde olarak gösterilir ve hesabı değiştirmez.`,
      `Beklenen zorluk değişimi (%), bir sonraki ayarlama için sizin kendi tahmininizdir (hazır değerler −%10 ile +%15 arası, varsayılan +%8): hesaplayıcı zorluğu (1 + değişim) ile çarpar ve günlük gelirinizi aynı katsayıya böler.`
      ],
    },
    hi: {
      quickAnswer: 'बिटकॉइन माइनिंग डिफिकल्टी हर 2,016 ब्लॉक (~2 सप्ताह) में एडजस्ट होती है। अक्टूबर 2026 में डिफिकल्टी: ~133T। 10% डिफिकल्टी वृद्धि समान हैश रेट के लिए दैनिक माइनिंग राजस्व को लगभग 10% कम करती है।',

      how: [
      `माइनिंग डिफिकल्टी कैलकुलेटर दिखाता है कि आपकी अपेक्षा के आकार का Bitcoin डिफिकल्टी एडजस्टमेंट नेटवर्क डिफिकल्टी और आपके माइनिंग राजस्व पर क्या असर डालेगा: आप वर्तमान डिफिकल्टी, अपेक्षित परिवर्तन और दैनिक राजस्व दर्ज करते हैं, और अनुमानित डिफिकल्टी, अनुमानित दैनिक राजस्व और मासिक राजस्व डेल्टा देखते हैं।`,
      `अगले डिफिकल्टी एडजस्टमेंट से पहले राजस्व परिवर्तनों का अनुमान लगाने के लिए इसका उपयोग करें।`
      ],
      inputs: [
      `वर्तमान कठिनाई (T) Bitcoin नेटवर्क की डिफिकल्टी ट्रिलियन में है, जिसे आप दर्ज करते हैं या 100T से 170T के प्रीसेट में से चुनते हैं (डिफ़ॉल्ट 133T, अक्टूबर 2026 का स्तर); नेटवर्क से कुछ भी फेच नहीं होता, इसलिए आज का आंकड़ा किसी ब्लॉक एक्सप्लोरर में देख लें। वर्तमान दैनिक राजस्व (USD) वह राशि है जो आपका उपकरण उस डिफिकल्टी पर प्रति दिन कमाता है, और आपकी नेटवर्क हिस्सेदारी (अंश), जैसे 0.0025 = 0.25%, केवल प्रतिशत के रूप में दिखती है और गणना नहीं बदलती।`,
      `अपेक्षित कठिनाई परिवर्तन (%) अगले एडजस्टमेंट का आपका अपना अनुमान है (प्रीसेट −10% से +15%, डिफ़ॉल्ट +8%): कैलकुलेटर डिफिकल्टी को (1 + परिवर्तन) से गुणा करता है और आपके दैनिक राजस्व को उसी गुणक से भाग देता है।`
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
    es: {
      quickAnswer: 'Convierte unidades de velocidad de minería entre H/s, KH/s, MH/s, GH/s, TH/s, PH/s y EH/s. Cada nivel es exactamente 1.000× el anterior. La red Bitcoin opera a ~856 EH/s a marzo de 2026.',

      how: [
      `El Convertidor de Hashrate traduce unidades de velocidad de minería entre H/s, KH/s, MH/s, GH/s, TH/s, PH/s y EH/s.`,
      `Úsalo cuando leas estadísticas de pool, datos de explorador de bloques o inputs de calculadoras de minería que usen unidades diferentes a las que reporta tu hardware.`
      ],
      inputs: [
      `Introduce un valor de hashrate en cualquier unidad y los demás se rellenan automáticamente. El multiplicador entre cada nivel es exactamente 1,000.`,
      `Diferentes algoritmos de minería reportan hashrate en diferentes unidades. Siempre verifica la unidad específica del algoritmo para evitar ingresar un valor que sea 1,000× diferente.`
      ],
    },
    pt: {
      quickAnswer: 'Converta unidades de velocidade de mineração entre H/s, KH/s, MH/s, GH/s, TH/s, PH/s e EH/s. Cada nível é exatamente 1.000× o anterior. A rede Bitcoin opera a ~856 EH/s em março de 2026.',

      how: [
      `O Conversor de Hashrate traduz unidades de velocidade de mineração entre H/s, KH/s, MH/s, GH/s, TH/s, PH/s e EH/s.`,
      `Use-o ao ler estatísticas de pool, dados de explorador de blocos ou entradas de calculadoras de mineração que usam unidades diferentes das que seu hardware reporta.`
      ],
      inputs: [
      `Insira um valor de hashrate em qualquer unidade e os outros preenchem automaticamente. O multiplicador entre cada nível é exatamente 1.000.`,
      `Diferentes algoritmos de mineração reportam hashrate em diferentes unidades. Sempre verifique a unidade específica do algoritmo para evitar inserir um valor que seja 1.000× diferente.`
      ],
    },
    tr: {
      quickAnswer: 'Madencilik hızı birimlerini H/s, KH/s, MH/s, GH/s, TH/s, PH/s ve EH/s arasında dönüştürün. Her seviye öncekinin tam 1.000 katıdır. Bitcoin ağı Mart 2026 itibarıyla ~856 EH/s ile çalışmaktadır.',

      how: [
      `Hashrate Dönüştürücüsü, madencilik hızı birimlerini H/s, KH/s, MH/s, GH/s, TH/s, PH/s ve EH/s arasında dönüştürür.`,
      `Farklı birimler kullanan havuz istatistiklerini, blok gezgini verilerini veya madencilik hesaplayıcısı girdilerini okurken kullanın.`
      ],
      inputs: [
      `Herhangi bir birimdeki bir hashrate değeri girin ve diğerleri otomatik olarak dolar. Her katman arasındaki çarpan tam olarak 1.000'dir.`,
      `Farklı madencilik algoritmaları hashrate'i farklı birimlerde raporlar. Gerçek donanım performansınızdan 1.000× farklı bir değer girmemek için algoritmaya özgü birimi her zaman doğrulayın.`
      ],
    },
    hi: {
      quickAnswer: 'H/s, KH/s, MH/s, GH/s, TH/s, PH/s और EH/s के बीच माइनिंग स्पीड यूनिट कन्वर्ट करें। प्रत्येक स्तर पिछले का ठीक 1,000× है। बिटकॉइन नेटवर्क अप्रैल 2026 तक ~856 EH/s पर चलता है।',

      how: [
      `हैशरेट कन्वर्टर H/s, KH/s, MH/s, GH/s, TH/s, PH/s और EH/s के बीच माइनिंग स्पीड यूनिट को ट्रांसलेट करता है।`,
      `पूल स्टैटिस्टिक्स, ब्लॉक एक्सप्लोरर डेटा, या माइनिंग कैलकुलेटर इनपुट पढ़ते समय इसका उपयोग करें जो आपके हार्डवेयर रिपोर्ट से अलग यूनिट का उपयोग करते हैं।`
      ],
      inputs: [
      `किसी भी यूनिट में हैशरेट मूल्य दर्ज करें और बाकी स्वचालित रूप से भर जाते हैं। प्रत्येक टियर के बीच गुणक ठीक 1,000 है।`,
      `अलग-अलग माइनिंग एल्गोरिदम अलग-अलग यूनिट में हैशरेट रिपोर्ट करते हैं। हमेशा एल्गोरिदम-विशिष्ट यूनिट सत्यापित करें।`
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
    es: {
      quickAnswer: 'Estima rendimientos de LP en Uniswap incluyendo comisiones y pérdida impermanente. Aportar $10.000 a un pool 50/50 ETH/USDC con 20% APR en comisiones podría rendir 12–15% neto después de la pérdida impermanente.',

      how: [
      `La Calculadora de Uniswap estima cuánto gana una posición de liquidez en un pool de Uniswap en comisiones y cuánto pierde por pérdida impermanente: introduces el depósito, el TVL y el volumen diario del pool, el nivel de comisión, el movimiento de precio esperado y el período de farming, y obtienes tu participación en el pool, los ingresos por comisiones, la pérdida impermanente estimada, el resultado neto y el tiempo para equilibrio.`,
      `Úsala para comparar diferentes niveles de comisión para el mismo par — un nivel de comisión del 0.05% puede tener mayor liquidez y menor deslizamiento para pares de stablecoins.`
      ],
      inputs: [
      `El monto de depósito (USD) es lo que aportas al pool, y al dividirlo por el TVL del pool (USD) se obtiene tu participación; el volumen diario del pool (USD) lo introduces tú o lo eliges entre los preajustes. El nivel de comisión es la tarifa que se cobra sobre ese volumen: 0,05% para pares estables, 0,3% para pares estándar, y también hay 0,01% y 1%.`,
      `El movimiento de precio (%) es cuánto cambia el precio de un token frente al otro durante el período, y de él depende la pérdida impermanente estimada; el ingreso diario por comisiones se multiplica por el período de farming (días) para obtener las comisiones brutas del período.`
      ],
    },
    pt: {
      quickAnswer: 'Estime retornos de LP no Uniswap incluindo taxas e perda impermanente. Fornecer $10.000 a um pool 50/50 ETH/USDC com 20% APR em taxas pode render 12–15% líquido após perda impermanente.',

      how: [
      `A Calculadora Uniswap estima quanto uma posição de liquidez em um pool do Uniswap ganha em taxas e quanto perde com a perda impermanente: você informa o depósito, o TVL e o volume diário do pool, o nível de taxa, o movimento de preço esperado e o período de farming, e obtém sua participação no pool, a receita de taxas, a perda impermanente estimada, o resultado líquido e o tempo para equilíbrio.`,
      `Use-a para comparar diferentes níveis de taxa para o mesmo par — um nível de taxa de 0,05% pode ter liquidez mais profunda e menor slippage para pares de stablecoins.`
      ],
      inputs: [
      `O valor do depósito (USD) é o que você coloca no pool e, dividido pelo TVL do pool (USD), dá a sua participação; o volume diário do pool (USD) é digitado por você ou escolhido entre os atalhos. O nível de taxa (0,01%, 0,05%, 0,3% ou 1%) é a taxa cobrada sobre esse volume.`,
      `O movimento de preço (%) é quanto o preço de um token varia em relação ao outro durante o período, e dele depende a perda impermanente estimada; a receita diária de taxas é multiplicada pelo período de farming (dias) para chegar às taxas brutas do período.`
      ],
    },
    tr: {
      quickAnswer: 'Uniswap LP getirilerini ücretler ve geçici kayıp dahil tahmin edin. %20 APR ücret kazanan 50/50 ETH/USDC havuzuna $10.000 sağlamak, geçici kayıp sonrası net %12–15 kazandırabilir.',

      how: [
      `Uniswap Hesaplayıcısı, bir Uniswap havuzundaki likidite pozisyonunun komisyonlardan ne kazandığını ve geçici kayıptan ne kaybettiğini tahmin eder: yatırım tutarını, havuzun TVL'sini ve günlük hacmini, ücret seviyesini, beklenen fiyat hareketini ve farming süresini girersiniz; havuzdaki payınızı, komisyon gelirini, tahmini geçici kaybı, net sonucu ve başa baş süresini görürsünüz.`,
      `Aynı çift için farklı ücret katmanlarını karşılaştırmak için kullanın — %0.05 ücret katmanı, stablecoin çiftleri için daha derin likiditeye sahip olabilir.`
      ],
      inputs: [
      `Yatırım tutarı (USD) havuza eklediğiniz değerdir; bunun havuz TVL'sine (USD) bölünmesi havuzdaki payınızı verir. Havuz günlük hacmini (USD) siz girer ya da hazır değerlerden seçersiniz; ücret seviyesi (%0,01, %0,05, %0,3 veya %1) bu hacimden alınan komisyondur.`,
      `Fiyat hareketi (%), dönem boyunca bir tokenin fiyatının diğerine göre ne kadar değiştiğidir ve tahmini geçici kayıp buna bağlıdır; günlük komisyon geliri farming süresiyle (gün) çarpılarak dönemin brüt komisyonları bulunur.`
      ],
    },
    hi: {
      quickAnswer: 'फीस और इम्परमानेंट लॉस सहित Uniswap LP रिटर्न का अनुमान लगाएं। 20% APR फीस कमाने वाले 50/50 ETH/USDC पूल में $10,000 देने से इम्परमानेंट लॉस के बाद 12–15% नेट मिल सकता है।',

      how: [
      `Uniswap कैलकुलेटर अनुमान लगाता है कि Uniswap पूल में लिक्विडिटी पोज़िशन ट्रेडिंग फीस से कितना कमाती है और इम्परमानेंट लॉस से कितना गंवाती है: आप जमा राशि, पूल का TVL और दैनिक वॉल्यूम, शुल्क स्तर, अपेक्षित मूल्य परिवर्तन और फार्मिंग अवधि दर्ज करते हैं, और पूल में अपना हिस्सा, शुल्क आय, अनुमानित इम्परमानेंट लॉस, शुद्ध परिणाम और ब्रेक-ईवन समय देखते हैं।`,
      `एक ही पेयर के लिए विभिन्न फीस टियर की तुलना करने के लिए इसका उपयोग करें।`
      ],
      inputs: [
      `जमा राशि (USD) वह मूल्य है जो आप पूल में डालते हैं; इसे पूल TVL (USD) से भाग देने पर पूल में आपका हिस्सा मिलता है। पूल दैनिक वॉल्यूम (USD) आप खुद दर्ज करते हैं या प्रीसेट से चुनते हैं, और शुल्क स्तर (0.01%, 0.05%, 0.3% या 1%) उसी वॉल्यूम पर लगने वाला शुल्क है।`,
      `मूल्य परिवर्तन (%) बताता है कि अवधि के दौरान एक टोकन की कीमत दूसरे के मुकाबले कितनी बदलती है, और अनुमानित इम्परमानेंट लॉस इसी पर निर्भर करता है; दैनिक शुल्क आय को फार्मिंग अवधि (दिन) से गुणा करके अवधि का सकल शुल्क निकाला जाता है।`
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
    es: {
      quickAnswer: 'Estima comisiones y slippage de puentes cross-chain antes de mover activos. Transferir 1 ETH de Ethereum a Arbitrum cuesta apenas centavos de gas con los ~0,1 Gwei de octubre de 2026 (varios dólares en congestión) más 0,04–0,3% de comisión del puente.',

      how: [
      `El Comparador de Puentes calcula y compara el costo total de mover activos entre redes de blockchain en múltiples protocolos de puente, ayudándote a identificar la opción de transferencia entre cadenas más barata y rápida.`,
      `Úsalo antes de cada movimiento entre cadenas para evitar pagar de más en comisiones de puente.`
      ],
      inputs: [
      `La red de origen y la red de destino definen la dirección del puente. El activo es el token que se transfiere. La comisión de cada puente se calcula sobre el monto como un porcentaje fijo más una pequeña tarifa fija, sin mínimos ni tramos por importe.`,
      `Los cinco puentes comparados son Across, Stargate, Hop, Synapse y LayerZero OFT; para cada uno se muestran el monto recibido, la comisión de protocolo, la comisión de red, el tiempo estimado y una puntuación de seguridad sobre 5.`
      ],
    },
    pt: {
      quickAnswer: 'Estime taxas e slippage de bridges cross-chain antes de mover ativos. Transferir 1 ETH do Ethereum para Arbitrum custa só centavos de gas com os ~0,1 Gwei de outubro de 2026 (alguns dólares em congestionamento) mais 0,04–0,3% de taxa de bridge.',

      how: [
      `O Comparador de Pontes calcula e compara o custo total de mover ativos entre redes blockchain em múltiplos protocolos de ponte, ajudando você a identificar a opção de transferência entre cadeias mais barata e rápida.`,
      `Use-o antes de cada movimentação entre cadeias para evitar pagar a mais em taxas de ponte.`
      ],
      inputs: [
      `A rede de origem e a rede de destino definem a direção da ponte. O ativo é o token sendo transferido. A taxa de cada ponte é calculada sobre o valor como um percentual fixo mais uma pequena taxa fixa, sem mínimos nem faixas por valor.`,
      `Os cinco protocolos de ponte comparados são Across, Stargate, Hop, Synapse e LayerZero OFT; para cada um aparecem o valor recebido, a taxa de protocolo, a taxa de rede, o tempo estimado e uma pontuação de segurança de até 5.`
      ],
    },
    tr: {
      quickAnswer: 'Varlıkları taşımadan önce çapraz zincir köprü ücretlerini ve kaymayı tahmin edin. 1 ETH\'yi Ethereum\'dan Arbitrum\'a aktarmak Ekim 2026\'nın ~0,1 Gwei\'siyle yalnızca birkaç sentlik gas (yoğunlukta birkaç dolar) artı %0,04–0,3 köprü ücreti tutar.',

      how: [
      `Köprü Karşılaştırıcısı, en ucuz ve hızlı zincirler arası transfer seçeneğini belirlemenize yardımcı olmak için birden fazla köprü protokolü üzerinden blokzincir ağları arasında varlıkları taşımanın toplam maliyetini hesaplar ve karşılaştırır.`,
      `Köprü ücretlerinde fazla ödemekten kaçınmak için her zincirler arası hareketten önce kullanın.`
      ],
      inputs: [
      `Kaynak ağ ve hedef ağ, köprü yönünü tanımlar. Varlık, aktarılan tokendir. Her köprünün ücreti tutar üzerinden sabit bir yüzde artı küçük bir sabit ücret olarak hesaplanır; asgari tutar veya kademeli ücret uygulanmaz.`,
      `Karşılaştırılan beş köprü Across, Stargate, Hop, Synapse ve LayerZero OFT'tir; her biri için alınan tutar, protokol ücreti, ağ ücreti, tahmini süre ve 5 üzerinden güvenlik puanı gösterilir.`
      ],
    },
    hi: {
      quickAnswer: 'एसेट्स ट्रांसफर करने से पहले क्रॉस-चेन ब्रिज फीस और स्लिपेज का अनुमान लगाएं। 1 ETH को Ethereum से Arbitrum में ब्रिज करने पर अक्टूबर 2026 के ~0.1 Gwei पर गैस में केवल कुछ सेंट (कंजेशन में कुछ डॉलर) प्लस 0.04–0.3% ब्रिज फीस लगती है।',

      how: [
      `ब्रिज कम्पेरेटर कई ब्रिज प्रोटोकॉल पर ब्लॉकचेन नेटवर्क के बीच एसेट मूव करने की कुल लागत की गणना और तुलना करता है।`,
      `ब्रिज फीस पर अधिक भुगतान से बचने के लिए प्रत्येक क्रॉस-चेन मूव से पहले इसका उपयोग करें।`
      ],
      inputs: [
      `सोर्स नेटवर्क और डेस्टिनेशन नेटवर्क ब्रिज दिशा परिभाषित करते हैं। एसेट ट्रांसफर किया जा रहा टोकन है।`,
      `तुलना किए गए पाँच ब्रिज Across, Stargate, Hop, Synapse और LayerZero OFT हैं; हर एक के लिए प्राप्त राशि, प्रोटोकॉल शुल्क, नेटवर्क शुल्क, अनुमानित समय और 5 में से सुरक्षा स्कोर दिखाया जाता है।`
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
    es: { quickAnswer: 'Ratio de Sharpe = (Rendimiento − Tasa Libre de Riesgo) / Desviación Estándar. Un Sharpe superior a 1,0 es bueno, superior a 2,0 muy bueno y superior a 3,0 excelente. Compara tu portafolio contra benchmarks.', how: [`La calculadora del Ratio de Sharpe mide cuánto rendimiento excedente obtienes por unidad de volatilidad. Ingresa los retornos, la tasa libre de riesgo y el período. Un Sharpe superior a 1.0 es sólido en cripto; superior a 2.0 es excelente.`, `Úsala para comparar estrategias de forma equitativa. Un retorno del 200% con drawdowns extremos puede tener menor Sharpe que un 40% estable. Combina con Sortino para una visión más completa.`], inputs: [`El rendimiento anual esperado (%) es el retorno medio por año de tu estrategia, no la ganancia total de un período de varios años. La tasa libre de riesgo debe coincidir con el mismo período. Usa la desviación estándar de los retornos.`, `Para cripto, usa tasas de préstamo de stablecoins (3-8% APY) como proxy libre de riesgo. Ventanas más largas producen estimaciones más fiables.`] },
    pt: { quickAnswer: 'Indice de Sharpe = (Retorno − Taxa Livre de Risco) / Desvio Padrão. Sharpe acima de 1,0 é bom, acima de 2,0 muito bom e acima de 3,0 excelente. Compare seu portfólio com benchmarks.', how: [`A calculadora do Índice de Sharpe mede quanto retorno excedente você ganha por unidade de volatilidade. Insira retornos, taxa livre de risco e período. Sharpe acima de 1.0 é sólido em cripto.`, `Use para comparar estratégias de forma justa. Um retorno de 200% com drawdowns extremos pode ter Sharpe menor que 40% estável. Combine com Sortino para visão completa.`], inputs: [`O retorno anual esperado (%) é o retorno médio por ano da sua estratégia, não o ganho total de um período de vários anos. A taxa livre de risco deve corresponder ao mesmo período.`, `Para cripto, use taxas de empréstimo de stablecoins como proxy livre de risco. Janelas mais longas produzem estimativas mais confiáveis.`] },
    tr: { quickAnswer: 'Sharpe Oranı = (Getiri − Risksiz Oran) / Standart Sapma. 1,0 üzeri iyi, 2,0 üzeri çok iyi, 3,0 üzeri mükemmeldir. Portföyünüzü benchmark\'larla karşılaştırın.', how: [`Sharpe Oranı Hesaplayıcı, volatilite birimi başına ne kadar fazla getiri elde ettiğinizi ölçer. Getirileri, risksiz oranı ve dönemi girin. Kripto'da 1.0 üstü sağlam, 2.0 üstü mükemmeldir.`, `Stratejileri eşit koşullarda karşılaştırmak için kullanın. Sortino ile birleştirin.`], inputs: [`Beklenen yıllık getiri (%), stratejinizin yıllık ortalama getirisidir; çok yıllık bir dönemin toplam kazancı değildir. Risksiz oran aynı döneme uymalıdır.`, `Kripto için risksiz vekil olarak stablecoin borç verme oranlarını kullanın.`] },
    hi: { quickAnswer: 'शार्प रेशियो = (रिटर्न − जोखिम-मुक्त दर) / मानक विचलन। 1.0 से ऊपर अच्छा, 2.0 से ऊपर बहुत अच्छा, और 3.0 से ऊपर उत्कृष्ट है। अपने पोर्टफोलियो की बेंचमार्क से तुलना करें।', how: [`शार्प रेशियो कैलकुलेटर मापता है कि आप प्रति अस्थिरता इकाई कितना अतिरिक्त रिटर्न कमाते हैं। रिटर्न, जोखिम-मुक्त दर और अवधि दर्ज करें। क्रिप्टो में 1.0 से ऊपर ठोस है।`, `रणनीतियों की समान आधार पर तुलना करने के लिए उपयोग करें। पूर्ण चित्र के लिए सोर्टिनो के साथ जोड़ें।`], inputs: [`अपेक्षित वार्षिक रिटर्न (%) आपकी रणनीति का औसत सालाना रिटर्न है, कई वर्षों की अवधि का कुल लाभ नहीं। जोखिम-मुक्त दर उसी अवधि से मेल खानी चाहिए।`, `क्रिप्टो के लिए जोखिम-मुक्त प्रॉक्सी के रूप में स्टेबलकॉइन लेंडिंग दरों का उपयोग करें।`] },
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
    es: { quickAnswer: 'El Valor en Riesgo (95%) estima tu pérdida máxima esperada en mercados normales. Un portafolio de $100.000 con VaR diario del 5% significa un 95% de probabilidad de no perder más de $5.000 en un solo día.', how: [`VaR estima la pérdida máxima esperada en un período específico a un nivel de confianza dado. Un VaR del 95% de $5,000 a 1 día significa 95% de probabilidad de no perder más de $5,000.`, `En cripto, los retornos tienen colas gruesas, por lo que VaR tiende a subestimar escenarios extremos. Úsalo como estimación mínima.`], inputs: [`El valor del portafolio es tu posición total en USD. La volatilidad diaria debe basarse en datos históricos; la calculadora no pide un retorno esperado y asume una media de cero.`, `El período define el horizonte: 1 día para traders activos, 30 días para holders.`] },
    pt: { quickAnswer: 'O Valor em Risco (95%) estima sua perda máxima esperada em mercados normais. Um portfólio de $100.000 com VaR diário de 5% significa 95% de chance de não perder mais que $5.000 em um único dia.', how: [`VaR estima a perda máxima esperada em um período específico a um nível de confiança. VaR 95% de $5.000 em 1 dia = 95% de probabilidade de não perder mais que $5.000.`, `Em cripto, retornos têm caudas gordas. Use VaR como estimativa mínima.`], inputs: [`Valor do portfólio é sua posição total em USD. A volatilidade diária deve ser baseada em dados históricos; a calculadora não pede retorno esperado e assume média zero.`, `O período define o horizonte: 1 dia para traders ativos, 30 dias para holders.`] },
    tr: { quickAnswer: 'Riske Maruz Değer (%95) normal piyasalarda beklenen maksimum kaybınızı tahmin eder. %5 günlük VaR ile $100.000\'lık portföy, tek bir günde $5.000\'den fazla kaybetmeme olasılığının %95 olduğu anlamına gelir.', how: [`VaR, belirli bir güven düzeyinde belirli bir süre içindeki beklenen maksimum kaybı tahmin eder.`, `Kripto'da getiriler kalın kuyrukludur, bu yüzden VaR aşırı kayıp senaryolarını hafife alır.`], inputs: [`Portföy değeri USD cinsinden toplam pozisyonunuzdur.`, `Süre ufku tanımlar: aktif traderlar için 1 gün, holder'lar için 30 gün.`] },
    hi: { quickAnswer: 'वैल्यू एट रिस्क (95%) सामान्य बाजारों में आपके अधिकतम अपेक्षित नुकसान का अनुमान लगाता है। 5% दैनिक VaR वाले $100,000 पोर्टफोलियो का मतलब है कि एक दिन में $5,000 से अधिक न खोने की 95% संभावना।', how: [`VaR किसी विशिष्ट समय अवधि में दिए गए विश्वास स्तर पर अधिकतम अपेक्षित हानि का अनुमान लगाता है।`, `क्रिप्टो में रिटर्न फैट-टेल्ड होते हैं, इसलिए VaR चरम हानि को कम आंकता है।`], inputs: [`पोर्टफोलियो मूल्य USD में आपकी कुल स्थिति है।`, `अवधि समय क्षितिज को परिभाषित करती है।`] },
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
    es: { quickAnswer: 'Slippage = (Precio Ejecutado − Precio Esperado) / Precio Esperado × 100%. Una orden de mercado de $50.000 en un libro de órdenes poco líquido puede deslizar 0,5–2%. Usa órdenes límite para eliminar el slippage.', how: [`La calculadora estima el impacto de precio de tu operación basándose en la liquidez del pool, tamaño de la operación y tier de comisiones.`, `Te ayuda a decidir si dividir una operación grande en partes más pequeñas o usar un agregador DEX.`], inputs: [`El tamaño es el valor en USD del swap. La liquidez del pool es el TVL del par de trading.`, `La tolerancia de slippage es la desviación máxima aceptable del precio cotizado.`] },
    pt: { quickAnswer: 'Slippage = (Preço Executado − Preço Esperado) / Preço Esperado × 100%. Uma ordem de mercado de $50.000 em um livro de ordens raso pode deslizar 0,5–2%. Use ordens limitadas para eliminar o slippage.', how: [`A calculadora estima o impacto de preço da sua operação com base na liquidez do pool, tamanho e taxa.`, `Ajuda a decidir se deve dividir uma operação grande ou usar agregador DEX.`], inputs: [`Tamanho é o valor em USD do swap. Liquidez é o TVL do par.`, `Tolerância de slippage é o desvio máximo aceitável do preço cotado.`] },
    tr: { quickAnswer: 'Kayma = (Gerçekleşen Fiyat − Beklenen Fiyat) / Beklenen Fiyat × %100. Sığ emir defterinde $50.000\'lık piyasa emri %0,5–2 kayabilir. Kaymayı tamamen ortadan kaldırmak için limit emirleri kullanın.', how: [`Hesaplayıcı, havuz likiditesi, işlem boyutu ve ücret katmanına göre fiyat etkisini tahmin eder.`, `Büyük işlemi bölmeniz, DEX toplayıcı kullanmanız veya daha derin likidite beklemeniz gerekip gerekmediğine karar vermenize yardımcı olur.`], inputs: [`İşlem boyutu swap'ın USD değeridir. Havuz likiditesi çiftin TVL'sidir.`, `Kayma toleransı, kotasyon fiyatından kabul edilebilir maksimum sapmadır.`] },
    hi: { quickAnswer: 'स्लिपेज = (एग्जीक्यूटेड प्राइस − एक्सपेक्टेड प्राइस) / एक्सपेक्टेड प्राइस × 100%। पतली ऑर्डर बुक पर $50,000 की मार्केट ऑर्डर 0.5–2% स्लिप हो सकती है। स्लिपेज को पूरी तरह खत्म करने के लिए लिमिट ऑर्डर का उपयोग करें।', how: [`कैलकुलेटर पूल लिक्विडिटी, ट्रेड साइज और फीस टियर के आधार पर प्राइस इम्पैक्ट का अनुमान लगाता है।`, `बड़े ट्रेड को छोटे हिस्सों में बांटना है या DEX एग्रीगेटर उपयोग करना है, यह तय करने में मदद करता है।`], inputs: [`ट्रेड साइज स्वैप का USD मूल्य है। पूल लिक्विडिटी पेयर का TVL है।`, `स्लिपेज टॉलरेंस कोटेड प्राइस से अधिकतम स्वीकार्य विचलन है।`] },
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
    es: { quickAnswer: 'Esperanza matemática = (Tasa de Acierto × Ganancia Media) − (Tasa de Fallo × Pérdida Media). Esperanza positiva significa rentabilidad a largo plazo. Un 45% de acierto con R:R de 2:1 da esperanza de $0,35 por dólar arriesgado.', how: [`Calcula el retorno esperado por operación, en R y en dólares, a partir de tu tasa de acierto, tu ganancia y pérdida promedio expresadas en R (múltiplos del monto arriesgado), tu riesgo por operación y el tamaño de tu cuenta. La fórmula: (Tasa × Ganancia media) - (Tasa pérdida × Pérdida media).`, `Un 40% de acierto con $300 de ganancia y $100 de pérdida media produce $60 por operación a pesar de perder más de lo que ganas.`], inputs: [`La tasa se determina con al menos 50-100 operaciones históricas.`, `Combina con Kelly y Risk of Ruin para sizing y verificación de supervivencia.`] },
    pt: { quickAnswer: 'Expectativa de trade = (Taxa de Acerto × Ganho Médio) − (Taxa de Erro × Perda Média). Expectativa positiva significa lucratividade ao longo do tempo. 45% de acerto com R:R de 2:1 dá expectativa de $0,35 por dólar arriscado.', how: [`Calcula o retorno esperado por operação com base na taxa de acerto e operação média vencedora/perdedora.`, `40% de acerto com $300 de ganho e $100 de perda médios produz $60 por operação.`], inputs: [`A taxa se determina com pelo menos 50-100 operações.`, `Combine com Kelly e Risk of Ruin para sizing e verificação de sobrevivência.`] },
    tr: { quickAnswer: 'İşlem beklentisi = (Kazanma Oranı × Ort. Kazanç) − (Kayıp Oranı × Ort. Kayıp). Pozitif beklenti uzun vadede kârlılık demektir. %45 kazanma oranı ve 2:1 R:R ile risklenen dolar başına $0,35 beklenti sağlar.', how: [`Kazanma oranı, R cinsinden (riske edilen tutarın katı olarak) ortalama kazanç ve kayıp, işlem başına risk ve hesap büyüklüğüne dayanarak işlem başına beklenen getiriyi hem R hem de dolar olarak hesaplar.`, `%40 kazanma oranı $300 kazanç ve $100 kayıpla işlem başına $60 üretir.`], inputs: [`Oran en az 50-100 tarihsel işlemden belirlenir.`, `Sizing için Kelly ile ve hayatta kalma doğrulaması için Risk of Ruin ile birleştirin.`] },
    hi: { quickAnswer: 'ट्रेड एक्सपेक्टेंसी = (विन रेट × औसत जीत) − (लॉस रेट × औसत हार)। पॉजिटिव एक्सपेक्टेंसी का मतलब समय के साथ लाभप्रदता। 45% विन रेट और 2:1 R:R के साथ प्रति डॉलर जोखिम पर $0.35 एक्सपेक्टेंसी मिलती है।', how: [`जीत दर, R में (जोखिम में लगाई गई राशि के गुणज के रूप में) औसत जीत और औसत हार, प्रति ट्रेड जोखिम और खाता आकार के आधार पर प्रति ट्रेड अपेक्षित रिटर्न R और डॉलर दोनों में गणना करता है।`, `40% जीत दर, $300 औसत जीत और $100 औसत हार के साथ प्रति ट्रेड $60 उत्पन्न होता है।`], inputs: [`दर कम से कम 50-100 ऐतिहासिक ट्रेडों से निर्धारित होती है।`, `साइजिंग के लिए केली और सर्वाइवल के लिए रिस्क ऑफ रुइन के साथ जोड़ें।`] },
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
    es: {
      quickAnswer: 'La correlación mide cómo se mueven dos activos juntos (−1 a +1). BTC y ETH históricamente muestran ~0,85 de correlación. Diversificar en activos con baja correlación reduce el riesgo total del portafolio.',

      how: [
        `La Calculadora de Correlación Cripto mide cuán estrechamente se mueven juntos los precios de dos criptomonedas. Pega para cada activo una lista de retornos en porcentaje separados por comas (por ejemplo, 12 retornos mensuales de BTC y de ETH) o carga uno de los tres pares de ejemplo, y la herramienta devuelve un coeficiente de Pearson de -1,0 a +1,0. Una puntuación superior a +0,7 indica que el par tiende a subir y bajar juntos.`,
        `Usa datos de correlación para construir un portafolio donde los activos no caigan todos simultáneamente. BTC-ETH típicamente ronda +0,85, ofreciendo mínima diversificación entre sí. Combinar cripto con stablecoins o tokens DeFi puede reducir la volatilidad total del portafolio.`
      ],
      inputs: [
        `Los campos Retornos activo A y Retornos activo B aceptan porcentajes de retorno separados por comas, no tickers, y no se descarga ningún precio. El período lo fijan los datos que pegas: la calculadora empareja las dos listas en orden, usa tantos puntos como tenga la lista más corta (los muestra como Puntos de datos) y necesita al menos dos. Ventanas cortas (7-30 días) capturan cambios recientes; ventanas largas (90-365 días) dan resultados más estables.`,
        `La salida incluye el coeficiente, el R cuadrado, una etiqueta de intensidad (de positiva fuerte a negativa fuerte) y una nota sobre el beneficio de diversificación; no hay gráficos. Divergencias marcadas de la media histórica pueden señalar cambios estructurales del mercado.`
      ],
    },
    pt: {
      quickAnswer: 'A correlação mede como dois ativos se movem juntos (−1 a +1). BTC e ETH historicamente mostram ~0,85 de correlação. Diversificar em ativos com baixa correlação reduz o risco total do portfólio.',

      how: [
        `A Calculadora de Correlação Cripto mede quão próximos os preços de duas criptomoedas se movem juntos. Cole para cada ativo uma lista de retornos em porcentagem separados por vírgula (por exemplo, 12 retornos mensais de BTC e de ETH) ou carregue um dos três pares de exemplo, e a ferramenta retorna um coeficiente de Pearson de -1,0 a +1,0. Acima de +0,7 indica que o par tende a subir e cair juntos.`,
        `Use dados de correlação para construir um portfólio onde os ativos não caiam todos simultaneamente. BTC-ETH tipicamente fica em +0,85, oferecendo mínima diversificação. Combinar cripto com stablecoins pode reduzir a volatilidade geral.`
      ],
      inputs: [
        `Os campos Retornos do ativo A e Retornos do ativo B aceitam porcentagens de retorno separadas por vírgula, não tickers, e nenhum preço é baixado. O período é definido pelos dados que você cola: a calculadora emparelha as duas listas em ordem, usa tantos pontos quanto a lista mais curta tiver (mostrados como Pontos de dados) e precisa de pelo menos dois. Janelas curtas (7-30 dias) capturam mudanças recentes; janelas longas (90-365 dias) fornecem resultados mais estáveis.`,
        `A saída inclui o coeficiente, o R-quadrado, um rótulo de intensidade (de positiva forte a negativa forte) e uma nota sobre o benefício de diversificação; não há gráficos. Divergências acentuadas da média histórica podem sinalizar mudanças estruturais de mercado.`
      ],
    },
    tr: {
      quickAnswer: 'Korelasyon iki varlığın birlikte nasıl hareket ettiğini ölçer (−1 ile +1). BTC ve ETH tarihsel olarak ~0,85 korelasyon gösterir. Düşük korelasyonlu varlıklara çeşitlendirme genel portföy riskini azaltır.',

      how: [
        `Kripto Korelasyon Hesaplayıcısı, iki kripto para fiyatının seçilen zaman diliminde ne kadar birlikte hareket ettiğini ölçer. Her varlık için virgülle ayrılmış yüzde getiri listesini yapıştırın (örneğin BTC ve ETH için 12 aylık getiri) ya da üç örnek çiftten birini yükleyin; araç -1,0 ile +1,0 arasında bir Pearson korelasyon katsayısı döndürür. +0,7 üzeri ikisinin birlikte yükselip düştüğünü gösterir.`,
        `Varlıkların aynı anda çökmediği bir portföy oluşturmak için korelasyon verilerini kullanın. BTC-ETH tipik olarak +0,85 civarında olup birbirinden minimal çeşitlendirme sunar. Kripto'yu stablecoin'lerle eşleştirmek genel portföy oynaklığını düşürebilir.`
      ],
      inputs: [
        `Varlık A getirileri ve Varlık B getirileri alanları ticker değil, virgülle ayrılmış yüzde getirileri kabul eder ve hiçbir fiyat indirilmez. Dönemi yapıştırdığınız veriler belirler: hesaplayıcı iki listeyi sırayla eşleştirir, kısa olan listedeki kadar nokta kullanır (Veri noktaları olarak gösterilir) ve en az iki nokta gerekir. Kısa pencereler (7-30 gün) son değişimleri yakalar; uzun pencereler (90-365 gün) daha kararlı sonuçlar verir.`,
        `Çıktı korelasyon katsayısını, R-kareyi, güçlü pozitiften güçlü negatife uzanan bir güç etiketini ve çeşitlendirme faydası notunu içerir; grafik yoktur. Tarihsel ortalamadan keskin sapmalar yapısal piyasa değişimlerini işaret edebilir.`
      ],
    },
    hi: {
      quickAnswer: 'कोरिलेशन मापता है कि दो एसेट्स एक साथ कैसे चलते हैं (−1 से +1)। BTC और ETH ऐतिहासिक रूप से ~0.85 कोरिलेशन दिखाते हैं। कम कोरिलेशन वाले एसेट्स में विविधीकरण कुल पोर्टफोलियो जोखिम कम करता है।',

      how: [
        `क्रिप्टो कोरिलेशन कैलकुलेटर मापता है कि चुनी गई अवधि में दो क्रिप्टोकरेंसी की कीमतें कितनी करीब से एक साथ चलती हैं। हर एसेट के लिए प्रतिशत रिटर्न की अल्पविराम से अलग सूची पेस्ट करें (जैसे BTC और ETH के 12 मासिक रिटर्न) या तीन सैंपल जोड़ों में से एक लोड करें, और टूल -1.0 से +1.0 तक पियर्सन कोरिलेशन कोएफिशिएंट लौटाता है। +0.7 से ऊपर का स्कोर बताता है कि दोनों साथ ऊपर-नीचे होते हैं।`,
        `ऐसा पोर्टफोलियो बनाने के लिए कोरिलेशन डेटा का उपयोग करें जहां सभी एसेट एक साथ क्रैश न हों। BTC-ETH कोरिलेशन आमतौर पर +0.85 के आसपास रहता है। क्रिप्टो को स्टेबलकॉइन के साथ जोड़ने से कुल पोर्टफोलियो वोलैटिलिटी कम हो सकती है।`
      ],
      inputs: [
        `एसेट A रिटर्न और एसेट B रिटर्न फील्ड टिकर नहीं, बल्कि अल्पविराम से अलग प्रतिशत रिटर्न स्वीकार करते हैं, और कोई प्राइस डाउनलोड नहीं होता। अवधि आपके पेस्ट किए गए डेटा से तय होती है: कैलकुलेटर दोनों सूचियों को क्रम से जोड़ता है, छोटी सूची जितने पॉइंट इस्तेमाल करता है (डेटा बिंदु के रूप में दिखते हैं) और कम से कम दो पॉइंट चाहिए। छोटी विंडो (7-30 दिन) हालिया बदलाव पकड़ती हैं; लंबी विंडो (90-365 दिन) अधिक स्थिर रिजल्ट देती हैं।`,
        `आउटपुट में कोरिलेशन कोएफिशिएंट, R-स्क्वेयर्ड, प्रबल सकारात्मक से प्रबल नकारात्मक तक का स्ट्रेंथ लेबल और डाइवर्सिफिकेशन लाभ पर एक नोट शामिल है; कोई चार्ट नहीं है। ऐतिहासिक औसत से तीव्र विचलन बाजार में संरचनात्मक बदलाव का संकेत हो सकता है।`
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
    es: {
      quickAnswer: 'Modela la rentabilidad del arbitraje con préstamos flash. Los préstamos flash permiten pedir prestado sin colateral en una sola transacción. Una comisión del 0,09% de Aave sobre un préstamo flash de $1M cuesta $900 — el beneficio debe superar esto más el gas.',

      how: [
        `La Calculadora de Préstamo Flash estima la rentabilidad de oportunidades de arbitraje atómico con flash loans entre protocolos DeFi. Ingresa el monto del préstamo, el spread de precio entre dos DEXes y el costo de gas; la herramienta calcula si el beneficio supera la comisión del flash loan (0,05-0,09% en Aave) más los costos de gas.`,
        `Un flash loan toma prestado y devuelve en una sola transacción sin colateral. Por ejemplo, pedir $100.000 USDC para explotar un 0,3% de diferencia en ETH genera $300 bruto menos $90 de comisión (0,09%) menos ~$0,20 de gas en un día normal de diciembre de 2026 = ~$210 neto.`
      ],
      inputs: [
        `El monto del préstamo determina el capital — Aave V3 soporta hasta el tamaño completo del pool. El spread es la diferencia de precio entre las dos plataformas. El costo de gas por salto se introduce directamente en dólares y se multiplica por el número de saltos de tu ruta para obtener el costo total de gas, así que convierte tu estimación de gas a USD antes de escribirla.`,
        `La comisión del protocolo (%) es un campo editable con la tarifa del prestamista (Aave: 0,05%, dYdX: 0%); los escenarios rápidos la rellenan junto con los demás campos, así que compárala con la tarifa actual de tu protocolo. La salida muestra ingresos brutos, costos totales, beneficio neto y spread de equilibrio. También muestra el monto de préstamo de equilibrio con tu spread actual y el ROI sobre gas, ya que el gas es lo único que pierdes si la transacción se revierte.`
      ],
    },
    pt: {
      quickAnswer: 'Modele a lucratividade de arbitragem com flash loans. Flash loans permitem emprestar sem colateral em uma única transação. Uma taxa de 0,09% da Aave em um flash loan de $1M custa $900 — o lucro deve exceder isso mais o gas.',

      how: [
        `A Calculadora de Empréstimo Flash estima a lucratividade de oportunidades de arbitragem atômica com flash loans entre protocolos DeFi. Insira o valor do empréstimo, o spread de preço entre dois DEXes e o custo de gas; a ferramenta calcula se o lucro supera a taxa do flash loan (0,05-0,09% no Aave) mais custos de gas.`,
        `Um flash loan empresta e devolve em uma única transação sem colateral. Por exemplo, pegar $100.000 USDC para explorar 0,3% de diferença em ETH rende $300 bruto menos $90 de taxa (0,09%) menos ~$0,20 de gas num dia normal de dezembro de 2026 = ~$210 líquido.`
      ],
      inputs: [
        `O valor do empréstimo define o capital — Aave V3 suporta até o tamanho total do pool. O spread é a diferença de preço entre as duas plataformas. O custo de gas por salto é digitado diretamente em dólares e multiplicado pelo número de saltos da rota para dar o custo total de gas, então converta sua estimativa de gas para USD antes de inseri-la.`,
        `A taxa do protocolo (%) é um campo editável com a tarifa do credor (Aave: 0,05%, dYdX: 0%); os cenários rápidos a preenchem junto com os demais campos, então confira com a taxa atual do seu protocolo. A saída mostra receita bruta, custos totais, lucro líquido e spread de equilíbrio. Também mostra o valor de empréstimo de equilíbrio no spread atual e o ROI sobre gas, já que o gas é a única coisa que você perde se a transação for revertida.`
      ],
    },
    tr: {
      quickAnswer: 'Flash kredi arbitraj kârlılığını modelleyin. Flash krediler tek bir işlemde teminatsız borçlanmaya izin verir. $1M flash kredide Aave\'nin %0,09 ücreti $900 — kâr bunu artı gas\'ı aşmalıdır.',

      how: [
        `Flash Kredi Hesaplayıcısı, DeFi protokolleri arasında atomik flash kredi arbitraj fırsatlarının kârlılığını tahmin eder. Kredi tutarını, iki DEX arasındaki fiyat farkını ve gas maliyetini girin; araç arbitraj kârının flash kredi ücretini (%0,05-0,09 Aave) ve gas maliyetlerini aşıp aşmadığını hesaplar.`,
        `Flash kredi tek bir işlemde ödünç alıp geri öder, sıfır teminat gerektirir. Örneğin, ETH'de %0,3 fiyat farkı için $100.000 USDC ödünç almak $300 brüt kâr eksi $90 ücret (%0,09) eksi Aralık 2026'da sıradan bir günde ~$0,20 gas = ~$210 net üretir.`
      ],
      inputs: [
        `Kredi tutarı ödünç alınan sermayeyi belirler — Aave V3 havuz büyüklüğüne kadar destekler. Fiyat spread'i iki platform arasındaki farkı temsil eder. Atlama başına gas maliyeti doğrudan dolar olarak girilir ve rotadaki atlama sayısıyla çarpılarak toplam gas maliyeti bulunur; bu yüzden gas tahmininizi girmeden önce dolara çevirin.`,
        `Protokol ücreti (%), borç verenin ücretini (Aave: %0,05, dYdX: %0) girdiğiniz düzenlenebilir bir alandır; hızlı senaryolar onu diğer alanlarla birlikte doldurur, bu yüzden protokolünüzün güncel oranıyla karşılaştırın. Çıktı brüt geliri, toplam maliyetleri, net kârı ve başa baş spread'i gösterir. Ayrıca mevcut farkta başa baş kredi tutarını ve gas üzerinden ROI'yi gösterir; işlem geri alınırsa kaybettiğiniz tek şey gas'tır.`
      ],
    },
    hi: {
      quickAnswer: 'फ्लैश लोन आर्बिट्राज प्रॉफिटेबिलिटी मॉडल करें। फ्लैश लोन एक ही ट्रांजैक्शन में बिना कोलैटरल के उधार लेने की अनुमति देते हैं। $1M फ्लैश लोन पर Aave की 0.09% फीस $900 है — प्रॉफिट इससे प्लस गैस से अधिक होना चाहिए।',

      how: [
        `फ्लैश लोन कैलकुलेटर DeFi प्रोटोकॉल में एटॉमिक फ्लैश लोन आर्बिट्राज अवसरों की प्रॉफिटेबिलिटी एस्टिमेट करता है। लोन अमाउंट, दो DEX के बीच प्राइस स्प्रेड और गैस कॉस्ट दर्ज करें; टूल कैलकुलेट करता है कि आर्बिट्राज प्रॉफिट फ्लैश लोन फीस (Aave पर 0.05-0.09%) प्लस गैस कॉस्ट से अधिक है या नहीं।`,
        `फ्लैश लोन एक ही ट्रांजैक्शन में उधार लेता और चुकाता है, ज़ीरो कोलैटरल चाहिए। उदाहरण: ETH पर 0.3% प्राइस डिफरेंस के लिए $100,000 USDC उधार लेने से $300 ग्रॉस माइनस $90 फीस (0.09%) माइनस दिसंबर 2026 के सामान्य दिन ~$0.20 गैस = ~$210 नेट मिलता है।`
      ],
      inputs: [
        `लोन अमाउंट उधार कैपिटल सेट करता है — Aave V3 पूल साइज तक सपोर्ट करता है। प्राइस स्प्रेड दो प्लेटफॉर्म के बीच का अंतर है। प्रति हॉप गैस लागत सीधे डॉलर में दर्ज की जाती है और रूट में हॉप्स की संख्या से गुणा होकर कुल गैस लागत बनती है, इसलिए गैस का अनुमान पहले USD में बदल लें।`,
        `प्रोटोकॉल शुल्क (%) एक बदलने योग्य फ़ील्ड है जिसमें लेंडर की फीस डालें (Aave: 0.05%, dYdX: 0%); त्वरित परिदृश्य इसे बाकी फ़ील्ड्स के साथ भर देते हैं, इसलिए इसे अपने प्रोटोकॉल की मौजूदा दर से मिला लें। आउटपुट ग्रॉस रेवेन्यू, टोटल कॉस्ट, नेट प्रॉफिट और ब्रेकइवन स्प्रेड दिखाता है। यह मौजूदा स्प्रेड पर ब्रेक-ईवन ऋण राशि और गैस पर ROI भी दिखाता है, क्योंकि ट्रांजैक्शन रिवर्ट होने पर सिर्फ़ गैस का नुकसान होता है।`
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
    es: {
      quickAnswer: 'Estima la puntuación de rareza de un NFT basada en la frecuencia de rasgos. Un rasgo presente en solo el 1% de una colección de 10.000 contribuye una puntuación de rareza de 100 — rasgos más raros se correlacionan con precios mínimos más altos.',

      how: [
        `La Calculadora de Rareza NFT puntúa NFTs individuales basándose en la rareza estadística de sus traits combinados dentro de una colección. Ingresa el tamaño de la colección y, para cada trait del NFT, cuántos items de la colección lo comparten; la herramienta computa una puntuación analizando cuán infrecuente es cada trait respecto al suministro total.`,
        `La puntuación usa el método de frecuencia inversa: contribución = 1 / frecuencia del trait, así que un trait presente en el 1% de la colección suma 100 puntos. La puntuación total es la suma de todas las categorías. Esto penaliza traits comunes más fuertemente que el ranking por porcentaje simple. Úsala antes de pujar para verificar que los traits "raros" son genuinamente infrecuentes.`
      ],
      inputs: [
        `El tamaño de colección es el número total de items de la colección (10.000 por defecto). En Rasgos, añade una fila por cada trait del NFT que revisas, con su nombre y los items con rasgo (cuántos items de la colección lo comparten); Agregar rasgo y el botón de borrar editan la lista, y tres escenarios rápidos (Common, Rare, Legendary) cargan conjuntos de ejemplo. No se descarga nada automáticamente: copia los recuentos desde la página de la colección en el marketplace; las filas con recuento cero o mayor que el tamaño de la colección se ignoran. En colecciones sin revelar no hay recuentos de traits que introducir hasta el reveal.`,
        `La salida muestra la puntuación de rareza total con un nivel de rareza (de Common a Legendary), un ranking estimado como #200 / 10.000, la rareza estadística (el producto de todas las frecuencias) y un desglose de rasgos con la frecuencia y los puntos de cada uno. El ranking se estima por tramos de puntuación, no se consulta en la colección real, así que compáralo tú mismo con el precio floor y las ventas recientes de items similarmente clasificados para evaluar si la prima de rareza está reflejada en el precio.`
      ],
    },
    pt: {
      quickAnswer: 'Estime a pontuação de raridade de um NFT com base na frequência de atributos. Um atributo encontrado em apenas 1% de uma coleção de 10.000 itens contribui com pontuação de raridade de 100 — atributos mais raros se correlacionam com preços mínimos mais altos.',

      how: [
        `A Calculadora de Raridade NFT pontua NFTs individuais com base na raridade estatística dos seus traits combinados dentro de uma coleção. Insira o tamanho da coleção e, para cada trait do NFT, quantos itens da coleção o compartilham; a ferramenta computa uma pontuação analisando quão incomum é cada trait em relação ao supply total.`,
        `A pontuação usa o método de frequência inversa: contribuição = 1 / frequência do trait, então um trait presente em 1% da coleção soma 100 pontos. A pontuação total é a soma de todas as categorias. Isso penaliza traits comuns mais fortemente. Use antes de dar lances para verificar que traits "raros" são genuinamente incomuns na coleção.`
      ],
      inputs: [
        `O tamanho da coleção é o número total de itens da coleção (10.000 por padrão). Em Atributos, adicione uma linha por trait do NFT que você está avaliando, com o nome e os itens com atributo (quantos itens da coleção o compartilham); Adicionar atributo e o botão de remover editam a lista, e três cenários rápidos (Comum, Raro, Lendário) carregam conjuntos de exemplo. Nada é buscado automaticamente: copie as contagens da página da coleção no marketplace; linhas com contagem zero ou maior que o tamanho da coleção são ignoradas. Em coleções não reveladas não há contagens de traits para inserir até o reveal.`,
        `A saída mostra a pontuação de raridade total com um nível de raridade (de Common a Legendary), um ranking estimado como #200 / 10.000, a raridade estatística (o produto de todas as frequências) e o detalhamento dos atributos com a frequência e os pontos de cada um. O ranking é estimado por faixas de pontuação, não consultado na coleção real, então compare-o você mesmo com o preço floor e as vendas recentes de itens similarmente classificados para avaliar se o prêmio de raridade está precificado.`
      ],
    },
    tr: {
      quickAnswer: 'Özellik sıklığına göre NFT nadirlik puanını tahmin edin. 10.000 öğelik bir koleksiyonda yalnızca %1\'de bulunan bir özellik 100 nadirlik puanı katar — daha nadir özellikler daha yüksek taban fiyatlarla ilişkilidir.',

      how: [
        `NFT Nadirlik Hesaplayıcısı, bir koleksiyondaki birleşik özelliklerinin istatistiksel nadirliğine göre bireysel NFT'leri puanlar. Koleksiyon boyutunu ve NFT'nin her özelliği için koleksiyonda o özelliğe sahip öğe sayısını girin; araç her özelliğin toplam arza göre ne kadar nadir olduğunu analiz ederek bir nadirlik puanı hesaplar.`,
        `Puanlama ters frekans yöntemini kullanır: her özelliğin katkısı = 1 / özellik frekansı, yani koleksiyonun %1'inde bulunan bir özellik 100 puan ekler. Toplam puan tüm kategorilerin toplamıdır. Teklif vermeden önce listelenen "nadir" özelliklerin gerçekten nadir olduğunu doğrulamak için kullanın.`
      ],
      inputs: [
        `Koleksiyon boyutu, koleksiyondaki toplam öğe sayısıdır (varsayılan 10.000). Özellikler bölümüne incelediğiniz NFT'nin her özelliği için bir satır ekleyin: özellik adı ve özelliğe sahip öğeler, yani koleksiyonda o özelliği taşıyan öğe sayısı; Özellik ekle ve silme düğmesi listeyi düzenler, üç hızlı senaryo (Yaygın, Nadir, Efsanevi) ise örnek özellik setleri yükler. Hiçbir veri otomatik çekilmez, bu yüzden sayıları koleksiyonun marketplace sayfasından kopyalayın; sayısı sıfır olan veya koleksiyon boyutunu aşan satırlar yok sayılır. Ortaya çıkarılmamış koleksiyonlarda reveal'e kadar girilecek özellik sayısı yoktur.`,
        `Çıktı: nadirlik seviyesiyle (Common'dan Legendary'ye) birlikte toplam nadirlik puanı, #200 / 10.000 gibi tahmini sıralama, istatistiksel nadirlik (tüm özellik frekanslarının çarpımı) ve her özelliğin frekansını ve puanını gösteren özellik dökümü. Sıralama gerçek koleksiyonda aranmaz, puan aralıklarından tahmin edilir; bu yüzden onu taban fiyatı ve benzer sıralamadaki öğelerin son satışlarıyla kendiniz karşılaştırarak nadirlik priminin fiyatlanıp fiyatlanmadığını değerlendirin.`
      ],
    },
    hi: {
      quickAnswer: 'ट्रेट फ्रीक्वेंसी के आधार पर NFT रेयरिटी स्कोर का अनुमान लगाएं। 10,000-आइटम कलेक्शन में केवल 1% में पाया जाने वाला ट्रेट 100 रेयरिटी स्कोर देता है — दुर्लभ ट्रेट्स उच्च फ्लोर प्राइस से संबंधित होते हैं।',

      how: [
        `NFT रेरिटी कैलकुलेटर किसी कलेक्शन में कंबाइंड ट्रेट्स की स्टैटिस्टिकल रेरिटी के आधार पर इंडिविजुअल NFT को स्कोर करता है। कलेक्शन का आकार और NFT के हर ट्रेट के लिए यह दर्ज करें कि कलेक्शन के कितने आइटम में वह ट्रेट है; टूल हर ट्रेट की अनकॉमनेस एनालाइज करके रेरिटी स्कोर कंप्यूट करता है।`,
        `स्कोरिंग इनवर्स-फ्रीक्वेंसी मेथड का उपयोग करती है: हर ट्रेट का कंट्रीब्यूशन = 1 / ट्रेट फ्रीक्वेंसी, यानी कलेक्शन के 1% आइटम में मिलने वाला ट्रेट 100 पॉइंट जोड़ता है। बिड लगाने से पहले वेरिफाई करने के लिए इस्तेमाल करें कि लिस्टेड "रेयर" ट्रेट्स वास्तव में अनकॉमन हैं।`
      ],
      inputs: [
        `संग्रह आकार कलेक्शन में आइटम की कुल संख्या है (डिफ़ॉल्ट 10,000)। विशेषताएं सेक्शन में जांचे जा रहे NFT के हर ट्रेट के लिए एक पंक्ति जोड़ें: विशेषता का नाम और विशेषता वाले आइटम, यानी कलेक्शन के कितने आइटम में वह ट्रेट है; विशेषता जोड़ें और हटाने वाला बटन सूची बदलते हैं, और तीन त्वरित परिदृश्य उदाहरण ट्रेट सेट भर देते हैं। कुछ भी अपने-आप फेच नहीं होता, इसलिए ट्रेट काउंट कलेक्शन के मार्केटप्लेस पेज से कॉपी करें; जिस पंक्ति का काउंट शून्य हो या कलेक्शन के आकार से ज़्यादा हो, उसे छोड़ दिया जाता है। अनरिवील्ड कलेक्शन में रिवील से पहले दर्ज करने के लिए ट्रेट काउंट होते ही नहीं।`,
        `आउटपुट दिखाता है: दुर्लभता स्तर (Common से Legendary तक) के साथ टोटल रेरिटी स्कोर, #200 / 10,000 जैसा अनुमानित रैंक, सांख्यिकीय दुर्लभता (सभी ट्रेट फ्रीक्वेंसी का गुणनफल) और हर ट्रेट की फ्रीक्वेंसी व पॉइंट के साथ विशेषता विश्लेषण। रैंक असली कलेक्शन में खोजा नहीं जाता, स्कोर बैंड से अनुमानित होता है, इसलिए रेरिटी प्रीमियम का आकलन करने के लिए इसे फ्लोर प्राइस और समान रैंक वाले आइटम की हालिया सेल्स से खुद मिलाएं।`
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
    es: {
      quickAnswer: 'Introduce el precio del mismo activo en dos exchanges para calcular el spread de arbitraje, el beneficio neto después de comisiones y el ROI. Una diferencia de precio del 0,5% sobre una posición de $10.000 (~$50 brutos) deja unos $29 tras comisiones taker del 0,1% en ambas patas y un retiro de Bitcoin de ~$1 (diciembre de 2026). Con comisiones taker de entrada del 0,8–0,9%, la misma operación pierde unos $120, por lo que el spread debe superar tu punto de equilibrio.',
      how: [
        `La Calculadora de Arbitraje identifica oportunidades de beneficio por discrepancias de precio de la misma criptomoneda en diferentes exchanges. Introduce el precio de compra en un exchange y el precio de venta en otro, junto con las comisiones de trading y costos de transferencia, para ver el beneficio neto y el porcentaje de retorno.`,
        `Las ventanas de arbitraje real duran de segundos a minutos. Usa esta calculadora para determinar tu spread mínimo rentable — la diferencia de precio necesaria para cubrir todas las comisiones. Considera los tiempos de transferencia: una confirmación de 30 minutos de BTC implica que la brecha debe ser suficiente para sobrevivir la volatilidad durante la transferencia.`
      ],
      inputs: [
        `Los dos precios requeridos son el precio de compra (exchange más bajo) y el precio de venta (exchange más alto). Los campos de comisión aceptan porcentajes separados para cada exchange más una comisión fija de retiro en USD. El tamaño de posición determina el importe a mover.`,
        `El monto de operación ($) también se puede fijar con los botones de $1.000, $2.500, $5.000 y $10.000, y tres escenarios rápidos (BTC Binance→Coinbase, ETH OKX→Kraken, SOL Bybit→KuCoin) rellenan todos los campos a la vez. La calculadora muestra beneficio neto, porcentaje de ROI, spread de equilibrio, el spread bruto y cada comisión por separado (Exchange A, Exchange B, retiro y total); no modela el tiempo de transferencia ni el deslizamiento, así que deja margen por encima del spread de equilibrio.`
      ],
    },
    pt: {
      quickAnswer: 'Insira o preço do mesmo ativo em duas exchanges para calcular o spread de arbitragem, o lucro líquido após taxas e o ROI. Uma diferença de preço de 0,5% sobre uma posição de $10.000 (~$50 brutos) deixa cerca de $29 após taxas taker de 0,1% nas duas pontas e um saque de Bitcoin de ~$1 (dezembro de 2026). Com taxas taker de entrada de 0,8–0,9%, a mesma operação perde cerca de $120, por isso o spread precisa superar o seu ponto de equilíbrio.',
      how: [
        `A Calculadora de Arbitragem identifica oportunidades de lucro a partir de discrepâncias de preço da mesma criptomoeda em exchanges diferentes. Insira o preço de compra em uma exchange e o preço de venda em outra, junto com taxas de negociação e custos de transferência, para ver o lucro líquido e retorno percentual.`,
        `Janelas reais de arbitragem duram de segundos a minutos. Use esta calculadora para determinar o spread mínimo lucrativo — a diferença de preço necessária para cobrir todas as taxas. Considere o tempo de transferência: uma confirmação de 30 minutos de BTC exige que a diferença seja ampla o suficiente para sobreviver à volatilidade durante a transferência.`
      ],
      inputs: [
        `Os dois preços obrigatórios são o preço de compra (exchange mais barata) e o preço de venda (exchange mais cara). Os campos de taxa aceitam porcentagens separadas para cada exchange mais uma taxa fixa de saque em USD. O tamanho da posição determina o valor a ser movimentado.`,
        `O valor da operação ($) também pode ser definido pelos botões de $1.000, $2.500, $5.000 e $10.000, e três cenários rápidos (BTC Binance→Coinbase, ETH OKX→Kraken, SOL Bybit→KuCoin) preenchem todos os campos de uma vez. A calculadora mostra lucro líquido, percentual de ROI, spread de equilíbrio, o spread bruto e cada taxa separadamente (Exchange A, Exchange B, saque e total); tempo de transferência e slippage não são modelados, então deixe uma margem acima do spread de equilíbrio.`
      ],
    },
    tr: {
      quickAnswer: 'Aynı varlığın iki borsadaki fiyatını girerek arbitraj spreadini, ücretler sonrası net kârı ve ROI\'yi hesaplayın. $10.000 pozisyonda %0,5 fiyat farkı (~$50 brüt), iki bacakta %0,1 taker ücreti ve ~$1\'lık Bitcoin çekiminden sonra (Aralık 2026) yaklaşık $29 bırakır. %0,8–0,9\'luk giriş seviyesi taker ücretleriyle aynı işlem yaklaşık $120 zarar eder; bu yüzden spread önce başabaş noktanızı aşmalıdır.',
      how: [
        `Arbitraj Hesaplayıcısı, aynı kripto paranın farklı borsalardaki fiyat farklılıklarından kâr fırsatlarını belirler. Bir borsadaki alış fiyatını ve diğerindeki satış fiyatını, işlem ücretleri ve transfer maliyetleriyle birlikte girerek net kârı ve getiri yüzdesini görün.`,
        `Gerçek arbitraj pencereleri genellikle saniyelerden dakikalara kadar sürer. Minimum kârlı spreadinizi — tüm ücretleri karşılayıp yine de para kazanmak için gereken fiyat farkını — belirlemek için kullanın. Transfer sürelerini göz önünde bulundurun: 30 dakikalık BTC onay süresi, fiyat farkının transfer sırasındaki oynaklığa dayanacak kadar geniş olması gerektiği anlamına gelir.`
      ],
      inputs: [
        `İki gerekli fiyat, alış fiyatı (düşük borsadaki) ve satış fiyatı (yüksek borsadaki). Ücret alanları her borsa için ayrı yüzdeler ve USD cinsinden sabit çekim ücreti kabul eder. Pozisyon büyüklüğü taşınacak dolar tutarını belirler.`,
        `İşlem tutarı ($) $1.000, $2.500, $5.000 ve $10.000 düğmeleriyle de seçilebilir; üç hızlı senaryo (BTC Binance→Coinbase, ETH OKX→Kraken, SOL Bybit→KuCoin) ise tüm alanları tek seferde doldurur. Hesaplayıcı net kâr, ROI yüzdesi, başabaş spreadi, brüt spread ve her ücreti ayrı ayrı (Borsa A, Borsa B, çekim ve toplam) gösterir; transfer süresi ve kayma modellenmez, bu yüzden başabaş spreadinin üzerinde pay bırakın.`
      ],
    },
    hi: {
      quickAnswer: 'दो एक्सचेंज पर एक ही एसेट का प्राइस दर्ज करके आर्बिट्राज स्प्रेड, फीस के बाद नेट प्रॉफिट और ROI कैलकुलेट करें। $10,000 पोजीशन पर 0.5% प्राइस गैप (~$50 ग्रॉस) दोनों लेग पर 0.1% taker फीस और ~$1 के Bitcoin विड्रॉल (दिसंबर 2026) के बाद लगभग $29 नेट देता है। 0.8–0.9% की entry-level taker फीस पर यही सौदा लगभग $120 के घाटे में जाता है — इसलिए स्प्रेड को पहले आपका ब्रेक-ईवन पार करना चाहिए।',
      how: [
        `आर्बिट्राज कैलकुलेटर विभिन्न एक्सचेंज पर एक ही क्रिप्टोकरेंसी की प्राइस भिन्नता से प्रॉफिट के अवसर पहचानता है। एक एक्सचेंज पर बाय प्राइस और दूसरे पर सेल प्राइस, ट्रेडिंग फीस और ट्रांसफर कॉस्ट के साथ दर्ज करें।`,
        `असली आर्बिट्राज विंडो सेकंड से मिनट तक चलती हैं। इस कैलकुलेटर का उपयोग अपना मिनिमम प्रॉफिटेबल स्प्रेड निर्धारित करने के लिए करें। ट्रांसफर टाइम का ध्यान रखें: 30 मिनट BTC कन्फर्मेशन में प्राइस गैप ट्रांसफर के दौरान वोलैटिलिटी सहने के लिए पर्याप्त होना चाहिए।`
      ],
      inputs: [
        `दो ज़रूरी प्राइस हैं बाय प्राइस (सस्ता एक्सचेंज) और सेल प्राइस (महंगा एक्सचेंज)। फीस फील्ड हर एक्सचेंज के लिए अलग परसेंटेज और USD में विड्रॉल फीस स्वीकार करता है। पोजीशन साइज़ मूव करने की रकम तय करता है।`,
        `ट्रेड राशि ($) को $1,000, $2,500, $5,000 और $10,000 बटन से भी चुना जा सकता है, और तीन त्वरित परिदृश्य (BTC Binance→Coinbase, ETH OKX→Kraken, SOL Bybit→KuCoin) सभी फ़ील्ड एक साथ भर देते हैं। कैलकुलेटर नेट प्रॉफिट, ROI परसेंटेज, ब्रेक-ईवन स्प्रेड, सकल स्प्रेड और हर फीस अलग से (एक्सचेंज A, एक्सचेंज B, निकासी और कुल) दिखाता है; ट्रांसफर टाइम और स्लिपेज मॉडल नहीं होते, इसलिए ब्रेक-ईवन स्प्रेड से ऊपर कुछ गुंजाइश रखें।`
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
    es: {
      quickAnswer: 'El modelo Stock-to-Flow divide la oferta existente (stock) entre la producción anual (flujo) para cuantificar la escasez. La ratio S2F de Bitcoin tras el halving de 2024 es ~120, comparable al oro (~62), proyectando mayor valor a medida que cae la emisión.',
      how: [
        `La Calculadora Stock-to-Flow aplica el modelo de escasez de PlanB a Bitcoin. Introduce la oferta circulante y la emisión anual (flujo) — la calculadora calcula la ratio S2F, deriva un precio de modelo a partir de un ajuste de ley de potencias y muestra el porcentaje en que el precio de mercado en vivo se sitúa por encima o por debajo de esa línea del modelo. También proyecta el efecto del próximo halving reduciendo el flujo a la mitad y recalculando.`,
        `S2F cuantifica cuántos años de producción actual se necesitarían para duplicar la oferta existente. Ratios más altas significan mayor escasez. Tras cada halving de Bitcoin, el flujo se reduce a la mitad mientras el stock sigue creciendo, duplicando mecánicamente la ratio. El modelo ha seguido históricamente la trayectoria macro del precio de BTC.`
      ],
      inputs: [
        `La oferta circulante es el número total de tokens existentes — para Bitcoin son aproximadamente 20,1 millones a noviembre de 2026. La producción anual (flujo) es la cantidad de nuevas monedas minadas por año: a 3,125 BTC por bloque y ~144 bloques/día, el flujo es ~164.250 BTC/año tras el halving.`,
        `La calculadora autocompleta los parámetros de Bitcoin pero permite ajustes personalizados para modelar otros activos escasos (Litecoin, oro). La salida incluye la ratio S2F bruta, el precio del modelo derivado de la regresión, el precio de mercado actual y el porcentaje de desviación.`
      ],
    },
    pt: {
      quickAnswer: 'O modelo Stock-to-Flow divide a oferta existente (estoque) pela produção anual (fluxo) para quantificar a escassez. A proporção S2F do Bitcoin após o halving de 2024 é ~120, comparável ao ouro (~62), projetando maior valor conforme a emissão diminui.',
      how: [
        `A Calculadora Stock-to-Flow aplica o modelo de escassez do PlanB ao Bitcoin. Insira a oferta circulante e a emissão anual (fluxo) — a calculadora calcula a proporção S2F, deriva um preço de modelo a partir de um ajuste de lei de potência e mostra a porcentagem pela qual o preço de mercado ao vivo fica acima ou abaixo dessa linha do modelo. Também projeta o efeito do próximo halving reduzindo o fluxo pela metade e recalculando.`,
        `O S2F quantifica quantos anos de produção atual seriam necessários para dobrar a oferta existente. Proporções maiores indicam maior escassez. Após cada halving do Bitcoin, o fluxo cai pela metade enquanto o estoque continua crescendo, dobrando a proporção mecanicamente.`
      ],
      inputs: [
        `A oferta circulante é o número total de tokens existentes — para Bitcoin são aproximadamente 20,1 milhões em novembro de 2026. A produção anual (fluxo) é a quantidade de novas moedas mineradas por ano: 3,125 BTC por bloco e ~144 blocos/dia resulta em ~164.250 BTC/ano pós-halving.`,
        `A calculadora preenche automaticamente os parâmetros do Bitcoin, mas permite ajustes para modelar outros ativos escassos (Litecoin, ouro). A saída inclui a proporção S2F bruta, o preço do modelo derivado da regressão, o preço atual e a porcentagem de desvio.`
      ],
    },
    tr: {
      quickAnswer: 'Stock-to-Flow modeli mevcut arzı (stok) yıllık üretime (akış) bölerek kıtlığı ölçer. Bitcoin\'in 2024 halving sonrası S2F oranı ~120 olup altınla (~62) karşılaştırılabilir düzeydedir ve yeni ihraç azaldıkça daha yüksek değer öngörür.',
      how: [
        `Stock-to-Flow Hesaplayıcısı, PlanB'nin kıtlık modelini Bitcoin'e uygular. Dolaşımdaki arzı ve yıllık ihracı (akış) girin — hesaplayıcı S2F oranını hesaplar, bir güç yasası uyumundan model fiyatı türetir ve canlı piyasa fiyatının bu model çizgisinin ne kadar üstünde veya altında olduğunu yüzde olarak gösterir. Ayrıca akışı yarıya indirip yeniden hesaplayarak bir sonraki halving'in etkisini öngörür.`,
        `S2F, mevcut arzı ikiye katlamak için kaç yıllık üretim gerektiğini ölçer. Daha yüksek oranlar daha büyük kıtlık anlamına gelir. Her Bitcoin halving'inden sonra akış yarıya inerken stok büyümeye devam eder ve oran mekanik olarak ikiye katlanır.`
      ],
      inputs: [
        `Dolaşımdaki arz, mevcut toplam token sayısıdır — Bitcoin için Kasım 2026 itibarıyla yaklaşık 20,1 milyon. Yıllık üretim (akış), yılda yeni çıkarılan coin sayısıdır: blok başına 3,125 BTC ve günde ~144 blokla halving sonrası akış ~164.250 BTC/yıl.`,
        `Hesaplayıcı Bitcoin parametrelerini otomatik doldurur ancak diğer kıt varlıkları modellemek için özel ayarlara izin verir. Çıktı ham S2F oranı, regresyon formülünden türetilen model fiyatı, mevcut piyasa fiyatı ve sapma yüzdesini içerir.`
      ],
    },
    hi: {
      quickAnswer: 'Stock-to-Flow मॉडल मौजूदा सप्लाई (स्टॉक) को वार्षिक उत्पादन (फ्लो) से विभाजित करके स्कार्सिटी मापता है। 2024 हॉल्विंग के बाद Bitcoin का S2F रेशियो ~120 है, जो गोल्ड (~62) से तुलनीय है और घटती इश्यूअंस के साथ उच्च वैल्यू प्रोजेक्ट करता है।',
      how: [
        `Stock-to-Flow कैलकुलेटर PlanB के स्कार्सिटी मॉडल को Bitcoin पर लागू करता है। सर्कुलेटिंग सप्लाई और एनुअल इश्यूअंस (फ्लो) दर्ज करें — कैलकुलेटर S2F रेशियो कैलकुलेट करता है, पावर-लॉ फिट से एक मॉडल प्राइस निकालता है और दिखाता है कि लाइव मार्केट प्राइस उस मॉडल लाइन से कितने प्रतिशत ऊपर या नीचे है। यह फ्लो को आधा करके और दोबारा कैलकुलेट करके अगले हॉल्विंग का प्रभाव भी प्रोजेक्ट करता है।`,
        `S2F मापता है कि मौजूदा सप्लाई को दोगुना करने में वर्तमान उत्पादन के कितने साल लगेंगे। ऊंची रेशियो का मतलब अधिक स्कार्सिटी है। हर Bitcoin हॉल्विंग के बाद फ्लो आधा हो जाता है जबकि स्टॉक बढ़ता रहता है, मैकेनिकली रेशियो दोगुनी हो जाती है।`
      ],
      inputs: [
        `सर्कुलेटिंग सप्लाई वर्तमान में मौजूद कुल टोकन संख्या है — Bitcoin के लिए नवंबर 2026 तक लगभग 20.1 मिलियन। एनुअल प्रोडक्शन (फ्लो) प्रति वर्ष माइन की गई नई कॉइन्स है: 3.125 BTC प्रति ब्लॉक और ~144 ब्लॉक/दिन पर हॉल्विंग बाद ~164,250 BTC/वर्ष।`,
        `कैलकुलेटर Bitcoin के पैरामीटर ऑटो-फिल करता है लेकिन अन्य स्कार्स एसेट (Litecoin, गोल्ड) मॉडलिंग के लिए कस्टम ओवरराइड की अनुमति देता है। आउटपुट में रॉ S2F रेशियो, रिग्रेशन फॉर्मूला से डिराइव्ड मॉडल प्राइस, करंट मार्केट प्राइस और डेविएशन परसेंटेज शामिल है।`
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
    es: {
      quickAnswer: 'Introduce la opción que realmente compras o vendes — precio spot, strike, la prima pagada, número de contratos y días hasta el vencimiento — para ver el punto de equilibrio, la pérdida máxima y el P&L al vencimiento en distintos precios. Una call de BTC a $50.000 comprada por $2.000 equilibra en $52.000; por debajo del strike expira sin valor y pierdes la prima.',
      how: [
        `La Calculadora de Opciones muestra lo que realmente paga una call o una put cripto. Introduces la operación que estás mirando — precio spot, strike, la prima cotizada o pagada, número de contratos y días hasta el vencimiento — y devuelve el punto de equilibrio, la pérdida máxima y el P&L al vencimiento en un rango de precios. No valora la opción por ti: la prima es un dato de entrada, tomado del libro de órdenes.`,
        `Úsala antes de abrir posición en Deribit u OKX: cuánto debe moverse el subyacente para salir en tablas, cuánto cuesta el peor caso y cómo cambia el pago con otro strike o un vencimiento más largo. Como la prima es tu dato de entrada, puedes comparar dos cotizaciones reales y ver cuál necesita el movimiento más pequeño.`
      ],
      inputs: [
        `El precio spot es el precio de mercado actual del activo subyacente (BTC a $50.000). El precio de ejercicio es el nivel al que se puede ejercer la opción. Los días hasta el vencimiento aceptan valores de 1 a 365+. La volatilidad implícita se introduce como porcentaje — la IV de 30 días de BTC varía típicamente entre 40% y 90%.`,
        `La volatilidad implícita y los días hasta el vencimiento se anotan junto a la operación como contexto: no modifican los resultados, porque la prima la introduces tú. La salida muestra el precio de equilibrio, la pérdida máxima (la prima pagada), la ganancia máxima (ilimitada en una call), el valor intrínseco y el valor temporal por contrato, el P&L al vencimiento al precio spot indicado para todos tus contratos y una tabla de pagos para movimientos del spot de -50% a +50%.`
      ],
    },
    pt: {
      quickAnswer: 'Insira a opção que realmente comprou ou vendeu — preço spot, strike, o prémio pago, número de contratos e dias até ao vencimento — para ver o ponto de equilíbrio, a perda máxima e o P&L no vencimento em vários preços. Uma call de BTC a $50.000 comprada por $2.000 equilibra em $52.000; abaixo do strike expira sem valor e perde o prémio.',
      how: [
        `A Calculadora de Opções mostra o que uma call ou put cripto realmente paga. Insere a operação que está a avaliar — preço spot, strike, o prémio cotado ou pago, número de contratos e dias até ao vencimento — e devolve o ponto de equilíbrio, a perda máxima e o P&L no vencimento numa gama de preços. Não precifica a opção por si: o prémio é um dado de entrada, retirado do livro de ordens.`,
        `Use-a antes de abrir posição na Deribit ou OKX: veja quanto o ativo subjacente precisa se mover para a operação empatar, quanto custa o pior cenário e como o pagamento muda com outro strike ou outro prêmio. Como o prêmio é você quem informa, dá para comparar duas cotações reais lado a lado e ver qual precisa do menor movimento para compensar. A calculadora avalia uma única opção comprada por vez; spreads com várias pernas não são combinados.`
      ],
      inputs: [
        `O preço spot é o preço atual de mercado do ativo subjacente (BTC a $50.000). O preço de exercício é o nível em que a opção pode ser exercida. Dias até o vencimento aceita valores de 1 a 365+. A volatilidade implícita deve ser inserida como porcentagem — a IV de 30 dias do BTC varia tipicamente entre 40% e 90%.`,
        `A volatilidade implícita e os dias até o vencimento ficam registrados junto à operação como contexto: não alteram os resultados, porque o prêmio é você quem informa. A saída mostra o preço de equilíbrio, a perda máxima (o prêmio pago), o lucro máximo (ilimitado numa call), o valor intrínseco e o valor temporal por contrato, o P&L no vencimento ao preço spot informado para todos os contratos e uma tabela de payoff para movimentos do spot de -50% a +50%.`
      ],
    },
    tr: {
      quickAnswer: 'Gerçekten aldığınız veya sattığınız opsiyonu girin — spot fiyat, kullanım fiyatı, ödediğiniz prim, kontrat sayısı ve vadeye kalan gün — başabaş noktasını, azami zararı ve farklı fiyatlarda vade sonu kâr/zararını görün. 2.000 dolara alınan 50.000 dolar kullanım fiyatlı BTC call opsiyonu 52.000 dolarda başabaşa gelir; kullanım fiyatının altında değersiz sona erer ve primi kaybedersiniz.',
      how: [
        `Opsiyon Hesaplayıcısı, bir kripto call ya da put opsiyonunun gerçekte ne kazandırdığını gösterir. Değerlendirdiğiniz işlemi girersiniz — spot fiyat, kullanım fiyatı, borsadan aldığınız prim, kontrat sayısı ve vadeye kalan gün — ve başabaş noktasını, azami zararı ve farklı dayanak fiyatlarında vade sonu kâr/zararını alırsınız. Opsiyonu sizin için fiyatlamaz: prim, borsa kotasyonundan aldığınız bir giriştir.`,
        `Deribit veya OKX'te pozisyon açmadan önce kullanın: işlemin başabaşa gelmesi için dayanak varlığın ne kadar hareket etmesi gerektiğini, en kötü senaryonun size neye mal olacağını ve farklı bir kullanım fiyatı ya da primle getirinin nasıl değiştiğini görün. Prim sizin girdiğiniz bir değer olduğundan iki canlı kotasyonu yan yana karşılaştırıp hangisinin daha küçük bir hareketle kâra geçtiğini görebilirsiniz. Hesaplayıcı tek seferde yalnızca bir alınmış opsiyonu değerlendirir; çok bacaklı spreadleri birleştirmez.`
      ],
      inputs: [
        `Spot fiyat, dayanak varlığın mevcut piyasa fiyatıdır (ör. BTC $50.000). Kullanım fiyatı, opsiyonun uygulanabileceği seviyedir. Vadeye kalan gün 1 ile 365+ arasında değer kabul eder. Zımni oynaklık yüzde olarak girilir — BTC'nin 30 günlük IV'si genellikle %40 ile %90 arasındadır.`,
        `Zımni oynaklık ve vadeye kalan gün işlemin yanında bağlam olarak kaydedilir; prim sizin girdiğiniz bir değer olduğundan sonuçları değiştirmez. Çıktı: başabaş fiyatı, azami zarar (ödenen prim), azami kâr (call için sınırsız), kontrat başına içsel değer ve zaman değeri, girdiğiniz spot fiyatta tüm kontratlar için vade sonu kâr/zararı ve spot fiyatın %50 düşüşünden %50 yükselişine kadar hareketler için getiri tablosu.`
      ],
    },
    hi: {
      quickAnswer: 'वह ऑप्शन दर्ज करें जो आप वास्तव में खरीद या बेच रहे हैं — स्पॉट प्राइस, स्ट्राइक, चुकाया गया प्रीमियम, कॉन्ट्रैक्ट की संख्या और एक्सपायरी तक दिन — और ब्रेक-ईवन, अधिकतम नुकसान तथा अलग-अलग कीमतों पर एक्सपायरी का P&L देखें। $2,000 में खरीदा गया $50,000 स्ट्राइक वाला BTC कॉल $52,000 पर ब्रेक-ईवन होता है; स्ट्राइक से नीचे वह बेकार समाप्त होता है और प्रीमियम चला जाता है।',
      how: [
        `ऑप्शन कैलकुलेटर दिखाता है कि कोई क्रिप्टो कॉल या पुट वास्तव में क्या देता है। आप जिस ट्रेड पर विचार कर रहे हैं उसे दर्ज करें — स्पॉट प्राइस, स्ट्राइक, एक्सचेंज से लिया गया प्रीमियम, कॉन्ट्रैक्ट की संख्या और एक्सपायरी तक दिन — और ब्रेक-ईवन, अधिकतम नुकसान तथा अलग-अलग कीमतों पर एक्सपायरी का लाभ/हानि पाएं। यह ऑप्शन की कीमत खुद नहीं निकालता: प्रीमियम आपका इनपुट है, जो एक्सचेंज की क्वोट से लिया जाता है।`,
        `Deribit या OKX पर पोजीशन लेने से पहले इसका उपयोग करें: देखें कि ट्रेड ब्रेक-ईवन होने के लिए अंडरलाइंग को कितना हिलना होगा, सबसे बुरी स्थिति में कितना खर्च होगा और दूसरा स्ट्राइक या प्रीमियम लेने पर पेऑफ कैसे बदलता है। प्रीमियम आपका इनपुट है, इसलिए आप दो लाइव क्वोट की तुलना करके देख सकते हैं कि किसे मुनाफ़े में आने के लिए कम मूव चाहिए। कैलकुलेटर एक बार में एक ही खरीदा गया ऑप्शन देखता है; कई लेग वाले स्प्रेड को जोड़कर नहीं दिखाता।`
      ],
      inputs: [
        `स्पॉट प्राइस अंडरलाइंग एसेट का करंट मार्केट प्राइस है (जैसे BTC $50,000)। स्ट्राइक प्राइस वह लेवल है जिस पर ऑप्शन एक्सरसाइज किया जा सकता है। एक्सपायरी तक दिन 1 से 365+ कोई भी वैल्यू स्वीकार करता है। इम्प्लाइड वोलैटिलिटी परसेंटेज में दर्ज करें — BTC की 30-दिन IV 40% से 90% के बीच होती है।`,
        `इम्प्लाइड वोलैटिलिटी और एक्सपायरी तक दिन ट्रेड के साथ संदर्भ के लिए दर्ज होते हैं; प्रीमियम आपका इनपुट है, इसलिए ये नतीजे नहीं बदलते। आउटपुट दिखाता है: ब्रेक-ईवन प्राइस, अधिकतम नुकसान (चुकाया गया प्रीमियम), अधिकतम लाभ (कॉल में असीमित), प्रति कॉन्ट्रैक्ट इंट्रिंसिक और टाइम वैल्यू, आपके दर्ज किए स्पॉट प्राइस पर सभी कॉन्ट्रैक्ट का एक्सपायरी P&L, और स्पॉट में -50% से +50% तक के बदलाव के लिए पेऑफ टेबल।`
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
    es: {
      quickAnswer: 'Estima el ahorro fiscal vendiendo cripto en pérdida para compensar ganancias. Con $15.000 en ganancias y $8.000 en pérdidas cosechadas, reduces la renta gravable en $8.000 — ahorrando $1.760–$2.960 según tu tramo impositivo.',
      how: [
        `La Calculadora de Cosecha de Pérdidas Fiscales cuantifica cuánto puedes ahorrar en impuestos vendiendo posiciones cripto en pérdida para compensar ganancias realizadas. Introduce hasta cinco posiciones (moneda, precio de compra, precio actual y cantidad), tu estado de declaración y tu tramo impositivo — la herramienta calcula la ganancia o pérdida no realizada de cada posición, las pérdidas cosechables totales y el ahorro fiscal estimado.`,
        `En EE.UU., puedes deducir pérdidas cripto contra ganancias de capital dólar por dólar, más hasta $3.000 contra ingresos ordinarios anualmente. La calculadora lo aplica con un único tramo impositivo que eliges: las pérdidas compensan primero las ganancias no realizadas de tus otras posiciones y después se suman hasta $3.000 más, todo al mismo tipo, sin separar ganancias a corto plazo (gravadas hasta el 37%) y a largo plazo (15–20%). A diferencia de las acciones, las cripto no están sujetas a la regla de "wash-sale" en la mayoría de jurisdicciones.`
      ],
      inputs: [
        `Cada posición lleva moneda, precio de compra, precio actual y cantidad, y la herramienta los convierte en base de costo, valor actual y ganancia o pérdida no realizada; con Agregar posición puedes llegar a cinco. Las ganancias se toman solo de las posiciones que introduces, así que incluye también las que van en positivo; la verificación de venta ficticia opcional pide fecha de venta y fecha de recompra y anula la pérdida si median 30 días o menos. Tu tramo impositivo marginal determina el ahorro real en dólares.`,
        `Los botones de tramo impositivo (del 12% al 37%) o un tipo escrito a mano fijan la tasa de ahorro, el límite de $3.000 contra ingresos ordinarios ya viene incluido y el estado de declaración (Soltero/a o Casado/a) no cambia el resultado, porque ese límite es el mismo en ambos casos. La salida muestra el ahorro fiscal estimado, un desglose de posiciones con la ganancia o pérdida, base de costo, valor actual y pérdida cosechable de cada moneda, las pérdidas cosechables totales, las ganancias no realizadas totales y el valor neto del portafolio; tres escenarios rápidos (Portafolio mercado bajista, Portafolio mixto, Caída de recuperación) cargan carteras de ejemplo.`
      ],
    },
    pt: {
      quickAnswer: 'Estime a economia fiscal vendendo cripto em prejuízo para compensar ganhos. Com $15.000 em ganhos e $8.000 em perdas colhidas, você reduz a renda tributável em $8.000 — economizando $1.760–$2.960 dependendo da faixa de imposto.',
      how: [
        `A Calculadora de Colheita de Prejuízos Fiscais quantifica quanto você pode economizar em impostos vendendo posições cripto em prejuízo para compensar ganhos realizados. Insira até cinco posições (moeda, preço de compra, preço atual e quantidade), seu status de declaração e sua faixa de imposto — a ferramenta calcula o ganho ou prejuízo não realizado de cada posição, as perdas totais colhíveis e a economia fiscal estimada.`,
        `Nos EUA, você pode deduzir perdas cripto contra ganhos de capital dólar por dólar, mais até $3.000 contra renda ordinária anualmente. A calculadora aplica isso com uma única faixa de imposto escolhida por você: as perdas compensam primeiro os ganhos não realizados das suas outras posições e depois entram até $3.000 a mais, tudo à mesma alíquota, sem separar ganhos de curto prazo (tributados em até 37%) e de longo prazo (15–20%). Diferente de ações, cripto não está sujeito à regra wash-sale na maioria das jurisdições.`
      ],
      inputs: [
        `Cada posição recebe moeda, preço de compra, preço atual e quantidade, e a ferramenta os transforma em base de custo, valor atual e ganho ou prejuízo não realizado; com Adicionar posição você chega a cinco. Os ganhos vêm apenas das posições que você informa, então inclua também as que estão no positivo; a verificação de venda fictícia opcional pede data de venda e data de recompra e anula o prejuízo se houver 30 dias ou menos entre elas. Sua faixa de imposto marginal determina a economia real em dólares.`,
        `Os botões de faixa tributária (de 12% a 37%) ou uma alíquota digitada definem a taxa de economia, o limite de $3.000 contra renda ordinária já está embutido e o status de declaração (Solteiro/a ou Casado/a) não muda o resultado, porque esse limite é o mesmo nos dois casos. A saída mostra a economia fiscal estimada, um detalhamento de posições com ganho ou prejuízo, base de custo, valor atual e prejuízo colheitável de cada moeda, as perdas totais colhíveis, os ganhos não realizados totais e o valor líquido do portfólio; três cenários rápidos (Portfólio mercado de baixa, Portfólio misto, Queda de recuperação) carregam carteiras de exemplo.`
      ],
    },
    tr: {
      quickAnswer: 'Kazançları dengelemek için zararına kripto satarak vergi tasarrufunu hesaplayın. $15.000 kazancınız ve $8.000 hasat edilen kaybınız varsa vergilendirilebilir geliri $8.000 azaltırsınız — vergi diliminize göre $1.760–$2.960 tasarruf sağlarsınız.',
      how: [
        `Vergi Kaybı Hasat Hesaplayıcısı, düşük performanslı kripto pozisyonlarını zararına satarak gerçekleşmiş kazançları dengelemekle ne kadar vergi tasarrufu sağlayabileceğinizi ölçer. En fazla beş pozisyonu (koin, alış fiyatı, mevcut fiyat ve miktar), beyanname durumunuzu ve vergi diliminizi girin — araç her pozisyonun gerçekleşmemiş kâr veya zararını, toplam hasat edilebilir zararları ve tahmini vergi tasarrufunu hesaplar.`,
        `ABD'de kripto kayıplarını sermaye kazançlarına birebir, artı yıllık $3.000'a kadar olağan gelire karşı düşebilirsiniz. Hesaplayıcı bunu seçtiğiniz tek bir vergi dilimiyle uygular: zararlar önce diğer pozisyonlarınızdaki gerçekleşmemiş kazançları dengeler, ardından $3.000'a kadar ek tutar sayılır; hepsi aynı oranla hesaplanır, kısa vadeli (%37'ye kadar vergilenen) ve uzun vadeli (%15–20) kazançlar ayrılmaz. Hisse senetlerinin aksine kripto çoğu yargı alanında wash-sale kuralına tabi değildir.`
      ],
      inputs: [
        `Her pozisyona koin adı, alış fiyatı, mevcut fiyat ve miktar girilir; araç bunlardan maliyet esasını, mevcut değeri ve gerçekleşmemiş kâr veya zararı hesaplar, Pozisyon ekle ile beş pozisyona kadar çıkabilirsiniz. Kazançlar yalnızca girdiğiniz pozisyonlardan alınır, bu yüzden zarardakilerin yanında kârdaki pozisyonları da ekleyin; isteğe bağlı wash sale kontrolü satış ve yeniden alım tarihlerini ister ve aralarında 30 gün veya daha az varsa zararı geçersiz sayar. Marjinal vergi diliminiz gerçek dolar tasarrufunu belirler.`,
        `Vergi dilimi düğmeleri (%12 ile %37 arası) veya elle yazılan bir oran tasarruf oranını belirler; olağan gelire karşı $3.000 limiti hesaba dahildir ve beyanname durumu (Bekâr veya Evli) sonucu değiştirmez, çünkü bu limit iki durumda da aynıdır. Çıktı tahmini vergi tasarrufunu, her koin için kâr/zarar, maliyet esası, mevcut değer ve hasat edilebilir zararı içeren pozisyon dökümünü, toplam hasat edilebilir zararları, toplam gerçekleşmemiş kazançları ve net portföy değerini gösterir; üç hızlı senaryo (Ayı piyasası portföyü, Karışık portföy, Toparlanma düşüşü) örnek portföyler yükler.`
      ],
    },
    hi: {
      quickAnswer: 'गेन्स ऑफसेट करने के लिए रणनीतिक रूप से लॉस पर क्रिप्टो बेचकर टैक्स बचत का अनुमान लगाएं। $15,000 रियलाइज्ड गेन्स और $8,000 हार्वेस्ट किए लॉस पर टैक्सेबल इनकम $8,000 कम होती है — टैक्स ब्रैकेट के अनुसार $1,760–$2,960 की बचत।',
      how: [
        `टैक्स-लॉस हार्वेस्टिंग कैलकुलेटर अंडरपरफॉर्मिंग क्रिप्टो पोजीशन को लॉस पर बेचकर रियलाइज्ड गेन्स ऑफसेट करने से होने वाली टैक्स बचत बताता है। अधिकतम पांच पोजीशन (सिक्का, खरीद मूल्य, वर्तमान मूल्य और मात्रा), अपनी फाइलिंग स्थिति और टैक्स ब्रैकेट दर्ज करें — टूल हर पोजीशन का अनरियलाइज्ड गेन या लॉस, कुल हार्वेस्ट योग्य हानियाँ और अनुमानित कर बचत कैलकुलेट करता है।`,
        `US में आप क्रिप्टो लॉसेज को कैपिटल गेन्स के खिलाफ डॉलर-फॉर-डॉलर और ऑर्डिनरी इनकम के खिलाफ सालाना $3,000 तक डिडक्ट कर सकते हैं। कैलकुलेटर इसे आपके चुने एक ही टैक्स ब्रैकेट से लागू करता है: लॉसेज पहले आपकी दूसरी पोजीशन के अनरियलाइज्ड गेन्स ऑफसेट करते हैं, फिर $3,000 तक और गिने जाते हैं, सब एक ही रेट पर; यह शॉर्ट-टर्म गेन्स (37% तक) और लॉन्ग-टर्म गेन्स (15–20%) को अलग नहीं करता। स्टॉक्स के विपरीत, अधिकांश न्यायक्षेत्रों में क्रिप्टो पर वॉश-सेल रूल लागू नहीं होता।`
      ],
      inputs: [
        `हर पोजीशन में सिक्का, खरीद मूल्य, वर्तमान मूल्य और मात्रा भरें; टूल इनसे लागत आधार, वर्तमान मूल्य और अनरियलाइज्ड गेन या लॉस निकालता है, और पोजीशन जोड़ें से आप पांच पोजीशन तक जा सकते हैं। गेन्स सिर्फ़ आपकी दर्ज की गई पोजीशन से लिए जाते हैं, इसलिए लॉस वाली पोजीशन के साथ मुनाफ़े वाली पोजीशन भी जोड़ें; वैकल्पिक वॉश सेल जांच बिक्री तिथि और पुनः-खरीद तिथि लेती है और दोनों के बीच 30 दिन या कम होने पर लॉस को अमान्य कर देती है। आपका मार्जिनल टैक्स ब्रैकेट वास्तविक डॉलर सेविंग निर्धारित करता है।`,
        `कर ब्रैकेट बटन (12% से 37%) या हाथ से लिखा रेट बचत की दर तय करते हैं, ऑर्डिनरी इनकम के खिलाफ $3,000 की सीमा पहले से शामिल है, और फाइलिंग स्थिति (अविवाहित या विवाहित) नतीजा नहीं बदलती क्योंकि यह सीमा दोनों के लिए एक जैसी है। आउटपुट अनुमानित कर बचत, हर सिक्के के गेन या लॉस, लागत आधार, वर्तमान मूल्य और हार्वेस्ट योग्य हानि के साथ पोजीशन विवरण, कुल हार्वेस्ट योग्य हानियाँ, कुल अवास्तविक लाभ और शुद्ध पोर्टफोलियो मूल्य दिखाता है; तीन त्वरित परिदृश्य (मंदी बाजार पोर्टफोलियो, मिश्रित पोर्टफोलियो, रिकवरी डिप) उदाहरण पोर्टफोलियो भरते हैं।`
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
    es: {
      quickAnswer: 'Calcula P&L, precio de liquidación y costos de funding para posiciones de futuros perpetuos. Un long 10x BTC a $50.000 con $5.000 de margen tiene liquidación en ~$45.035 y paga/recibe funding cada 8 horas según la tasa vigente.',
      how: [
        `La Calculadora de Futuros Perpetuos modela la economía completa de una posición perp incluyendo entrada, apalancamiento, precio de liquidación y costos acumulados de funding rate. Introduce la dirección, los precios de entrada y salida, el tamaño de posición en dólares, el apalancamiento, la tasa de financiamiento, el período de tenencia y las comisiones maker/taker — la herramienta calcula tu P&L neto y el ROE, el precio de liquidación y proyecta el costo de funding.`,
        `Los perps no tienen fecha de vencimiento pero cobran un funding rate cada 8 horas que puede erosionar significativamente las ganancias en posiciones largas. La calculadora muestra el costo total de funding del período y, si mantienes la posición más de un día, una tabla de costo de financiación por día con el acumulado, para ver qué tan rápido el funding consume tu margen.`
      ],
      inputs: [
        `El tamaño de posición ($) es el valor nocional de la operación, no tu colateral: el margen es el tamaño dividido por el apalancamiento, y el ROE se mide sobre ese margen. El apalancamiento va de 1x a 125x. El precio de entrada es donde abres la posición. La dirección (largo/corto) decide qué movimiento de precio te hace ganar; los largos pagan a los cortos cuando el funding es positivo, pero la calculadora siempre cuenta el funding como un costo para ti, el peor caso para cualquiera de los dos lados.`,
        `El campo de funding rate acepta un porcentaje por período de 8 horas (típicamente 0,01% en mercados neutrales, puede subir a 0,1%+). El período de tenencia en horas (con botones de 8h, 24h, 72h y 168h) proyecta los costos acumulados de funding. La salida muestra el P&L neto y el ROE a tu precio de salida, el P&L no realizado antes de costos, el funding total pagado, las comisiones totales (la comisión taker en la entrada y en la salida), el precio de liquidación y el apalancamiento efectivo.`
      ],
    },
    pt: {
      quickAnswer: 'Calcule P&L, preço de liquidação e custos de funding para posições de futuros perpétuos. Um long 10x BTC a $50.000 com $5.000 de margem tem liquidação em ~$45.035 e paga/recebe funding a cada 8 horas conforme a taxa vigente.',
      how: [
        `A Calculadora de Futuros Perpétuos modela a economia completa de uma posição perp incluindo entrada, alavancagem, preço de liquidação e custos acumulados de funding rate. Insira a direção, os preços de entrada e saída, o tamanho da posição em dólares, a alavancagem, a taxa de financiamento, o período de retenção e as taxas maker/taker — a ferramenta calcula seu P&L líquido e o ROE, o preço de liquidação e projeta o custo total de funding.`,
        `Perps não têm data de vencimento, mas cobram uma taxa de funding a cada 8 horas que pode corroer significativamente os lucros em posições mais longas. A calculadora mostra o custo total de funding no período e, para posições de mais de um dia, uma tabela de custo de financiamento por dia com o acumulado, para você ver com que rapidez o funding consome sua margem.`
      ],
      inputs: [
        `O tamanho da posição ($) é o valor nocional da operação, não o seu colateral: a margem é o tamanho dividido pela alavancagem, e o ROE é medido sobre essa margem. Alavancagem varia de 1x a 125x. Preço de entrada é onde você abre a posição. A direção (long/short) define qual movimento de preço dá lucro; longs pagam shorts quando o funding é positivo, mas a calculadora sempre conta o funding como custo para você, o pior caso para qualquer lado.`,
        `O campo de funding rate aceita porcentagem por período de 8 horas (tipicamente 0,01% em mercados neutros, pode subir a 0,1%+). O período de retenção em horas (com botões de 8h, 24h, 72h e 168h) projeta os custos acumulados. A saída mostra o P&L líquido e o ROE no preço de saída, o P&L não realizado antes dos custos, o funding total pago, o total de taxas de negociação (a taxa taker na entrada e na saída), o preço de liquidação e a alavancagem efetiva.`
      ],
    },
    tr: {
      quickAnswer: 'Süresiz vadeli işlem pozisyonları için P&L, likidasyon fiyatı ve fonlama maliyetlerini hesaplayın. $5.000 marjinle $50.000\'den 10x long BTC pozisyonunun likidasyonu ~$45.035 ve mevcut orana göre her 8 saatte fonlama ödenir/alınır.',
      how: [
        `Süresiz Vadeli İşlem Hesaplayıcısı, giriş, kaldıraç, likidasyon fiyatı ve kümülatif fonlama oranı maliyetleri dahil bir perp pozisyonunun tam ekonomisini modeller. Yönü, giriş ve çıkış fiyatlarını, dolar cinsinden pozisyon büyüklüğünü, kaldıracı, fonlama oranını, tutma süresini ve maker/taker ücretlerini girin — araç net P&L ile ROE'yi, likidasyon fiyatını ve beklenen tutma süresi boyunca toplam fonlama maliyetini hesaplar.`,
        `Perp'lerin vade tarihi yoktur ancak 8 saatte bir fonlama oranı alır ve bu uzun pozisyonlarda kârı önemli ölçüde aşındırabilir. Hesaplayıcı tutma süresi boyunca toplam fonlama maliyetini ve bir günden uzun pozisyonlarda kümülatif toplamıyla birlikte günlük fonlama maliyeti tablosunu gösterir; böylece fonlamanın marjininizi ne kadar hızlı erittiğini görürsünüz.`
      ],
      inputs: [
        `Pozisyon büyüklüğü ($) teminatınız değil, işlemin nominal değeridir: marjin, pozisyon büyüklüğünün kaldıraca bölünmesiyle bulunur ve ROE bu marjine göre ölçülür. Kaldıraç 1x ile 125x arasında değişir. Giriş fiyatı pozisyonun açıldığı yerdir. Yön (long/short) hangi fiyat hareketinin kazandıracağını belirler; fonlama pozitifken long'lar short'lara öder, ancak hesaplayıcı fonlamayı her zaman sizin için bir maliyet olarak sayar, yani her iki taraf için de en kötü durumu gösterir.`,
        `Fonlama oranı alanı 8 saatlik dönem başına yüzde kabul eder (nötr piyasalarda genellikle %0,01, oynak hareketlerde %0,1+'a çıkabilir). Saat cinsinden tutma süresi (8, 24, 72 ve 168 saatlik düğmelerle) kümülatif fonlama maliyetini projekte eder. Çıktı: çıkış fiyatınızda net P&L ve ROE, maliyetler öncesi gerçekleşmemiş P&L, ödenen toplam fonlama, toplam işlem komisyonları (girişte ve çıkışta taker ücreti), likidasyon fiyatı ve efektif kaldıraç.`
      ],
    },
    hi: {
      quickAnswer: 'परपेचुअल फ्यूचर्स पोजीशन के लिए P&L, लिक्विडेशन प्राइस और फंडिंग कॉस्ट कैलकुलेट करें। $50,000 पर 10x लॉन्ग BTC $5,000 मार्जिन के साथ ~$45,035 पर लिक्विडेट होता है और करंट रेट पर हर 8 घंटे फंडिंग पे/रिसीव करता है।',
      how: [
        `परपेचुअल फ्यूचर्स कैलकुलेटर एक perp पोजीशन की पूरी इकोनॉमिक्स मॉडल करता है जिसमें एंट्री, लेवरेज, लिक्विडेशन प्राइस और क्यूमुलेटिव फंडिंग रेट कॉस्ट शामिल हैं। दिशा, एंट्री और एग्ज़िट प्राइस, डॉलर में पोजीशन आकार, लेवरेज, फंडिंग रेट, होल्डिंग पीरियड और मेकर/टेकर फीस दर्ज करें — टूल नेट P&L और ROE, लिक्विडेशन प्राइस और एक्स्पेक्टेड होल्डिंग पीरियड में टोटल फंडिंग कॉस्ट कैलकुलेट करता है।`,
        `Perps की कोई एक्सपायरी डेट नहीं होती लेकिन हर 8 घंटे फंडिंग रेट चार्ज करते हैं जो लंबी होल्डिंग में प्रॉफिट काफी कम कर सकता है। कैलकुलेटर होल्डिंग पीरियड की टोटल फंडिंग कॉस्ट और एक दिन से लंबी होल्डिंग पर रनिंग टोटल के साथ दैनिक फंडिंग लागत टेबल दिखाता है, ताकि आप देख सकें कि फंडिंग आपका मार्जिन कितनी तेज़ी से खाती है।`
      ],
      inputs: [
        `पोजीशन आकार ($) ट्रेड की नोशनल वैल्यू है, आपका कोलैटरल नहीं: मार्जिन पोजीशन आकार को लेवरेज से भाग देकर निकलता है और ROE इसी मार्जिन पर मापा जाता है। लेवरेज 1x से 125x तक होता है। एंट्री प्राइस वह है जहां आप पोजीशन खोलते हैं। डायरेक्शन (लॉन्ग/शॉर्ट) तय करता है कि कौन-सा प्राइस मूव मुनाफ़ा देगा; पॉजिटिव फंडिंग में लॉन्ग शॉर्ट को पे करता है, लेकिन कैलकुलेटर फंडिंग को हमेशा आपकी लागत गिनता है, जो दोनों साइड के लिए सबसे खराब स्थिति है।`,
        `फंडिंग रेट फील्ड 8-घंटे पीरियड प्रति परसेंटेज स्वीकार करता है (न्यूट्रल मार्केट में 0.01%, वोलेटाइल मूव में 0.1%+ तक)। घंटों में होल्डिंग पीरियड (8, 24, 72 और 168 घंटे के बटन के साथ) क्यूमुलेटिव फंडिंग कॉस्ट प्रोजेक्ट करता है। आउटपुट आपके एग्ज़िट प्राइस पर नेट P&L और ROE, कॉस्ट से पहले का अवास्तविक P&L, चुकाई गई टोटल फंडिंग, कुल ट्रेडिंग शुल्क (एंट्री और एग्ज़िट दोनों पर टेकर फीस), लिक्विडेशन प्राइस और प्रभावी लीवरेज दिखाता है।`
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
    es: {
      quickAnswer: 'Configura los parámetros de un bot de grid trading: rango de precios, cantidad de grids e inversión. Un bot de 20 grids en BTC entre $45.000 y $55.000 (en torno al precio de ~$50.000 de diciembre de 2026) con $10.000 coloca órdenes cada $500; cada grid completado gana unos $4,99 tras comisiones del 0,1%, cerca del 1% de los $500 asignados, y los 20 grids juntos unos $100.',
      how: [
        `La Calculadora de Grid Trading ayuda a configurar un bot automatizado calculando el espaciado de órdenes, capital por nivel y rendimientos proyectados en mercados laterales. Introduce los límites superior e inferior de precio, el número de niveles y el capital total — la herramienta lista los niveles de precio de la grilla (los diez primeros y cuántos quedan), la inversión por grid y el beneficio por ciclo completado.`,
        `El grid trading genera beneficios de la volatilidad lateral colocando órdenes escalonadas de compra y venta. Cada ciclo completado captura la diferencia de precio como ganancia. La calculadora modela grids aritméticos y geométricos, y proyecta retornos anualizados basados en volatilidad histórica.`
      ],
      inputs: [
        `El precio superior e inferior definen el rango — configúralos en los niveles de soporte y resistencia esperados. La cantidad de grids determina cuántas órdenes se colocan (más grids = menor beneficio por ejecución pero mayor frecuencia). La inversión total se reparte entre todos los niveles.`,
        `El tipo de grid (aritmético vs. geométrico) afecta el espaciado. La salida muestra el Retorno anual estimado y la Ganancia máxima, luego Precio por grilla, Ganancia por grilla, Inversión por grid, Movimiento requerido (1 grilla), Ejecuciones diarias estimadas (proyectadas con la volatilidad histórica que introduces) y el Costo total de comisiones (ida y vuelta) según tu comisión de trading, seguidos de los diez primeros Niveles de grilla.`
      ],
    },
    pt: {
      quickAnswer: 'Configure parâmetros de grid trading: faixa de preço, número de grids e valor investido. Um bot de 20 grids no BTC entre $45.000 e $55.000 (em torno do preço de ~$50.000 de dezembro de 2026) com $10.000 coloca ordens a cada $500; cada grid completado rende cerca de $4,99 após taxas de 0,1%, cerca de 1% dos $500 alocados, e os 20 grids juntos cerca de $100.',
      how: [
        `A Calculadora de Grid Trading ajuda a configurar um bot automatizado calculando o espaçamento de ordens, capital por nível e retornos projetados em mercado lateral. Insira os limites superior e inferior de preço, número de níveis de grid e capital total — a ferramenta lista os níveis de preço da grade (os dez primeiros e quantos restam), o investimento por grid e o lucro por ciclo completado.`,
        `Grid trading lucra com volatilidade lateral colocando ordens escalonadas de compra e venda. Cada ciclo completado captura a diferença de preço como lucro. A calculadora modela grids aritméticos e geométricos, e projeta retornos anualizados baseados em volatilidade histórica.`
      ],
      inputs: [
        `Preço superior e inferior definem a faixa de negociação — defina nos níveis de suporte e resistência esperados. O número de grids determina quantas ordens são colocadas. O investimento total é dividido igualmente entre todos os níveis.`,
        `Tipo de grid (aritmético vs. geométrico) afeta o espaçamento. A saída mostra o Retorno anual estimado e o Lucro máximo, depois Preço por grade, Lucro por grade, Investimento por grid, Movimento necessário (1 grade), Execuções diárias estimadas (projetadas a partir da volatilidade histórica informada) e o Custo total de taxas (ida e volta) pela sua taxa de trading, seguidos dos dez primeiros Níveis de grade.`
      ],
    },
    tr: {
      quickAnswer: 'Grid trading bot parametrelerini yapılandırın: fiyat aralığı, grid sayısı ve yatırım tutarı. $45.000 ile $55.000 arasında (Aralık 2026 fiyatı ~$50.000 civarı) 20 gridli BTC botu $10.000 sermayeyle her $500\'de emir yerleştirir; tamamlanan her grid %0,1 komisyon sonrası yaklaşık $4,99, yani ayrılan $500\'ün yaklaşık %1\'ini kazandırır, 20 gridin tamamı ise yaklaşık $100.',
      how: [
        `Grid Trading Hesaplayıcısı, emir aralığını, grid seviyesi başına sermayeyi ve yatay piyasada öngörülen getirileri hesaplayarak otomatik grid bot yapılandırmanıza yardımcı olur. Üst ve alt fiyat sınırlarını, grid sayısını ve toplam sermayeyi girin — araç ızgara fiyat seviyelerini (ilk onunu ve kalanların sayısını), grid başına yatırımı ve alım-satım döngüsü tamamlandığında grid başına kârı gösterir.`,
        `Grid trading, bir fiyat aralığında kademeli alım-satım emirleri yerleştirerek yatay oynaklıktan kâr eder. Her tamamlanan grid döngüsü fiyat farkını kâr olarak yakalar. Hesaplayıcı aritmetik ve geometrik gridleri modeller ve tarihsel oynaklığa dayalı yıllık getiri projeksiyonu yapar.`
      ],
      inputs: [
        `Üst ve alt fiyat işlem aralığını tanımlar — beklenen destek ve direnç seviyelerine göre ayarlayın. Grid sayısı kaç emir yerleştirileceğini belirler. Toplam yatırım tüm grid seviyeleri arasında eşit bölünür.`,
        `Grid türü (aritmetik vs. geometrik) aralığı etkiler. Çıktı önce Tahmini yıllık getiriyi ve Maksimum kârı, ardından Izgara başına fiyat, Izgara başına kâr, Grid başına yatırım, Gereken hareket (1 ızgara), Tahmini günlük ızgara dolumları (girdiğiniz tarihî oynaklıktan öngörülür) ve işlem ücretinize göre Toplam ücret maliyetini (gidiş-dönüş) gösterir; en altta ilk on Izgara seviyesi listelenir.`
      ],
    },
    hi: {
      quickAnswer: 'ग्रिड ट्रेडिंग बॉट पैरामीटर कॉन्फिगर करें: प्राइस रेंज, ग्रिड काउंट और इन्वेस्टमेंट अमाउंट। $45,000 और $55,000 के बीच (दिसंबर 2026 के ~$50,000 मूल्य के आसपास) 20-ग्रिड BTC बॉट $10,000 कैपिटल के साथ हर $500 पर ऑर्डर लगाता है; हर पूरा ग्रिड 0.1% फ़ीस के बाद लगभग $4.99 कमाता है, यानी उसके $500 का लगभग 1%, और सभी 20 ग्रिड मिलाकर लगभग $100।',
      how: [
        `ग्रिड ट्रेडिंग कैलकुलेटर ऑर्डर स्पेसिंग, प्रति ग्रिड लेवल कैपिटल और रेंज-बाउंड मार्केट में प्रोजेक्टेड रिटर्न कैलकुलेट करके ऑटोमेटेड ग्रिड बॉट कॉन्फिगर करने में मदद करता है। अपर और लोअर प्राइस बाउंड, ग्रिड लेवल की संख्या और टोटल कैपिटल दर्ज करें।`,
        `ग्रिड ट्रेडिंग प्राइस रेंज में स्टैगर्ड बाय-सेल ऑर्डर लगाकर साइडवेज वोलैटिलिटी से प्रॉफिट करती है। हर कम्प्लीटेड ग्रिड साइकल प्राइस डिफरेंस को प्रॉफिट के रूप में कैप्चर करता है। कैलकुलेटर अरिथमेटिक और जियोमेट्रिक ग्रिड मॉडल करता है।`
      ],
      inputs: [
        `अपर और लोअर प्राइस ट्रेडिंग रेंज डिफाइन करते हैं — इन्हें एक्स्पेक्टेड सपोर्ट-रेजिस्टेंस लेवल पर सेट करें। ग्रिड काउंट निर्धारित करता है कितने ऑर्डर लगाए जाएं। टोटल इन्वेस्टमेंट सभी ग्रिड लेवल में समान रूप से विभाजित होता है।`,
        `ग्रिड टाइप (अरिथमेटिक vs. जियोमेट्रिक) स्पेसिंग प्रभावित करता है। आउटपुट में अनुमानित वार्षिक रिटर्न और अधिकतम लाभ, फिर प्रति ग्रिड मूल्य, प्रति ग्रिड लाभ, प्रति ग्रिड निवेश, आवश्यक मूवमेंट (1 ग्रिड), अनुमानित दैनिक ग्रिड फिल (आपकी दर्ज की गई ऐतिहासिक अस्थिरता से अनुमानित) और आपके ट्रेडिंग शुल्क पर कुल शुल्क लागत (दोतरफा) दिखती है; अंत में पहले दस ग्रिड स्तर सूचीबद्ध होते हैं।`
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
    es: {
      quickAnswer: 'Estima el impuesto de sucesiones sobre tenencias de criptomonedas. En EE.UU., patrimonios superiores a $15M (exención 2026, hecha permanente por la One Big Beautiful Bill Act) enfrentan un 40% de impuesto federal — un patrimonio cripto de $20M podría deber ~$2M solo en impuestos federales.',
      how: [
        `La Calculadora de Impuesto de Herencia estima el impacto fiscal de transmitir criptomonedas a herederos. Introduce el valor de la cartera, elige uno de ocho países (EE. UU., Reino Unido, Alemania, Japón, Australia, Canadá, India, Brasil) y el parentesco del heredero; la herramienta aplica la exención de ese país para ese parentesco, grava el resto al tipo del país y muestra el ajuste de base de costo cuando corresponde.`,
        `Las criptomonedas heredan una base de costo "ajustada" igual al valor justo de mercado en la fecha del fallecimiento, eliminando las ganancias no realizadas acumuladas. La calculadora cuantifica este beneficio fiscal: si compraste BTC a $5.000 y vale $77.000 al fallecer, la base de costo de tus herederos se ajusta a $77.000.`
      ],
      inputs: [
        `El Valor de la cartera (USD) es la cripto que esperas transmitir, valorada a la fecha del fallecimiento. País fija la residencia fiscal del causante; Parentesco (cónyuge, hijo u otro) elige el tramo de exención, decisivo en Alemania (€500K / €400K / €20K) y en el Reino Unido (cónyuges exentos).`,
        `La Base de costo alimenta la fila de Ganancia no realizada y, donde la base se reajusta (EE. UU., Alemania), el Beneficio del step-up. El Período de tenencia es solo informativo y no cambia el tipo. La exención de EE. UU. es de $15M en 2026, hecha permanente por la One Big Beautiful Bill Act; la banda libre del Reino Unido es £325.000. Los umbrales se aplican en la moneda de cada país: cerca de un umbral, convierte primero.`
      ],
    },
    pt: {
      quickAnswer: 'Estime o imposto sobre herança em criptomoedas. Nos EUA, espólios acima de $15M (isenção 2026, tornada permanente pela One Big Beautiful Bill Act) enfrentam 40% de imposto federal — um espólio cripto de $20M pode dever ~$2M só em impostos federais.',
      how: [
        `A Calculadora de Imposto sobre Herança estima o impacto fiscal de transmitir criptomoedas a herdeiros. Insira o valor da carteira, escolha um de oito países (EUA, Reino Unido, Alemanha, Japão, Austrália, Canadá, Índia, Brasil) e o parentesco do herdeiro; a ferramenta aplica a isenção daquele país para esse parentesco, tributa o restante pela alíquota do país e mostra o ajuste de base de custo quando ele existe.`,
        `Criptomoedas herdam uma base de custo "ajustada" igual ao valor justo de mercado na data do óbito, eliminando ganhos não realizados acumulados. A calculadora quantifica esse benefício: se você comprou BTC a $5.000 e vale $77.000 no óbito, a base de custo dos herdeiros é reajustada para $77.000.`
      ],
      inputs: [
        `O Valor da carteira (USD) é a cripto que você espera transmitir, ao valor da data do óbito. País define a residência fiscal do falecido; Parentesco (cônjuge, filho ou outro) escolhe a faixa de isenção, decisiva na Alemanha (€500K / €400K / €20K) e no Reino Unido (cônjuges isentos).`,
        `A Base de custo alimenta a linha de Ganho não realizado e, onde a base é reajustada (EUA, Alemanha), o Benefício do step-up. O Período de posse é apenas informativo e não muda a alíquota. A isenção dos EUA é de $15M em 2026, tornada permanente pela One Big Beautiful Bill Act; a faixa livre do Reino Unido é £325.000. Os limites são aplicados na moeda de cada país: perto de um limite, converta antes.`
      ],
    },
    tr: {
      quickAnswer: 'Kripto varlıkları üzerindeki veraset ve intikal vergisi yükümlülüğünü tahmin edin. ABD\'de $15M (2026 muafiyeti, One Big Beautiful Bill Act ile kalıcı) üzerindeki mülkler %40 federal veraset vergisine tabidir — $20M kripto mülk sadece federal vergide ~$2M borçlanabilir.',
      how: [
        `Veraset Vergisi Hesaplayıcısı, kripto varlıkların mirasçılara aktarılmasının vergi etkisini tahmin eder. Portföy değerini girin, sekiz ülkeden birini (ABD, Birleşik Krallık, Almanya, Japonya, Avustralya, Kanada, Hindistan, Brezilya) ve mirasçının akrabalık derecesini seçin; araç o ülkenin bu akrabalık için istisnasını uygular, kalanı ülkenin oranıyla vergilendirir ve geçerli olduğunda maliyet bazı düzeltmesini gösterir.`,
        `Kripto, ölüm tarihindeki adil piyasa değerine eşit "düzeltilmiş" maliyet bazı devralır, yıllar içinde biriken gerçekleşmemiş kazançları vergi açısından siler. Hesaplayıcı bu vergi avantajını ölçer: BTC'yi $5.000'den aldıysanız ve ölümde $77.000 değerindeyse, mirasçılarınızın maliyet bazı $77.000'e sıfırlanır.`
      ],
      inputs: [
        `Portföy Değeri (USD), ölüm tarihindeki değeriyle aktarmayı beklediğiniz kriptodur. Ülke, müteveffanın vergi mukimliğini belirler; Akrabalık (eş, çocuk veya diğer) istisna kademesini seçer — bu özellikle Almanya'da (€500K / €400K / €20K) ve Birleşik Krallık'ta (eşler tamamen muaf) belirleyicidir.`,
        `Maliyet Bazı, Gerçekleşmemiş Kazanç satırını ve bazın sıfırlandığı yerlerde (ABD, Almanya) Step-Up Avantajını besler. Elde Tutma Süresi yalnızca bilgi amaçlıdır ve oranı değiştirmez. ABD istisnası 2026 için $15M'dir ve One Big Beautiful Bill Act ile kalıcı hale gelmiştir; Birleşik Krallık sıfır oranlı bandı £325.000'dir. Eşikler her ülkenin kendi para biriminde uygulanır; bir eşiğe yakınsanız önce çevirin.`
      ],
    },
    hi: {
      quickAnswer: 'क्रिप्टोकरेंसी होल्डिंग्स पर इनहेरिटेंस और एस्टेट टैक्स लायबिलिटी का अनुमान लगाएं। US में $15M (2026 एग्जेम्प्शन, One Big Beautiful Bill Act से स्थायी) से ऊपर के एस्टेट पर 40% फेडरल एस्टेट टैक्स लगता है — $20M क्रिप्टो एस्टेट पर सिर्फ फेडरल टैक्स में ~$2M देना पड़ सकता है।',
      how: [
        `इनहेरिटेंस टैक्स कैलकुलेटर क्रिप्टोकरेंसी को उत्तराधिकारियों को सौंपने के टैक्स इम्पैक्ट का अनुमान लगाता है। पोर्टफोलियो वैल्यू दर्ज करें, आठ देशों (US, UK, जर्मनी, जापान, ऑस्ट्रेलिया, कनाडा, भारत, ब्राज़ील) में से एक और वारिस का रिश्ता चुनें; टूल उस देश में उस रिश्ते की छूट लागू करता है, बाकी पर देश की दर से टैक्स लगाता है और जहाँ लागू हो वहाँ स्टेप्ड-अप कॉस्ट बेसिस दिखाता है।`,
        `क्रिप्टोकरेंसी को डेथ की तारीख पर फेयर मार्केट वैल्यू के बराबर "स्टेप्ड-अप" कॉस्ट बेसिस मिलता है। इसका मतलब सालों में जमा अनरियलाइज्ड गेन्स टैक्स उद्देश्यों से समाप्त हो जाते हैं। कैलकुलेटर इस टैक्स बेनिफिट को क्वांटिफाई करता है।`
      ],
      inputs: [
        `पोर्टफोलियो वैल्यू (USD) वह क्रिप्टो है जिसे आप मृत्यु की तारीख के मूल्य पर सौंपने की उम्मीद करते हैं। देश मृतक का टैक्स निवास तय करता है; रिश्ता (जीवनसाथी, संतान या अन्य) छूट की श्रेणी चुनता है, जो जर्मनी (€500K / €400K / €20K) और UK (जीवनसाथी पूरी तरह छूट) में सबसे अहम है।`,
        `कॉस्ट बेसिस अनरियलाइज्ड गेन वाली पंक्ति तय करता है और जहाँ बेसिस रीसेट होता है (US, जर्मनी) वहाँ स्टेप-अप बेनिफिट भी। होल्डिंग पीरियड सिर्फ जानकारी के लिए है और दर नहीं बदलता। US छूट 2026 के लिए $15M है, जिसे One Big Beautiful Bill Act ने स्थायी बनाया; UK का शून्य-दर बैंड £325,000 है। सीमाएँ हर देश की अपनी मुद्रा में लागू होती हैं, इसलिए किसी सीमा के पास हों तो पहले मुद्रा बदल लें।`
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
    es: {
      quickAnswer: 'Estima recompensas, costos y ROI de un nodo validador para Ethereum y otras redes PoS. Ejecutar un validador Ethereum con 32 ETH genera ~2,7% APY con MEV (unos 0,86 ETH, ~$1.290/año a ~$1.500/ETH, diciembre de 2026) menos ~$50–100/mes en costos de servidor.',
      how: [
        `La Calculadora de Validador modela la economía de ejecutar un nodo validador proof-of-stake. Elige una de cinco redes (Ethereum, Solana, Polkadot, Cosmos, Avalanche) e introduce tu cantidad stakeada, el precio del token, el APY de recompensas y el costo mensual de hardware — la herramienta calcula las recompensas anuales brutas, el beneficio neto, el ROI sobre el valor del staking y un punto de equilibrio en meses.`,
        `En todas las redes, Ethereum incluida, las recompensas salen del APY único que introduces (precargado con un rendimiento de referencia para cada red), ajustado por tu tiempo activo y reducido por la tasa de comisión; las recompensas de consenso, las propinas MEV y el número de validadores no se modelan por separado, así que inclúyelos en ese APY. La herramienta también muestra el nivel de riesgo de slashing de la red, la probabilidad de slashing a un año y la pérdida esperada. Compara ejecutar un validador propio versus delegar a un pool.`
      ],
      inputs: [
        `La selección de red precarga el precio del token, el APY y el costo de hardware, y fija la cantidad en el mínimo de esa red (Ethereum: 32 ETH); la fórmula de recompensa es la misma para todas. La cantidad stakeada son los tokens bloqueados. El costo mensual de hosting cubre el servidor ($50–200/mes típico).`,
        `El Tiempo activo (%) reduce las recompensas en proporción a la inactividad y la Tasa de comisión (%) es la parte que se queda el operador (pon 0% para staking individual); suma los ingresos MEV al APY y la electricidad al costo mensual de hardware. La salida muestra la Ganancia neta anual con el ROI, Recompensas brutas, Recompensas netas (después de comisión), Costos operativos (anuales), Valor del staking, Punto de equilibrio en meses, las filas de slashing y una comparación Staking propio vs delegación que supone una comisión del 10%.`
      ],
    },
    pt: {
      quickAnswer: 'Estime recompensas, custos e ROI de nó validador para Ethereum e outras redes PoS. Executar um validador Ethereum com 32 ETH gera ~2,7% APY com MEV (cerca de 0,86 ETH, ~$1.290/ano a ~$1.500/ETH, dezembro de 2026) menos ~$50–100/mês em custos de servidor.',
      how: [
        `A Calculadora de Validador modela a economia de executar um nó validador proof-of-stake. Escolha uma de cinco redes (Ethereum, Solana, Polkadot, Cosmos, Avalanche) e insira sua quantidade em stake, o preço do token, o APY de recompensas e o custo mensal de hardware — a ferramenta calcula recompensas anuais brutas, lucro líquido, ROI sobre o valor do staking e um ponto de equilíbrio em meses.`,
        `Em todas as redes, inclusive Ethereum, as recompensas vêm do APY único que você informa (pré-preenchido com um rendimento de referência para cada rede), ajustado pela disponibilidade e reduzido pela taxa de comissão; recompensas de consenso, gorjetas MEV e o número de validadores não são modelados à parte, então inclua-os nesse APY. A ferramenta também mostra o nível de risco de slashing da rede, a probabilidade de slashing em um ano e a perda esperada. Compare executar validador solo versus delegar a um pool.`
      ],
      inputs: [
        `A seleção de rede pré-preenche o preço do token, o APY e o custo de hardware e define a quantidade no mínimo daquela rede (Ethereum: 32 ETH); a fórmula de recompensa é a mesma para todas. Quantidade em stake são tokens bloqueados no validador. Custo mensal de hospedagem cobre servidor VPS ou dedicado ($50–200/mês).`,
        `A Disponibilidade (%) reduz as recompensas na proporção do tempo fora do ar e a Taxa de comissão (%) é a parte que fica com o operador (defina 0% para staking individual); some a renda de MEV ao APY e a eletricidade ao custo mensal de hardware. A saída mostra o Lucro líquido anual com ROI, Recompensas brutas, Recompensas líquidas (após comissão), Custos operacionais (anuais), Valor do staking, Ponto de equilíbrio em meses, as linhas de slashing e uma comparação Staking próprio vs delegação que supõe uma taxa de 10%.`
      ],
    },
    tr: {
      quickAnswer: 'Ethereum ve diğer PoS ağları için doğrulayıcı düğüm ödüllerini, maliyetlerini ve ROI\'sini tahmin edin. 32 ETH ile solo Ethereum doğrulayıcısı çalıştırmak MEV dahil ~%2,7 APY (~$1.500/ETH\'de yaklaşık 0,86 ETH, ~$1.290/yıl, Aralık 2026) kazandırır, eksi ~$50–100/ay sunucu maliyeti.',
      how: [
        `Doğrulayıcı Hesaplayıcısı, bir proof-of-stake doğrulayıcı düğümü çalıştırmanın ekonomisini modeller. Beş ağdan birini (Ethereum, Solana, Polkadot, Cosmos, Avalanche) seçin; stake miktarınızı, token fiyatını, ödül APY'sini ve aylık donanım maliyetini girin — araç brüt yıllık ödülleri, barındırma giderleri sonrası net kârı, stake değerine göre ROI'yi ve ay cinsinden başa baş süresini hesaplar.`,
        `Ethereum dahil her ağda ödüller, girdiğiniz tek APY değerinden (her ağ için referans bir getiriyle önceden doldurulur) gelir; bu değer çalışma sürenizle ölçeklenir ve komisyon oranı kadar düşürülür. Konsensüs ödülleri, MEV bahşişleri ve doğrulayıcı sayısı ayrıca modellenmez, bu yüzden bunları APY'ye siz katın; araç ayrıca ağın slashing risk düzeyini, bir yıllık slashing olasılığını ve beklenen slash kaybını gösterir. Solo doğrulayıcı çalıştırmayı staking havuzuna delege etmeyle karşılaştırın.`
      ],
      inputs: [
        `Ağ seçimi token fiyatını, APY'yi ve donanım maliyetini önceden doldurur ve stake miktarını o ağın minimumuna ayarlar (Ethereum: 32 ETH); ödül formülü her ağ için aynıdır. Stake miktarı doğrulayıcıya kilitlenen token miktarıdır. Aylık barındırma maliyeti bulut VPS veya özel sunucu giderlerini kapsar ($50–200/ay).`,
        `Çalışma süresi (%) ödülleri kesinti oranında düşürür, Komisyon oranı (%) ise operatörün aldığı paydır (solo staking için %0 girin); MEV gelirini APY'ye, elektriği de aylık donanım maliyetine ekleyin. Çıktı ROI ile birlikte Yıllık net kârı, Brüt ödülleri, Net ödülleri (komisyon sonrası), İşletme maliyetlerini (yıllık), Stake değerini, ay cinsinden Başa Baş süresini, slashing satırlarını ve %10 havuz ücreti varsayan Kendi stake vs delegasyon karşılaştırmasını gösterir.`
      ],
    },
    hi: {
      quickAnswer: 'Ethereum और अन्य PoS नेटवर्क के लिए वैलिडेटर नोड रिवॉर्ड, कॉस्ट और ROI का अनुमान लगाएं। 32 ETH के साथ सोलो Ethereum वैलिडेटर चलाना MEV सहित ~2.7% APY (~$1,500/ETH पर लगभग 0.86 ETH, ~$1,290/वर्ष, दिसंबर 2026) कमाता है, ~$50–100/महीना सर्वर कॉस्ट घटाकर।',
      how: [
        `वैलिडेटर कैलकुलेटर proof-of-stake वैलिडेटर नोड चलाने की इकोनॉमिक्स मॉडल करता है। पाँच नेटवर्क (Ethereum, Solana, Polkadot, Cosmos, Avalanche) में से एक चुनें और स्टेक्ड अमाउंट, टोकन मूल्य, रिवॉर्ड APY और मासिक हार्डवेयर लागत दर्ज करें — टूल ग्रॉस एनुअल रिवॉर्ड, होस्टिंग खर्चों के बाद नेट प्रॉफिट, स्टेक मूल्य पर ROI और महीनों में ब्रेक-ईवन कैलकुलेट करता है।`,
        `Ethereum समेत हर नेटवर्क पर रिवॉर्ड उसी एक APY से आता है जो आप दर्ज करते हैं (हर नेटवर्क के लिए एक संदर्भ यील्ड पहले से भरी रहती है), जिसे अपटाइम से स्केल किया जाता है और कमीशन दर से घटाया जाता है; कंसेंसस रिवॉर्ड, MEV टिप्स और वैलिडेटर काउंट अलग से मॉडल नहीं होते, इसलिए इन्हें उसी APY में जोड़ें। टूल नेटवर्क का स्लैशिंग जोखिम स्तर, एक साल की स्लैशिंग संभावना और अपेक्षित स्लैश हानि भी दिखाता है। सोलो वैलिडेटर vs. स्टेकिंग पूल को डेलीगेट करने की तुलना करें।`
      ],
      inputs: [
        `नेटवर्क चुनने पर टोकन मूल्य, APY और हार्डवेयर लागत पहले से भर जाते हैं और स्टेक उस नेटवर्क के मिनिमम पर सेट हो जाता है (Ethereum: 32 ETH); रिवॉर्ड फॉर्मूला हर नेटवर्क के लिए एक ही है। स्टेक्ड अमाउंट वैलिडेटर में लॉक किए गए टोकन हैं। मंथली होस्टिंग कॉस्ट क्लाउड VPS या डेडिकेटेड सर्वर ($50–200/महीना) कवर करती है।`,
        `अपटाइम (%) डाउनटाइम के अनुपात में रिवॉर्ड घटाता है और कमीशन दर (%) वह हिस्सा है जो ऑपरेटर रखता है (सोलो स्टेकिंग के लिए 0% रखें); MEV आय को APY में और बिजली को मासिक हार्डवेयर लागत में जोड़ें। आउटपुट ROI के साथ वार्षिक शुद्ध लाभ, सकल रिवॉर्ड, शुद्ध पुरस्कार (कमीशन के बाद), संचालन लागत (वार्षिक), स्टेक मूल्य, महीनों में ब्रेक-ईवन, स्लैशिंग पंक्तियाँ और 10% पूल शुल्क मानकर स्वयं स्टेक बनाम डेलिगेशन तुलना दिखाता है।`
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
      es: {
        quickAnswer: `Introduce un precio YES de Polymarket (0–1), el tamaño de tu apuesta y tu propia estimación de probabilidad para ver el pago, el valor esperado y la ventaja. Ejemplo: $500 en YES a $0,65 compra 769,23 acciones que pagan $769,23 si resuelve YES, una ganancia de +$269,23. Si crees que YES es realmente 70%, tu EV es +$38,46 (+7,69%), una ventaja de +5% sobre el mercado.`,
        how: [
          `Esta calculadora de probabilidades de Polymarket convierte el precio de una acción del mercado de predicción en las cifras que necesitas para apostar. Como cada acción ganadora YES o NO se canjea por exactamente $1 en USDC, el precio YES funciona también como probabilidad implícita: $0,65 significa que el mercado valora el evento en 65%, y el precio NO es simplemente 1 − YES. A partir de tu apuesta y el precio del lado calcula las acciones compradas (apuesta ÷ precio), el pago si ganas, la ganancia si ganas y la pérdida si pierdes, y reexpresa ese precio en cuotas decimales, americanas y fraccionarias.`,
          `El análisis de ventaja es lo más valioso. Aportas tu propia estimación de probabilidad YES y la herramienta la compara con la probabilidad implícita del mercado para calcular el valor esperado = (prob real × ganancia) − (prob de perder × apuesta), más tu ventaja porcentual y una calificación +EV / EV negativo. También aplica el criterio de Kelly, f = (b·p − q) ÷ b, para sugerir la fracción del capital a apostar, y un cálculo opcional de cobertura que compra el lado opuesto a un precio posterior para asegurar ganancia en ambos resultados.`
        ],
        inputs: [
          `El Lado de la Apuesta alterna entre YES y NO; el Precio de Mercado YES (USD, 0–1) es el precio de la acción que pagas; el Tamaño de Apuesta (USD) es tu capital. Tu Estimación de Probabilidad YES (%) alimenta el EV, la ventaja y el cálculo de Kelly; es tu pronóstico, no el del mercado. El campo opcional Cobertura a Precio YES Futuro modela cubrir la apuesta en el lado opuesto más tarde: déjalo en blanco para omitir la cobertura. Diseñado para mercados binarios estilo Polymarket donde las acciones YES y NO liquidan a $1.`,
          `El precio YES debe estar estrictamente entre 0 y 1, el tamaño de apuesta debe ser mayor que cero y las probabilidades deben estar entre 0 y 100%; valores fuera de ese rango muestran un mensaje de "introduce datos válidos". La herramienta modela un único mercado binario y asume que las acciones se canjean a exactamente $1; no descuenta la comisión de taker que Polymarket cobra al comprar en la mayoría de categorías (las ganancias no pagan comisión), el gas ni el slippage, así que toma la ganancia y el EV como brutos. Para disciplina de tamaño compara la apuesta sugerida con nuestra <a href="/trade-expectancy-calculator/#kelly-calculator">calculadora del criterio de Kelly</a>, y detecta desajustes entre mercados con la <a href="/arbitrage-calculator/">calculadora de arbitraje</a>.`
        ],
      },
      pt: {
        quickAnswer: `Insira um preço YES da Polymarket (0–1), o tamanho da sua aposta e a sua própria estimativa de probabilidade para ver o pagamento, o valor esperado e a vantagem. Exemplo: $500 em YES a $0,65 compra 769,23 ações que pagam $769,23 se resolver YES, um lucro de +$269,23. Se você acha que YES é realmente 70%, seu EV é +$38,46 (+7,69%), uma vantagem de +5% sobre o mercado.`,
        how: [
          `Esta calculadora de probabilidades da Polymarket transforma o preço de uma ação do mercado de previsão nos números que você realmente precisa para apostar. Como cada ação vencedora YES ou NO é resgatada por exatamente $1 em USDC, o preço YES também funciona como probabilidade implícita: $0,65 significa que o mercado precifica o evento em 65%, e o preço NO é simplesmente 1 − YES. A partir da aposta e do preço do lado, calcula as ações compradas (aposta ÷ preço), o pagamento se ganhar, o lucro se ganhar e a perda se perder, e reexpressa esse preço em odds decimais, americanas e fracionárias.`,
          `A análise de vantagem é o ponto alto. Você fornece sua própria estimativa de probabilidade YES e a ferramenta a compara com a probabilidade implícita do mercado para calcular o valor esperado = (prob real × lucro) − (prob de perder × aposta), mais sua vantagem percentual e uma classificação +EV / EV negativo. Também aplica o critério de Kelly, f = (b·p − q) ÷ b, para sugerir a fração da banca a apostar, e um cálculo opcional de hedge que compra o lado oposto a um preço posterior para travar lucro em ambos os resultados.`
        ],
        inputs: [
          `O Lado da Aposta alterna entre YES e NO; o Preço de Mercado YES (USD, 0–1) é o preço da ação que você paga; o Tamanho da Aposta (USD) é o seu capital. Sua Estimativa de Probabilidade YES (%) alimenta o EV, a vantagem e o cálculo de Kelly; é a sua previsão, não a do mercado. O campo opcional Hedge a Preço YES Futuro modela cobrir a aposta no lado oposto depois: deixe em branco para pular o hedge. Feito para mercados binários estilo Polymarket onde as ações YES e NO liquidam a $1.`,
          `O preço YES deve ficar estritamente entre 0 e 1, o tamanho da aposta deve ser maior que zero e as probabilidades devem ficar entre 0 e 100%; valores fora disso mostram uma mensagem de "insira dados válidos". A ferramenta modela um único mercado binário e assume que as ações são resgatadas a exatamente $1; não desconta a taxa de taker que a Polymarket cobra na compra na maioria das categorias (os ganhos não pagam taxa), o gas nem o slippage, então trate lucro e EV como brutos. Para disciplina de dimensionamento compare a aposta sugerida com nossa <a href="/trade-expectancy-calculator/#kelly-calculator">calculadora do critério de Kelly</a>, e detecte distorções entre mercados com a <a href="/arbitrage-calculator/">calculadora de arbitragem</a>.`
        ],
      },
      tr: {
        quickAnswer: `Bir Polymarket YES fiyatı (0–1), bahis büyüklüğünüzü ve kendi olasılık tahmininizi girerek ödemeyi, beklenen değeri ve avantajı görün. Örnek: 0,65 dolardan YES'e 500 dolar, YES çözülürse 769,23 dolar ödeyen 769,23 hisse alır, yani +269,23 dolar kâr. YES'in gerçekte yüzde 70 olduğunu düşünüyorsanız, EV'niz +38,46 dolar (yüzde +7,69) olur ve piyasaya karşı yüzde +5 avantaj sağlarsınız.`,
        how: [
          `Bu Polymarket Olasılık Hesaplayıcısı, bir tahmin piyasası hisse fiyatını bahis için gerçekten ihtiyaç duyduğunuz sayılara dönüştürür. Her kazanan YES veya NO hissesi tam olarak 1 dolar USDC karşılığı ödendiği için, YES fiyatı aynı zamanda örtük olasılığı verir: 0,65 dolar, piyasanın olayı yüzde 65 fiyatladığı anlamına gelir ve NO fiyatı yalnızca 1 − YES'tir. Bahis büyüklüğünüz ve taraf fiyatından satın alınan hisseyi (bahis ÷ fiyat), kazanırsanız ödemeyi, kazanırsanız kârı ve kaybederseniz zararı hesaplar, ardından aynı fiyatı ondalık, Amerikan ve kesirli oran olarak yeniden ifade eder.`,
          `Avantaj analizi en değerli kısımdır. Kendi YES olasılık tahmininizi girersiniz ve araç bunu piyasanın örtük olasılığıyla karşılaştırarak beklenen değeri = (gerçek olasılık × kâr) − (kaybetme olasılığı × bahis) olarak hesaplar; buna yüzde avantajınızı ve bir +EV / Negatif EV derecesini ekler. Ayrıca yatırılacak sermaye fraksiyonunu önermek için Kelly kriterini, f = (b·p − q) ÷ b, uygular ve her iki sonuçta da kârı kilitlemek üzere karşı tarafı daha sonraki bir fiyattan satın alan isteğe bağlı bir hedge hesaplaması yapar.`
        ],
        inputs: [
          `Bahis Tarafı YES veya NO arasında geçiş yapar; YES Piyasa Fiyatı (USD, 0–1) ödediğiniz hisse fiyatıdır; Bahis Büyüklüğü (USD) sermayenizdir. YES Olasılık Tahmininiz (%) beklenen değeri, avantajı ve Kelly hesabını besler; bu sizin tahmininizdir, piyasanın değil. İsteğe bağlı Gelecekteki YES Fiyatından Hedge alanı, bahsi daha sonra karşı tarafta dengelemeyi modeller: hedge'i atlamak için boş bırakın. YES ve NO hisselerinin her birinin 1 dolardan kapandığı ikili Polymarket tarzı piyasalar için tasarlanmıştır.`,
          `YES fiyatı kesinlikle 0 ile 1 arasında, bahis tutarı sıfırdan büyük, olasılıklar ise yüzde 0 ile 100 arasında olmalıdır; bu aralık dışındaki değerler "geçerli değer girin" mesajı gösterir. Araç tek bir ikili piyasayı modeller ve hisselerin tam olarak 1 dolardan geri alındığını varsayar; Polymarket'in kazançlardan aldığı yüzde 2 ücreti, gas veya slippage'ı düşmez, bu yüzden kâr ve EV'yi brüt olarak ele alın. Büyüklük disiplini için önerilen bahsi <a href="/trade-expectancy-calculator/#kelly-calculator">Kelly kriteri hesaplayıcımızla</a> karşılaştırın ve piyasalar arası yanlış fiyatlamaları <a href="/arbitrage-calculator/">arbitraj hesaplayıcısıyla</a> tespit edin.`
        ],
      },
      hi: {
        quickAnswer: `पेआउट, अपेक्षित मूल्य और एज देखने के लिए Polymarket का YES मूल्य (0–1), अपनी बेट का आकार और अपना खुद का प्रायिकता अनुमान दर्ज करें। उदाहरण: $0.65 पर YES में $500 से 769.23 शेयर मिलते हैं जो YES में सुलझने पर $769.23 देते हैं, यानी +$269.23 लाभ। अगर आप मानते हैं कि YES वास्तव में 70% है, तो आपका EV +$38.46 (+7.69%) है, बाजार पर +5% एज।`,
        how: [
          `यह Polymarket ऑड्स कैलकुलेटर एक प्रेडिक्शन-मार्केट शेयर मूल्य को उन संख्याओं में बदल देता है जिनकी आपको बेट लगाने के लिए वास्तव में जरूरत है। चूंकि हर जीतने वाला YES या NO शेयर ठीक $1 USDC में भुनाया जाता है, YES मूल्य ही निहित प्रायिकता का काम करता है: $0.65 का मतलब बाजार घटना को 65% आंकता है, और NO मूल्य बस 1 − YES है। आपकी बेट और साइड प्राइस से यह खरीदे गए शेयर (बेट ÷ मूल्य), जीतने पर पेआउट, जीतने पर लाभ और हारने पर हानि निकालता है, फिर उसी मूल्य को डेसिमल, अमेरिकन और फ्रैक्शनल ऑड्स में दोबारा दिखाता है।`,
          `एज विश्लेषण ही इसकी असली ताकत है। आप अपना खुद का YES प्रायिकता अनुमान देते हैं और टूल इसकी तुलना बाजार की निहित प्रायिकता से करके अपेक्षित मूल्य = (वास्तविक प्रायिकता × लाभ) − (हारने की प्रायिकता × बेट) निकालता है, साथ ही आपका प्रतिशत एज और +EV / नेगेटिव EV रेटिंग देता है। यह केली क्राइटेरियन, f = (b·p − q) ÷ b, भी चलाता है ताकि लगाने योग्य बैंकरोल का अंश सुझाया जा सके, और एक वैकल्पिक हेज गणना जो बाद के मूल्य पर विपरीत पक्ष खरीदकर दोनों परिणामों में लाभ लॉक करती है।`
        ],
        inputs: [
          `बेट साइड YES या NO के बीच बदलता है; YES मार्केट प्राइस (USD, 0–1) वह शेयर मूल्य है जो आप चुकाते हैं; बेट साइज (USD) आपकी पूंजी है। आपका YES प्रायिकता अनुमान (%) EV, एज और केली गणना को चलाता है; यह आपका पूर्वानुमान है, बाजार का नहीं। वैकल्पिक भविष्य के YES मूल्य पर हेज फील्ड बाद में विपरीत पक्ष पर बेट को संतुलित करने को मॉडल करता है: हेज छोड़ने के लिए इसे खाली छोड़ दें। बाइनरी Polymarket-शैली बाजारों के लिए बना है जहां YES और NO शेयर $1 पर सेटल होते हैं।`,
          `YES मूल्य सख्ती से 0 और 1 के बीच, बेट साइज़ शून्य से अधिक, और प्रायिकता 0 और 100% के बीच होनी चाहिए; इस सीमा के बाहर के मान "मान्य इनपुट दर्ज करें" संदेश दिखाते हैं। टूल एकल बाइनरी बाजार को मॉडल करता है और मानता है कि शेयर ठीक $1 पर भुनाए जाते हैं; यह अधिकांश श्रेणियों में खरीदते समय लगने वाला Polymarket का taker शुल्क (जीत पर कोई शुल्क नहीं), गैस या स्लिपेज नहीं घटाता, इसलिए लाभ और EV को सकल मानें। आकार अनुशासन के लिए सुझाई गई बेट की जांच हमारे <a href="/trade-expectancy-calculator/#kelly-calculator">केली क्राइटेरियन कैलकुलेटर</a> से करें, और बाजारों के बीच गलत मूल्य निर्धारण <a href="/arbitrage-calculator/">आर्बिट्राज कैलकुलेटर</a> से पकड़ें।`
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
      es: {
        quickAnswer: `Introduce el importe del pago en sats, la tarifa base de un canal, la tasa ppm y el número de saltos para estimar la comisión de enrutamiento Lightning. Ejemplo: un pago de 100.000 sats por 3 saltos con 1 sat base + 100 ppm cuesta 11 sats por salto = 33 sats en total (~$0,02 a $50.000/BTC), solo el 0,033% del pago y ~94,1% más barato que una comisión on-chain típica de 560 sats (4 sat/vB, el extremo alto del rango habitual de 1–4 sat/vB en diciembre de 2026).`,
        how: [
          `Esta calculadora estima cuánto cuesta enrutar un pago de Bitcoin por la Lightning Network en lugar de liquidarlo on-chain. Cada nodo de reenvío cobra una tarifa base fija más una tasa proporcional, así que el coste por salto es tarifa_base + (importe por ppm dividido entre 1.000.000). Convierte la tarifa base que introduces en milisatoshis a sats (msat / 1000), suma la parte proporcional y multiplica la comisión por salto por tu número de saltos para obtener la comisión total de enrutamiento en sats y en USD.`,
          `Junto al total muestra la comisión por salto, la comisión como porcentaje del pago y una valoración de Insignificante a Comisión % alta. Luego compara con una transacción on-chain típica (se asumen 560 sats: 4 sats/vB en un gasto de 140 vB, el extremo alto del rango habitual de 1–4 sats/vB en diciembre de 2026; cuando el mempool se llena, la tarifa puede saltar a 50 sats/vB o más, unos 7.000 sats o $3,50 a $50.000/BTC) e informa tu ahorro porcentual frente a liquidar en la capa 1. Para convertir cualquier cifra en sats a dólares u otra moneda, combínala con nuestro <a href="/converter/">conversor de cripto</a>.`
        ],
        inputs: [
          `El Importe del Pago (sats) es el valor que envías; la Tarifa Base se introduce en milisatoshis (1.000 msat = 1 sat) y es el cargo fijo por canal; la Tasa PPM es la comisión proporcional en partes por millón, así que 100 ppm equivale al 0,01% del importe; el Número de Saltos es cuántos nodos de reenvío hay en la ruta; y el Precio BTC (USD) convierte la comisión en sats a dólares. Los escenarios rápidos cubren Strike, Wallet of Satoshi, Phoenix y una propina mínima.`,
          `El modelo asume que cada salto cobra la misma tarifa base y ppm que introdujiste, lo cual es una simplificación — las rutas reales mezclan políticas de distintos nodos, y la búsqueda de ruta puede elegir canales más baratos o más caros. La comparación on-chain usa una estimación fija de 560 sats, así que las comisiones reales del mempool varían con la congestión. Los nodos propios pueden enrutar a coste casi nulo, mientras que las carteras custodiales suelen añadir un diferencial del 0,1–1% sobre la comisión bruta de enrutamiento, que esta herramienta no incluye.`
        ],
      },
      pt: {
        quickAnswer: `Insira o valor do pagamento em sats, a taxa base de um canal, a taxa ppm e o número de saltos para estimar a taxa de roteamento Lightning. Exemplo: um pagamento de 100.000 sats por 3 saltos com 1 sat base + 100 ppm custa 11 sats por salto = 33 sats no total (~$0,02 a $50.000/BTC), apenas 0,033% do pagamento e ~94,1% mais barato que uma taxa on-chain típica de 560 sats (4 sat/vB, o topo da faixa habitual de 1–4 sat/vB em dezembro de 2026).`,
        how: [
          `Esta calculadora estima quanto custa rotear um pagamento de Bitcoin pela Lightning Network em vez de liquidar on-chain. Cada nó de encaminhamento cobra uma taxa base fixa mais uma taxa proporcional, então o custo por salto é taxa_base + (valor vezes ppm dividido por 1.000.000). Ela converte a taxa base que você insere em milissatoshis para sats (msat / 1000), soma a parte proporcional e multiplica a taxa por salto pelo seu número de saltos para obter a taxa total de roteamento em sats e em USD.`,
          `Junto ao total ela mostra a taxa por salto, a taxa como porcentagem do pagamento e uma classificação de Insignificante a Taxa % alta. Depois compara com uma transação on-chain típica (assumida em 560 sats: 4 sats/vB num gasto de 140 vB, o topo da faixa habitual de 1–4 sats/vB em dezembro de 2026; quando o mempool enche, a taxa pode saltar para 50 sats/vB ou mais, cerca de 7.000 sats ou $3,50 a $50.000/BTC) e relata sua economia percentual frente a liquidar na camada 1. Para converter qualquer valor em sats para dólares ou outra moeda, combine com nosso <a href="/converter/">conversor de cripto</a>.`
        ],
        inputs: [
          `O Valor do Pagamento (sats) é o que você envia; a Taxa Base é inserida em milissatoshis (1.000 msat = 1 sat) e representa o encargo fixo por canal; a Taxa PPM é a taxa proporcional em partes por milhão, então 100 ppm equivale a 0,01% do valor; o Número de Saltos é quantos nós de encaminhamento há na rota; e o Preço BTC (USD) converte a taxa em sats para dólares. Os cenários rápidos cobrem Strike, Wallet of Satoshi, Phoenix e uma gorjeta mínima.`,
          `O modelo assume que cada salto cobra a mesma taxa base e ppm que você inseriu, o que é uma simplificação — rotas reais misturam políticas de nós diferentes, e a busca de caminho pode escolher canais mais baratos ou mais caros. A comparação on-chain usa uma estimativa fixa de 560 sats, então as taxas reais do mempool variam com o congestionamento. Nós próprios podem rotear a custo quase nulo, enquanto carteiras custodiais costumam adicionar um spread de 0,1–1% sobre a taxa bruta de roteamento, que esta ferramenta não inclui.`
        ],
      },
      tr: {
        quickAnswer: `Bir Lightning yönlendirme ücretini boyutlandırmak için ödeme tutarını sats cinsinden, bir kanalın taban ücretini, ppm oranını ve atlama sayısını girin. Örnek: 1 sat taban + 100 ppm ile 3 atlamada 100.000 satlık bir ödeme atlama başına 11 sat = toplam 33 sat tutar (50.000 dolar/BTC'de ~0,02 dolar), ödemenin yalnızca yüzde 0,033'ü ve tipik 560 satlık (4 sat/vB; Aralık 2026'da olağan 1–4 sat/vB aralığının üst ucu) zincir-üstü ücretten ~yüzde 94,1 daha ucuzdur.`,
        how: [
          `Bu hesaplayıcı, bir Bitcoin ödemesini zincir üstünde sonuçlandırmak yerine Lightning Network üzerinden yönlendirmenin maliyetini tahmin eder. Her iletim düğümü sabit bir taban ücreti artı orantısal bir oran alır, bu yüzden atlama başına maliyet taban_ücreti + (tutar çarpı ppm bölü 1.000.000) olur. Milisatoshi cinsinden girdiğiniz taban ücretini sats'e çevirir (msat / 1000), orantısal kısmı ekler ve atlama başına ücreti atlama sayınızla çarparak toplam yönlendirme ücretini sats ve USD cinsinden verir.`,
          `Toplamın yanında atlama başına ücreti, ödemenin yüzdesi olarak ücreti ve Önemsiz'den Yüksek ücret yüzdesine kadar bir derecelendirme gösterir. Ardından tipik bir zincir-üstü işlemle karşılaştırır (140 vB'lik bir harcamada 4 sats/vB ile 560 sat varsayılır — Aralık 2026'da olağan 1–4 sats/vB aralığının üst ucu; mempool dolduğunda oran 50 sats/vB veya üzerine sıçrayabilir, bu da 50.000 dolar/BTC'de yaklaşık 7.000 sat ya da 3,50 dolar eder) ve katman 1'de sonuçlandırmaya kıyasla yüzde tasarrufunuzu bildirir. Herhangi bir sat tutarını dolara veya başka bir para birimine çevirmek için <a href="/converter/">kripto dönüştürücümüz</a> ile birlikte kullanın.`
        ],
        inputs: [
          `Ödeme Tutarı (sats) gönderdiğiniz değerdir; Taban Ücreti milisatoshi cinsinden girilir (1.000 msat = 1 sat) ve kanal başına sabit ücreti temsil eder; PPM Oranı milyonda parça cinsinden orantısal ücrettir, yani 100 ppm tutarın yüzde 0,01'ine eşittir; Atlama Sayısı rota üzerinde kaç iletim düğümü olduğudur; ve BTC Fiyatı (USD) sat ücretini dolara çevirir. Hızlı senaryolar Strike, Wallet of Satoshi, Phoenix ve minik bir bahşişi kapsar.`,
          `Model, her atlamanın girdiğiniz aynı taban ücreti ve ppm'i aldığını varsayar; bu bir basitleştirmedir — gerçek rotalar farklı düğüm politikalarını harmanlar ve yol bulma daha ucuz veya daha pahalı kanallar seçebilir. Zincir-üstü karşılaştırma sabit 560 satlık bir tahmin kullanır, bu yüzden gerçek mempool ücretleri tıkanıklıkla değişir. Kendi barındırdığınız düğümler neredeyse sıfır maliyetle yönlendirebilirken, saklamalı cüzdanlar genellikle ham yönlendirme ücretinin üstüne yüzde 0,1–1 fark ekler ki bu araç bunu içermez.`
        ],
      },
      hi: {
        quickAnswer: `Lightning रूटिंग शुल्क का अनुमान लगाने के लिए भुगतान राशि sats में, चैनल का बेस शुल्क, ppm दर और हॉप्स की संख्या दर्ज करें। उदाहरण: 1 sat बेस + 100 ppm पर 3 हॉप्स में 100,000-sat का भुगतान प्रति हॉप 11 sat = कुल 33 sat ($50,000/BTC पर ~$0.02) खर्च करता है, जो भुगतान का केवल 0.033% है और सामान्य 560-sat (4 sat/vB, दिसंबर 2026 की सामान्य 1–4 sat/vB रेंज का ऊपरी छोर) ऑन-चेन शुल्क से ~94.1% सस्ता है।`,
        how: [
          `यह कैलकुलेटर अनुमान लगाता है कि किसी Bitcoin भुगतान को ऑन-चेन निपटाने के बजाय Lightning Network पर रूट करने में कितना खर्च आता है। हर फॉरवर्डिंग नोड एक स्थिर बेस शुल्क और एक आनुपातिक दर लेता है, इसलिए प्रति-हॉप लागत बेस_शुल्क + (राशि गुणा ppm भाग 1,000,000) होती है। यह आपके द्वारा मिलीसातोशी में दर्ज बेस शुल्क को sats में बदलता है (msat / 1000), आनुपातिक भाग जोड़ता है, और प्रति-हॉप शुल्क को आपकी हॉप्स संख्या से गुणा करके कुल रूटिंग शुल्क sats और USD में देता है।`,
          `कुल के साथ यह प्रति-हॉप शुल्क, भुगतान के प्रतिशत के रूप में शुल्क, और नगण्य से उच्च शुल्क % तक की रेटिंग दिखाता है। फिर यह एक सामान्य ऑन-चेन लेनदेन से तुलना करता है (560 sats माना गया: 140-vB खर्च पर 4 sats/vB, दिसंबर 2026 की सामान्य 1–4 sats/vB रेंज का ऊपरी छोर; mempool भरने पर दर 50 sats/vB या उससे ऊपर जा सकती है, यानी $50,000/BTC पर लगभग 7,000 sats या $3.50) और लेयर 1 पर निपटान की तुलना में आपकी प्रतिशत बचत बताता है। किसी भी sat राशि को डॉलर या अन्य मुद्रा में बदलने के लिए हमारे <a href="/converter/">क्रिप्टो कनवर्टर</a> के साथ इस्तेमाल करें।`
        ],
        inputs: [
          `भुगतान राशि (sats) वह मूल्य है जो आप भेज रहे हैं; बेस शुल्क मिलीसातोशी में दर्ज होता है (1,000 msat = 1 sat) और प्रति चैनल स्थिर शुल्क दर्शाता है; PPM दर पार्ट्स प्रति मिलियन में आनुपातिक शुल्क है, इसलिए 100 ppm राशि के 0.01% के बराबर है; हॉप्स की संख्या बताती है कि रूट पर कितने फॉरवर्डिंग नोड हैं; और BTC मूल्य (USD) sat शुल्क को डॉलर में बदलता है। त्वरित परिदृश्य Strike, Wallet of Satoshi, Phoenix और एक छोटी टिप को कवर करते हैं।`,
          `मॉडल मानता है कि हर हॉप वही बेस शुल्क और ppm लेता है जो आपने दर्ज किया — यह एक सरलीकरण है, क्योंकि असली रूट अलग-अलग नोड नीतियों को मिलाते हैं और पाथफाइंडिंग सस्ते या महंगे चैनल चुन सकती है। ऑन-चेन तुलना स्थिर 560-sat अनुमान का उपयोग करती है, इसलिए वास्तविक mempool शुल्क भीड़भाड़ के साथ बदलते हैं। स्व-होस्टेड नोड लगभग शून्य लागत पर रूट कर सकते हैं, जबकि कस्टोडियल वॉलेट अक्सर कच्चे रूटिंग शुल्क के ऊपर 0.1–1% स्प्रेड जोड़ते हैं, जिसे यह टूल शामिल नहीं करता।`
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
      es: {
        quickAnswer: `Introduce un depósito, APY de suministro, APR de préstamo, LTV objetivo, LTV de liquidación y un número de bucles para ver el rendimiento DeFi amplificado. Ejemplo: $10.000 al 6% de suministro, 4% de préstamo, 60% de LTV en 3 bucles genera 2,18× de apalancamiento ($21.760 de colateral, $11.760 prestados), elevando el APR neto del 6% a cerca de +8,35% — con liquidación solo si el colateral cae ~36%.`,
        how: [
          `Esta calculadora modela la estrategia DeFi de depositar colateral, pedir prestado contra él a un LTV objetivo, volver a depositar lo prestado y repetir para amplificar el rendimiento. A partir de tu depósito inicial y el LTV por bucle suma una serie geométrica — colateral total = depósito × (1 − LTV^(bucles+1)) / (1 − LTV) — para derivar el apalancamiento efectivo, el colateral total, lo prestado total y el patrimonio neto. El apalancamiento máximo teórico a cualquier LTV es 1 / (1 − LTV), así que un 80% de LTV se acerca a 5×.`,
          `La cifra principal es el APR neto: rendimiento bruto del suministro (colateral total × APY de suministro) menos el coste del préstamo (total prestado × APR de préstamo), dividido por tu depósito. También muestra el multiplicador de rendimiento frente a un suministro sin apalancar, el gas único de todos los bucles (coste de gas por bucle multiplicado por el número de bucles) y un panel de liquidación completo — LTV actual, factor de salud (LTV de liquidación ÷ LTV actual) y la caída de colateral que dispara la liquidación. Compara una posición única con nuestra <a href="/leverage-calculator/">calculadora de apalancamiento</a>.`
        ],
        inputs: [
          `El depósito inicial (USD) inicia el bucle; el APY de suministro es lo que gana tu colateral y el APR de préstamo es lo que cuesta la deuda — el diferencial entre ambos hace que el looping sea rentable o un carry negativo. El LTV objetivo por bucle fija cuánto pides prestado cada ronda (chips de 30 a 80%), el LTV de liquidación es el umbral de peligro del protocolo y el número de bucles (0–20) controla cuántas veces recurres. El coste de gas por bucle es el gasto único completo de un bucle (préstamo más nuevo depósito) y se multiplica por el número de bucles.`,
          `La calculadora asume un LTV constante y tasas planas en cada bucle, así que es una estimación de estado estable, no un rastreador de posición en vivo. El LTV de liquidación debe superar al LTV objetivo o no se devuelve resultado, y el LTV objetivo debe estar entre 0 y 95%. No modela cambios de tasa, retraso del oráculo ni depeg del activo, así que úsala para pares estable→estable o muy correlacionados y verifica con nuestra <a href="/liquidation-calculator/">calculadora de liquidación</a> antes de comprometer capital.`
        ],
      },
      pt: {
        quickAnswer: `Insira um depósito, APY de fornecimento, APR de empréstimo, LTV alvo, LTV de liquidação e um número de loops para ver o rendimento DeFi amplificado. Exemplo: $10.000 a 6% de fornecimento, 4% de empréstimo, 60% de LTV em 3 loops cria 2,18× de alavancagem ($21.760 de colateral, $11.760 emprestados), elevando o APR líquido de 6% para cerca de +8,35% — com liquidação só se o colateral cair ~36%.`,
        how: [
          `Esta calculadora modela a estratégia DeFi de depositar colateral, tomar emprestado contra ele a um LTV alvo, redepositar o valor tomado e repetir para amplificar o rendimento. A partir do seu depósito inicial e do LTV por loop, ela soma uma série geométrica — colateral total = depósito × (1 − LTV^(loops+1)) / (1 − LTV) — para derivar a alavancagem efetiva, o colateral total, o total emprestado e o patrimônio líquido. A alavancagem máxima teórica em qualquer LTV é 1 / (1 − LTV), então 80% de LTV chega perto de 5×.`,
          `O número principal é o APR líquido: rendimento bruto do fornecimento (colateral total × APY de fornecimento) menos o custo do empréstimo (total emprestado × APR de empréstimo), dividido pelo seu depósito. Ela também mostra o multiplicador de rendimento frente a um fornecimento sem alavancagem, o gás único de todos os loops (custo de gás por loop vezes o número de loops) e um painel de liquidação completo — LTV atual, fator de saúde (LTV de liquidação ÷ LTV atual) e a queda de colateral que dispara a liquidação. Compare uma posição única com nossa <a href="/leverage-calculator/">calculadora de alavancagem</a>.`
        ],
        inputs: [
          `O depósito inicial (USD) inicia o loop; o APY de fornecimento é o que seu colateral ganha e o APR de empréstimo é o que a dívida custa — o spread entre eles torna o looping lucrativo ou um carry negativo. O LTV alvo por loop define quanto você toma emprestado a cada rodada (chips de 30 a 80%), o LTV de liquidação é o limite de perigo do protocolo e o número de loops (0–20) controla quantas vezes você recursa. O custo de gás por loop é a despesa única completa de um loop (empréstimo mais novo depósito) e é multiplicado pelo número de loops.`,
          `A calculadora assume um LTV constante e taxas planas em cada loop, então é uma estimativa de estado estacionário, não um rastreador de posição ao vivo. O LTV de liquidação deve superar o LTV alvo ou nenhum resultado é retornado, e o LTV alvo deve ficar entre 0 e 95%. Ela não modela mudanças de taxa, atraso do oráculo ou depeg do ativo, então use-a para pares estável→estável ou fortemente correlacionados e verifique com nossa <a href="/liquidation-calculator/">calculadora de liquidação</a> antes de comprometer capital.`
        ],
      },
      tr: {
        quickAnswer: `Bir yatırım, arz APY'si, borç APR'si, hedef LTV, tasfiye LTV'si ve döngü sayısı girerek yükseltilmiş DeFi getirisini görün. Örnek: yüzde 6 arz, yüzde 4 borç, yüzde 60 LTV ile 3 döngüde 10.000 dolar, 2,18× kaldıraç oluşturur (21.760 dolar teminat, 11.760 dolar borç) ve net APR'yi yüzde 6'dan yaklaşık +8,35'e çıkarır — teminat ancak yüzde 36 düşerse tasfiye olur.`,
        how: [
          `Bu hesaplayıcı, teminat yatırma, hedef LTV'de buna karşı borçlanma, borçlanılanı yeniden yatırma ve getiriyi yükseltmek için bunu tekrarlama DeFi stratejisini modeller. Başlangıç yatırımınızdan ve döngü başına LTV'den bir geometrik seri toplar — toplam teminat = yatırım × (1 − LTV^(döngü+1)) / (1 − LTV) — ve böylece etkin kaldıracı, toplam teminatı, toplam borcu ve net özsermayeyi türetir. Herhangi bir LTV'de teorik maksimum kaldıraç 1 / (1 − LTV)'dir, bu yüzden yüzde 80 LTV yaklaşık 5× ile sınırlıdır.`,
          `Ana rakam net APR'dir: brüt arz getirisi (toplam teminat × arz APY'si) eksi borç maliyeti (toplam borç × borç APR'si), yatırımınıza bölünür. Ayrıca kaldıraçsız düz bir arza kıyasla getiri çarpanını, tüm döngülerdeki tek seferlik gazı (döngü başına gaz maliyeti çarpı döngü sayısı) ve tam bir tasfiye panelini gösterir — mevcut LTV, sağlık faktörü (tasfiye LTV'si ÷ mevcut LTV) ve tasfiyeyi tetikleyen teminat düşüşü. Tek bir pozisyonu <a href="/leverage-calculator/">kaldıraç hesaplayıcımız</a> ile karşılaştırın.`
        ],
        inputs: [
          `Başlangıç yatırımı (USD) döngüyü başlatır; arz APY'si teminatınızın kazandığı, borç APR'si ise borcun maliyetidir — ikisi arasındaki fark looping'i kârlı ya da negatif carry yapar. Döngü başına hedef LTV her turda ne kadar borçlandığınızı belirler (yüzde 30–80 hap düğmeleri), tasfiye LTV'si protokolün tehlike eşiğidir ve döngü sayısı (0–20) kaç kez tekrarladığınızı kontrol eder. Döngü başına gaz maliyeti, bir döngünün (borçlanma artı yeniden yatırma) tek seferlik toplam işlem gideridir ve döngü sayısıyla çarpılır.`,
          `Hesaplayıcı her döngüde sabit LTV ve sabit oranlar varsayar, bu yüzden canlı bir pozisyon izleyici değil, durağan durum tahminidir. Tasfiye LTV'si hedef LTV'yi aşmalıdır yoksa sonuç dönmez ve hedef LTV 0 ile yüzde 95 arasında olmalıdır. Oran değişimlerini, oracle gecikmesini veya varlık depeg'ini modellemez, bu yüzden onu stabil→stabil veya sıkı korelasyonlu çiftler için kullanın ve sermaye yatırmadan önce <a href="/liquidation-calculator/">tasfiye hesaplayıcımız</a> ile doğrulayın.`
        ],
      },
      hi: {
        quickAnswer: `बढ़ा हुआ DeFi यील्ड देखने के लिए एक डिपॉजिट, सप्लाई APY, बॉरो APR, टार्गेट LTV, लिक्विडेशन LTV और लूप संख्या दर्ज करें। उदाहरण: 6% सप्लाई, 4% बॉरो, 60% LTV पर 3 लूप में $10,000, 2.18× लेवरेज बनाता है ($21,760 कोलैटरल, $11,760 उधार), नेट APR को 6% से करीब +8.35% तक बढ़ाता है — लिक्विडेशन तभी जब कोलैटरल ~36% गिरे।`,
        how: [
          `यह कैलकुलेटर DeFi रणनीति को मॉडल करता है: कोलैटरल जमा करना, टार्गेट LTV पर उसके विरुद्ध उधार लेना, उधार लिए को फिर से जमा करना और यील्ड बढ़ाने के लिए दोहराना। आपके शुरुआती डिपॉजिट और प्रति लूप LTV से यह एक ज्यामितीय श्रेणी जोड़ता है — कुल कोलैटरल = डिपॉजिट × (1 − LTV^(लूप+1)) / (1 − LTV) — और इससे प्रभावी लेवरेज, कुल कोलैटरल, कुल उधार और नेट इक्विटी निकालता है। किसी भी LTV पर सैद्धांतिक अधिकतम लेवरेज 1 / (1 − LTV) है, इसलिए 80% LTV लगभग 5× पर सीमित है।`,
          `मुख्य आंकड़ा नेट APR है: ग्रॉस सप्लाई यील्ड (कुल कोलैटरल × सप्लाई APY) माइनस बॉरो लागत (कुल उधार × बॉरो APR), आपके डिपॉजिट से भाग। यह बिना लेवरेज वाली सादी सप्लाई की तुलना में यील्ड मल्टीप्लायर, सभी लूप का एक-बार गैस (प्रति लूप गैस लागत गुणा लूप की संख्या) और पूरा लिक्विडेशन पैनल भी दिखाता है — मौजूदा LTV, हेल्थ फैक्टर (लिक्विडेशन LTV ÷ मौजूदा LTV) और वह कोलैटरल गिरावट जो लिक्विडेशन ट्रिगर करती है। किसी एकल पोजीशन की तुलना हमारे <a href="/leverage-calculator/">लेवरेज कैलकुलेटर</a> से करें।`
        ],
        inputs: [
          `शुरुआती डिपॉजिट (USD) लूप शुरू करता है; सप्लाई APY वह है जो आपका कोलैटरल कमाता है और बॉरो APR वह है जो कर्ज पर लगता है — इन दोनों के बीच का स्प्रेड looping को लाभदायक या नेगेटिव कैरी बनाता है। प्रति लूप टार्गेट LTV तय करता है कि हर राउंड कितना उधार लेते हैं (30–80% चिप्स), लिक्विडेशन LTV प्रोटोकॉल की खतरे की सीमा है, और लूप की संख्या (0–20) तय करती है कि आप कितनी बार दोहराते हैं। प्रति लूप गैस लागत एक लूप (उधार और दोबारा जमा) का पूरा एक-बार का लेनदेन खर्च है, जिसे लूप की संख्या से गुणा किया जाता है।`,
          `कैलकुलेटर हर लूप में स्थिर LTV और सपाट दरें मानता है, इसलिए यह एक स्थिर-अवस्था अनुमान है, लाइव पोजीशन ट्रैकर नहीं। लिक्विडेशन LTV टार्गेट LTV से अधिक होना चाहिए वरना कोई परिणाम नहीं मिलता, और टार्गेट LTV 0 से 95% के बीच होना चाहिए। यह दर बदलाव, ऑरेकल देरी या एसेट डिपेग को मॉडल नहीं करता, इसलिए इसे स्टेबल→स्टेबल या मजबूती से सहसंबंधित जोड़ों के लिए उपयोग करें और पूंजी लगाने से पहले हमारे <a href="/liquidation-calculator/">लिक्विडेशन कैलकुलेटर</a> से सत्यापित करें।`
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