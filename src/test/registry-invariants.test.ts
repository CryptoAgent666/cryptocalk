import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  SPEC_CALCULATOR_SLUGS,
  NON_DEFAULT_LANGS,
  getLocalizedSlug,
  getCanonicalSlug,
} from '../i18n/utils';

/**
 * Cross-file consistency guards for the calculator registry.
 *
 * The slug registry is currently mirrored across several files that have no
 * import relationship (astro.config.mjs cannot import src/i18n/utils.ts because
 * the config is evaluated before the TS pipeline). Until a single-source
 * registry module exists, these tests are the sync mechanism: if any mirror
 * drifts, CI fails with the exact missing slugs.
 */

const ROOT = path.resolve(__dirname, '..', '..');

function read(rel: string): string {
  return fs.readFileSync(path.join(ROOT, rel), 'utf-8');
}

/** Extract quoted slugs from a delimited section of a source file. */
function slugsBetween(src: string, startMarker: string, endMarker: string): string[] {
  const start = src.indexOf(startMarker);
  expect(start, `marker "${startMarker}" not found`).toBeGreaterThan(-1);
  const end = src.indexOf(endMarker, start);
  expect(end, `marker "${endMarker}" not found after "${startMarker}"`).toBeGreaterThan(start);
  return [...src.slice(start, end).matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]);
}

function diff(a: Iterable<string>, b: Set<string>): string[] {
  return [...a].filter((x) => !b.has(x)).sort();
}

const SPEC_SET = new Set<string>(SPEC_CALCULATOR_SLUGS);

describe('calculator slug registry stays in sync across files', () => {
  it('astro.config.mjs SPEC_CALCULATOR_SLUGS matches src/i18n/utils.ts', () => {
    const config = read('astro.config.mjs');
    const configSlugs = slugsBetween(config, 'const SPEC_CALCULATOR_SLUGS', ']);');
    expect(diff(SPEC_SET, new Set(configSlugs)), 'slugs missing from astro.config.mjs').toEqual([]);
    expect(diff(configSlugs, SPEC_SET), 'stale slugs in astro.config.mjs').toEqual([]);
  });

  it('[...slug].astro ALIAS_DEFINITIONS covers every spec slug', () => {
    const route = read('src/pages/[lang]/[...slug].astro');
    const section = route.slice(route.indexOf('const ALIAS_DEFINITIONS'));
    const defined = new Set(
      [...section.matchAll(/^\s{2}'([a-z0-9-]+)':/gm)].map((m) => m[1]),
    );
    expect(diff(SPEC_SET, defined), 'slugs missing from ALIAS_DEFINITIONS').toEqual([]);
    expect(diff(defined, SPEC_SET), 'stale slugs in ALIAS_DEFINITIONS').toEqual([]);
  });

  it('every spec slug has a localized mapping for every non-default language', () => {
    const utils = read('src/i18n/utils.ts');
    const section = utils.slice(
      utils.indexOf('const LOCALIZED_SPEC_SLUGS'),
      utils.indexOf('const LOCALIZED_TO_BASE_SPEC_SLUGS'),
    );
    for (const lang of NON_DEFAULT_LANGS) {
      const langStart = section.search(new RegExp(`^\\s+${lang}: \\{`, 'm'));
      expect(langStart, `language block "${lang}" not found`).toBeGreaterThan(-1);
      const langEnd = section.indexOf('},', langStart);
      const keys = new Set(
        [...section.slice(langStart, langEnd).matchAll(/'([a-z0-9-]+)':/g)].map((m) => m[1]),
      );
      expect(diff(SPEC_SET, keys), `slugs missing localized mapping for "${lang}"`).toEqual([]);
    }
  });

  it('localized slugs round-trip back to their canonical slug', () => {
    // The alias calculators that used to share a localized slug with their canonical page
    // (gas-fee, compound-interest, ...) were retired on 2026-12-11; the map stays for future aliases.
    const ALIAS_TO_CANONICAL: Record<string, string> = {
    };
    const samePair = (a: string, b: string) =>
      a === b || ALIAS_TO_CANONICAL[a] === b || ALIAS_TO_CANONICAL[b] === a;
    for (const lang of NON_DEFAULT_LANGS) {
      for (const slug of SPEC_CALCULATOR_SLUGS) {
        const roundTripped = getCanonicalSlug(getLocalizedSlug(slug, lang), lang);
        expect(
          samePair(roundTripped, slug),
          `round-trip failed for ${slug} (${lang}): got ${roundTripped}`,
        ).toBe(true);
      }
    }
  });

  it('EN_ALIAS_SLUGS in astro.config.mjs matches SLUG_ALIASES in Layout.astro', () => {
    const config = read('astro.config.mjs');
    const layout = read('src/layouts/Layout.astro');
    const configAliases = new Set(slugsBetween(config, 'const EN_ALIAS_SLUGS', ']);'));
    // SLUG_ALIASES maps alias -> canonical; its keys are the alias slugs.
    const aliasSection = layout.slice(
      layout.indexOf('const SLUG_ALIASES'),
      layout.indexOf('};', layout.indexOf('const SLUG_ALIASES')),
    );
    const layoutKeys = new Set([...aliasSection.matchAll(/'([a-z0-9-]+)':/g)].map((m) => m[1]));
    expect(diff(configAliases, layoutKeys), 'aliases in astro.config but not Layout').toEqual([]);
    expect(diff(layoutKeys, configAliases), 'aliases in Layout but not astro.config').toEqual([]);
  });
});

/**
 * The /{lang}/{en-slug} alias pages under src/pages/[lang]/ (a legacy of the original slug migration:
 * noindexed second copies, canonical to the localized slug) were all deleted on 2026-12-11
 * (consolidation phase 3); their URLs 301 to the localized page in public/.htaccess. Calculators are
 * served by [...slug].astro with localized slugs only — no EN-slug page may come back under [lang]/.
 */
const FROZEN_LEGACY_ALIAS_PAGES = new Set<string>([]);

describe('legacy EN-slug alias pages stay frozen', () => {
  it('no new /{lang}/{en-slug}.astro page is added for a spec calculator', () => {
    const files = fs
      .readdirSync(path.join(ROOT, 'src', 'pages', '[lang]'))
      .filter((f) => f.endsWith('.astro'))
      .map((f) => f.replace(/\.astro$/, ''));
    const aliasPages = files.filter((f) => SPEC_SET.has(f));
    const newcomers = aliasPages.filter((f) => !FROZEN_LEGACY_ALIAS_PAGES.has(f)).sort();
    expect(
      newcomers,
      'New [lang]/<en-slug>.astro alias pages are forbidden — new calculators are served by [...slug].astro with localized slugs only',
    ).toEqual([]);
  });
});

/**
 * Calculator suites (consolidation 2026-12-11): an absorbed tool has no page of its own, only a tab
 * on a kept page. Each needs a label, a lazy loader in SuiteTabs, and must not come back as a page.
 */
describe('calculator suites', () => {
  it('suite pages are live, absorbed tools are not, and every tab has a label and a loader', async () => {
    const { CALCULATOR_SUITES, SUITE_TAB_SLUGS } = await import('../data/calculator-suites');
    const loaders = read('src/components/SuiteTabs.tsx');
    const spec = new Set<string>(SPEC_CALCULATOR_SLUGS);
    for (const [page, absorbed] of Object.entries(CALCULATOR_SUITES)) {
      expect(spec.has(page), `suite page ${page} is not a live calculator`).toBe(true);
      expect(SUITE_TAB_SLUGS, `no tab label for ${page}`).toContain(page);
      for (const slug of absorbed) {
        expect(spec.has(slug), `${slug} is absorbed but still has a page`).toBe(false);
        expect(SUITE_TAB_SLUGS, `no tab label for ${slug}`).toContain(slug);
        expect(loaders.includes(`'${slug}': () => import(`), `no SuiteTabs loader for ${slug}`).toBe(true);
      }
    }
  });
});

/**
 * One list of tools (src/data/tool-index.ts) feeds the home page, its search, the category pages and the "related"
 * blocks. A calculator that is missing here is a calculator nobody can find.
 */
describe('tool index, category pages and related calculators', () => {
  it('has a complete entry for every page and every tab, and nothing else', async () => {
    const { TOOL_INDEX } = await import('../data/tool-index');
    const { CALCULATOR_SUITES } = await import('../data/calculator-suites');
    const expected = new Set<string>([...SPEC_CALCULATOR_SLUGS, ...Object.values(CALCULATOR_SUITES).flat()]);
    expect(diff(expected, new Set(Object.keys(TOOL_INDEX))), 'tools missing from TOOL_INDEX').toEqual([]);
    expect(diff(Object.keys(TOOL_INDEX), expected), 'stale tools in TOOL_INDEX').toEqual([]);
    for (const lang of ['en', 'ru'] as const) {
      const names = Object.values(TOOL_INDEX).map((entry) => entry.name[lang]);
      expect(new Set(names).size, `two tools share a name (${lang})`).toBe(names.length);
      for (const [slug, entry] of Object.entries(TOOL_INDEX)) {
        expect(entry.name[lang].trim(), `${slug}: no name (${lang})`).not.toBe('');
        expect(entry.about[lang], `${slug}: description (${lang})`).toMatch(/\S.{20,}\.$/);
      }
    }
  });

  it('lists every calculator on the category page its breadcrumbs lead to', async () => {
    const { getCategoryHubs } = await import('../data/category-hubs');
    const { CALCULATOR_CATEGORY } = await import('../data/calculator-category-map');
    const { CALCULATOR_UPDATED } = await import('../data/calculator-updated');
    const listed: Record<string, string[]> = {};
    for (const hub of getCategoryHubs('en')) {
      expect(CALCULATOR_UPDATED[`calculators/${hub.slug}`], `no date for ${hub.slug}`).toBeTruthy();
      listed[hub.slug] = hub.tools.map((tool) => tool.slug);
      expect(new Set(listed[hub.slug]).size, `${hub.slug} lists a calculator twice`).toBe(listed[hub.slug].length);
      expect(diff(listed[hub.slug], SPEC_SET), `${hub.slug} lists something that is not a page`).toEqual([]);
    }
    // A calculator may be on a second page too (the hashrate converter is in Converters and Mining).
    expect(SPEC_CALCULATOR_SLUGS.filter((slug) => !listed[CALCULATOR_CATEGORY[slug]]?.includes(slug))).toEqual([]);
  });

  it('gives every calculator four related ones and links it from at least two others', async () => {
    const { RELATED_CALCULATORS } = await import('../data/related-calculators');
    const incoming = new Map<string, number>();
    for (const slug of SPEC_CALCULATOR_SLUGS) {
      const related = RELATED_CALCULATORS[slug];
      expect(new Set(related).size, `${slug}: four different calculators`).toBe(4);
      expect(related, `${slug} links to itself`).not.toContain(slug);
      for (const other of related) incoming.set(other, (incoming.get(other) ?? 0) + 1);
    }
    expect(SPEC_CALCULATOR_SLUGS.filter((slug) => (incoming.get(slug) ?? 0) < 2)).toEqual([]);
  });

  it('keeps titles and descriptions whole and within the length search engines show', async () => {
    const { CALCULATOR_META } = await import('../i18n/calculator-meta');
    for (const lang of ['en', 'ru'] as const) {
      for (const slug of SPEC_CALCULATOR_SLUGS) {
        const { description } = CALCULATOR_META[lang][slug];
        expect(description.length, `${lang}/${slug}: ${description.length} characters`).toBeLessThanOrEqual(160);
        expect(description, `${lang}/${slug}`).toMatch(/[.!?]$/);
      }
    }
  });
});
