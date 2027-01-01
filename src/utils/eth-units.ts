/** Ethereum unit conversion on decimal strings: a float would lose digits in an 18-decimal amount. */

/** "0050" → "50", "" → "0". */
const trimInt = (s: string): string => s.replace(/^0+(?=\d)/, '') || '0';
const join = (int: string, dec: string): string => {
  const d = dec.replace(/0+$/, '');
  return d ? `${trimInt(int)}.${d}` : trimInt(int);
};

/** Moves the decimal point of `amount` from a unit of 10^fromExp wei to one of 10^toExp wei. */
export function convertUnits(amount: string, fromExp: number, toExp: number): string {
  const [int = '', dec = ''] = amount.split('.');
  const shift = fromExp - toExp;
  if (shift >= 0) {
    const d = dec.padEnd(shift, '0');
    return join(int + d.slice(0, shift), d.slice(shift));
  }
  const i = int.padStart(-shift + 1, '0');
  return join(i.slice(0, shift), i.slice(shift) + dec);
}

/** The same number for the reader: "1,234.5" / "1 234,5". Keeps up to `maxDecimals` digits after the mark. */
export function showUnits(value: string, lang = 'en', maxDecimals = 18): string {
  const ru = lang === 'ru';
  const [int, dec = ''] = value.split('.');
  const d = dec.slice(0, maxDecimals).replace(/0+$/, '');
  const grouped = trimInt(int).replace(/\B(?=(\d{3})+(?!\d))/g, ru ? '\u00a0' : ',');
  return d ? `${grouped}${ru ? ',' : '.'}${d}` : grouped;
}
