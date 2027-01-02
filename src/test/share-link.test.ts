import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import SharedCoin from '../components/SharedCoin';
import { buildShareQuery, restoreFromQuery, undoBrowserRestore } from '../utils/share-link';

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

describe('coming back to a page', () => {
  it('a field the browser filled in goes back to the value the page works with', () => {
    const el = document.createElement('div');
    el.innerHTML = '<input type="number" value="100"><select><option value="a">a</option><option value="b" selected>b</option></select><textarea>1,2</textarea>';
    document.body.replaceChildren(el);
    const [input, select, box] = [el.querySelector('input')!, el.querySelector('select')!, el.querySelector('textarea')!];
    input.value = '250'; select.value = 'a'; box.value = '9';
    let heard = 0;
    el.addEventListener('input', () => { heard += 1; });
    undoBrowserRestore(el);
    expect([input.value, select.value, box.value, heard]).toEqual(['100', 'b', '1,2', 3]);
  });

  it('a text box is part of the link, after the numbered fields', () => {
    const el = document.createElement('div');
    el.innerHTML = '<textarea>0.1,0.2</textarea><input type="number" value="7">';
    document.body.replaceChildren(el);
    expect(buildShareQuery(el)).toBe('_f0=7&_f1=0.1%2C0.2');
  });

  describe('a coin found by search', () => {
    const page = (coin: { id: string; symbol: string; name: string } | null) => {
      const el = document.createElement('div');
      document.body.replaceChildren(el);
      const seen: unknown[] = [];
      const root = createRoot(el);
      act(() => root.render(createElement('div', null,
        createElement(SharedCoin, { name: 'coin', coin, onRestore: (c) => { seen.push(c); } }),
        createElement('input', { id: 'coin-search', defaultValue: coin?.name ?? '', 'data-share-skip': true }),
        createElement('input', { id: 'price', type: 'number', defaultValue: '5' }))));
      const pick = (value: string) => el.querySelector<HTMLElement>('[data-share-state]')!.setAttribute('data-value', value);
      return { el, seen, pick };
    };

    it('travels with the link, the text in the search box does not', async () => {
      const sender = page(null);
      sender.pick('dogwifcoin~WIF~dogwifhat');
      const query = new URLSearchParams(buildShareQuery(sender.el));
      expect(query.get('_coin')).toBe('dogwifcoin~WIF~dogwifhat');
      expect(query.has('coin-search')).toBe(false);

      const receiver = page(null);
      await restoreFromQuery(receiver.el, query);
      expect(receiver.seen).toEqual([{ id: 'dogwifcoin', symbol: 'WIF', name: 'dogwifhat' }]);
    });

    it('is left out while it is the one the page starts with', () => {
      expect(buildShareQuery(page({ id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin' }).el)).toBe('price=5');
    });

    it.each(['../../x~X~X', 'a b~X~X', `x~X~${'y'.repeat(61)}`, 'x~~'])('ignores %s from a link', async (value) => {
      const receiver = page(null);
      await restoreFromQuery(receiver.el, new URLSearchParams({ _coin: value, price: '7' }));
      expect(receiver.seen).toEqual([]);
      expect(receiver.el.querySelector<HTMLInputElement>('#price')!.value).toBe('7');
    });
  });
});
