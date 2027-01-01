import { describe, expect, it } from 'vitest';
import { convertUnits, showUnits } from '../utils/eth-units';

describe('convertUnits', () => {
  it('leaves no zeros in front (0.05 gwei used to print 0,050,000,000 wei)', () => {
    expect(convertUnits('0.05', 9, 0)).toBe('50000000');
    expect(convertUnits('0.15', 9, 0)).toBe('150000000');
    expect(convertUnits('.5', 9, 0)).toBe('500000000');
    expect(convertUnits('007', 9, 9)).toBe('7');
  });

  it('moves the decimal point both ways without losing digits', () => {
    expect(convertUnits('1', 9, 18)).toBe('0.000000001');
    expect(convertUnits('1.5', 9, 18)).toBe('0.0000000015');
    expect(convertUnits('1.23456', 9, 6)).toBe('1234.56');
    expect(convertUnits('123456789012345678901', 0, 18)).toBe('123.456789012345678901');
    expect(convertUnits('1000000000', 0, 9)).toBe('1');
    expect(convertUnits('0', 9, 0)).toBe('0');
  });

  it('agrees with plain arithmetic for every pair of units', () => {
    for (const from of [0, 3, 6, 9, 12, 15, 18]) {
      for (const to of [0, 3, 6, 9, 12, 15, 18]) {
        for (const v of ['1', '0.15', '20.5', '12345']) {
          expect(Number(convertUnits(v, from, to))).toBeCloseTo(Number(`${v}e${from - to}`), 12 - Math.max(0, from - to));
        }
      }
    }
  });
});

describe('showUnits', () => {
  it('writes the number the way the page language does', () => {
    expect(showUnits('1234567.5')).toBe('1,234,567.5');
    expect(showUnits('1234567.5', 'ru')).toBe('1\u00a0234\u00a0567,5');
    expect(showUnits('0.0000000015', 'ru', 12)).toBe('0,0000000015');
    expect(showUnits('0')).toBe('0');
  });
});
