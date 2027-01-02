import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import STORED from '../data/fiat-rates.json';
import CryptoConverter from '../components/CryptoConverter';

vi.mock('../utils/cryptoPriceService', async (original) => ({
  ...(await original<object>()),
  getLatestPrice: async () => ({ price: 50_000, change: 1.5, stale: null }),
  getJson: async () => { throw new Error('offline'); },
}));
afterEach(() => vi.restoreAllMocks());

const result = () => document.querySelector('.result-to')!.textContent!.replace(/\s/g, ' ');

describe('converter', () => {
  it('multiplies the dollar price by the official rate and names the bank and the day', async () => {
    render(<CryptoConverter lang="en" />);
    await screen.findByText('$50,000.00');
    fireEvent.change(screen.getByLabelText('To'), { target: { value: 'cad' } });
    expect(result()).toBe(`CA$${(50_000 * (STORED.CAD[0] as number)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
    expect(document.querySelector('.converter-note')!.textContent).toMatch(/European Central Bank, \w+ \d+, 20\d\d/);
  });

  it('reads the same exchange from the other side', async () => {
    render(<CryptoConverter lang="en" />);
    await screen.findByText('$50,000.00');
    fireEvent.click(screen.getByText('Swap direction'));
    expect((screen.getByLabelText('Amount') as HTMLInputElement).value).toBe('50000');
    expect(result()).toBe('1 BTC');
    fireEvent.change(screen.getByLabelText('Amount'), { target: { value: '100' } });
    expect(result()).toBe('0.002 BTC');
    fireEvent.click(screen.getByText('Swap direction'));
    expect((screen.getByLabelText('Amount') as HTMLInputElement).value).toBe('0.002');
    expect(result()).toBe('$100.00');
  });

  it('has a stored rate for every currency in the list', () => {
    render(<CryptoConverter lang="en" />);
    const codes = [...document.querySelectorAll('#convert-to option')].map((o) => o.getAttribute('value')!.toUpperCase());
    expect(codes).toHaveLength(16);
    for (const code of codes.filter((c) => c !== 'USD')) expect(STORED, code).toHaveProperty(code);
  });
});
