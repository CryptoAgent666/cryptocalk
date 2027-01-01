import { cleanup, fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MarginCalculator from '../components/MarginCalculator';
import { countNoun, fmtPeriod, fmtSpan } from '../i18n/format';
import { reached, riskByDistance, riskRows } from '../utils/position-risk';

function margin(values: Record<string, string>, short = false) {
  cleanup(); // two calculators at once would share their field ids
  const { container } = render(<MarginCalculator />);
  const fill = { 'margin-entry': '50000', 'margin-size': '10000', 'margin-leverage': '10', ...values };
  for (const [id, value] of Object.entries(fill)) fireEvent.change(container.querySelector(`#${id}`)!, { target: { value } });
  if (short) fireEvent.click([...container.querySelectorAll('button')].find((b) => b.textContent!.trim() === 'Short')!);
  const row = (label: string) => [...container.querySelectorAll('.result-row')].find((r) => r.textContent!.startsWith(label))!.textContent!.slice(label.length);
  return { line: container.querySelector('.result-hero-roi')!.textContent, text: container.textContent!, row };
}

describe('risk of a margin position', () => {
  it('follows the distance to the margin call, not the margin level', () => {
    const m = margin({});
    expect(m.row('Margin Level')).toBe('100.00%');
    expect(m.row('Margin Call Price')).toBe('$45,250.00');
    expect(m.line).toBe('High Risk — margin call after a 9.50% move');
    expect(margin({ 'margin-leverage': '2' }).line).toBe('Low Risk — margin call after a 49.50% move');
    expect(margin({ 'margin-leverage': '5' }).line).toMatch(/^Moderate Risk/);
    expect(margin({ 'margin-leverage': '50' }, true).line).toBe('Extreme Risk — margin call after a 1.50% move');
    expect(margin({ 'margin-wallet': '3000' }).line).toBe('Low Risk — margin call after a 29.50% move');
  });

  it('names positions that cannot exist', () => {
    expect(margin({ 'margin-wallet': '500' }).line).toBe('Not enough margin');
    expect(margin({ 'margin-leverage': '125', 'margin-mmr': '1' }).line).toBe('Margin Call Zone');
    expect(margin({ 'margin-mmr': '' }).line).toBe('Margin Level 100.00%');
  });

  it('a long backed by more than its value has no margin call and loses at most its value', () => {
    const long = margin({ 'margin-wallet': '25000' });
    expect(long.line).toBe('Low Risk — no margin call at any price');
    expect(long.row('Max Loss Before Call')).toBe('$10,000.00');
    const short = margin({ 'margin-wallet': '25000' }, true);
    expect(short.line).toBe('Low Risk — margin call after a 249.50% move');
    expect(short.row('Max Loss Before Call')).toBe('$24,950.00');
  });

  it('measured shares fall with distance, and every row of the table has data', () => {
    const rows = riskRows();
    for (let i = 1; i < rows.length; i++) {
      expect(rows[i].distance).toBeLessThan(rows[i - 1].distance);
      expect(rows[i].week).toBeGreaterThanOrEqual(rows[i - 1].week);
      expect(rows[i].month).toBeGreaterThanOrEqual(rows[i].week);
    }
    for (const side of ['long', 'short'] as const) {
      expect(reached('BTC', side, 5, 'week')).toBeGreaterThan(reached('BTC', side, 10, 'week'));
      expect(reached('ETH', side, 20, 'month')).toBeGreaterThan(reached('BTC', side, 20, 'month'));
      // "Shorts fared about the same" on the page
      expect(Math.abs(reached('BTC', 'long', 10, 'week') - reached('BTC', side, 10, 'week'))).toBeLessThan(2);
    }
    expect([5, 5.1, 10, 10.1, 20, 20.1].map(riskByDistance)).toEqual(['extreme', 'danger', 'danger', 'moderate', 'moderate', 'safe']);
  });
});

describe('periods', () => {
  it('agree with the number in Russian', () => {
    const nbsp = (s: string) => s.replace(/\s/g, ' ');
    expect([1, 2, 5, 11, 12, 21, 22, 25, 111, 365].map((n) => fmtPeriod(n, 'd', 'ru'))).toEqual(
      ['1 день', '2 дня', '5 дней', '11 дней', '12 дней', '21 день', '22 дня', '25 дней', '111 дней', '365 дней']);
    expect([1, 3, 12].map((n) => fmtPeriod(n, 'mo', 'ru'))).toEqual(['1 месяц', '3 месяца', '12 месяцев']);
    expect(nbsp(fmtPeriod(1000, 'd', 'ru'))).toBe('1 000 дней');
    expect(fmtPeriod(2.5, 'y', 'ru')).toBe('2,5 года');
    expect(fmtPeriod(12, 'mo', 'ru', 1)).toBe('12,0 месяца');
    expect(fmtSpan(21, 'mo', 'ru')).toBe('21 мес');
  });
  it('put the noun after a formatted number in the right form', () => {
    const ru = (n: string | number) => countNoun(n, 'token', 'ru');
    expect([1, 2, 5, 11, 21, '1 000', '1 022', '1,0000', '0,5'].map(ru)).toEqual(
      ['токен', 'токена', 'токенов', 'токенов', 'токен', 'токенов', 'токена', 'токена', 'токена']);
    expect([1, '1.0000', '1,000', 0].map((n) => countNoun(n, 'coin', 'en'))).toEqual(['coin', 'coins', 'coins', 'coins']);
  });
  it('agree with the number in English', () => {
    expect(fmtPeriod(1, 'y', 'en')).toBe('1 year');
    expect(fmtPeriod(0, 'mo', 'en')).toBe('0 months');
    expect(fmtPeriod(1, 'mo', 'en', 1)).toBe('1.0 months');
    expect(fmtPeriod(2.5, 'y')).toBe('2.5 years');
  });
});
