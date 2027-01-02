// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bankOfRussiaRates, ecbRates, handleFx } from '../../functions/api/fx.js';
import { handleGas } from '../../functions/api/gas.js';
import { workerWithCache } from './worker-cache';

const PER_EURO: Record<string, string> = {
  USD: '1.0585', JPY: '172.11', GBP: '0.83300', AUD: '1.6330', CAD: '1.5278', CHF: '0.9209', CNY: '7.0565', KRW: '1406.06',
  BRL: '6.0522', TRY: '54.8701', INR: '99.0043', PLN: '4.4463',
};
const ECB = `<?xml version="1.0"?><gesmes:Envelope><Cube><Cube time='2026-12-31'>${
  Object.entries(PER_EURO).map(([code, rate]) => `<Cube currency='${code}' rate='${rate}'/>`).join('\n')}</Cube></Cube></gesmes:Envelope>`;
const valute = (code: string, nominal: number, value: string, unit: string) =>
  `<Valute ID="R1"><NumCode>1</NumCode><CharCode>${code}</CharCode><Nominal>${nominal}</Nominal><Name>x</Name><Value>${value}</Value><VunitRate>${unit}</VunitRate></Valute>`;
const CBR = `<?xml version="1.0" encoding="windows-1251"?><ValCurs Date="31.12.2026" name="Foreign Currency Market">${
  valute('USD', 1, '83,0028', '83,0028')}${valute('UAH', 10, '18,4022', '1,84022')}${valute('KZT', 100, '18,3144', '0,183144')}</ValCurs>`;

let down: string[];
beforeEach(() => {
  down = [];
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    if (down.some((host) => url.includes(host))) return new Response('no', { status: 503 });
    return new Response(url.includes('cbr.ru') ? CBR : ECB);
  }));
});
afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

describe('official rates', () => {
  it('turns units per euro into units per dollar', () => {
    const rates = ecbRates(ECB);
    expect(rates.CAD).toEqual([1.44336, '2026-12-31']); // the rate crypto price services had wrong by 7.5%
    expect(rates.EUR).toEqual([0.944733, '2026-12-31']);
    expect(Object.keys(rates)).toHaveLength(12);
  });

  it('reads decimal commas and prices for 10 or 100 units', () => {
    expect(bankOfRussiaRates(CBR)).toEqual({ RUB: [83.0028, '2026-12-31'], UAH: [45.1048, '2026-12-31'], KZT: [453.211, '2026-12-31'] });
  });

  it.each(['', '<html>One moment, please...</html>', ECB.replace("currency='CAD'", "currency='XXX'")])('refuses an answer without the rates', (xml) => {
    expect(() => ecbRates(xml)).toThrow();
  });
});

describe('/api/fx', () => {
  it('asks the banks once in three hours, whatever the address carries', async () => {
    const call = workerWithCache(handleFx);
    const first = await call('/api/fx');
    expect(first.headers.get('x-cache')).toBe('MISS');
    expect(Object.keys((await first.json()).rates)).toHaveLength(15);
    expect((await call('/api/fx?cb=1')).headers.get('x-cache')).toBe('HIT');
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('keeps the rates of a bank that stops answering and renews the others', async () => {
    vi.useFakeTimers({ now: Date.UTC(2026, 11, 31), toFake: ['Date'] });
    const call = workerWithCache(handleFx);
    await call('/api/fx');
    down = ['cbr.ru'];
    vi.setSystemTime(Date.UTC(2027, 0, 1));
    const later = await call('/api/fx');
    expect(later.headers.get('x-cache')).toBe('MISS');
    expect((await later.json()).rates.RUB).toEqual([83.0028, '2026-12-31']);
  });

  it('gives what one bank says, the old copy when both are silent, and an error only without a copy', async () => {
    vi.useFakeTimers({ now: Date.UTC(2026, 11, 31), toFake: ['Date'] });
    const call = workerWithCache(handleFx);
    down = ['ecb', 'cbr'];
    expect((await call('/api/fx')).status).toBe(502);
    down = ['cbr'];
    expect(Object.keys((await (await call('/api/fx')).json()).rates)).toHaveLength(12);
    down = ['ecb', 'cbr'];
    vi.setSystemTime(Date.UTC(2027, 0, 1));
    expect((await call('/api/fx')).headers.get('x-cache')).toBe('STALE');
  });
});

describe('/api/gas', () => {
  const node = (answer: (url: string) => string | null) => vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    const result = answer(url);
    return result === null ? new Response('no', { status: 429 }) : new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, result }));
  }));

  it('rounds to three digits and turns to the second node when the first refuses', async () => {
    node((url) => (url.includes('publicnode') ? null : `0x${(284_568_549).toString(16)}`));
    const { gwei } = await (await workerWithCache(handleGas)('/api/gas')).json();
    expect(Object.keys(gwei)).toHaveLength(7);
    expect(gwei.ethereum).toBe(0.285);
  });

  it('leaves out a network that gives no price and fails only when all do', async () => {
    node((url) => (url.includes('polygon') ? '0x0' : '0x3b9aca00'));
    const { gwei } = await (await workerWithCache(handleGas)('/api/gas')).json();
    expect(gwei.polygon).toBeUndefined();
    expect(gwei.base).toBe(1);
    node(() => null);
    expect((await workerWithCache(handleGas)('/api/gas')).status).toBe(502);
  });
});
