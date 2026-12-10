import { CALCULATOR_META } from './calculator-meta';

export const LANGUAGES = {
    en: { name: 'English', flag: '🇺🇸', dir: 'ltr' },
    es: { name: 'Español', flag: '🇪🇸', dir: 'ltr' },
    pt: { name: 'Português', flag: '🇧🇷', dir: 'ltr' },
    tr: { name: 'Türkçe', flag: '🇹🇷', dir: 'ltr' },
    hi: { name: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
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
    es: {
        'converter': 'conversor-cripto',
        'profit-calculator': 'calculadora-beneficio-cripto',
        'mining-calculator': 'calculadora-mineria-bitcoin',
        'dca-calculator': 'calculadora-dca',
        'tax-calculator': 'calculadora-impuestos-cripto',
        'what-if': 'calculadora-y-si',
        'position-size-calculator': 'calculadora-tamano-posicion',
        'liquidation-calculator': 'calculadora-liquidacion',
        'funding-rate-calculator': 'calculadora-tasa-funding',
        'tp-sl-calculator': 'calculadora-tp-sl',
        'margin-calculator': 'calculadora-margen',
        'pip-calculator': 'calculadora-valor-pip',
        'break-even-calculator': 'calculadora-punto-equilibrio',
        'staking-calculator': 'calculadora-staking',
        'impermanent-loss-calculator': 'calculadora-perdida-impermanente',
        'apy-apr-calculator': 'calculadora-apy-apr',
        'yield-farming-calculator': 'calculadora-yield-farming',
        'gas-calculator': 'calculadora-gas-cripto',
        'uniswap-calculator': 'calculadora-comisiones-uniswap',
        'bridge-comparator': 'comparador-coste-bridge',
        'gpu-mining-calculator': 'calculadora-mineria-gpu',
        'asic-mining-calculator': 'calculadora-mineria-asic',
        'difficulty-calculator': 'calculadora-dificultad-mineria',
        'hashrate-converter': 'conversor-hashrate',
        'market-cap-calculator': 'calculadora-capitalizacion-mercado',
        'rebalancing-calculator': 'calculadora-rebalanceo-cartera',
        'compound-calculator': 'calculadora-interes-compuesto',
        'airdrop-calculator': 'calculadora-valor-airdrop',
        'satoshi-converter': 'conversor-satoshis',
        'gwei-converter': 'conversor-gwei',
        'exchange-fees': 'comparador-comisiones-exchanges',
        'crypto-loan-calculator': 'calculadora-prestamo-cripto',
        'vesting-calculator': 'calculadora-vesting-tokens',
        'nft-profit-calculator': 'calculadora-beneficio-nft',
        'halving-calculator': 'calculadora-halving-bitcoin',
        'leverage-calculator': 'calculadora-apalancamiento',
        'portfolio-calculator': 'calculadora-asignacion-cartera',
        'sharpe-calculator': 'calculadora-ratio-sharpe',
        'slippage-calculator': 'calculadora-slippage-dex',
        'trade-expectancy-calculator': 'calculadora-expectativa-trading',
        'var-calculator': 'calculadora-valor-en-riesgo',
        'crypto-correlation-calculator': 'calculadora-correlacion-cripto',
        'flash-loan-calculator': 'calculadora-prestamo-flash',
        'nft-rarity-calculator': 'calculadora-rareza-nft',
        'arbitrage-calculator': 'calculadora-arbitraje-cripto',
        'stock-to-flow-calculator': 'calculadora-stock-to-flow',
        'options-calculator': 'calculadora-opciones-cripto',
        'tax-loss-harvesting-calculator': 'calculadora-cosecha-perdidas-fiscales',
        'perpetual-futures-calculator': 'calculadora-futuros-perpetuos',
        'grid-trading-calculator': 'calculadora-grid-trading',
        'inheritance-tax-calculator': 'calculadora-impuesto-herencia-cripto',
        'validator-calculator': 'calculadora-economia-validador',
        'lightning-network-fee-calculator': 'calculadora-comisiones-lightning',
        'looping-yield-calculator': 'calculadora-rendimiento-looping',
        'polymarket-odds-calculator': 'calculadora-cuotas-polymarket',
    },
    pt: {
        'converter': 'conversor-cripto',
        'profit-calculator': 'calculadora-lucro-cripto',
        'mining-calculator': 'calculadora-mineracao-bitcoin',
        'dca-calculator': 'calculadora-dca',
        'tax-calculator': 'calculadora-impostos-cripto',
        'what-if': 'calculadora-e-se',
        'position-size-calculator': 'calculadora-tamanho-posicao',
        'liquidation-calculator': 'calculadora-liquidacao',
        'funding-rate-calculator': 'calculadora-taxa-funding',
        'tp-sl-calculator': 'calculadora-tp-sl',
        'margin-calculator': 'calculadora-margem',
        'pip-calculator': 'calculadora-valor-pip',
        'break-even-calculator': 'calculadora-ponto-equilibrio',
        'staking-calculator': 'calculadora-staking',
        'impermanent-loss-calculator': 'calculadora-perda-impermanente',
        'apy-apr-calculator': 'calculadora-apy-apr',
        'yield-farming-calculator': 'calculadora-yield-farming',
        'gas-calculator': 'calculadora-gas-cripto',
        'uniswap-calculator': 'calculadora-taxas-uniswap',
        'bridge-comparator': 'comparador-custo-bridge',
        'gpu-mining-calculator': 'calculadora-mineracao-gpu',
        'asic-mining-calculator': 'calculadora-mineracao-asic',
        'difficulty-calculator': 'calculadora-dificuldade-mineracao',
        'hashrate-converter': 'conversor-hashrate',
        'market-cap-calculator': 'calculadora-capitalizacao-mercado',
        'rebalancing-calculator': 'calculadora-rebalanceamento-carteira',
        'compound-calculator': 'calculadora-juros-compostos',
        'airdrop-calculator': 'calculadora-valor-airdrop',
        'satoshi-converter': 'conversor-satoshi',
        'gwei-converter': 'conversor-gwei',
        'exchange-fees': 'comparador-taxas-exchanges',
        'crypto-loan-calculator': 'calculadora-emprestimo-cripto',
        'vesting-calculator': 'calculadora-vesting-tokens',
        'nft-profit-calculator': 'calculadora-lucro-nft',
        'halving-calculator': 'calculadora-halving-bitcoin',
        'leverage-calculator': 'calculadora-alavancagem',
        'portfolio-calculator': 'calculadora-alocacao-carteira',
        'sharpe-calculator': 'calculadora-ratio-sharpe',
        'slippage-calculator': 'calculadora-slippage-dex',
        'trade-expectancy-calculator': 'calculadora-expectativa-trade',
        'var-calculator': 'calculadora-valor-em-risco',
        'crypto-correlation-calculator': 'calculadora-correlacao-cripto',
        'flash-loan-calculator': 'calculadora-emprestimo-flash',
        'nft-rarity-calculator': 'calculadora-raridade-nft',
        'arbitrage-calculator': 'calculadora-arbitragem-cripto',
        'stock-to-flow-calculator': 'calculadora-stock-to-flow',
        'options-calculator': 'calculadora-opcoes-cripto',
        'tax-loss-harvesting-calculator': 'calculadora-colheita-prejuizos-fiscais',
        'perpetual-futures-calculator': 'calculadora-futuros-perpetuos',
        'grid-trading-calculator': 'calculadora-grid-trading',
        'inheritance-tax-calculator': 'calculadora-imposto-heranca-cripto',
        'validator-calculator': 'calculadora-economia-validador',
        'lightning-network-fee-calculator': 'calculadora-taxa-lightning',
        'looping-yield-calculator': 'calculadora-rendimento-looping',
        'polymarket-odds-calculator': 'calculadora-odds-polymarket',
    },
    tr: {
        'converter': 'kripto-donusturucu',
        'profit-calculator': 'kripto-kar-hesaplayici',
        'mining-calculator': 'bitcoin-madencilik-hesaplayici',
        'dca-calculator': 'dca-hesaplayici',
        'tax-calculator': 'kripto-vergi-hesaplayici',
        'what-if': 'ya-oyle-olsaydi',
        'position-size-calculator': 'pozisyon-boyutu-hesaplayici',
        'liquidation-calculator': 'likidasyon-hesaplayici',
        'funding-rate-calculator': 'funding-orani-hesaplayici',
        'tp-sl-calculator': 'tp-sl-hesaplayici',
        'margin-calculator': 'marjin-hesaplayici',
        'pip-calculator': 'pip-degeri-hesaplayici',
        'break-even-calculator': 'basa-bas-hesaplayici',
        'staking-calculator': 'staking-hesaplayici',
        'impermanent-loss-calculator': 'gecici-kayip-hesaplayici',
        'apy-apr-calculator': 'apy-apr-hesaplayici',
        'yield-farming-calculator': 'getiri-ciftciligi-hesaplayici',
        'gas-calculator': 'gas-ucreti-hesaplayici',
        'uniswap-calculator': 'uniswap-ucret-hesaplayici',
        'bridge-comparator': 'kopru-maliyet-karsilastirici',
        'gpu-mining-calculator': 'gpu-madencilik-hesaplayici',
        'asic-mining-calculator': 'asic-madencilik-hesaplayici',
        'difficulty-calculator': 'zorluk-hesaplayici',
        'hashrate-converter': 'hashrate-donusturucu',
        'market-cap-calculator': 'piyasa-degeri-hesaplayici',
        'rebalancing-calculator': 'portfoy-dengeleme-hesaplayici',
        'compound-calculator': 'bilesik-faiz-hesaplayici',
        'airdrop-calculator': 'airdrop-deger-hesaplayici',
        'satoshi-converter': 'satoshi-donusturucu',
        'gwei-converter': 'gwei-donusturucu',
        'exchange-fees': 'borsa-ucret-karsilastirici',
        'crypto-loan-calculator': 'kripto-kredi-hesaplayici',
        'vesting-calculator': 'token-vesting-hesaplayici',
        'nft-profit-calculator': 'nft-kar-hesaplayici',
        'halving-calculator': 'bitcoin-halving-hesaplayici',
        'leverage-calculator': 'kaldirac-hesaplayici',
        'portfolio-calculator': 'portfoy-dagilim-hesaplayici',
        'sharpe-calculator': 'sharpe-orani-hesaplayici',
        'slippage-calculator': 'slippage-dex-hesaplayici',
        'trade-expectancy-calculator': 'islem-beklentisi-hesaplayici',
        'var-calculator': 'riske-maruz-deger-hesaplayici',
        'crypto-correlation-calculator': 'kripto-korelasyon-hesaplayici',
        'flash-loan-calculator': 'flash-kredi-hesaplayici',
        'nft-rarity-calculator': 'nft-nadirlik-hesaplayici',
        'arbitrage-calculator': 'kripto-arbitraj-hesaplayici',
        'stock-to-flow-calculator': 'stock-to-flow-hesaplayici',
        'options-calculator': 'kripto-opsiyon-hesaplayici',
        'tax-loss-harvesting-calculator': 'vergi-zarar-hasatlama-hesaplayici',
        'perpetual-futures-calculator': 'surekli-vadeli-islem-hesaplayici',
        'grid-trading-calculator': 'grid-ticaret-hesaplayici',
        'inheritance-tax-calculator': 'kripto-miras-vergisi-hesaplayici',
        'validator-calculator': 'validator-ekonomisi-hesaplayici',
        'lightning-network-fee-calculator': 'lightning-ucret-hesaplayici',
        'looping-yield-calculator': 'looping-getiri-hesaplayici',
        'polymarket-odds-calculator': 'polymarket-oran-hesaplayici',
    },
    hi: {
        'converter': 'kripto-converter-hindi',
        'profit-calculator': 'kripto-labh-calculator-hindi',
        'mining-calculator': 'bitcoin-mining-calculator-hindi',
        'dca-calculator': 'dca-calculator-hindi',
        'tax-calculator': 'kripto-tax-calculator-hindi',
        'what-if': 'agar-aisa-hota',
        'position-size-calculator': 'position-size-calculator-hindi',
        'liquidation-calculator': 'liquidation-calculator-hindi',
        'funding-rate-calculator': 'funding-rate-calculator-hindi',
        'tp-sl-calculator': 'tp-sl-calculator-hindi',
        'margin-calculator': 'margin-calculator-hindi',
        'pip-calculator': 'pip-value-calculator-hindi',
        'break-even-calculator': 'break-even-calculator-hindi',
        'staking-calculator': 'staking-calculator-hindi',
        'impermanent-loss-calculator': 'impermanent-loss-calculator-hindi',
        'apy-apr-calculator': 'apy-apr-calculator-hindi',
        'yield-farming-calculator': 'yield-farming-calculator-hindi',
        'gas-calculator': 'gas-fee-calculator-hindi',
        'uniswap-calculator': 'uniswap-fee-calculator-hindi',
        'bridge-comparator': 'bridge-cost-comparator-hindi',
        'gpu-mining-calculator': 'gpu-mining-calculator-hindi',
        'asic-mining-calculator': 'asic-mining-calculator-hindi',
        'difficulty-calculator': 'difficulty-calculator-hindi',
        'hashrate-converter': 'hashrate-converter-hindi',
        'market-cap-calculator': 'market-cap-calculator-hindi',
        'rebalancing-calculator': 'rebalancing-calculator-hindi',
        'compound-calculator': 'compound-interest-calculator-hindi',
        'airdrop-calculator': 'airdrop-value-calculator-hindi',
        'satoshi-converter': 'satoshi-converter-hindi',
        'gwei-converter': 'gwei-converter-hindi',
        'exchange-fees': 'exchange-fee-comparator-hindi',
        'crypto-loan-calculator': 'crypto-loan-calculator-hindi',
        'vesting-calculator': 'token-vesting-calculator-hindi',
        'nft-profit-calculator': 'nft-profit-calculator-hindi',
        'halving-calculator': 'bitcoin-halving-calculator-hindi',
        'leverage-calculator': 'leverage-calculator-hindi',
        'portfolio-calculator': 'portfolio-calculator-hindi',
        'sharpe-calculator': 'sharpe-calculator-hindi',
        'slippage-calculator': 'slippage-calculator-hindi',
        'trade-expectancy-calculator': 'trade-expectancy-calculator-hindi',
        'var-calculator': 'var-calculator-hindi',
        'crypto-correlation-calculator': 'crypto-correlation-calculator-hindi',
        'flash-loan-calculator': 'flash-loan-calculator-hindi',
        'nft-rarity-calculator': 'nft-rarity-calculator-hindi',
        'arbitrage-calculator': 'arbitrage-calculator-hindi',
        'stock-to-flow-calculator': 'stock-to-flow-calculator-hindi',
        'options-calculator': 'options-calculator-hindi',
        'tax-loss-harvesting-calculator': 'tax-loss-harvesting-calculator-hindi',
        'perpetual-futures-calculator': 'perpetual-futures-calculator-hindi',
        'grid-trading-calculator': 'grid-trading-calculator-hindi',
        'inheritance-tax-calculator': 'inheritance-tax-calculator-hindi',
        'validator-calculator': 'validator-calculator-hindi',
        'lightning-network-fee-calculator': 'lightning-network-fee-calculator-hindi',
        'looping-yield-calculator': 'looping-yield-calculator-hindi',
        'polymarket-odds-calculator': 'polymarket-odds-calculator-hindi',
    },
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
