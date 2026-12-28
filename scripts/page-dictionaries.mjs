// Runs after `astro build`. Every localized calculator page used to load the whole dictionary (/i18n/ru.js, 60 KB
// compressed) before the first paint, to translate the few dozen strings its calculators use. This step replaces that
// <script src> with an inline script that holds only the strings found in the JavaScript the page can load, tabs
// included. The full file stays in dist for pages that browsers or the service worker kept from an earlier build.
//
// A string counts as used when its text occurs in one of the page's chunks: getUiString() is keyed by the English text,
// so the key is always there as a literal. Keys found in no chunk at all would mean that this assumption broke, so the
// build stops.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');
const TAG = /<script src="\/i18n\/([a-z]{2})\.js\?v=[0-9a-f]+"><\/script>/;

// The tab bar can load every tabbed calculator of the site; a page opens only the ones in its own tab list.
const TAB_LOADERS = Object.fromEntries(
  [...fs.readFileSync(path.join(process.cwd(), 'src/components/SuiteTabs.tsx'), 'utf8')
    .matchAll(/'([\w-]+)': \(\) => import\('\.\/(\w+)'\)/g)].map((m) => [m[1], m[2]]),
);
if (!Object.keys(TAB_LOADERS).length) throw new Error('page-dictionaries: LOADERS in SuiteTabs.tsx not found');
const TABBED = new Set(Object.values(TAB_LOADERS));
const componentOf = (name) => name.split('.')[0];

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p) : [p];
});

/** Undo the escapes a minifier writes, so that a key can be searched as plain text. */
const plain = (js) => js
  .replace(/\\u\{([0-9a-fA-F]+)\}/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
  .replace(/\\x([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
  .replace(/\\n/g, '\n')
  .replace(/\\(["'`$\\])/g, '$1');

function loadDictionary(lang) {
  const window = {};
  new Function('window', fs.readFileSync(path.join(DIST, 'i18n', `${lang}.js`), 'utf8'))(window);
  return window.__uiStringRegistry[lang];
}

const chunks = new Map();
function chunk(name) {
  if (!chunks.has(name)) {
    const file = path.join(DIST, '_astro', name);
    const code = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    // Static imports, dynamic imports and Vite's preload lists all name the files the same way.
    const imports = [...code.matchAll(/["'`](?:\.\/|_astro\/|\/_astro\/)([\w.-]+\.js)["'`]/g)].map((m) => m[1]);
    chunks.set(name, { text: plain(code), imports, keys: {} });
  }
  return chunks.get(name);
}

function reachable(html) {
  const seen = new Set();
  const own = new Set(Object.entries(TAB_LOADERS).filter(([id]) => html.includes(`&quot;id&quot;:[0,&quot;${id}&quot;]`)).map(([, c]) => c));
  const queue = [...html.matchAll(/\/_astro\/([\w.-]+\.js)/g)].map((m) => m[1]);
  while (queue.length) {
    const name = queue.pop();
    if (seen.has(name)) continue;
    seen.add(name);
    const { imports } = chunk(name);
    queue.push(...(componentOf(name) === 'SuiteTabs' ? imports.filter((n) => !TABBED.has(componentOf(n)) || own.has(componentOf(n))) : imports));
  }
  return seen;
}

const dictionaries = {};
const used = {};
let pages = 0;
let bytes = 0;

for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(file, 'utf8');
  const tag = html.match(TAG);
  if (!tag) continue;
  const lang = tag[1];
  dictionaries[lang] ??= loadDictionary(lang);
  used[lang] ??= new Set();
  const all = Object.keys(dictionaries[lang]);
  const wanted = new Set();
  for (const name of reachable(html)) {
    const c = chunk(name);
    c.keys[lang] ??= all.filter((k) => c.text.includes(k));
    c.keys[lang].forEach((k) => { wanted.add(k); used[lang].add(k); });
  }
  if (!wanted.size) throw new Error(`page-dictionaries: no strings found for ${path.relative(DIST, file)}`);
  const own = Object.fromEntries(all.filter((k) => wanted.has(k)).map((k) => [k, dictionaries[lang][k]]));
  const json = JSON.stringify(own).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  const script = `<script>window.__uiStringRegistry={${lang}:${json}}</script>`;
  fs.writeFileSync(file, html.replace(TAG, () => script));
  pages += 1;
  bytes += Buffer.byteLength(script);
}

for (const [lang, dict] of Object.entries(dictionaries)) {
  const lost = Object.keys(dict).filter((k) => !used[lang].has(k));
  if (lost.length) {
    throw new Error(`page-dictionaries: ${lost.length} ${lang} strings occur in no page script, for example: ${lost.slice(0, 5).join(' | ')}`);
  }
}
if (!pages) throw new Error('page-dictionaries: no localized calculator page found; did the script tag in LocalizedCalculatorPage.astro change?');
console.log(`[page-dictionaries] ${pages} pages, ${Math.round(bytes / pages / 1024)} KB of strings on average`);
