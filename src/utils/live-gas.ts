/** The current gas price per network in gwei (functions/api/gas.js). Empty when it cannot be had. */
import { getJson } from './cryptoPriceService';
import { apiBase } from './whattomine';

export async function getLiveGas(): Promise<Record<string, number>> {
  const { gwei } = await getJson(`${apiBase()}/api/gas`, 8_000).catch(() => ({ gwei: {} }));
  return Object.fromEntries(Object.entries(gwei ?? {}).filter((entry): entry is [string, number] => Number(entry[1]) > 0));
}
