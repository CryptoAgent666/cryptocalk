import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Search, X } from 'lucide-react';
import SharedCoin from './SharedCoin';
import type { Coin } from '../data/coins';
import { knownCoins, mergeCoins, searchCoinGecko } from '../utils/coin-search';
import { getUiString } from '../i18n/ui-strings';

/** Suggestions for a text: the stored coins at once, CoinGecko's after a short pause. */
function useCoinSuggestions(query: string, active: boolean): { coins: Coin[]; state: 'searching' | 'done' | 'failed' } {
  const [answer, setAnswer] = useState<{ query: string; found: Coin[] | null }>({ query: '', found: [] });
  const text = query.trim();
  const ask = active && text.length > 1;
  useEffect(() => {
    if (!ask) return;
    let current = true;
    const timer = setTimeout(() => {
      searchCoinGecko(text).then(
        (found) => { if (current) setAnswer({ query: text, found }); },
        () => { if (current) setAnswer({ query: text, found: null }); },
      );
    }, 300);
    return () => { current = false; clearTimeout(timer); };
  }, [ask, text]);
  const answered = !ask || answer.query === text;
  return {
    coins: mergeCoins(knownCoins(text), ask && answered ? answer.found ?? [] : []),
    state: !answered ? 'searching' : ask && answer.found === null ? 'failed' : 'done',
  };
}

interface Props {
  lang: string;
  id: string;
  label: string;
  hint?: string;
  placeholder?: string;
  coin: Coin | null;
  onPick: (coin: Coin) => void;
  /** Without it the coin can be changed but not taken away. */
  onClear?: () => void;
  /** Name of the coin in the "Share" link, and what to do when it comes back from there (not `onPick`: no new price). */
  share: string;
  onRestore: (coin: Coin | null) => void;
  /** A line below the field: the price is being loaded, or is not today's. */
  note?: string;
  children?: ReactNode;
}

/**
 * The coin field of every calculator. The coins stored on the site are found without a request, so the search also
 * works when CoinGecko is blocked or busy, and understands Russian names.
 */
export default function CoinSearch({ lang, id, label, hint, placeholder, coin, onPick, onClear, share, onRestore, note, children }: Props) {
  // null: nothing is being typed and the field shows the chosen coin
  const [query, setQuery] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [moved, setMoved] = useState<number | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const { coins, state } = useCoinSuggestions(query ?? '', open);
  // Enter takes the first coin that fits what was typed, but never one nobody asked for
  const marked = moved ?? (query?.trim() ? 0 : -1);
  const listId = `${id}-list`;

  const close = () => { setOpen(false); setMoved(null); };
  const pick = (chosen: Coin) => { setQuery(null); close(); onPick(chosen); };

  // With the chosen coin in the field, the next letter starts a new search instead of landing after "Ethereum"
  useEffect(() => {
    if (query === null && document.activeElement === input.current) input.current?.select();
  }, [query, coin?.id]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) setOpen(true);
      else if (coins.length) setMoved(event.key === 'ArrowDown' ? (marked + 1) % coins.length : (Math.max(marked, 0) + coins.length - 1) % coins.length);
    } else if (event.key === 'Enter' && open && coins[marked]) {
      event.preventDefault();
      pick(coins[marked]);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      if (coin) setQuery(null);
      close();
    }
  };

  return (
    <div className="input-group coin-search">
      <SharedCoin name={share} coin={coin} onRestore={(restored) => { setQuery(null); onRestore(restored); }} />
      <label htmlFor={id}>
        <Search size={14} /> {label}
        {hint && <span className="label-hint">{hint}</span>}
      </label>
      <div className="coin-search-wrapper">
        <input
          ref={input} id={id} type="text" data-share-skip
          role="combobox" aria-expanded={open && coins.length > 0} aria-controls={listId} aria-autocomplete="list"
          aria-activedescendant={open && coins[marked] ? `${listId}-${marked}` : undefined}
          autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
          value={query ?? coin?.name ?? ''}
          placeholder={placeholder ?? getUiString(lang, 'Search coin (e.g. Bitcoin)...')}
          onChange={(event) => { setQuery(event.target.value); setMoved(null); setOpen(true); }}
          onFocus={(event) => { event.target.select(); setOpen(true); }}
          onClick={() => setOpen(true)}
          onBlur={() => { close(); if (coin) setQuery(null); }}
          onKeyDown={onKeyDown}
        />
        {coin && query === null && <span className={`coin-search-symbol ${onClear ? 'with-clear' : ''}`}>{coin.symbol.toUpperCase()}</span>}
        {coin && onClear && (
          <button type="button" className="coin-clear" aria-label={getUiString(lang, 'Clear selection')}
            onClick={() => { setQuery(null); onClear(); input.current?.focus(); }}>
            <X size={14} />
          </button>
        )}
        {/* mousedown would take the focus away and close the list before the click arrives */}
        <div id={listId} role="listbox" aria-label={label} className="suggestions-dropdown" hidden={!open || coins.length === 0} onMouseDown={(event) => event.preventDefault()}>
          {open && coins.map((found, i) => (
            <div key={found.id} id={`${listId}-${i}`} role="option" aria-selected={i === marked} className={`suggestion-item ${i === marked ? 'marked' : ''}`}
              onClick={() => { pick(found); input.current?.blur(); /* puts the phone's keyboard away */ }} onMouseMove={() => setMoved(i)}>
              {found.thumb
                ? <img src={found.thumb} alt="" width={20} height={20} loading="lazy" />
                : <span className="coin-letter" aria-hidden="true">{found.symbol.slice(0, 1).toUpperCase()}</span>}
              <span className="suggestion-name">{found.name}</span>
              <span className="suggestion-symbol">{found.symbol.toUpperCase()}</span>
            </div>
          ))}
        </div>
        {open && coins.length === 0 && (
          <div className="suggestions-dropdown suggestions-none" role="status">
            {getUiString(lang, state === 'searching' ? 'Searching coins...' : state === 'failed' ? 'The coin search did not answer. For now only the best-known coins can be found.' : 'No coin found. Try its ticker, such as BTC.')}
          </div>
        )}
      </div>
      {note && <span className="input-hint" role="status">{note}</span>}
      {children}
    </div>
  );
}
