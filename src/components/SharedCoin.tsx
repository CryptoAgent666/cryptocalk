import { useEffect, useRef } from 'react';

interface Coin { id: string; symbol: string; name: string }

interface Props<T extends Coin> {
  /** Name in the link: `_coin`, `_from`… One calculator may have two. */
  name: string;
  coin: T | null;
  /** Sets the coin and nothing else: prices and amounts come back with their own fields. */
  onRestore: (coin: Coin | null) => void;
}

const pack = (coin: Coin | null) => (coin ? [coin.id, coin.symbol, coin.name].join('~') : '');

/** The id goes into requests and the rest onto the page, and both can come from a stranger's link. */
function unpack(text: string): Coin | null | undefined {
  if (text === '') return null;
  const [id = '', symbol = '', name = ''] = text.split('~');
  return /^[\w-]{1,80}$/.test(id) && symbol.length <= 20 && name && name.length <= 60 ? { id, symbol, name } : undefined;
}

/**
 * Puts a coin found by search into the "Share" link and the history entry (utils/share-link.ts). Such a choice is neither
 * a field nor a pressed button: until January 2027 a shared DCA of any searched coin opened as Bitcoin.
 */
export default function SharedCoin<T extends Coin>({ name, coin, onRestore }: Props<T>) {
  const ref = useRef<HTMLSpanElement>(null);
  const restore = useRef(onRestore);
  const atStart = useRef(pack(coin));
  useEffect(() => { restore.current = onRestore; });
  useEffect(() => {
    const el = ref.current;
    const listen = (event: Event) => {
      const found = unpack((event as CustomEvent<string>).detail);
      if (found !== undefined) restore.current(found);
    };
    el?.addEventListener('share-restore', listen);
    return () => el?.removeEventListener('share-restore', listen);
  }, []);
  return <span ref={ref} hidden data-share-state={name} data-value={pack(coin)} data-start={atStart.current} />;
}
