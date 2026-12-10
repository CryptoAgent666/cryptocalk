import { CALCULATOR_META } from './calculator-meta';

export const LANGUAGES = {
    en: { name: 'English', flag: '🇺🇸', dir: 'ltr' },
    ru: { name: 'Русский', flag: '🇷🇺', dir: 'ltr' },
} as const;

export type Lang = keyof typeof LANGUAGES;
export const DEFAULT_LANG: Lang = 'en';
export const SUPPORTED_LANGS = Object.keys(LANGUAGES) as Lang[];
export const NON_DEFAULT_LANGS = SUPPORTED_LANGS.filter((lang) => lang !== DEFAULT_LANG) as Exclude<Lang, 'en'>[];

export const SPEC_CALCULATOR_SLUGS = [
    'converter',
    'profit-calculator',
    'mining-calculator',
    'dca-calculator',
    'tax-calculator',
    'what-if',
    'position-size-calculator',
    'liquidation-calculator',
    'funding-rate-calculator',
    'tp-sl-calculator',
    'margin-calculator',
    'pip-calculator',
    'break-even-calculator',
    'staking-calculator',
    'impermanent-loss-calculator',
    'apy-apr-calculator',
    'yield-farming-calculator',
    'gas-calculator',
    'uniswap-calculator',
    'bridge-comparator',
    'gpu-mining-calculator',
    'asic-mining-calculator',
    'difficulty-calculator',
    'hashrate-converter',
    'market-cap-calculator',
    'rebalancing-calculator',
    'compound-calculator',
    'airdrop-calculator',
    'satoshi-converter',
    'gwei-converter',
    'exchange-fees',
    'crypto-loan-calculator',
    'vesting-calculator',
    'nft-profit-calculator',
    'halving-calculator',
    'leverage-calculator',
    'portfolio-calculator',
    'sharpe-calculator',
    'slippage-calculator',
    'trade-expectancy-calculator',
    'var-calculator',
    'crypto-correlation-calculator',
    'flash-loan-calculator',
    'nft-rarity-calculator',
    'arbitrage-calculator',
    'stock-to-flow-calculator',
    'options-calculator',
    'tax-loss-harvesting-calculator',
    'perpetual-futures-calculator',
    'grid-trading-calculator',
    'inheritance-tax-calculator',
    'validator-calculator',
    'lightning-network-fee-calculator',
    'looping-yield-calculator',
    'polymarket-odds-calculator',
] as const;

export type SpecCalculatorSlug = (typeof SPEC_CALCULATOR_SLUGS)[number];

const LOCALIZED_SPEC_SLUGS: Record<Exclude<Lang, 'en'>, Record<SpecCalculatorSlug, string>> = {
    ru: {
        'converter': 'kripto-konverter',
        'profit-calculator': 'kalkulyator-pribyli-kripto',
        'mining-calculator': 'kalkulyator-mayninga-bitkoin',
        'dca-calculator': 'kalkulyator-dca',
        'tax-calculator': 'kalkulyator-nalogov-kripto',
        'what-if': 'chto-esli',
        'position-size-calculator': 'kalkulyator-razmera-pozicii',
        'liquidation-calculator': 'kalkulyator-likvidacii',
        'funding-rate-calculator': 'kalkulyator-stavki-fandinga',
        'tp-sl-calculator': 'kalkulyator-tp-sl',
        'margin-calculator': 'kalkulyator-marzhi',
        'pip-calculator': 'kalkulyator-stoimosti-pipa',
        'break-even-calculator': 'kalkulyator-bezubytochnosti',
        'staking-calculator': 'kalkulyator-stakinga',
        'impermanent-loss-calculator': 'kalkulyator-nepostoyannogo-ubytka',
        'apy-apr-calculator': 'kalkulyator-apy-apr',
        'yield-farming-calculator': 'kalkulyator-yield-farming',
        'gas-calculator': 'kalkulyator-gas-komissii',
        'uniswap-calculator': 'kalkulyator-komissii-uniswap',
        'bridge-comparator': 'sravnenie-stoimosti-bridzhey',
        'gpu-mining-calculator': 'kalkulyator-gpu-mayninga',
        'asic-mining-calculator': 'kalkulyator-asic-mayninga',
        'difficulty-calculator': 'kalkulyator-slozhnosti-mayninga',
        'hashrate-converter': 'konverter-heshreyta',
        'market-cap-calculator': 'kalkulyator-rynochnoy-kapitalizacii',
        'rebalancing-calculator': 'kalkulyator-rebalansirovki-portfelya',
        'compound-calculator': 'kalkulyator-slozhnogo-procenta',
        'airdrop-calculator': 'kalkulyator-stoimosti-airdropa',
        'satoshi-converter': 'konverter-satoshi',
        'gwei-converter': 'konverter-gwei',
        'exchange-fees': 'sravnenie-komissiy-birzh',
        'crypto-loan-calculator': 'kalkulyator-kripto-zayma',
        'vesting-calculator': 'kalkulyator-vestinga-tokenov',
        'nft-profit-calculator': 'kalkulyator-pribyli-nft',
        'halving-calculator': 'kalkulyator-khalvinga-bitkoina',
        'leverage-calculator': 'kalkulyator-kreditnogo-plecha',
        'portfolio-calculator': 'kalkulyator-raspredeleniya-portfelya',
        'sharpe-calculator': 'kalkulyator-koefficienta-sharpa',
        'slippage-calculator': 'kalkulyator-proskalzyvaniya-dex',
        'trade-expectancy-calculator': 'kalkulyator-ozhidaniya-sdelki',
        'var-calculator': 'kalkulyator-stoimosti-pod-riskom',
        'crypto-correlation-calculator': 'kalkulyator-korrelyacii-kripto',
        'flash-loan-calculator': 'kalkulyator-flesh-zayma',
        'nft-rarity-calculator': 'kalkulyator-redkosti-nft',
        'arbitrage-calculator': 'kalkulyator-arbitrazha-kripto',
        'stock-to-flow-calculator': 'kalkulyator-stock-to-flow',
        'options-calculator': 'kalkulyator-opcionov-kripto',
        'tax-loss-harvesting-calculator': 'kalkulyator-sbora-nalogovyh-ubytkov',
        'perpetual-futures-calculator': 'kalkulyator-bessrochnyh-fyuchersov',
        'grid-trading-calculator': 'kalkulyator-grid-treydinga',
        'inheritance-tax-calculator': 'kalkulyator-naloga-na-nasledstvo-kripto',
        'validator-calculator': 'kalkulyator-ekonomiki-validatora',
        'lightning-network-fee-calculator': 'kalkulyator-komissiy-lightning',
        'looping-yield-calculator': 'kalkulyator-looping-dohodnosti',
        'polymarket-odds-calculator': 'kalkulyator-koefficientov-polymarket',
    },
};

const LOCALIZED_TO_BASE_SPEC_SLUGS: Record<Exclude<Lang, 'en'>, Record<string, SpecCalculatorSlug>> = NON_DEFAULT_LANGS
    .reduce((acc, lang) => {
        acc[lang] = Object.entries(LOCALIZED_SPEC_SLUGS[lang]).reduce((inner, [baseSlug, localizedSlug]) => {
            inner[localizedSlug] = baseSlug as SpecCalculatorSlug;
            return inner;
        }, {} as Record<string, SpecCalculatorSlug>);
        return acc;
    }, {} as Record<Exclude<Lang, 'en'>, Record<string, SpecCalculatorSlug>>);

function normalizePath(path: string): string {
    const cleaned = path.trim();
    if (!cleaned) return '/';
    const withLeadingSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
    const collapsed = withLeadingSlash.replace(/\/+/g, '/');
    const withoutTrailingSlash = collapsed.length > 1 && collapsed.endsWith('/')
        ? collapsed.slice(0, -1)
        : collapsed;
    return withoutTrailingSlash || '/';
}

function withTrailingSlash(path: string): string {
    if (path === '/') return '/';
    return path.endsWith('/') ? path : `${path}/`;
}

function splitPath(path: string): string[] {
    return path.split('/').filter(Boolean);
}

function titleCaseFromSlug(slug: string): string {
    return slug
        .split('-')
        .filter(Boolean)
        .map((part) => {
            if (part.length <= 3 && /^[a-z0-9]+$/i.test(part)) return part.toUpperCase();
            return `${part.charAt(0).toUpperCase()}${part.slice(1)}`;
        })
        .join(' ');
}

export function getLocalizedSlug(baseSlug: string, lang: Lang): string {
    if (lang === DEFAULT_LANG) return baseSlug;
    const mapping = LOCALIZED_SPEC_SLUGS[lang as Exclude<Lang, 'en'>];
    return mapping[baseSlug as SpecCalculatorSlug] ?? baseSlug;
}

export function getCanonicalSlug(slug: string, lang: Lang): string {
    if (lang === DEFAULT_LANG) return slug;
    return LOCALIZED_TO_BASE_SPEC_SLUGS[lang as Exclude<Lang, 'en'>][slug] ?? slug;
}

function getCanonicalSlugFromAnyLanguage(slug: string): string {
    for (const lang of NON_DEFAULT_LANGS) {
        const canonical = LOCALIZED_TO_BASE_SPEC_SLUGS[lang][slug];
        if (canonical) return canonical;
    }
    return slug;
}

export function getLocalizedCalculatorMeta(
    slug: string,
    lang: Lang,
    fallbackTitle: string,
    fallbackDescription: string
): { title: string; description: string } {
    // Return statically translated mappings from L2 Fix
    const metaData = CALCULATOR_META[lang]?.[slug as SpecCalculatorSlug];
    if (metaData) {
        return metaData;
    }

    if (lang === DEFAULT_LANG) {
        return { title: fallbackTitle, description: fallbackDescription };
    }

    // Fallback behavior if slug is somehow missing from translation map
    const localizedSlug = getLocalizedSlug(slug, lang);
    const localizedTopic = titleCaseFromSlug(localizedSlug);
    return {
        title: `Calculator ${localizedTopic}`,
        description: fallbackDescription,
    };
}

/**
 * Extract language code from a URL pathname.
 * E.g. /es/profit-calculator → 'es', /profit-calculator → 'en'
 */
export function getLangFromUrl(url: URL): Lang {
    const [, maybeLang] = url.pathname.split('/');
    if (maybeLang && maybeLang in LANGUAGES) {
        return maybeLang as Lang;
    }
    return DEFAULT_LANG;
}

/**
 * Build a localized path. For EN (default), returns /path.
 * For other langs, returns /lang/path.
 */
export function getLocalizedPath(path: string, lang: Lang): string {
    const normalized = normalizePath(path);
    const rawSegments = splitPath(normalized);
    const segments = rawSegments[0] && rawSegments[0] in LANGUAGES
        ? rawSegments.slice(1)
        : rawSegments;
    const [first, ...rest] = segments;

    const baseFirst = first ? getCanonicalSlugFromAnyLanguage(first) : '';
    const localizedFirst = baseFirst ? getLocalizedSlug(baseFirst, lang) : '';

    const localizedSegments = localizedFirst ? [localizedFirst, ...rest] : rest;
    const localizedPath = localizedSegments.length > 0 ? `/${localizedSegments.join('/')}` : '/';

    if (lang === DEFAULT_LANG) {
        return withTrailingSlash(localizedPath);
    }

    const prefixedPath = localizedPath === '/' ? `/${lang}` : `/${lang}${localizedPath}`;
    return withTrailingSlash(prefixedPath);
}

/**
 * Get the current page path without lang prefix.
 * E.g. /es/profit-calculator → /profit-calculator
 */
export function getPathWithoutLang(pathname: string): string {
    const normalized = normalizePath(pathname);
    const segments = splitPath(normalized);
    if (segments.length === 0) return '/';

    const maybeLang = segments[0];
    const hasLangPrefix = maybeLang in LANGUAGES;
    const lang = (hasLangPrefix ? maybeLang : DEFAULT_LANG) as Lang;
    const routeSegments = hasLangPrefix ? segments.slice(1) : segments;

    if (routeSegments.length === 0) return '/';

    routeSegments[0] = getCanonicalSlug(routeSegments[0], lang);
    return `/${routeSegments.join('/')}`;
}
