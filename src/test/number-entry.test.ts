import { describe, expect, it } from 'vitest';
import { readAmount, readAmountsEverywhere } from '../utils/number-entry';

describe('a pasted amount', () => {
  it.each([
    ['$49,000.25', '49000.25'], ['49 000,25', '49000.25'], ['49\u00a0000,25 ₽', '49000.25'], ['49\u202f000 $', '49000'],
    ['1.234,56 €', '1234.56'], ["1'234.50", '1234.50'], ['0.05234 BTC', '0.05234'], ['0,5', '0.5'], ['5%', '5'], ['−3,2 %', '-3.2'],
    ['-$120.40', '-120.40'], ['$1.2M', '1200000'], ['49k', '49000'], ['1,5 млн', '1500000'], ['2 тыс', '2000'], ['3.1 bn', '3100000000'],
    ['10 MATIC', '10'], ['5 BTC', '5'], ['1,234,567', '1234567'], ['1.234.567', '1234567'], ['0,005', '0.005'], ['.5', '0.5'],
    ['49,000.25 USDT', '49000.25'], ['≈ $2,450', '2450'], ['0.00001234', '0.00001234'], ['12,34', '12.34'], ['1234,567', '1234.567'],
  ])('%s → %s in both languages', (text, want) => {
    expect(readAmount(text, 'en')).toBe(want);
    expect(readAmount(text, 'ru')).toBe(want);
  });

  it('one comma and three digits depends on the language, unless a dollar sign stands in front', () => {
    expect(readAmount('1,234', 'en')).toBe('1234');
    expect(readAmount('1,234', 'ru')).toBe('1.234');
    expect(readAmount('$1,234', 'ru')).toBe('1234');
  });

  it.each(['', 'abc', '0.05 BTC = $2,450', '0x12ab', 'Antminer S21', 'bc1q5x', '2 January 2027', '12:30', '1,2,3'])('%s is not an amount', (text) => {
    expect(readAmount(text, 'en')).toBeNull();
  });
});

describe('an amount typed by hand', () => {
  /** Types into a field that takes digits and one point and, like some browsers, silently drops commas. */
  const type = (text: string, lang: string): string => {
    const doc = document.implementation.createHTMLDocument();
    doc.documentElement.lang = lang;
    doc.body.innerHTML = '<div class="calc-scope"><input type="number"></div>';
    const field = doc.querySelector('input')!;
    let raw = '';
    const insert = (char: string) => {
      if (!/[\d.-]/.test(char) || (char === '.' && raw.includes('.'))) return;
      raw += char;
      field.value = raw.replace(/\.$/, '');
      field.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: char }));
    };
    const sync = () => { if (field.value !== raw.replace(/\.$/, '')) raw = field.value; };
    Object.assign(doc, { execCommand: (_: string, __: boolean, char: string) => { sync(); insert(char); return true; } });
    readAmountsEverywhere(doc);
    for (const char of text) {
      const key = new KeyboardEvent('keydown', { key: char, bubbles: true, cancelable: true });
      field.dispatchEvent(key);
      sync();
      if (!key.defaultPrevented) insert(char);
      sync();
    }
    return field.value;
  };

  it.each([
    ['0.5', '0.5'], ['0,5', '0.5'], ['12,5', '12.5'], ['12,50', '12.50'], ['1234,5', '1234.5'], ['1.25', '1.25'], ['49 000', '49000'],
    ["49'000", '49000'], ['1,234.5', '1234.5'], ['1,234,567', '1234567'], ['1,234,567.5', '1234567.5'], ['1.234,5', '1234.5'], ['1,2345', '1.2345'],
  ])('%s → %s in both languages', (text, want) => {
    expect(type(text, 'en')).toBe(want);
    expect(type(text, 'ru')).toBe(want);
  });

  it('one comma and three digits depends on the language', () => {
    expect(type('12,500', 'en')).toBe('12500');
    expect(type('12,500', 'ru')).toBe('12.500');
  });
});
