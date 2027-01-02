// Official currency rates for the converters: units of a currency for one US dollar, with the day each rate is from.
//
// From the central banks and not from a crypto price service: on 2 January 2027 CoinGecko and CoinPaprika both priced
// the US dollar at 1.335 Canadian dollars while the Bank of Canada said 1.4434, so every CAD answer was 7.5% too low.
// scripts/bake-market-fallback.mjs reads the same two files for the copy stored on the site.
import { cachedJson, notGet } from "./cached-json.js";

const ECB = "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml";
// The ECB does not quote the rouble, the hryvnia or the tenge
const BANK_OF_RUSSIA = "https://www.cbr.ru/scripts/XML_daily.asp";

const FROM_ECB = ["GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "KRW", "BRL", "TRY", "INR", "PLN"];
const FROM_BANK_OF_RUSSIA = ["UAH", "KZT"];

const round = (x) => {
  if (!(x > 0 && Number.isFinite(x))) throw new Error("no rate");
  return Number(x.toPrecision(6));
};

/** The file gives units for one euro.
 * @param {string} xml
 * @returns {Record<string, [number, string]>} */
export function ecbRates(xml) {
  const day = /time=['"](\d{4}-\d\d-\d\d)['"]/.exec(xml)?.[1];
  if (!day) throw new Error("ECB: no date");
  const perEuro = (code) => Number(new RegExp(`currency=['"]${code}['"] rate=['"]([\\d.]+)['"]`).exec(xml)?.[1]);
  const usd = perEuro("USD");
  const rates = { EUR: [round(1 / usd), day] };
  for (const code of FROM_ECB) rates[code] = [round(perEuro(code) / usd), day];
  return rates;
}

/** The file gives roubles for one unit, with a decimal comma.
 * @param {string} xml
 * @returns {Record<string, [number, string]>} */
export function bankOfRussiaRates(xml) {
  const date = /Date="(\d\d)\.(\d\d)\.(\d{4})"/.exec(xml);
  if (!date) throw new Error("Bank of Russia: no date");
  const day = `${date[3]}-${date[2]}-${date[1]}`;
  const roubles = (code) =>
    Number(new RegExp(`<CharCode>${code}</CharCode>(?:(?!</Valute>).)*<VunitRate>([\\d,]+)<`, "s").exec(xml)?.[1]?.replace(",", "."));
  const usd = roubles("USD");
  const rates = { RUB: [round(usd), day] };
  for (const code of FROM_BANK_OF_RUSSIA) rates[code] = [round(usd / roubles(code)), day];
  return rates;
}

/** Either bank may fail: then its rates are missing. Throws when both do. */
export async function readRates(timeoutMs = 5000) {
  const read = async (url, parse) => {
    const res = await fetch(url, {
      headers: { accept: "application/xml", "user-agent": "cryptocalk.com converter (+https://cryptocalk.com/methodology/)" },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    return parse(await res.text());
  };
  const answers = await Promise.allSettled([read(ECB, ecbRates), read(BANK_OF_RUSSIA, bankOfRussiaRates)]);
  const good = answers.filter((answer) => answer.status === "fulfilled").map((answer) => answer.value);
  if (good.length === 0) throw answers[0].reason;
  return Object.assign({}, ...good);
}

export async function handleFx(request, ctx) {
  return notGet(request) ?? cachedJson({
    request,
    ctx,
    key: "/api/fx",
    freshSeconds: 3 * 3600,
    staleSeconds: 7 * 86400,
    // A bank that does not answer keeps its rates from the old copy
    load: async (old) => JSON.stringify({ rates: { ...(old ? JSON.parse(old).rates : {}), ...(await readRates()) } }),
  });
}
