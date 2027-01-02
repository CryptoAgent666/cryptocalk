/**
 * Amounts the way people paste and type them: "$49,000.25", "49 000,25 ₽", "0,5", "1.2M".
 *
 * A number field accepts only what the system's own number format allows, and drops the rest without a word. Measured on
 * 2 January 2027: with a Russian or European system format Chrome turned a pasted "$49,000.25" into 49.00025, a thousand
 * times less; Firefox left the field empty; Safari with an English format read "0,5" as 5. So the text is read here and
 * the field gets a plain number. Plain digits are left to the browser.
 */

const SUFFIX: [RegExp, number][] = [
  [/^(?:k|к|тыс)(?![\p{L}])/iu, 1e3],
  [/^(?:m|mn|mln|млн)(?![\p{L}])/iu, 1e6],
  [/^(?:b|bn|bln|млрд)(?![\p{L}])/iu, 1e9],
];

const DIGITS = String.raw`\d+(?:[\s.,'’]\d+)*(?:[.,](?!\d))?|[.,]\d+`;

/** The number in a pasted text as a plain string ("49000.25"), or null when there is none or more than one. */
export function readAmount(text: string, lang = 'en'): string | null {
  const t = text.trim();
  if (!t || t.length > 60) return null;
  const found = [...t.matchAll(new RegExp(DIGITS, 'gu'))];
  if (found.length !== 1) return null;
  const at = found[0].index;
  // "0x12ab", "S21", "v2": digits inside a word are not an amount
  if (/[\p{L}_]$/u.test(t.slice(0, at))) return null;
  let n = found[0][0].replace(/[\s'’]/g, '').replace(/[.,]$/, '');

  const comma = n.lastIndexOf(','), dot = n.lastIndexOf('.');
  if (comma >= 0 && dot >= 0) {
    n = comma > dot ? n.replace(/\./g, '').replace(',', '.') : n.replace(/,/g, '');
  } else if (comma >= 0) {
    const thousands = /^[1-9]\d{0,2}(?:,\d{3})+$/.test(n);
    const many = n.indexOf(',') !== comma;
    // "1,234" is 1234 in English and 1.234 in Russian; a dollar sign in front means the text comes from an English page
    n = thousands && (many || lang !== 'ru' || /[$£]\s*$/.test(t.slice(0, at))) ? n.replace(/,/g, '') : n.replace(',', '.');
  } else if (dot >= 0 && n.indexOf('.') !== dot) {
    n = n.replace(/\./g, '');
  }
  if ((n.match(/[.,]/g) ?? []).length > 1 || !Number.isFinite(Number(n))) return null;

  const rest = t.slice(at + found[0][0].length).trimStart();
  const times = SUFFIX.find(([re]) => re.test(rest))?.[1] ?? 1;
  const minus = /[-−–]\s*[$€£₽]?\s*$/.test(t.slice(0, at)) ? '-' : '';
  if (times !== 1) n = String(Number((Number(n) * times).toPrecision(15)));
  return minus + n.replace(/^0+(?=\d)/, '').replace(/^\./, '0.');
}

const isField = (el: EventTarget | null): el is HTMLInputElement =>
  el instanceof HTMLInputElement && el.type === 'number' && !el.readOnly && !el.disabled && el.closest('.calc-scope') !== null;

export function readAmountsEverywhere(doc: Document = document): void {
  const lang = doc.documentElement.lang;

  let writing = false;
  const write = (field: HTMLInputElement, value: string) => {
    writing = true;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(field, value);
    field.dispatchEvent(new Event('input', { bubbles: true }));
    writing = false;
  };

  doc.addEventListener('paste', (event) => {
    const field = event.target;
    const text = event.clipboardData?.getData('text/plain') ?? '';
    if (!isField(field) || /^\s*-?\d*\.?\d*\s*$/.test(text)) return;
    const amount = readAmount(text, lang);
    if (amount === null) return;
    event.preventDefault();
    write(field, amount);
    field.dispatchEvent(new Event('change', { bubbles: true }));
  });

  /**
   * What the last typed comma means. "12,5" and "12,500" begin alike, so a comma counts as the decimal sign (`open`) until
   * the rest is known. In English exactly three digits after it make it a thousands separator, which is taken out (`just`)
   * unless a fourth digit comes ("1,2345"). In Russian it stays decimal until a second separator shows otherwise
   * ("1,234.5"). Once `grouped`, further commas are dropped.
   */
  const comma = new WeakMap<HTMLInputElement, 'open' | 'just' | 'grouped'>();

  /** True when the character was dealt with here and the browser must not see it. */
  const typed = (field: HTMLInputElement, char: string): boolean => {
    if (/^[\s'’]$/u.test(char)) return true;   // "49 000"
    const state = comma.get(field);
    if (state === 'just') {
      if (/^\d$/.test(char)) {
        write(field, field.value.replace(/(\d{3})$/, '.$1'));
        comma.delete(field);
      } else if (char === ',' || char === '.') {
        comma.set(field, 'grouped');
      }
    }
    // A second separator: the first one divided thousands. "1,234.5", "1,234,567", "1.234,5"
    if ((char === ',' || (char === '.' && state === 'open')) && !(state === 'just' || state === 'grouped')
      && /^-?[1-9]\d{0,2}\.\d{3}$/.test(field.value)) {
      write(field, field.value.replace('.', ''));
      comma.set(field, 'grouped');
      if (state === undefined) doc.execCommand('insertText', false, '.');
      if (char === ',') return true;
    }
    if (char !== ',') return false;
    if (comma.get(field) === 'grouped') return true;
    const thousandsPossible = /^-?[1-9]\d{0,2}$/.test(field.value);
    doc.execCommand('insertText', false, '.');
    if (thousandsPossible) comma.set(field, 'open');
    return true;
  };

  doc.addEventListener('input', (event) => {
    const field = event.target;
    if (writing || !isField(field) || !comma.has(field)) return;
    if (field.value.length === 1 || (event as InputEvent).inputType !== 'insertText') comma.delete(field);
    else if (lang !== 'ru' && comma.get(field) === 'open' && /^-?\d{1,3}\.\d{3}$/.test(field.value)) {
      write(field, field.value.replace('.', ''));
      comma.set(field, 'just');
    }
  });
  doc.addEventListener('focusout', (event) => { if (isField(event.target)) comma.delete(event.target); });

  // Safari drops a comma before "beforeinput", and phone keyboards on Android report no key: both events are needed.
  doc.addEventListener('keydown', (event) => {
    if (!isField(event.target) || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    if (event.key.length === 1 && typed(event.target, event.key)) event.preventDefault();
  });
  doc.addEventListener('beforeinput', (event) => {
    if (!isField(event.target) || event.inputType !== 'insertText' || event.isComposing || !event.data) return;
    if (typed(event.target, event.data)) event.preventDefault();
  });

  // Chrome turns the wheel over a field being edited into "one less" per notch: whoever typed 1000 and scrolled down to
  // the answer got the answer for 996, and the page stood still. Without the focus the page scrolls.
  doc.addEventListener('wheel', (event) => {
    if (isField(event.target) && event.target === doc.activeElement) event.target.blur();
  }, { passive: true, capture: true });

  // Two calculators answer only after a press of Calculate; Enter in a field presses it.
  doc.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing || !isField(event.target)) return;
    const buttons = event.target.closest('.calc-scope')!.querySelectorAll<HTMLButtonElement>('[data-share-run]');
    Array.from(buttons).find((button) => button.offsetParent !== null && !button.disabled)?.click();
  });
}
