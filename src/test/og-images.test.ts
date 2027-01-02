import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { expect, it } from 'vitest';
import images from '../data/og-images.json';
import { ogCards } from '../data/og-cards';

const index = images as Record<string, { file: string; v: string; name: string; about: string }>;

it('the link-preview pictures say what the pages say (if not: node scripts/generate-og-images.mjs)', () => {
  const cards = ogCards();
  expect(Object.keys(index)).toEqual(cards.map((card) => card.path));
  expect(cards.filter((card) => index[card.path].name !== card.name || index[card.path].about !== card.about).map((card) => card.path)).toEqual([]);
});

it('every picture is there and is the one the index describes', () => {
  const wrong = Object.values(index).filter(({ file, v }) => {
    const path = `public/og/${file}`;
    return !fs.existsSync(path) || createHash('sha256').update(fs.readFileSync(path)).digest('hex').slice(0, 8) !== v;
  });
  expect(wrong.map((image) => image.file)).toEqual([]);
});
