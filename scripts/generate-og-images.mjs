/**
 * Link-preview pictures (1200×630): one per calculator page and category page in each language, plus the two home pages.
 * The words come from src/data/tool-index.ts, so a picture says what the page says; src/data/og-images.json keeps the
 * texts and a hash of every picture, and src/test/og-images.test.ts fails when a name has changed since.
 *
 *   CHROME=/path/to/chrome node scripts/generate-og-images.mjs     (about 15 seconds)
 *
 * Chrome draws the cards with the site's own fonts, 24 on one tall page; sharp cuts them apart.
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as lucide from 'lucide-react';
import sharp from 'sharp';
import { createServer } from 'vite';

const ROOT = path.join(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public/og');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PER_PAGE = 24;   // 24 × 630 = 15,120 px, under Chrome's limit of 16,384

const vite = await createServer({ root: ROOT, configFile: false, logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
const cards = (await vite.ssrLoadModule('/src/data/og-cards.ts')).ogCards();
await vite.close();

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const icon = (name, size, strokeWidth) => renderToStaticMarkup(createElement(lucide[name], { size, strokeWidth }));
const fonts = fs.readFileSync(path.join(ROOT, 'src/styles/fonts.css'), 'utf8')
  .replace(/url\('\.\.\/assets\/fonts\//g, `url('file://${ROOT}/src/assets/fonts/`).replace(/font-display: swap/g, 'font-display: block');

const page = (list) => `<!doctype html><meta charset="utf-8"><style>${fonts}
*{box-sizing:border-box;margin:0}body{width:1200px;font-family:'DM Sans','Onest',sans-serif}
.card{position:relative;width:1200px;height:630px;padding:64px 72px;background:#f4fafb;color:#1a1a2e;display:flex;flex-direction:column;overflow:hidden}
.text{width:700px;flex:1;display:flex;flex-direction:column;justify-content:center}
h1{font:700 74px/1.06 'Plus Jakarta Sans','Onest',sans-serif;letter-spacing:-.02em;text-wrap:balance}
.long h1{font-size:60px}p{margin-top:28px;font-size:32px;line-height:1.38;color:#4b5563;text-wrap:pretty}
.brand{display:flex;align-items:center;gap:16px;font:700 32px 'Plus Jakarta Sans',sans-serif}.brand b{color:#0e7490}
.brand i{display:grid;place-items:center;width:52px;height:52px;border-radius:13px;background:#0e7490;color:#fff}
.side{position:absolute;right:0;top:0;bottom:0;width:330px;background:#0e7490;color:#fff;display:grid;place-items:center}
</style>${list.map((c) => `<div class="card${Math.max(...c.name.split(/\s/).map((w) => w.length)) > 15 || c.name.length > 30 ? ' long' : ''}"><div class="text"><h1>${esc(c.name)}</h1><p>${esc(c.about)}</p></div><div class="brand"><i>${icon('Calculator', 30, 2)}</i><span>Crypto<b>Calk</b></span></div><div class="side">${icon(c.icon, 170, 1.4)}</div></div>`).join('')}`;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'));
const index = {};
const written = new Set();
for (let i = 0; i < cards.length; i += PER_PAGE) {
  const list = cards.slice(i, i + PER_PAGE);
  fs.writeFileSync(`${tmp}/p.html`, page(list));
  execFileSync(CHROME, ['--headless', '--hide-scrollbars', '--allow-file-access-from-files', '--force-device-scale-factor=1', `--user-data-dir=${tmp}/u`,
    `--window-size=1200,${630 * list.length}`, '--virtual-time-budget=3000', `--screenshot=${tmp}/p.png`, `file://${tmp}/p.html`], { stdio: 'ignore' });
  for (const [k, card] of list.entries()) {
    const png = await sharp(`${tmp}/p.png`).extract({ left: 0, top: 630 * k, width: 1200, height: 630 }).png({ palette: true, colours: 64, effort: 10 }).toBuffer();
    const file = path.join(OUT, card.file);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, png);
    written.add(file);
    index[card.path] = { file: card.file, v: createHash('sha256').update(png).digest('hex').slice(0, 8), name: card.name, about: card.about };
  }
}
fs.rmSync(tmp, { recursive: true });
fs.writeFileSync(path.join(ROOT, 'src/data/og-images.json'), `${JSON.stringify(index, null, 1)}\n`);
const extra = fs.readdirSync(OUT, { recursive: true }).map((f) => path.join(OUT, f)).filter((f) => f.endsWith('.png') && !written.has(f));
console.log(`${cards.length} pictures, ${Math.round([...written].reduce((s, f) => s + fs.statSync(f).size, 0) / 1024)} KB${extra.length ? `; no page uses ${extra.map((f) => path.relative(OUT, f)).join(', ')}` : ''}`);
