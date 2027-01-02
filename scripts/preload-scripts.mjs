// Runs after `astro build`. Names in the <head> every file a calculator needs to start. Without it the browser learns of
// them one after another: the page names the calculator, the calculator names React, and so on, a round trip each time.
// Measured on a slow phone connection (1.6 Mbit/s, 150 ms): the calculator reacts 0.1-0.15 s sooner.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p) : [p];
});

const imports = new Map();
/** The file and everything it imports at the start (not what it may load later, such as the other tabs). */
function withImports(name, seen = new Set()) {
  if (seen.has(name)) return seen;
  seen.add(name);
  if (!imports.has(name)) {
    const code = fs.readFileSync(path.join(DIST, '_astro', name), 'utf8');
    imports.set(name, [...code.matchAll(/(?:from|import)\s*["'`]\.\/([\w.-]+\.js)["'`]/g)].map((m) => m[1]));
  }
  for (const next of imports.get(name)) withImports(next, seen);
  return seen;
}

let pages = 0;
let most = 0;
for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(file, 'utf8');
  const names = new Set();
  for (const [island] of html.matchAll(/<astro-island[^>]*client="load"[^>]*>/g)) {
    for (const m of island.matchAll(/(?:component|renderer)-url="\/_astro\/([\w.-]+\.js)"/g)) withImports(m[1], names);
  }
  if (!names.size) continue;
  const links = [...names].map((n) => `<link rel="modulepreload" href="/_astro/${n}">`).join('');
  fs.writeFileSync(file, html.replace('</head>', `${links}</head>`));
  pages += 1;
  most = Math.max(most, names.size);
}
if (!pages) throw new Error('preload-scripts: no calculator found in the built pages');
console.log(`[preload-scripts] ${pages} pages, at most ${most} files each`);
