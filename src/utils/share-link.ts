/**
 * "Share Calculation": writes the whole state of the calculator on screen into a link and restores it from one.
 *
 * Until 2026-12-28 the link held only fields that had an id. Choices made with buttons (long/short, accounting method,
 * holding period, network) were lost on 24 of the 25 pages that have them, so a shared short opened as a long, with a
 * different result; checkboxes, added rows and the open tab were lost too.
 *
 * Query keys: a field's id or name (older links keep working), `_f<n>` for a field without one, `_b` for the chosen
 * buttons and `_n` for the number of rows in a list the visitor can extend (marked `data-share-row`, `data-share-add`
 * and `data-share-remove` in the component). The open tab stays in the hash.
 */
type Field = HTMLInputElement | HTMLSelectElement;

const tick = (ms = 40) => new Promise((resolve) => setTimeout(resolve, ms));
/** Fields inside a closed <details> count as present: whether it is open must not shift the numbering. */
const visible = (el: HTMLElement) => (el.closest<HTMLElement>('details:not([open])') ?? el).offsetParent !== null;
const isOn = (b: HTMLElement) => b.classList.contains('active') || b.getAttribute('aria-pressed') === 'true';

const fields = (scope: Element) =>
  Array.from(scope.querySelectorAll<Field>('input, select')).filter((f) => visible(f) && f.type !== 'file');

/** Buttons that are one option of several. Lone buttons (reset, remove a row, share) are not choices. */
const choices = (scope: Element) =>
  Array.from(scope.querySelectorAll<HTMLButtonElement>('button')).filter(
    (b) => visible(b) && b.getAttribute('role') !== 'tab' && !b.matches('[data-share-add]') &&
      (b.parentElement?.querySelectorAll(':scope > button').length ?? 0) > 1,
  );

const keyOf = (f: Field, i: number) => f.id || f.name || `_f${i}`;
const isCheck = (f: Field): f is HTMLInputElement => f instanceof HTMLInputElement && (f.type === 'checkbox' || f.type === 'radio');
const valueOf = (f: Field) => (isCheck(f) ? (f.checked ? '1' : '0') : f.value);

const rows = (scope: Element) => Array.from(scope.querySelectorAll<HTMLElement>('[data-share-row]')).filter(visible);

/** Sets a value the way a visitor would, so that React notices it. */
function setValue(f: Field, value: string): void {
  if (valueOf(f) === value) return;
  const closed = f.closest<HTMLDetailsElement>('details:not([open])');
  if (closed) closed.open = true;   // show what the link changed
  if (isCheck(f)) { f.click(); return; }
  const proto = f instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(f, value);
  f.dispatchEvent(new Event('input', { bubbles: true }));
  f.dispatchEvent(new Event('change', { bubbles: true }));
}

export function buildShareQuery(scope: Element): string {
  const params = new URLSearchParams();
  const all = fields(scope);
  // Empty ones too: a cleared field must open cleared. Not the ones the calculator filled in itself (data-share-auto):
  // the coin that is best today may be another one when the link is opened, and the hash rate would land on the wrong coin.
  all.forEach((f, i) => { if (f.dataset.shareAuto === undefined) params.set(keyOf(f, i), valueOf(f)); });
  const on = choices(scope).flatMap((b, i) => (isOn(b) ? [i] : []));
  if (on.length) params.set('_b', on.join('.'));
  if (scope.querySelector('[data-share-add], [data-share-row]')) params.set('_n', String(rows(scope).length));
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

export async function restoreFromQuery(scope: Element, params: URLSearchParams): Promise<void> {
  const known = [...params.keys()].some((k) => /^_[bnf]/.test(k)) || fields(scope).some((f, i) => params.has(keyOf(f, i)));
  if (!known || !(await ready(scope))) return;

  const apply = async (onlySelects: boolean) => {
    for (let i = 0; i < fields(scope).length; i++) {
      const f = fields(scope)[i];
      const v = params.get(keyOf(f, i));
      if (v === null || (onlySelects && !(f instanceof HTMLSelectElement)) || valueOf(f) === v) continue;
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

  // A list such as the country decides which buttons and fields exist, so lists go first and typed values last.
  await apply(true);
  await matchRows();
  for (const i of (params.get('_b') ?? '').split('.').filter(Boolean).map(Number)) {
    const b = choices(scope)[i];
    if (b && !isOn(b)) { b.click(); await tick(); }
  }
  await matchRows();
  await apply(false);
}

export function initShare(): void {
  const btn = document.getElementById('share-calc-btn');
  const scope = document.querySelector('.calc-scope');
  if (!btn || !scope) return;

  if (window.location.search.length > 1) void restoreFromQuery(scope, new URLSearchParams(window.location.search));

  btn.addEventListener('click', async () => {
    const query = buildShareQuery(scope);
    const path = window.location.pathname + (query ? `?${query}` : '') + window.location.hash;
    window.history.replaceState({}, '', path);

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
