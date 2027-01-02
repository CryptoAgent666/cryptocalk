import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { getUiString } from '../i18n/ui-strings';
import { fmtDay } from '../i18n/format';
import { getLatestPrice } from './cryptoPriceService';

export const staleNote = (lang: string, day: number) =>
  getUiString(lang, "Today's prices did not load. The last price used is from {date}.").replace('{date}', fmtDay(day, lang));

interface Priced { price: number; stale: number | null }

/**
 * The price (or other market figures) of a coin the visitor has just chosen. `load` puts it into the field through
 * `setPrice` and also returns it. It does neither when the answer is no longer wanted: another coin was chosen, or
 * `cancel` was called because the visitor typed a price. A slow answer used to overwrite either. Without an answer the
 * previous coin's price leaves the field. `live`: the figure in the field is the one just loaded, and it is today's.
 */
export function useCoinPrice<T extends Priced = Priced>(
  lang: string,
  get: (id: string, symbol: string) => Promise<T> = getLatestPrice as unknown as (id: string, symbol: string) => Promise<T>,
) {
  const turn = useRef(0);
  const loaded = useRef('');
  const [note, setNote] = useState('');
  const [live, setLive] = useState(false);
  const load = async (coin: { id: string; symbol: string }, setPrice?: Dispatch<SetStateAction<string>>): Promise<T | null> => {
    const mine = ++turn.current;
    setLive(false);
    setNote(getUiString(lang, 'Fetching price...'));
    const answer = await get(coin.id, coin.symbol).catch(() => null);
    if (mine !== turn.current) return null;
    const before = loaded.current;
    loaded.current = answer ? String(answer.price) : '';
    setPrice?.((now) => (answer ? String(answer.price) : now === before ? '' : now));
    setLive(answer !== null && answer.stale === null);
    setNote(answer === null ? getUiString(lang, 'Failed to fetch price. Please enter manually.') : answer.stale === null ? '' : staleNote(lang, answer.stale));
    return answer;
  };
  const cancel = () => { turn.current++; setNote(''); setLive(false); };
  return { load, cancel, note, live };
}

/**
 * A price field that fills itself when the page opens. What the visitor types, picks or brings back from a link stays:
 * the loaded price only replaces the starting value. `note` says where the number in the field comes from.
 */
export function useLivePrice(id: string, symbol: string, start: string, lang: string) {
  const [value, setValue] = useState(start);
  const [note, setNote] = useState('');
  const loaded = useRef<{ value: string; note: string } | null>(null);
  const own = useRef(false);

  useEffect(() => {
    let mounted = true;
    setNote(getUiString(lang, 'Fetching...'));
    getLatestPrice(id, symbol).then(
      ({ price, stale }) => {
        loaded.current = { value: String(price), note: stale === null ? getUiString(lang, 'Auto-fetched') : getUiString(lang, 'Price on {date}').replace('{date}', fmtDay(stale, lang)) };
        if (!mounted || own.current) return;
        setValue(loaded.current.value);
        setNote(loaded.current.note);
      },
      () => { if (mounted && !own.current) setNote(start === '' ? getUiString(lang, 'Failed to fetch price. Please enter manually.') : ''); },
    );
    return () => { mounted = false; };
  }, [id, symbol, start, lang]);

  const set = useCallback((next: string) => { own.current = true; setValue(next); setNote(''); }, []);
  const reset = useCallback(() => { own.current = false; setValue(loaded.current?.value ?? start); setNote(loaded.current?.note ?? ''); }, [start]);
  return { value, set, reset, note };
}
