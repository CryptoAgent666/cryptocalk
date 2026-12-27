import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildShareQuery, restoreFromQuery } from '../utils/share-link';

// jsdom has no layout, so every element would look hidden; here only [hidden] ones are.
const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetParent');
beforeEach(() => Object.defineProperty(HTMLElement.prototype, 'offsetParent', {
  configurable: true, get() { return (this as HTMLElement).closest('[hidden]') ? null : document.body; },
}));
afterEach(() => { if (original) Object.defineProperty(HTMLElement.prototype, 'offsetParent', original); });

/** A calculator in miniature: long/short, a plain field, a list with add and remove, a tick box that reveals a field. */
function calculator(rows: number): HTMLElement {
  const el = document.createElement('div');
  el.innerHTML = `
    <div class="side"><button class="active">Long</button><button>Short</button></div>
    <input id="price" type="number" value="100"><div class="list"></div><button data-share-add>Add</button>
    <details><summary>ETF</summary><input type="checkbox"><input type="date" class="extra" hidden></details>`;
  const side = Array.from(el.querySelectorAll<HTMLElement>('.side button'));
  side.forEach((b) => b.addEventListener('click', () => side.forEach((x) => x.classList.toggle('active', x === b))));
  const list = el.querySelector('.list')!;
  const add = () => {
    const row = document.createElement('div');
    row.setAttribute('data-share-row', '');
    row.innerHTML = '<input type="number" value="1"><button data-share-remove>x</button>';
    row.querySelector('button')!.addEventListener('click', () => row.remove());
    list.append(row);
  };
  el.querySelector('[data-share-add]')!.addEventListener('click', add);
  for (let i = 0; i < rows; i++) add();
  el.querySelector('input[type=checkbox]')!.addEventListener('change', (e) => {
    el.querySelector<HTMLElement>('.extra')!.hidden = !(e.target as HTMLInputElement).checked;
  });
  document.body.replaceChildren(el);
  return el;
}
const values = (el: HTMLElement) => Array.from(el.querySelectorAll('input')).map((f) => (f.type === 'checkbox' ? f.checked : f.value));

describe('shared calculator links', () => {
  it('opens exactly what was shared: buttons, a cleared field, added rows, a tick box', async () => {
    const sender = calculator(2);
    (sender.querySelectorAll('.side button')[1] as HTMLElement).click();
    sender.querySelector<HTMLInputElement>('#price')!.value = '';
    sender.querySelector<HTMLElement>('[data-share-add]')!.click();
    sender.querySelectorAll<HTMLInputElement>('.list input').forEach((f, i) => { f.value = String(i + 5); });
    sender.querySelector<HTMLInputElement>('input[type=checkbox]')!.click();
    sender.querySelector<HTMLInputElement>('.extra')!.value = '2026-12-28';
    const query = buildShareQuery(sender);
    const expected = values(sender);

    const receiver = calculator(2);
    await restoreFromQuery(receiver, new URLSearchParams(query));
    expect(receiver.querySelector('.side .active')!.textContent).toBe('Short');
    expect(values(receiver)).toEqual(expected);
  });

  it('removes rows the sender had removed', async () => {
    const query = buildShareQuery(calculator(1));
    const receiver = calculator(3);
    await restoreFromQuery(receiver, new URLSearchParams(query));
    expect(receiver.querySelectorAll('[data-share-row]')).toHaveLength(1);
  });

  it('still opens links made before, and leaves the page alone for foreign parameters', async () => {
    const old = calculator(2);
    await restoreFromQuery(old, new URLSearchParams('price=777'));
    expect(old.querySelector<HTMLInputElement>('#price')!.value).toBe('777');
    expect(old.querySelectorAll('[data-share-row]')).toHaveLength(2);

    const foreign = calculator(2);
    const before = values(foreign);
    await restoreFromQuery(foreign, new URLSearchParams('utm_source=x&gclid=1'));
    expect(values(foreign)).toEqual(before);
  });
});
