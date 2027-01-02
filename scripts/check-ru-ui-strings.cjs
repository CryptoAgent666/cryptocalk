#!/usr/bin/env node
// Russian UI strings are keyed by the ENGLISH text (src/i18n/ui-strings/ru.ts). Editing an English string
// in a component silently drops its translation: the Russian page shows English again (found 2026-12-11:
// tax and inheritance notes had been English on RU pages since June). Run after editing any UI string:
//   node scripts/check-ru-ui-strings.cjs
// Reports (1) getUiString(lang, '<literal>') keys with no RU entry, (2) string values of fields passed to
// getUiString through a variable (scenario.label, config.notes, result.rating…) with no RU entry,
// (3) RU keys no source file uses any more. Tickers, brand names and units in (2) are expected.
// Uses the TypeScript AST on purpose: a quote-matching regex trips over apostrophes in JSX text.
const fs = require('fs'), path = require('path');
const ts = require('typescript');
const RU = 'src/i18n/ui-strings/ru.ts';
const parse = (p, t) => ts.createSourceFile(p, t, ts.ScriptTarget.Latest, true, p.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
const ru = new Set();
(function v(n) { if (ts.isPropertyAssignment(n) && ts.isStringLiteral(n.name)) ru.add(n.name.text); ts.forEachChild(n, v); })(parse(RU, fs.readFileSync(RU, 'utf8')));
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f);
  if (fs.statSync(p).isDirectory()) walk(p); else if (/\.tsx?$/.test(f) && !/\.bak|\.test\./.test(f) && !p.includes('ui-strings')) files.push(p); } })('src');
const lits = new Set(), missing = new Map(), varMissing = [];
for (const p of files) {
  const sf = parse(p, fs.readFileSync(p, 'utf8'));
  const props = new Set(), vars = new Set();
  (function v(n) {
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateHead(n) || ts.isTemplateMiddle(n) || ts.isTemplateTail(n)) lits.add(n.text);
    else if (ts.isJsxText(n)) lits.add(n.text.trim());
    if (ts.isCallExpression(n) && n.expression.getText() === 'getUiString' && n.arguments[1]) {
      (function key(a) {
        if (ts.isConditionalExpression(a)) { key(a.whenTrue); key(a.whenFalse); } // getUiString(lang, ok ? 'A' : 'B')
        else if (ts.isParenthesizedExpression(a)) key(a.expression);
        else if (ts.isStringLiteral(a) || ts.isNoSubstitutionTemplateLiteral(a)) { if (!ru.has(a.text)) missing.set(a.text, path.basename(p)); }
        else if (ts.isPropertyAccessExpression(a)) props.add(a.name.text);
        else if (ts.isIdentifier(a)) vars.add(a.text);
      })(n.arguments[1]);
    }
    ts.forEachChild(n, v);
  })(sf);
  // `rating = 'Thin edge'` returned as `{ rating }`: the variable carries the text under the same name.
  (function v(n) { if (ts.isShorthandPropertyAssignment(n) && props.has(n.name.text)) vars.add(n.name.text); ts.forEachChild(n, v); })(sf);
  if (!props.size && !vars.size) continue;
  (function v(n) {
    const str = (x) => x && (ts.isStringLiteral(x) || ts.isNoSubstitutionTemplateLiteral(x));
    let val = null;
    if (ts.isPropertyAssignment(n) && props.has(n.name.getText()) && str(n.initializer)) val = n.initializer.text;
    if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isIdentifier(n.left) && vars.has(n.left.text) && str(n.right)) val = n.right.text;
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && vars.has(n.name.text) && str(n.initializer)) val = n.initializer.text;
    if (val && /[A-Za-z]{2}/.test(val) && !ru.has(val)) varMissing.push(`${path.basename(p)}: ${val}`);
    ts.forEachChild(n, v);
  })(sf);
}
const dead = [...ru].filter((k) => !lits.has(k));
console.log(`RU keys: ${ru.size}`);
console.log(`\n(1) literal keys without Russian: ${missing.size}`); for (const [k, f] of missing) console.log(`  ${f}: ${k}`);
console.log(`\n(2) variable-key values without Russian (tickers/brands/units are fine): ${varMissing.length}`); for (const x of [...new Set(varMissing)]) console.log(`  ${x}`);
console.log(`\n(3) RU keys no source uses: ${dead.length}`); for (const k of dead.slice(0, 50)) console.log(`  ${k}`);
