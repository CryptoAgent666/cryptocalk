import type { SearchEntry } from '../data/tool-index';

/**
 * Search over the tool list (src/data/tool-index.ts) for the home page.
 * Every word of the query has to match the start of some word of a tool: its name, the extra search words and English
 * slug, or its description. Endings are cut, so «налоги», «сетки» or "fees" find «налог», «сетка» and "fee".
 */

/** "tp/sl" -> tpsl. No lookbehind here: Safari before 16.4 cannot parse it, and the whole script would die. */
const glue = (text: string) => text.replace(/([\p{L}\p{N}])[/&](?=[\p{L}\p{N}])/gu, '$1');

/** "TP/SL" -> tpsl + tp + sl, "P&L" -> pl, «ещё» -> еще */
function words(text: string): string[] {
  const clean = text.toLowerCase().replace(/ё/g, 'е');
  const joined = glue(clean);
  const split = (s: string) => s.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  return [...new Set([...split(joined), ...split(clean)])];
}

function queryWords(text: string): string[] {
  return glue(text.toLowerCase().replace(/ё/g, 'е')).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

const RU_ENDING = /(иями|ями|ами|ией|иях|ого|его|ому|ему|ыми|ими|ией|ия|ии|ию|ие|ий|ый|ой|ая|яя|ое|ее|ые|ую|юю|ых|их|ов|ев|ей|ом|ем|ам|ям|ах|ях|а|я|о|е|у|ю|ы|и|ь|й)$/;

/** Cut the ending, but never below four letters: "gas" and «газа» must not turn into "ga" and «г». */
export function stem(word: string): string {
  if (/[а-я]/.test(word)) {
    const cut = word.replace(RU_ENDING, '');
    return cut.length >= 4 ? cut : word.length > 3 && word.replace(/[аяоеуюыиьй]$/, '').length >= 3 ? word.replace(/[аяоеуюыиьй]$/, '') : word;
  }
  if (/(x|ch|ss)es$/.test(word)) return word.slice(0, -2); // taxes, losses
  const cut = word.replace(/(ing|ies|es|s|e|y)$/, (ending) => (ending === 's' && word.endsWith('ss') ? 's' : ''));
  if (cut.length >= 4) return cut;
  return word.length === 4 && word.endsWith('s') && !word.endsWith('ss') ? word.slice(0, 3) : word;
}

/** Words that say nothing about which tool is meant; ignored unless the query has nothing else. */
const FILLER = new Set([
  'a', 'an', 'the', 'of', 'for', 'to', 'in', 'on', 'my', 'how', 'much', 'is', 'and', 'crypto', 'cryptocurrency', 'calculator', 'calculators', 'calc', 'tool', 'online', 'free',
  'и', 'в', 'на', 'с', 'по', 'для', 'за', 'как', 'мой', 'калькулятор', 'калькуляторы', 'крипто', 'криптовалюта', 'криптовалюты', 'криптовалют', 'онлайн', 'бесплатно', 'расчет', 'рассчитать', 'посчитать',
]);

interface Indexed {
  entry: SearchEntry;
  name: string[];
  also: string[];
  about: string[];
}

const cache = new WeakMap<SearchEntry[], Indexed[]>();

function indexed(entries: SearchEntry[]): Indexed[] {
  let list = cache.get(entries);
  if (!list) {
    list = entries.map((entry) => ({ entry, name: words(entry.name), also: words(entry.also), about: words(entry.about) }));
    cache.set(entries, list);
  }
  return list;
}

/** One letter missing, extra, wrong or swapped with its neighbour. */
function almost(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const [ra, rb] = [a.slice(i), b.slice(i)];
  return ra.slice(1) === rb || ra === rb.slice(1) || ra.slice(1) === rb.slice(1)
    || (ra.length > 1 && ra[0] === rb[1] && ra[1] === rb[0] && ra.slice(2) === rb.slice(2));
}

type Match = (query: string, word: string) => boolean;

const byStart: Match = (query, word) => word.startsWith(stem(query));
/** Typos: only for words of five letters and more, compared with the same length of the other word. */
const byTypo: Match = (query, word) => {
  if (byStart(query, word)) return true;
  const s = stem(query);
  return s.length >= 5 && [s.length - 1, s.length, s.length + 1].some((n) => word.length >= n && almost(s, word.slice(0, n)));
};

function rank(item: Indexed, query: string[], match: Match): number {
  let total = 0;
  for (const q of query) {
    // A match in the name outranks the search words, and those outrank the description. Between equals the order of
    // tool-index.ts decides, so «налог» leads to the tax calculator and not to the inheritance tax.
    const hit = (list: string[]) => list.some((w) => match(q, w));
    const abbreviation = q.length <= 3 && (item.name.includes(q) || item.also.includes(q)); // btc, roi, p&l
    const score = abbreviation ? 11 : hit(item.name) ? 10 : hit(item.also) ? 5 : hit(item.about) ? 2 : 0;
    if (!score) return 0;
    total += score;
  }
  return total;
}

export function searchTools(entries: SearchEntry[], text: string): SearchEntry[] {
  const all = queryWords(text);
  if (all.length === 0) return [];
  const meaningful = all.filter((w) => !FILLER.has(w));
  const query = meaningful.length > 0 ? meaningful : all;

  for (const match of [byStart, byTypo]) {
    const found = indexed(entries)
      .map((item, position) => ({ item, position, score: rank(item, query, match) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.position - b.position);
    if (found.length > 0) return found.map((r) => r.item.entry);
  }
  return [];
}
