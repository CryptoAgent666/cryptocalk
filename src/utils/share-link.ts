/**
 * "Share Calculation": writes the whole state of the calculator on screen into a link and restores it from one.
 *
 * Until 2026-12-28 the link held only fields that had an id. Choices made with buttons (long/short, accounting method,
 * holding period, network) were lost on 24 of the 25 pages that have them, so a shared short opened as a long, with a
 * different result; checkboxes, added rows and the open tab were lost too.
 *
 * Query keys: a field's id or name (older links keep working), `_f<n>` for a field without one, `_b` for the chosen
 * buttons, `_n` for the number of rows in a list the visitor can extend (marked `data-share-row`, `data-share-add`
 * and `data-share-remove` in the component) and `_r` when an answer that needs a press of Calculate was on screen
 * (`data-share-run` on the button, `data-share-result` on the answer). With `data-share-example` the button is also
 * pressed when the page opens without a saved state, so that it opens with an answer. Coins found by search travel under the name given
 * to <SharedCoin>, with `_` in front. The open tab stays in the hash.
 *
 * The same text is kept in the browser's history entry, for the Back button and a reload. Browsers put the typed
 * numbers back into the fields by themselves, but React does not hear of it: until January 2027 the visitor came back to
 * their own numbers next to an answer for the starting ones. The language switch takes the state along in the same way.
 */
type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const tick = (ms = 40) => new Promise((resolve) => setTimeout(resolve, ms));
/** Fields inside a closed <details> count as present: whether it is open must not shift the numbering. */
const visible = (el: HTMLElement) => (el.closest<HTMLElement>('details:not([open])') ?? el).offsetParent !== null;
const isOn = (b: HTMLElement) => b.classList.contains('active') || b.getAttribute('aria-pressed') === 'true';

/** Text boxes come last, so that the numbers in links made before they were included (January 2027) still fit. */
const fields = (scope: Element) =>
  [...scope.querySelectorAll<Field>('input, select'), ...scope.querySelectorAll<Field>('textarea')].filter((f) => visible(f) && f.type !== 'file');

/**
 * Buttons that are one option of several. Lone buttons (reset, remove a row, share) are not choices, and a button marked
 * `data-share-skip` only sets what the link already holds (the Russian converter has more pairs than the English one).
 */
const choices = (scope: Element) =>
  Array.from(scope.querySelectorAll<HTMLButtonElement>('button')).filter(
    (b) => visible(b) && b.getAttribute('role') !== 'tab' && !b.matches('[data-share-add], [data-share-skip]') &&
      (b.parentElement?.querySelectorAll(':scope > button').length ?? 0) > 1,
  );

const keyOf = (f: Field, i: number) => f.id || f.name || `_f${i}`;
const isCheck = (f: Field): f is HTMLInputElement => f instanceof HTMLInputElement && (f.type === 'checkbox' || f.type === 'radio');
const valueOf = (f: Field) => (isCheck(f) ? (f.checked ? '1' : '0') : f.value);

/** Firefox shows numbers in the format of the page's language and gives back "0.9" for "0.90". */
const holds = (f: Field, value: string) => {
  const now = valueOf(f);
  return now === value || (f.type === 'number' && now !== '' && value !== '' && Number(now) === Number(value));
};

/** Chosen coins (components/SharedCoin.tsx). The marker is never drawn itself, so its parent tells whether it is in view. */
const coins = (scope: Element) =>
  Array.from(scope.querySelectorAll<HTMLElement>('[data-share-state]')).filter((el) => el.parentElement && visible(el.parentElement));

const rows = (scope: Element) => Array.from(scope.querySelectorAll<HTMLElement>('[data-share-row]')).filter(visible);

/** Sets a value the way a visitor would, so that React notices it. */
function setValue(f: Field, value: string): void {
  if (holds(f, value)) return;
  const closed = f.closest<HTMLDetailsElement>('details:not([open])');
  if (closed) closed.open = true;   // show what the link changed
  if (isCheck(f)) { f.click(); return; }
  const proto = f instanceof HTMLSelectElement ? HTMLSelectElement.prototype : f instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(f, value);
  f.dispatchEvent(new Event('input', { bubbles: true }));
  f.dispatchEvent(new Event('change', { bubbles: true }));
}

const answered = (scope: Element) => Array.from(scope.querySelectorAll<HTMLElement>('[data-share-result]')).some(visible);

export function buildShareQuery(scope: Element, leaveOut: (f: Field) => boolean = () => false): string {
  const params = new URLSearchParams();
  const all = fields(scope);
  // Empty ones too: a cleared field must open cleared. Not the ones the calculator filled in itself (data-share-auto):
  // the coin that is best today may be another one when the link is opened, and the hash rate would land on the wrong coin.
  // Nor the boxes in which one searches for a coin (data-share-skip).
  all.forEach((f, i) => {
    if (f.dataset.shareAuto === undefined && f.dataset.shareSkip === undefined && !leaveOut(f)) params.set(keyOf(f, i), valueOf(f));
  });
  for (const el of coins(scope)) if (el.dataset.value !== el.dataset.start) params.set(`_${el.dataset.shareState}`, el.dataset.value ?? '');
  const on = choices(scope).flatMap((b, i) => (isOn(b) ? [i] : []));
  if (on.length) params.set('_b', on.join('.'));
  if (scope.querySelector('[data-share-add], [data-share-row]')) params.set('_n', String(rows(scope).length));
  if (answered(scope)) params.set('_r', '1');
  return params.toString();
}

/** Waits until the calculator on screen is interactive: React would overwrite anything set before that. */
async function ready(scope: Element): Promise<boolean> {
  let last = -1;
  for (let i = 0, calm = 0; i < 200 && calm < 3; i++) {
    await tick(100);
    const list = fields(scope);
    const live = list.length > 0 && list.every((f) => !f.closest('astro-island')?.hasAttribute('ssr'));
    calm = live && list.length === last ? calm + 1 : 0;
    last = list.length;
    if (calm === 3) return true;
  }
  return false;
}

/** True when there was something to restore. */
export async function restoreFromQuery(scope: Element, params: URLSearchParams): Promise<boolean> {
  const known = [...params.keys()].some((k) => k.startsWith('_')) || fields(scope).some((f, i) => params.has(keyOf(f, i)));
  if (!known) return false;
  if (!(await ready(scope))) return true;

  const apply = async (onlySelects: boolean) => {
    for (let i = 0; i < fields(scope).length; i++) {
      const f = fields(scope)[i];
      const v = params.get(keyOf(f, i));
      if (v === null || f.dataset.shareSkip !== undefined || (onlySelects && !(f instanceof HTMLSelectElement)) || holds(f, v)) continue;
      setValue(f, v);
      await tick();
    }
  };
  const matchRows = async () => {
    if (!params.has('_n')) return;
    const want = Number(params.get('_n')) || 0;
    const press = async (b: HTMLElement | null | undefined) => { b?.click(); await tick(); return !!b; };
    for (let i = 0; i < 20 && rows(scope).length < want; i++) {
      const add = Array.from(scope.querySelectorAll<HTMLButtonElement>('[data-share-add]')).find((b) => visible(b) && !b.disabled);
      if (!(await press(add))) return;
    }
    for (let i = 0; i < 20 && rows(scope).length > want; i++) {
      if (!(await press(rows(scope).at(-1)?.querySelector<HTMLElement>('[data-share-remove]')))) return;
    }
  };

  // Coins first: pressing the button of a coin that is already chosen would load its price over the visitor's own.
  for (const el of coins(scope)) {
    const v = params.get(`_${el.dataset.shareState}`);
    if (v === null || v === el.dataset.value) continue;
    el.dispatchEvent(new CustomEvent('share-restore', { detail: v }));
    await tick();
  }
  // A list such as the country decides which buttons and fields exist, so lists go first and typed values last.
  await apply(true);
  await matchRows();
  for (const i of (params.get('_b') ?? '').split('.').filter(Boolean).map(Number)) {
    const b = choices(scope)[i];
    if (b && !isOn(b)) { b.click(); await tick(); }
  }
  await matchRows();
  await apply(false);
  if (params.has('_r') && !answered(scope)) pressRun(scope, '[data-share-run]');
  return true;
}

function pressRun(scope: Element, which: string): void {
  Array.from(scope.querySelectorAll<HTMLButtonElement>(which)).find((b) => visible(b) && !b.disabled)?.click();
}

/** What the page itself put into a field. React keeps the attribute equal to its own value. */
function ownValue(f: Field): string {
  if (f instanceof HTMLSelectElement) return (Array.from(f.options).find((o) => o.defaultSelected) ?? f.options[0])?.value ?? '';
  return isCheck(f) ? (f.defaultChecked ? '1' : '0') : f.defaultValue;
}

/** Takes back what the browser wrote into the fields, so that they agree with the answer again. */
export function undoBrowserRestore(scope: Element): void {
  for (const f of scope.querySelectorAll<Field>('input, select, textarea')) {
    if (f.type !== 'file' && !f.closest('astro-island')?.hasAttribute('ssr')) setValue(f, ownValue(f));
  }
}

const savedState = (): string | null => {
  const calc = (window.history.state as { calc?: unknown } | null)?.calc;
  return typeof calc === 'string' ? calc : null;
};

const keep = (calc: string) => window.history.replaceState({ ...window.history.state, calc }, '');

/** The same page in the other language opens with the numbers typed here. Buttons and fields are the same in both. */
const CARRY = 'cc_calc_to_other_language';
const isText = (f: Field) => f instanceof HTMLTextAreaElement || f.type === 'text';
function carryOver(scope: Element, touched: () => boolean): void {
  // Names of rows that came with an example stay behind: the other page has them in its own language.
  const typed = new WeakSet<Element>();
  scope.addEventListener('input', (event) => { if (event.isTrusted) typed.add(event.target as Element); });
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a.lang-option');
    if (!link || link.pathname === window.location.pathname) return;
    if (window.location.hash) link.hash = window.location.hash;   // the open tab
    if (!touched()) return;
    try {
      sessionStorage.setItem(CARRY, JSON.stringify({ to: link.pathname, calc: buildShareQuery(scope, (f) => isText(f) && !typed.has(f)), at: Date.now() }));
    } catch { /* storage is switched off: the page opens with its own example */ }
  }, true);
}
function carried(): string | null {
  try {
    const { to, calc, at } = JSON.parse(sessionStorage.getItem(CARRY) ?? '{}') as { to?: string; calc?: string; at?: number };
    sessionStorage.removeItem(CARRY);
    return to === window.location.pathname && typeof calc === 'string' && Date.now() - (at ?? 0) < 60_000 ? calc : null;
  } catch { return null; }
}

async function restoreVisit(scope: Element): Promise<void> {
  const brought = carried();
  if (brought !== null) keep(brought);
  const saved = savedState();
  const type = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type;
  if (saved !== null || type === 'reload' || type === 'back_forward') {
    if (!(await ready(scope))) return;
    undoBrowserRestore(scope);
    await tick();
  }
  const query = saved ?? window.location.search;
  if (query.length > 1 && (await restoreFromQuery(scope, new URLSearchParams(query)))) return;
  if (scope.querySelector('[data-share-example]') && (await ready(scope)) && !answered(scope)) pressRun(scope, '[data-share-example]');
}

/** Keeps the state in the history entry: it goes nowhere else and is gone with the tab. */
function rememberVisit(scope: Element): void {
  let timer = 0;
  let touched = false;
  const save = () => {
    timer = 0;
    const calc = buildShareQuery(scope);
    if (calc !== savedState()) keep(calc);
  };
  for (const type of ['input', 'change', 'click', 'paste']) {
    scope.addEventListener(type, (event) => {
      if (!event.isTrusted) return;   // not what restoring does itself
      touched = true;
      window.clearTimeout(timer);
      timer = window.setTimeout(save, 400);
    });
  }
  // The price of a chosen coin and an answer that had to be loaded come after the last press. (Saving on the way out
  // works only in Safari.)
  new MutationObserver(() => {
    if (touched && !timer) timer = window.setTimeout(save, 400);
  }).observe(scope, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['value', 'data-value'] });
  carryOver(scope, () => touched || savedState() !== null);
}

export function initShare(): void {
  const btn = document.getElementById('share-calc-btn');
  const scope = document.querySelector('.calc-scope');
  if (!btn || !scope) return;

  void restoreVisit(scope);
  rememberVisit(scope);

  btn.addEventListener('click', async () => {
    const query = buildShareQuery(scope);
    const path = window.location.pathname + (query ? `?${query}` : '') + window.location.hash;
    window.history.replaceState(window.history.state, '', path);

    // Always the public address, also inside the Android app.
    const { origin } = window.location;
    const link = (origin.includes('capacitor') || origin.includes('localhost') ? 'https://cryptocalk.com' : origin) + path;
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      window.prompt(btn.title, link);   // no clipboard access: let the visitor copy it by hand
      return;
    }
    const text = btn.querySelector('.share-text');
    if (!text) return;
    const original = btn.title;
    text.textContent = btn.dataset.copied || 'Copied to clipboard!';
    btn.classList.add('success');
    setTimeout(() => { text.textContent = original; btn.classList.remove('success'); }, 2000);
  });
}
