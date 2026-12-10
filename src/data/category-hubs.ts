import { getTranslations, type Translations } from '../i18n/translations';
import {
  DEFAULT_LANG,
  getLocalizedPath,
  type Lang,
} from '../i18n/utils';

type CalculatorTranslationKey =
  | 'profitCalculator'
  | 'cryptoConverter'
  | 'miningCalculator'
  | 'dcaCalculator'
  | 'taxCalculator'
  | 'whatIfCalculator'
  | 'positionSizeCalculator'
  | 'liquidationCalculator'
  | 'fundingRateCalculator'
  | 'tpSlCalculator'
  | 'marginCalculator'
  | 'leverageCalculator'
  | 'ilCalculator'
  | 'compoundCalculator'
  | 'stakingCalculator'
  | 'gasCalculator'
  | 'portfolioCalculator'
  | 'loanCalculator'
  | 'breakEvenCalculator'
  | 'pipCalculator';

type CategoryIcon =
  | 'TrendingUp'
  | 'ArrowLeftRight'
  | 'Pickaxe'
  | 'Sparkles'
  | 'Receipt'
  | 'PiggyBank'
  | 'BarChart3'
  | 'Zap';

interface CategoryToolConfig {
  name: string;
  href: `/${string}`;
  translationKey?: CalculatorTranslationKey;
}

interface CategoryConfig {
  slug:
    | 'profit-loss'
    | 'converters'
    | 'mining'
    | 'defi-yield'
    | 'tax-reporting'
    | 'investment'
    | 'trading-tools'
    | 'gas-fees';
  icon: CategoryIcon;
  color: string;
  featured: boolean;
  title: (t: Translations) => string;
  description: (t: Translations) => string;
  tools: CategoryToolConfig[];
}

const CATEGORY_CONFIGS: CategoryConfig[] = [
  {
    slug: 'profit-loss',
    icon: 'TrendingUp',
    color: '#10b981',
    featured: true,
    title: (t) => t.catProfitLoss,
    description: (t) => t.catProfitLossDesc,
    tools: [
      { name: 'Profit Calculator', href: '/profit-calculator', translationKey: 'profitCalculator' },
      { name: 'NFT Profit Calculator', href: '/nft-profit-calculator' },
      { name: 'What If Calculator', href: '/what-if', translationKey: 'whatIfCalculator' },
      { name: 'Break-Even Calculator', href: '/break-even-calculator', translationKey: 'breakEvenCalculator' },
    ],
  },
  {
    slug: 'converters',
    icon: 'ArrowLeftRight',
    color: '#3b82f6',
    featured: true,
    title: (t) => t.catConverters,
    description: (t) => t.catConvertersDesc,
    tools: [
      { name: 'Crypto Converter', href: '/converter', translationKey: 'cryptoConverter' },
      { name: 'Satoshi Converter', href: '/satoshi-converter' },
      { name: 'Gwei Converter', href: '/gwei-converter' },
      { name: 'Hashrate Converter', href: '/hashrate-converter' },
    ],
  },
  {
    slug: 'mining',
    icon: 'Pickaxe',
    color: '#f59e0b',
    featured: true,
    title: (t) => t.catMining,
    description: (t) => t.catMiningDesc,
    tools: [
      { name: 'Bitcoin Mining Calculator', href: '/mining-calculator', translationKey: 'miningCalculator' },
      { name: 'GPU Mining Calculator', href: '/gpu-mining-calculator' },
      { name: 'ASIC Mining Calculator', href: '/asic-mining-calculator' },
      { name: 'Difficulty Calculator', href: '/difficulty-calculator' },
      { name: 'Hashrate Converter', href: '/hashrate-converter' },
      { name: 'Bitcoin Halving Calculator', href: '/halving-calculator' },
    ],
  },
  {
    slug: 'defi-yield',
    icon: 'Sparkles',
    color: '#8b5cf6',
    featured: true,
    title: (t) => t.catDefiYield,
    description: (t) => t.catDefiYieldDesc,
    tools: [
      { name: 'Staking Rewards Calculator', href: '/staking-calculator', translationKey: 'stakingCalculator' },
      { name: 'Impermanent Loss Calculator', href: '/impermanent-loss-calculator', translationKey: 'ilCalculator' },
      { name: 'Compound Interest Calculator', href: '/compound-calculator', translationKey: 'compoundCalculator' },
      { name: 'APY vs APR Calculator', href: '/apy-apr-calculator' },
      { name: 'Yield Farming Calculator', href: '/yield-farming-calculator' },
      { name: 'Uniswap Fee Calculator', href: '/uniswap-calculator' },
      { name: 'Crypto Loan Calculator', href: '/crypto-loan-calculator', translationKey: 'loanCalculator' },
      { name: 'Validator Economics', href: '/validator-calculator/' },
      { name: 'Looping / Recursive Lending', href: '/looping-yield-calculator/' },
    ],
  },
  {
    slug: 'tax-reporting',
    icon: 'Receipt',
    color: '#ef4444',
    featured: false,
    title: (t) => t.catTaxReporting,
    description: (t) => t.catTaxReportingDesc,
    tools: [
      { name: 'Crypto Tax Calculator', href: '/tax-calculator', translationKey: 'taxCalculator' },
      { name: 'Airdrop Calculator', href: '/airdrop-calculator' },
      { name: 'Tax Loss Harvesting', href: '/tax-loss-harvesting-calculator/' },
      { name: 'Inheritance Tax Calculator', href: '/inheritance-tax-calculator/' },
    ],
  },
  {
    slug: 'investment',
    icon: 'PiggyBank',
    color: '#14b8a6',
    featured: false,
    title: (t) => t.catInvestment,
    description: (t) => t.catInvestmentDesc,
    tools: [
      { name: 'DCA Calculator', href: '/dca-calculator', translationKey: 'dcaCalculator' },
      { name: 'Portfolio Allocation Calculator', href: '/portfolio-calculator', translationKey: 'portfolioCalculator' },
      { name: 'Rebalancing Calculator', href: '/rebalancing-calculator' },
      { name: 'Market Cap Calculator', href: '/market-cap-calculator' },
      { name: 'What If Calculator', href: '/what-if', translationKey: 'whatIfCalculator' },
      { name: 'Stock-to-Flow Calculator', href: '/stock-to-flow-calculator/' },
    ],
  },
  {
    slug: 'trading-tools',
    icon: 'BarChart3',
    color: '#ec4899',
    featured: false,
    title: (t) => t.catTradingTools,
    description: (t) => t.catTradingToolsDesc,
    tools: [
      { name: 'Position Size Calculator', href: '/position-size-calculator', translationKey: 'positionSizeCalculator' },
      { name: 'Liquidation Calculator', href: '/liquidation-calculator', translationKey: 'liquidationCalculator' },
      { name: 'Funding Rate Calculator', href: '/funding-rate-calculator', translationKey: 'fundingRateCalculator' },
      { name: 'TP/SL Calculator', href: '/tp-sl-calculator', translationKey: 'tpSlCalculator' },
      { name: 'Margin Calculator', href: '/margin-calculator', translationKey: 'marginCalculator' },
      { name: 'Leverage Calculator', href: '/leverage-calculator', translationKey: 'leverageCalculator' },
      { name: 'Pip / Tick Value Calculator', href: '/pip-calculator', translationKey: 'pipCalculator' },
      { name: 'Break-Even Calculator', href: '/break-even-calculator', translationKey: 'breakEvenCalculator' },
      { name: 'Portfolio VaR Calculator', href: '/var-calculator' },
      { name: 'Sharpe Ratio Calculator', href: '/sharpe-calculator' },
      { name: 'Trade Expectancy Calculator', href: '/trade-expectancy-calculator' },
      { name: 'Arbitrage Calculator', href: '/arbitrage-calculator/' },
      { name: 'Options Calculator', href: '/options-calculator/' },
      { name: 'Perpetual Futures', href: '/perpetual-futures-calculator/' },
      { name: 'Grid Trading Calculator', href: '/grid-trading-calculator/' },
      { name: 'Polymarket Odds Calculator', href: '/polymarket-odds-calculator/' },
    ],
  },
  {
    slug: 'gas-fees',
    icon: 'Zap',
    color: '#f97316',
    featured: false,
    title: (t) => t.catGasFees,
    description: (t) => t.catGasFeesDesc,
    tools: [
      { name: 'Gas Fee Calculator', href: '/gas-calculator', translationKey: 'gasCalculator' },
      { name: 'Exchange Fee Comparator', href: '/exchange-fees' },
      { name: 'Bridge Comparator', href: '/bridge-comparator' },
      { name: 'Gwei Converter', href: '/gwei-converter' },
      { name: 'DEX Slippage Calculator', href: '/slippage-calculator' },
      { name: 'Lightning Network Fee Calculator', href: '/lightning-network-fee-calculator/' },
    ],
  },
];

const TRANSLATION_KEYS: ReadonlySet<CalculatorTranslationKey> = new Set([
  'profitCalculator',
  'cryptoConverter',
  'miningCalculator',
  'dcaCalculator',
  'taxCalculator',
  'whatIfCalculator',
  'positionSizeCalculator',
  'liquidationCalculator',
  'fundingRateCalculator',
  'tpSlCalculator',
  'marginCalculator',
  'leverageCalculator',
  'ilCalculator',
  'compoundCalculator',
  'stakingCalculator',
  'gasCalculator',
  'portfolioCalculator',
  'loanCalculator',
  'breakEvenCalculator',
  'pipCalculator',
]);

export type CategorySlug = (typeof CATEGORY_CONFIGS)[number]['slug'];
export type CategoryIconName = CategoryIcon;

export interface CategoryTool {
  name: string;
  href: string;
}

export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface CategoryHub {
  slug: CategorySlug;
  title: string;
  description: string;
  icon: CategoryIcon;
  color: string;
  featured: boolean;
  count: number;
  href: string;
  tools: CategoryTool[];
  intro: string;
  metaTitle: string;
  metaDescription: string;
  faq: CategoryFaq[];
}

export interface HomepageCategory {
  slug: CategorySlug;
  title: string;
  description: string;
  icon: CategoryIcon;
  color: string;
  featured: boolean;
  count: number;
  href: string;
  calculators: CategoryTool[];
}

export interface CategoryHubUiCopy {
  heroBadge: string;
  backToHome: string;
  backToCategories: string;
  toolsTitle: string;
  toolsSubtitle: string;
  openCalculator: string;
  faqTitle: string;
  faqSubtitle: string;
  relatedTitle: string;
  relatedSubtitle: string;
  calculatorCountSuffix: string;
  viewCategory: string;
  lastUpdated: string;
}

const CATEGORY_UI_COPY: Record<Lang, CategoryHubUiCopy> = {
  en: {
    heroBadge: 'Curated calculator collection',
    backToHome: 'Back to Home',
    backToCategories: 'All Categories',
    toolsTitle: 'Tools in this category',
    toolsSubtitle: 'Pick any calculator to start a scenario with clear assumptions.',
    openCalculator: 'Open calculator',
    faqTitle: 'Category FAQ',
    faqSubtitle: 'Quick answers before you run your first scenario.',
    relatedTitle: 'Explore related categories',
    relatedSubtitle: 'Jump into nearby workflows without leaving the hub.',
    calculatorCountSuffix: 'calculators',
    viewCategory: 'View category',
    lastUpdated: 'Last updated',
  },
  ru: {
    heroBadge: 'Подборка калькуляторов по категории',
    backToHome: 'На главную',
    backToCategories: 'Все категории',
    toolsTitle: 'Инструменты в этой категории',
    toolsSubtitle: 'Выберите любой калькулятор и начните сценарий с прозрачными допущениями.',
    openCalculator: 'Открыть калькулятор',
    faqTitle: 'FAQ по категории',
    faqSubtitle: 'Краткие ответы перед первым расчётом.',
    relatedTitle: 'Похожие категории',
    relatedSubtitle: 'Переключайтесь на соседние задачи, не выходя из хаба.',
    calculatorCountSuffix: 'калькуляторов',
    viewCategory: 'Открыть категорию',
    lastUpdated: 'Обновлено',
  },
};

function resolveToolName(tool: CategoryToolConfig, t: Translations): string {
  if (!tool.translationKey) return tool.name;
  if (!TRANSLATION_KEYS.has(tool.translationKey)) return tool.name;
  return t[tool.translationKey];
}

const TOOL_NAME_OVERRIDES: Partial<Record<Lang, Record<string, string>>> = {
  ru: {
    'nft-profit-calculator': 'Калькулятор Прибыли NFT',
    'satoshi-converter': 'Конвертер Сатоши',
    'gwei-converter': 'Конвертер Gwei',
    'hashrate-converter': 'Конвертер Хешрейта',
    'gpu-mining-calculator': 'Калькулятор GPU Майнинга',
    'asic-mining-calculator': 'Калькулятор ASIC Майнинга',
    'difficulty-calculator': 'Калькулятор Сложности Майнинга',
    'halving-calculator': 'Калькулятор Халвинга Биткоина',
    'apy-apr-calculator': 'Калькулятор APY vs APR',
    'yield-farming-calculator': 'Калькулятор Yield Farming',
    'uniswap-calculator': 'Калькулятор Комиссий Uniswap',
    'airdrop-calculator': 'Калькулятор Стоимости Airdrop',
    'rebalancing-calculator': 'Калькулятор Ребалансировки',
    'market-cap-calculator': 'Калькулятор Рыночной Капитализации',
    'var-calculator': 'Калькулятор VaR Портфеля',
    'sharpe-calculator': 'Калькулятор Коэффициента Шарпа',
    'trade-expectancy-calculator': 'Калькулятор Математического Ожидания',
    'exchange-fees': 'Сравнение Комиссий Бирж',
    'bridge-comparator': 'Сравнение Стоимости Бриджей',
    'slippage-calculator': 'Калькулятор Проскальзывания DEX',
    'validator-calculator': 'Экономика валидатора',
    'tax-loss-harvesting-calculator': 'Сбор налоговых убытков',
    'inheritance-tax-calculator': 'Налог на наследство',
    'stock-to-flow-calculator': 'Stock-to-Flow Bitcoin',
    'arbitrage-calculator': 'Калькулятор арбитража',
    'options-calculator': 'Калькулятор опционов',
    'perpetual-futures-calculator': 'Бессрочные фьючерсы',
    'grid-trading-calculator': 'Грид-трейдинг',
  },
};

function getToolSlug(href: string): string {
  return href.replace(/^\/+|\/+$/g, '').split('/')[0] ?? '';
}

function localizeToolNameBySlug(name: string, href: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return name;
  const slug = getToolSlug(href);
  return TOOL_NAME_OVERRIDES[lang]?.[slug] ?? name;
}

function buildIntro(description: string, toolNames: string[], lang: Lang): string {
  const highlights = toolNames.slice(0, 3).join(', ');
  switch (lang) {
    case 'ru':
      return `${description}. Начните с ${highlights} и сравните результаты в нескольких сценариях.`;
    case 'en':
    default:
      return `${description}. Start with ${highlights} and compare outcomes across multiple scenarios.`;
  }
}

function buildMetaDescription(description: string, count: number, lang: Lang): string {
  switch (lang) {
    case 'ru':
      return `${description}. Изучите ${count} инструментов с прозрачными формулами и бесплатным доступом.`;
    case 'en':
    default:
      return `${description}. Explore ${count} tools with transparent formulas, scenario testing, and no signup required.`;
  }
}

function buildFaq(title: string, firstTool: string, lang: Lang): CategoryFaq[] {
  switch (lang) {
    case 'ru':
      return [
        {
          question: `Что можно рассчитать в категории «${title}»?`,
          answer: `Эта категория объединяет практичные калькуляторы по теме «${title.toLowerCase()}». Так проще быстро сравнить несколько инструментов, не переходя по десяткам страниц.`,
        },
        {
          question: 'С какого калькулятора лучше начать?',
          answer: `Начните с ${firstTool}. Затем проверьте те же допущения в соседнем инструменте этой категории.`,
        },
        {
          question: 'Эти инструменты бесплатные и приватные?',
          answer: 'Да. Калькуляторы CryptoCalk бесплатны, работают в браузере и не требуют регистрации.',
        },
      ];
    case 'en':
    default:
      return [
        {
          question: `What can I calculate in the ${title} category?`,
          answer: `This category groups practical calculators around ${title.toLowerCase()}. It helps you compare several tools quickly instead of jumping page by page.`,
        },
        {
          question: 'Which calculator should I start with?',
          answer: `Start with ${firstTool}. Then run at least one adjacent tool in the same category to stress-test your assumptions.`,
        },
        {
          question: 'Are these tools free and private?',
          answer: 'Yes. CryptoCalk calculators are free to use, run directly in your browser, and do not require account signup.',
        },
      ];
  }
}

function createHub(config: CategoryConfig, lang: Lang, t: Translations): CategoryHub {
  const tools = config.tools.map((tool) => {
    const resolvedName = resolveToolName(tool, t);
    return {
      name: localizeToolNameBySlug(resolvedName, tool.href, lang),
      href: getLocalizedPath(tool.href, lang),
    };
  });
  const title = config.title(t);
  const description = config.description(t);
  const count = tools.length;
  const href = getLocalizedPath(`/calculators/${config.slug}`, lang);
  const intro = buildIntro(description, tools.map((tool) => tool.name), lang);
  // Localized "Calculators" word + em-dash separator (consistent with calc pages)
  const CALC_WORD: Record<Lang, string> = {
    en: 'Calculators',
    ru: 'Калькуляторы',
  };
  // Grammar-natural ordering per language
  const metaTitle =
    lang === 'ru'
      ? `${CALC_WORD[lang]}: ${title} — CryptoCalk`
      : `${title} ${CALC_WORD[lang] ?? CALC_WORD.en} — CryptoCalk`;
  const metaDescription = buildMetaDescription(description, count, lang);
  let faq = buildFaq(title, tools[0]?.name ?? 'a core calculator', lang);

  // Extra FAQ for trading-tools (EN only — localized versions use the generic 3)
  if (config.slug === 'trading-tools' && lang === 'en') {
    faq = [
      ...faq,
      {
        question: 'How do I calculate position size for crypto futures?',
        answer: 'Divide your maximum acceptable loss (e.g., 1-2% of account equity) by the distance between your entry price and stop-loss. This gives you the number of units to trade. Use the Position Size Calculator to automate this with your exact risk parameters.',
      },
      {
        question: 'What is an acceptable Sharpe ratio for crypto trading?',
        answer: 'A Sharpe ratio above 1.0 is considered acceptable, above 2.0 is very good, and above 3.0 is excellent. In volatile crypto markets, a consistent Sharpe of 1.5+ across 6-12 months of trading indicates a strong risk-adjusted strategy. Calculate yours with the Sharpe Ratio Calculator.',
      },
      {
        question: 'How do Kelly Criterion and position sizing work together?',
        answer: 'Kelly Criterion calculates the mathematically optimal bet size based on your win rate and reward-to-risk ratio. Most traders use fractional Kelly (25-50%) to reduce volatility. Pair it with the Position Size Calculator: use Kelly to determine your risk percentage, then position sizing to convert that into a specific trade size.',
      },
    ];
  }

  return {
    slug: config.slug,
    title,
    description,
    icon: config.icon,
    color: config.color,
    featured: config.featured,
    count,
    href,
    tools,
    intro,
    metaTitle,
    metaDescription,
    faq,
  };
}

export function getCategorySlugs(): CategorySlug[] {
  return CATEGORY_CONFIGS.map((category) => category.slug);
}

export function isCategorySlug(value: string): value is CategorySlug {
  return CATEGORY_CONFIGS.some((category) => category.slug === value);
}

export function getCategoryHubs(lang: Lang = DEFAULT_LANG): CategoryHub[] {
  const t = getTranslations(lang);
  return CATEGORY_CONFIGS.map((category) => createHub(category, lang, t));
}

export function getCategoryHubBySlug(slug: string, lang: Lang = DEFAULT_LANG): CategoryHub | undefined {
  if (!isCategorySlug(slug)) return undefined;
  return getCategoryHubs(lang).find((category) => category.slug === slug);
}

export function getHomepageCategories(lang: Lang = DEFAULT_LANG): HomepageCategory[] {
  return getCategoryHubs(lang).map((category) => ({
    slug: category.slug,
    title: category.title,
    description: category.description,
    icon: category.icon,
    color: category.color,
    featured: category.featured,
    count: category.count,
    href: category.href,
    calculators: category.tools,
  }));
}

export function getCategoryHubUiCopy(lang: Lang = DEFAULT_LANG): CategoryHubUiCopy {
  return CATEGORY_UI_COPY[lang] ?? CATEGORY_UI_COPY.en;
}
