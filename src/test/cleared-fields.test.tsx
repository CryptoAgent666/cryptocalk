import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import BreakEvenCalculator from '../components/BreakEvenCalculator';
import MarginCalculator from '../components/MarginCalculator';
import SlippageCalculator from '../components/SlippageCalculator';

const type = (root: HTMLElement, id: string, value: string) =>
  fireEvent.change(root.querySelector(`#${id}`)!, { target: { value } });
const click = (root: HTMLElement, text: string) =>
  fireEvent.click([...root.querySelectorAll('button')].find((b) => b.textContent!.trim() === text)!);
const row = (root: HTMLElement, label: string) =>
  [...root.querySelectorAll('.result-row')].find((r) => r.textContent!.startsWith(label))!.textContent;

describe('fields cleared or filled to the limit', () => {
  it('margin: without a maintenance rate the call price is a dash and the margin stays', () => {
    const { container } = render(<MarginCalculator />);
    click(container, 'Long 10x');
    expect(row(container, 'Max Loss Before Call')).toBe('Max Loss Before Call$950.00');
    type(container, 'margin-mmr', '');
    expect(row(container, 'Margin Call Price')).toBe('Margin Call Price—');
    expect(row(container, 'Max Loss Before Call')).toBe('Max Loss Before Call—');
    expect(row(container, 'Required Margin')).toBe('Required Margin$1,000.00');
  });

  it('slippage: a 100% fee leaves nothing to swap', () => {
    const { container } = render(<SlippageCalculator />);
    expect(container.querySelector('.result-hero-value')!.textContent).toBe('0.987%');
    type(container, 'slippage-fee', '250');
    expect(container.querySelector<HTMLInputElement>('#slippage-fee')!.value).toBe('100');
    expect(container.querySelector('.result-hero-value')!.textContent).toBe('0.000%');
    expect(row(container, 'Trading fee cost')).toBe('Trading fee cost-$10,000.00');
  });

  it('break-even: no price covers a 100% exit fee', () => {
    const { container } = render(<BreakEvenCalculator />);
    click(container, 'Long Fees');
    type(container, 'be-exit-fee', '100');
    expect(row(container, 'Break-Even Price')).toBe('Break-Even Price—');
    expect(container.textContent).not.toMatch(/NaN|∞/);
  });
});
