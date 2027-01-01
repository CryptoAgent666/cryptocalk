import type { Lang } from './utils';

interface Translations {
    // Header / Nav
    allCalculators: string;
    home: string;

    // Calculator names
    profitCalculator: string;
    cryptoConverter: string;
    miningCalculator: string;
    dcaCalculator: string;
    taxCalculator: string;
    whatIfCalculator: string;
    positionSizeCalculator: string;
    stakingCalculator: string;
    gasCalculator: string;
    portfolioCalculator: string;
    breakEvenCalculator: string;

    // Homepage
    allToolsTitle: string;

    // Footer
    privacyPolicy: string;
    editorialPolicy: string;
    methodologyPolicy: string;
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
        allCalculators: '← All Calculators',
        home: 'Home',
        profitCalculator: 'Profit Calculator',
        cryptoConverter: 'Crypto Converter',
        miningCalculator: 'Mining Calculator',
        dcaCalculator: 'DCA Calculator',
        taxCalculator: 'Tax Calculator',
        whatIfCalculator: 'What If Calculator',
        positionSizeCalculator: 'Position Size Calculator',
        stakingCalculator: 'Staking Rewards Calculator',
        gasCalculator: 'Gas Fee Calculator',
        portfolioCalculator: 'Portfolio Allocation Calculator',
        breakEvenCalculator: 'Break-Even Calculator',
        allToolsTitle: 'All calculators',
        privacyPolicy: 'Privacy Policy',
        editorialPolicy: 'Editorial Policy',
        methodologyPolicy: 'How We Build Calculators',
        footerTagline: 'Free cryptocurrency calculators for everyone.',
        footerCoreCalculators: 'Core Calculators',
        footerExplore: 'Explore',
        footerTrustLegal: 'Trust & Legal',
        footerAboutUs: 'About Us',
        footerContactUs: 'Contact Us',
        footerTerms: 'Terms of Service',
        footerUpdates: 'Updates',
        footerDisclaimer: `© ${new Date().getFullYear()} CryptoCalk. All rights reserved. For informational purposes only — not financial advice.`,
    },

    ru: {
        allCalculators: '← Все калькуляторы',
        home: 'Главная',
        profitCalculator: 'Калькулятор прибыли',
        cryptoConverter: 'Криптоконвертер',
        miningCalculator: 'Калькулятор майнинга',
        dcaCalculator: 'DCA-калькулятор',
        taxCalculator: 'Налоговый калькулятор',
        whatIfCalculator: 'Калькулятор «Что если»',
        positionSizeCalculator: 'Калькулятор размера позиции',
        stakingCalculator: 'Калькулятор вознаграждений за стейкинг',
        gasCalculator: 'Калькулятор комиссий за газ',
        portfolioCalculator: 'Калькулятор портфеля',
        breakEvenCalculator: 'Калькулятор точки безубыточности',
        allToolsTitle: 'Все калькуляторы',
        privacyPolicy: 'Политика конфиденциальности',
        editorialPolicy: 'Редакционная политика',
        methodologyPolicy: 'Как мы строим калькуляторы',
        footerTagline: 'Бесплатные калькуляторы криптовалют для всех.',
        footerCoreCalculators: 'Основные калькуляторы',
        footerExplore: 'Обзор',
        footerTrustLegal: 'Доверие и правовая информация',
        footerAboutUs: 'О нас',
        footerContactUs: 'Связаться с нами',
        footerTerms: 'Условия использования',
        footerUpdates: 'Обновления',
        footerDisclaimer: `© ${new Date().getFullYear()} CryptoCalk. Все права защищены. Только для информационных целей — не является финансовой рекомендацией.`,
    },
};

export function getTranslations(lang: Lang): Translations {
    return translations[lang] || translations.en;
}

export type { Translations };
