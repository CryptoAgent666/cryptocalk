import { useEffect, useState } from 'react';

/**
 * Today (UTC, yyyy-mm-dd) for the `max` of a date field. Undefined in the built HTML and filled in the browser: a date
 * written at build time stays there, because React does not correct attributes of existing HTML, and every later day
 * could not be picked.
 */
export function useToday(): string | undefined {
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);
  return today;
}
