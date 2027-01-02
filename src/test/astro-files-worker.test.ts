// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import worker from '../../worker.js';
import { workerWithCache } from './worker-cache';

const env = { ASSETS: { fetch: async () => new Response('from the files', { status: 200 }) } };
const FILE = '/_astro/CoinSearch.dFc2nea5.js';
const js = (body = 'code') => new Response(body, { headers: { 'content-type': 'text/javascript', 'cache-control': 'public, max-age=31536000, immutable', 'x-powered-by': 'host' } });
/** What the host does with a request that hangs: nothing, until it is called off. */
const hang = (init?: RequestInit) => new Promise<Response>((_, reject) => init?.signal?.addEventListener('abort', () => reject(new Error('aborted'))));

describe('worker: files the current build does not have', () => {
  let asked: string[];
  let host: (n: number, init?: RequestInit) => Promise<Response> | Response;
  const open = () => workerWithCache((request, ctx) => worker.fetch(request, env, ctx) as Promise<Response>);

  beforeEach(() => {
    vi.useFakeTimers();
    asked = [];
    vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => { asked.push(String(url).replace('https://cryptocalk.com', '')); return host(asked.length, init); });
  });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  const run = async (res: Promise<Response>) => { await vi.advanceTimersByTimeAsync(20_000); return res; };

  it('asks the host once and keeps one copy for all browsers', async () => {
    const call = open(); host = () => js();
    const res = await run(call(FILE, { headers: { origin: 'https://cryptocalk.com' } }));
    expect(await res.text()).toBe('code');
    expect(res.headers.get('content-type')).toBe('text/javascript');
    expect(res.headers.get('cache-control')).toContain('immutable');
    expect(res.headers.get('x-powered-by')).toBeNull();
    expect(await (await run(call(FILE))).text()).toBe('code');
    expect(asked).toEqual([FILE]);
  });

  it('sends another request when the first hangs', async () => {
    const call = open(); host = (n, init) => (n < 3 ? hang(init) : js('third'));
    const res = call(FILE);
    await vi.advanceTimersByTimeAsync(1_900);
    expect(asked).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(2_300);
    expect(asked).toEqual([FILE, `${FILE}?try=1`, `${FILE}?try=2`]);
    expect(await (await res).text()).toBe('third');
    await vi.advanceTimersByTimeAsync(20_000);
    expect(asked).toHaveLength(3);
    expect(await (await run(call(FILE))).text()).toBe('third');
  });

  it('does not wait after a 522', async () => {
    const call = open(); host = (n) => (n === 1 ? new Response('', { status: 522 }) : js('second'));
    const res = call(FILE);
    await vi.advanceTimersByTimeAsync(10);
    expect(await (await res).text()).toBe('second');
  });

  it('passes a 404 on and does not keep it', async () => {
    const call = open(); host = () => new Response('no', { status: 404 });
    expect((await run(call(FILE))).status).toBe(404);
    expect(call.stored()).toBe(0);
    expect(asked).toHaveLength(1);
  });

  it('gives up after all tries', async () => {
    const call = open(); host = () => new Response('', { status: 522 });
    const res = await run(call(FILE));
    expect(res.status).toBe(504);
    expect(res.headers.get('cache-control')).toBe('no-store');
    expect(asked).toHaveLength(4);
    host = (_, init) => hang(init);
    expect((await run(call(FILE))).status).toBe(504);
  });
});
