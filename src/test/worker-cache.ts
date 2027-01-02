import { vi } from 'vitest';

/** Minimal stand-in for the Workers Cache API (caches.default), keyed by URL, and a way to call a handler with it. */
export function workerWithCache(handle: (request: Request, ctx: { waitUntil: (p: Promise<unknown>) => void }) => Response | Promise<Response>) {
  const store = new Map<string, { body: string; headers: [string, string][] }>();
  vi.stubGlobal('caches', {
    default: {
      async match(req: Request) {
        const hit = store.get(req.url);
        return hit ? new Response(hit.body, { headers: hit.headers }) : undefined;
      },
      async put(req: Request, res: Response) {
        store.set(req.url, { body: await res.text(), headers: [...res.headers.entries()] });
      },
    },
  });
  const call = async (path: string, init: RequestInit = {}): Promise<Response> => {
    const pending: Promise<unknown>[] = [];
    const res = await handle(new Request(`https://cryptocalk.com${path}`, init), { waitUntil: (p) => { pending.push(p); } });
    await Promise.all(pending);
    return res;
  };
  return Object.assign(call, { stored: () => store.size });
}
