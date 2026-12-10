// @vitest-environment node
import { describe, expect, it } from 'vitest';
// @ts-expect-error — plain JS Worker module, no type declarations
import worker from '../../worker.js';

const env = { ASSETS: { fetch: async () => new Response('asset', { status: 200 }) } };
const ctx = { waitUntil: () => {} };
const call = (path: string) => worker.fetch(new Request(`https://cryptocalk.com${path}`), env, ctx) as Promise<Response>;

describe('worker: retired locale contact pages (phase 2, 2026-12-11)', () => {
  it.each(['/es/contact/', '/pt/contact', '/tr/contact/', '/hi/contact/?x=1'])('%s -> 301 /contact/', async (path) => {
    const res = await call(path);
    expect(res.status).toBe(301);
    const want = path.includes('?') ? 'https://cryptocalk.com/contact/?x=1' : 'https://cryptocalk.com/contact/';
    expect(res.headers.get('location')).toBe(want);
  });

  it.each(['/contact/', '/ru/contact/', '/es/contactx/'])('%s is served from assets', async (path) => {
    const res = await call(path);
    expect(res.status).toBe(200);
  });
});
