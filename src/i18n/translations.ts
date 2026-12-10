import type { Lang } from './utils';

interface Translations {
    // Header / Nav
    siteName: string;
    allCalculators: string;
    allCategoryCalculators: string;
    home: string;

    // Calculator names
    profitCalculator: string;
    cryptoConverter: string;
    miningCalculator: string;
    dcaCalculator: string;
    taxCalculator: string;
    whatIfCalculator: string;
    positionSizeCalculator: string;
    liquidationCalculator: string;
    fundingRateCalculator: string;
    tpSlCalculator: string;
    marginCalculator: string;
    leverageCalculator: string;
    ilCalculator: string;
    compoundCalculator: string;
    stakingCalculator: string;
    gasCalculator: string;
    portfolioCalculator: string;
    loanCalculator: string;
    breakEvenCalculator: string;
    pipCalculator: string;

    // Homepage
    heroTitle: string;
    heroSubtitle: string;
    popularCalculators: string;
    whyCryptoCalk: string;
    freeForever: string;
    freeForeverDesc: string;
    noSignup: string;
    noSignupDesc: string;
    darkMode: string;
    darkModeDesc: string;
    mobileReady: string;
    mobileReadyDesc: string;
    allToolsTitle: string;

    // Calculator short descriptions
    profitDesc: string;
    converterDesc: string;
    miningDesc: string;
    dcaDesc: string;
    taxDesc: string;
    whatIfDesc: string;
    positionSizeDesc: string;
    liquidationDesc: string;
    fundingRateDesc: string;
    tpSlDesc: string;
    marginDesc: string;
    leverageDesc: string;
    ilDesc: string;
    compoundDesc: string;
    stakingDesc: string;
    gasDesc: string;
    portfolioDesc: string;
    loanDesc: string;
    breakEvenDesc: string;
    pipDesc: string;

    // Homepage categories
    catProfitLoss: string;
    catProfitLossDesc: string;
    catConverters: string;
    catConvertersDesc: string;
    catMining: string;
    catMiningDesc: string;
    catDefiYield: string;
    catDefiYieldDesc: string;
    catTaxReporting: string;
    catTaxReportingDesc: string;
    catInvestment: string;
    catInvestmentDesc: string;
    catTradingTools: string;
    catTradingToolsDesc: string;
    catGasFees: string;
    catGasFeesDesc: string;
    browseAllTools: string;
    startCalculating: string;
    allCategories: string;
    allCategoriesSubtitle: string;
    nCalculators: string;
    searchPlaceholder: string;
    searchFieldLabel: string;
    clearSearch: string;
    resultsFoundSuffix: string;
    noResultsTitle: string;
    noResultsHint: string;
    languageStat: string;
    adsStat: string;
    loadTimeStat: string;
    tagPopular: string;
    tagTrending: string;

    // Common UI
    calculate: string;
    reset: string;
    loading: string;
    error: string;
    result: string;
    disclaimer: string;

    // Footer
    trustTitle: string;
    privacyPolicy: string;
    editorialPolicy: string;
    methodologyPolicy: string;
    footerText: string;
    footerTagline: string;
    footerCoreCalculators: string;
    footerExplore: string;
    footerTrustLegal: string;
    footerAboutUs: string;
    footerContactUs: string;
    footerTerms: string;
    footerUpdates: string;
    footerDisclaimer: string;
}

const translations: Record<Lang, Translations> = {
    en: {
        siteName: 'CryptoCalk',
        allCalculators: '← All Calculators',
        allCategoryCalculators: '← All {category} calculators',
        home: 'Home',
        profitCalculator: 'Profit Calculator',
        cryptoConverter: 'Crypto Converter',
        miningCalculator: 'Mining Calculator',
        dcaCalculator: 'DCA Calculator',
        taxCalculator: 'Tax Calculator',
        whatIfCalculator: 'What If Calculator',
        positionSizeCalculator: 'Position Size Calculator',
        liquidationCalculator: 'Liquidation Calculator',
        fundingRateCalculator: 'Funding Rate Calculator',
        tpSlCalculator: 'TP/SL Calculator',
        marginCalculator: 'Margin Calculator',
        leverageCalculator: 'Leverage Calculator',
        ilCalculator: 'Impermanent Loss Calculator',
        compoundCalculator: 'Compound Interest Calculator',
        stakingCalculator: 'Staking Rewards Calculator',
        gasCalculator: 'Gas Fee Calculator',
        portfolioCalculator: 'Portfolio Allocation Calculator',
        loanCalculator: 'Crypto Loan Calculator',
        breakEvenCalculator: 'Break-Even Calculator',
        pipCalculator: 'Pip / Tick Value Calculator',
        heroTitle: 'Crypto Calculators That Actually Help',
        heroSubtitle: 'Free, fast, no signup. Calculate profits, convert crypto, simulate DCA strategies, estimate taxes — all in one place.',
        popularCalculators: 'Popular Calculators',
        whyCryptoCalk: 'Why CryptoCalk?',
        freeForever: 'Free Forever',
        freeForeverDesc: 'No subscriptions, no hidden fees. Every calculator is 100% free.',
        noSignup: 'No Signup',
        noSignupDesc: 'Start calculating immediately. No account needed.',
        darkMode: 'Dark Mode',
        darkModeDesc: 'Easy on the eyes with a beautiful dark theme.',
        mobileReady: 'Mobile Ready',
        mobileReadyDesc: 'Works perfectly on phones, tablets, and desktops.',
        allToolsTitle: 'All Tools',
        profitDesc: 'Calculate your crypto gains, losses, and ROI instantly.',
        converterDesc: 'Convert between 500+ cryptocurrencies and fiat.',
        miningDesc: 'Estimate Bitcoin mining profitability with real-time data.',
        dcaDesc: 'Simulate dollar-cost averaging strategies with historical data.',
        taxDesc: 'Estimate crypto taxes by country with capital gains breakdown.',
        whatIfDesc: 'See what your investment would be worth if you bought earlier.',
        positionSizeDesc: 'Calculate optimal trade size based on risk management rules.',
        liquidationDesc: 'Calculate when your leveraged position will be liquidated on Binance, Bybit, or OKX.',
        fundingRateDesc: 'Calculate the cost of holding perpetual futures positions based on funding rates.',
        tpSlDesc: 'Plan take-profit and stop-loss levels with R:R ratio and partial TPs.',
        marginDesc: 'Calculate required margin, margin level, and margin call price for leveraged positions.',
        leverageDesc: 'See how leverage amplifies gains and losses with side-by-side comparison and scenario table.',
        ilDesc: 'Calculate impermanent loss for DeFi liquidity pools and see if fee earnings overcome IL vs HODLing.',
        compoundDesc: 'See how daily compounding grows your crypto staking and yield farming returns over time.',
        stakingDesc: 'Estimate daily, weekly, and monthly staking rewards for PoS coins with validator commissions.',
        gasDesc: 'Estimate gas costs across EVM networks for swaps, transfers, minting, and bridging.',
        portfolioDesc: 'Visualize portfolio weights, set target allocations, and get rebalancing suggestions.',
        loanDesc: 'Estimate crypto-backed loan costs, monthly interest, margin call and liquidation thresholds.',
        breakEvenDesc: 'Calculate the gain needed to recover from a loss, or the exit price that covers your trading fees.',
        pipDesc: 'Calculate the dollar value of each pip/tick move for your position size. Essential for TP/SL planning.',
        catProfitLoss: 'Profit & Loss',
        catProfitLossDesc: 'Track your crypto gains, losses, and ROI',
        catConverters: 'Converters',
        catConvertersDesc: 'Convert between crypto, fiat, and units',
        catMining: 'Mining',
        catMiningDesc: 'GPU, ASIC profitability and electricity costs',
        catDefiYield: 'DeFi & Yield',
        catDefiYieldDesc: 'Staking, farming, impermanent loss, APY',
        catTaxReporting: 'Tax & Reporting',
        catTaxReportingDesc: 'Estimate taxes and generate free reports',
        catInvestment: 'Investment',
        catInvestmentDesc: 'DCA, portfolio, market cap analysis',
        catTradingTools: 'Trading Tools',
        catTradingToolsDesc: 'Position size, liquidation, funding rates',
        catGasFees: 'Gas & Fees',
        catGasFeesDesc: 'Compare gas costs, exchange fees, bridges',
        browseAllTools: 'Browse All Tools',
        startCalculating: 'Start Calculating',
        allCategories: 'All Calculator Categories',
        allCategoriesSubtitle: 'Choose a category to find the right tool for your needs',
        nCalculators: 'calculators',
        searchPlaceholder: 'Search calculators...',
        searchFieldLabel: 'Search calculators',
        clearSearch: 'Clear Search',
        resultsFoundSuffix: 'results found',
        noResultsTitle: 'No calculators found',
        noResultsHint: 'Try a broader keyword or clear search to browse all tools.',
        languageStat: 'Languages',
        adsStat: 'Ads',
        loadTimeStat: 'Load Time',
        tagPopular: 'Popular',
        tagTrending: 'Trending',
        calculate: 'Calculate',
        reset: 'Reset',
        loading: 'Loading...',
        error: 'Error',
        result: 'Result',
        disclaimer: 'Past performance does not guarantee future results.',
        trustTitle: 'Trust',
        privacyPolicy: 'Privacy Policy',
        editorialPolicy: 'Editorial Policy',
        methodologyPolicy: 'How We Build Calculators',
        footerText: '© 2026 CryptoCalk. All rights reserved. Past performance does not guarantee future results.',
        footerTagline: 'Free cryptocurrency calculators for everyone.',
        footerCoreCalculators: 'Core Calculators',
        footerExplore: 'Explore',
        footerTrustLegal: 'Trust & Legal',
        footerAboutUs: 'About Us',
        footerContactUs: 'Contact Us',
        footerTerms: 'Terms of Service',
        footerUpdates: 'Updates',
        footerDisclaimer: '© 2026 CryptoCalk. All rights reserved. For informational purposes only — not financial advice.',
    },

    ru: {
        siteName: 'CryptoCalk',
        allCalculators: '← Все Калькуляторы',
        allCategoryCalculators: '← Все инструменты: {category}',
        home: 'Главная',
        profitCalculator: 'Калькулятор Прибыли',
        cryptoConverter: 'Крипто Конвертер',
        miningCalculator: 'Калькулятор Майнинга',
        dcaCalculator: 'DCA Калькулятор',
        taxCalculator: 'Налоговый Калькулятор',
        whatIfCalculator: 'Калькулятор «Что Если»',
        positionSizeCalculator: 'Калькулятор Размера Позиции',
        liquidationCalculator: 'Калькулятор Ликвидации',
        fundingRateCalculator: 'Калькулятор Ставки Финансирования',
        tpSlCalculator: 'Калькулятор TP/SL',
        marginCalculator: 'Калькулятор Маржи',
        leverageCalculator: 'Калькулятор Кредитного Плеча',
        ilCalculator: 'Калькулятор Непостоянных Потерь',
        compoundCalculator: 'Калькулятор Сложных Процентов',
        stakingCalculator: 'Калькулятор Вознаграждений за Стейкинг',
        gasCalculator: 'Калькулятор Комиссий За Газ',
        portfolioCalculator: 'Калькулятор Портфеля',
        loanCalculator: 'Калькулятор Крипто Займа',
        breakEvenCalculator: 'Калькулятор Точки Безубыточности',
        pipCalculator: 'Калькулятор Стоимости Пипса/Тика',
        heroTitle: 'Крипто Калькуляторы, Которые Реально Помогают',
        heroSubtitle: 'Бесплатно, быстро, без регистрации. Рассчитай прибыль, конвертируй крипту, симулируй DCA стратегии, оцени налоги — всё в одном месте.',
        popularCalculators: 'Популярные Калькуляторы',
        whyCryptoCalk: 'Почему CryptoCalk?',
        freeForever: 'Бесплатно Навсегда',
        freeForeverDesc: 'Никаких подписок, никаких скрытых комиссий. Каждый калькулятор 100% бесплатный.',
        noSignup: 'Без Регистрации',
        noSignupDesc: 'Начните считать сразу. Аккаунт не нужен.',
        darkMode: 'Тёмная Тема',
        darkModeDesc: 'Приятная для глаз тёмная тема.',
        mobileReady: 'Мобильная Версия',
        mobileReadyDesc: 'Отлично работает на телефонах, планшетах и компьютерах.',
        allToolsTitle: 'Все Инструменты',
        profitDesc: 'Рассчитайте прибыль, убытки и ROI мгновенно.',
        converterDesc: 'Конвертируйте между 500+ криптовалютами и фиатом.',
        miningDesc: 'Оцените прибыльность майнинга Bitcoin с актуальными данными.',
        dcaDesc: 'Симулируйте стратегии усреднения стоимости с историческими данными.',
        taxDesc: 'Оцените крипто налоги по стране с разбивкой по приросту капитала.',
        whatIfDesc: 'Узнайте, сколько бы стоили ваши инвестиции, если бы вы купили раньше.',
        positionSizeDesc: 'Рассчитайте оптимальный размер сделки на основе правил управления рисками.',
        liquidationDesc: 'Рассчитайте, когда ваша позиция с плечом будет ликвидирована на Binance, Bybit или OKX.',
        fundingRateDesc: 'Рассчитайте стоимость удержания позиции в бессрочных фьючерсах на основе ставки финансирования.',
        tpSlDesc: 'Планируйте уровни тейк-профита и стоп-лосса с соотношением R:R и частичными TP.',
        marginDesc: 'Рассчитайте требуемую маржу, уровень маржи и цену маржин-колла для позиции с плечом.',
        leverageDesc: 'Посмотрите, как плечо усиливает прибыль и убытки, с параллельным сравнением и таблицей сценариев.',
        ilDesc: 'Рассчитайте непостоянные потери для DeFi пулов ликвидности и узнайте, покрывают ли комиссии IL.',
        compoundDesc: 'Посмотрите, как ежедневное капитализация увеличивает доходы от стейкинга и фарминга.',
        stakingDesc: 'Оцените ежедневные, еженедельные и ежемесячные награды за стейкинг PoS монет с комиссиями валидаторов.',
        gasDesc: 'Оцените стоимость газа в EVM сетях для свопов, переводов, минта и бриджей.',
        portfolioDesc: 'Визуализируйте веса портфеля, задайте целевые аллокации и получите рекомендации по ребалансировке.',
        loanDesc: 'Оцените стоимость крипто-займов, ежемесячные проценты и пороги ликвидации.',
        breakEvenDesc: 'Рассчитайте прибыль для восстановления после убытка или цену выхода для покрытия комиссий.',
        pipDesc: 'Рассчитайте стоимость каждого пипса/тика в долларах для вашего размера позиции. Необходимо для планирования TP/SL.',
        catProfitLoss: 'Прибыль и Убытки',
        catProfitLossDesc: 'Отслеживайте свою прибыль, убытки и ROI',
        catConverters: 'Конвертеры',
        catConvertersDesc: 'Конвертация между крипто, фиатом и единицами',
        catMining: 'Майнинг',
        catMiningDesc: 'Прибыльность GPU, ASIC и стоимость электричества',
        catDefiYield: 'DeFi и Доходность',
        catDefiYieldDesc: 'Стейкинг, фарминг, непостоянные потери, APY',
        catTaxReporting: 'Налоги',
        catTaxReportingDesc: 'Оценка налогов и создание бесплатных отчётов',
        catInvestment: 'Инвестиции',
        catInvestmentDesc: 'DCA, портфель, анализ рыночной капитализации',
        catTradingTools: 'Инструменты Трейдинга',
        catTradingToolsDesc: 'Размер позиции, ликвидация, ставки финансирования',
        catGasFees: 'Газ и Комиссии',
        catGasFeesDesc: 'Сравнение стоимости газа, биржевых комиссий и мостов',
        browseAllTools: 'Все Инструменты',
        startCalculating: 'Начать Расчёт',
        allCategories: 'Все Категории Калькуляторов',
        allCategoriesSubtitle: 'Выберите категорию, чтобы найти нужный инструмент',
        nCalculators: 'калькуляторов',
        searchPlaceholder: 'Поиск калькуляторов...',
        searchFieldLabel: 'Поиск калькуляторов',
        clearSearch: 'Очистить поиск',
        resultsFoundSuffix: 'результатов найдено',
        noResultsTitle: 'Калькуляторы не найдены',
        noResultsHint: 'Попробуйте более общий запрос или очистите поиск, чтобы увидеть все инструменты.',
        languageStat: 'Языки',
        adsStat: 'Реклама',
        loadTimeStat: 'Время загрузки',
        tagPopular: 'Популярно',
        tagTrending: 'В тренде',
        calculate: 'Рассчитать',
        reset: 'Сбросить',
        loading: 'Загрузка...',
        error: 'Ошибка',
        result: 'Результат',
        disclaimer: 'Прошлые результаты не гарантируют будущих.',
        trustTitle: 'Доверие',
        privacyPolicy: 'Политика конфиденциальности',
        editorialPolicy: 'Редакционная политика',
        methodologyPolicy: 'Как мы строим калькуляторы',
        footerText: '© 2026 CryptoCalk. Все права защищены. Прошлые результаты не гарантируют будущих.',
        footerTagline: 'Бесплатные калькуляторы криптовалют для всех.',
        footerCoreCalculators: 'Основные Калькуляторы',
        footerExplore: 'Обзор',
        footerTrustLegal: 'Доверие и Правовая информация',
        footerAboutUs: 'О Нас',
        footerContactUs: 'Связаться с Нами',
        footerTerms: 'Условия Использования',
        footerUpdates: 'Обновления',
        footerDisclaimer: '© 2026 CryptoCalk. Все права защищены. Только для информационных целей — не является финансовой рекомендацией.',
    },
};

export function getTranslations(lang: Lang): Translations {
    return translations[lang] || translations.en;
}

export type { Translations };
