// One FAQ list per hand-written page feeds BOTH the visible <details> and the FAQPage JSON-LD, so the
// two cannot drift apart again. Before 2026-12-11 each page carried a second, hand-written copy of its
// answers inside the JSON-LD: 141 of 147 no longer matched the visible text and 56 quoted different
// figures (consolidation phase 3, CONSOLIDATION-PLAN.md).

import { fillMarket } from './market-template';

export interface FaqItem {
  /** Question, as HTML (rendered with set:html). */
  q: string;
  /** Answer, as HTML (rendered with set:html). Plain text of it goes into the schema. */
  a: string;
}

const ENTITIES: Record<string, string> = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'",
  '&nbsp;': ' ', '&ndash;': '–', '&mdash;': '—', '&times;': '×', '&divide;': '÷', '&rarr;': '→',
};

export function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&[#a-z0-9]+;/gi, (e) => ENTITIES[e] ?? e)
    .replace(/\s+/g, ' ')
    .trim();
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: plainText(i.q),
      acceptedAnswer: { '@type': 'Answer', text: plainText(i.a) },
    })),
  };
}

/** Render {{…}} market tokens (src/data/market-snapshot.ts) in a page's FAQ list. */
export function withMarket(items: FaqItem[]): FaqItem[] {
  return items.map((i) => ({ q: fillMarket(i.q), a: fillMarket(i.a) }));
}
