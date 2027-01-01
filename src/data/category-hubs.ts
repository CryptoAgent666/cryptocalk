import { toolAbout, toolHref, toolName } from './tool-index';
import { CALCULATOR_SUITES } from './calculator-suites';
import { CATEGORY_NAMES } from './calculator-category-map';
import { DEFAULT_LANG, getLocalizedPath, type Lang } from '../i18n/utils';
import { countCalculators } from '../utils/plural';

type CategoryIcon = 'TrendingUp' | 'ArrowLeftRight' | 'Pickaxe' | 'Sparkles' | 'Receipt' | 'PiggyBank' | 'BarChart3' | 'Zap';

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
  /** Page heading and title. Written out per language: gluing the word "Calculators" to a short name gave
   * «Майнинг Калькуляторов» and "Converters Calculators". */
  heading: Record<Lang, string>;
  /** What is inside, in one line: home cards, page intro and the meta description. */
  description: Record<Lang, string>;
  /** Calculator pages in reading order. Names, descriptions and tabs come from tool-index.ts. */
  tools: string[];
}

const CATEGORY_CONFIGS: CategoryConfig[] = [
  {
    slug: 'profit-loss',
    icon: 'TrendingUp',
    color: '#10b981',
    heading: { en: 'Crypto Profit & Loss Calculators', ru: 'Калькуляторы прибыли и убытков' },
    description: {
      en: 'Profit and ROI of a trade, NFT flips, break-even price and past purchases.',
      ru: 'Прибыль и ROI сделки, перепродажа NFT, точка безубыточности и давние покупки.',
    },
    tools: ['profit-calculator', 'break-even-calculator', 'what-if', 'nft-profit-calculator', 'nft-rarity-calculator'],
  },
  {
    slug: 'converters',
    icon: 'ArrowLeftRight',
    color: '#3b82f6',
    heading: { en: 'Crypto Converters', ru: 'Конвертеры криптовалют' },
    description: {
      en: 'Coins to dollars and euros, satoshis, gwei and hashrate units.',
      ru: 'Монеты в доллары и евро, сатоши, gwei и единицы хешрейта.',
    },
    tools: ['converter', 'satoshi-converter', 'gwei-converter', 'hashrate-converter'],
  },
  {
    slug: 'mining',
    icon: 'Pickaxe',
    color: '#f59e0b',
    heading: { en: 'Crypto Mining Calculators', ru: 'Калькуляторы майнинга' },
    description: {
      en: 'Bitcoin, GPU and ASIC mining profit, network difficulty and the next halving.',
      ru: 'Доход от майнинга на ASIC и видеокартах, сложность сети и халвинг.',
    },
    tools: ['mining-calculator', 'asic-mining-calculator', 'gpu-mining-calculator', 'difficulty-calculator', 'halving-calculator', 'hashrate-converter'],
  },
  {
    slug: 'tax-reporting',
    icon: 'Receipt',
    color: '#ef4444',
    heading: { en: 'Crypto Tax Calculators', ru: 'Калькуляторы налогов на криптовалюту' },
    description: {
      en: 'Crypto tax in 19 countries, airdrops, token vesting and inheritance.',
      ru: 'Налог на криптовалюту в 19 странах, аирдропы, вестинг и наследство.',
    },
    tools: ['tax-calculator', 'tax-loss-harvesting-calculator', 'airdrop-calculator', 'vesting-calculator', 'inheritance-tax-calculator'],
  },
  {
    slug: 'defi-yield',
    icon: 'Sparkles',
    color: '#8b5cf6',
    heading: { en: 'DeFi & Yield Calculators', ru: 'Калькуляторы DeFi и доходности' },
    description: {
      en: 'Staking, pools, farming, loans and the losses that eat into yield.',
      ru: 'Стейкинг, пулы, фарминг, займы и потери, которые съедают доходность.',
    },
    tools: [
      'staking-calculator', 'compound-calculator', 'apy-apr-calculator', 'impermanent-loss-calculator', 'uniswap-calculator',
      'yield-farming-calculator', 'crypto-loan-calculator', 'looping-yield-calculator', 'flash-loan-calculator', 'validator-calculator',
    ],
  },
  {
    slug: 'trading-tools',
    icon: 'BarChart3',
    color: '#ec4899',
    heading: { en: 'Crypto Trading Calculators', ru: 'Калькуляторы для трейдинга' },
    description: {
      en: 'Position size, stops, liquidation, funding, options and strategy statistics.',
      ru: 'Размер позиции, стопы, ликвидация, фандинг, опционы и статистика стратегии.',
    },
    tools: [
      'position-size-calculator', 'tp-sl-calculator', 'leverage-calculator', 'margin-calculator', 'liquidation-calculator',
      'perpetual-futures-calculator', 'funding-rate-calculator', 'pip-calculator', 'break-even-calculator', 'grid-trading-calculator',
      'arbitrage-calculator', 'options-calculator', 'trade-expectancy-calculator', 'sharpe-calculator', 'var-calculator',
      'polymarket-odds-calculator',
    ],
  },
  {
    slug: 'investment',
    icon: 'PiggyBank',
    color: '#14b8a6',
    heading: { en: 'Crypto Investment Calculators', ru: 'Калькуляторы для инвестиций' },
    description: {
      en: 'Regular purchases, portfolio shares, market cap and bitcoin price models.',
      ru: 'Регулярные покупки, доли портфеля, капитализация и модели цены биткоина.',
    },
    tools: [
      'dca-calculator', 'what-if', 'portfolio-calculator', 'rebalancing-calculator', 'crypto-correlation-calculator',
      'market-cap-calculator', 'stock-to-flow-calculator',
    ],
  },
  {
    slug: 'gas-fees',
    icon: 'Zap',
    color: '#f97316',
    heading: { en: 'Gas & Fee Calculators', ru: 'Калькуляторы газа и комиссий' },
    description: {
      en: 'Network gas, exchange fees, bridges, slippage and Lightning.',
      ru: 'Газ, комиссии бирж, мосты, проскальзывание и Lightning.',
    },
    tools: ['gas-calculator', 'exchange-fees', 'slippage-calculator', 'bridge-comparator', 'lightning-network-fee-calculator', 'gwei-converter'],
  },
];

export type CategorySlug = (typeof CATEGORY_CONFIGS)[number]['slug'];
export type CategoryIconName = CategoryIcon;

export interface CategoryTool {
  slug: string;
  name: string;
  about: string;
  href: string;
  /** Calculators that live as tabs on this tool's page. */
  tabs: { name: string; href: string }[];
}

export interface CategoryHub {
  slug: CategorySlug;
  title: string;
  heading: string;
  description: string;
  icon: CategoryIcon;
  color: string;
  countLabel: string;
  href: string;
  tools: CategoryTool[];
  metaTitle: string;
  metaDescription: string;
}

export interface CategoryHubUiCopy {
  home: string;
  toolsTitle: string;
  alsoInside: string;
  guideTitle: string;
  faqTitle: string;
  relatedTitle: string;
  lastUpdated: string;
}

const CATEGORY_UI_COPY: Record<Lang, CategoryHubUiCopy> = {
  en: {
    home: 'Home',
    toolsTitle: 'Calculators in this category',
    alsoInside: 'Also on this page',
    guideTitle: 'Which one to use',
    faqTitle: 'Common questions',
    relatedTitle: 'Other categories',
    lastUpdated: 'Updated',
  },
  ru: {
    home: 'Главная',
    toolsTitle: 'Калькуляторы в этой категории',
    alsoInside: 'На той же странице',
    guideTitle: 'Какой выбрать',
    faqTitle: 'Частые вопросы',
    relatedTitle: 'Другие категории',
    lastUpdated: 'Обновлено',
  },
};

function createHub(config: CategoryConfig, lang: Lang): CategoryHub {
  const tools = config.tools.map((slug) => ({
    slug,
    name: toolName(slug, lang),
    about: toolAbout(slug, lang),
    href: toolHref(slug, lang),
    tabs: (CALCULATOR_SUITES[slug] ?? []).map((tab) => ({ name: toolName(tab, lang), href: toolHref(tab, lang) })),
  }));
  const heading = config.heading[lang];
  const description = config.description[lang];
  const countLabel = countCalculators(tools.length, lang);

  return {
    slug: config.slug,
    title: CATEGORY_NAMES[config.slug][lang],
    heading,
    description,
    icon: config.icon,
    color: config.color,
    countLabel,
    href: getLocalizedPath(`/calculators/${config.slug}`, lang),
    tools,
    metaTitle: `${heading} — CryptoCalk`,
    metaDescription:
      lang === 'ru'
        ? `${description} ${countLabel}, бесплатно и без регистрации.`
        : `${description} ${countLabel}, free, no signup.`,
  };
}

export function getCategorySlugs(): CategorySlug[] {
  return CATEGORY_CONFIGS.map((category) => category.slug);
}

export function isCategorySlug(value: string): value is CategorySlug {
  return CATEGORY_CONFIGS.some((category) => category.slug === value);
}

export function getCategoryHubs(lang: Lang = DEFAULT_LANG): CategoryHub[] {
  return CATEGORY_CONFIGS.map((category) => createHub(category, lang));
}

export function getCategoryHubBySlug(slug: string, lang: Lang = DEFAULT_LANG): CategoryHub | undefined {
  return getCategoryHubs(lang).find((category) => category.slug === slug);
}

export function getCategoryHubUiCopy(lang: Lang = DEFAULT_LANG): CategoryHubUiCopy {
  return CATEGORY_UI_COPY[lang] ?? CATEGORY_UI_COPY.en;
}
