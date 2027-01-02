import { CALCULATOR_CATEGORY } from './calculator-category-map';
import { getCategoryHubs } from './category-hubs';
import { TOOL_INDEX } from './tool-index';
import { getLocalizedPath, type Lang } from '../i18n/utils';

/** What the link-preview picture of a page says; drawn by scripts/generate-og-images.mjs. */
export interface OgCard { path: string; file: string; name: string; about: string; icon: string }

const PAGES = Object.keys(CALCULATOR_CATEGORY);
const TOOLS = Object.keys(TOOL_INDEX).length;

const HOME: Record<Lang, [string, string]> = {
  en: ['Free crypto calculators', `${TOOLS} tools for profit, tax, mining, trading, DeFi and portfolios. No sign-up.`],
  ru: ['Бесплатные криптокалькуляторы', `${TOOLS} инструментов: прибыль, налоги, майнинг, трейдинг, DeFi и портфель. Без регистрации.`],
};

export function ogCards(): OgCard[] {
  return (['en', 'ru'] as const).flatMap((lang) => {
    const file = (name: string) => (lang === 'en' ? `${name}.png` : `${lang}/${name}.png`);
    const hubs = getCategoryHubs(lang);
    return [
      { path: getLocalizedPath('/', lang), file: file('home'), name: HOME[lang][0], about: HOME[lang][1], icon: 'Calculator' },
      ...hubs.map((hub) => ({
        path: getLocalizedPath(`/calculators/${hub.slug}/`, lang), file: file(`category-${hub.slug}`), name: hub.heading, about: hub.description, icon: hub.icon,
      })),
      ...PAGES.map((slug) => ({
        path: getLocalizedPath(`/${slug}/`, lang), file: file(slug), name: TOOL_INDEX[slug].name[lang], about: TOOL_INDEX[slug].about[lang],
        icon: hubs.find((hub) => hub.slug === CALCULATOR_CATEGORY[slug])!.icon,
      })),
    ];
  });
}
