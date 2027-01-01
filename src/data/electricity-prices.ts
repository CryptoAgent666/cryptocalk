/**
 * Electricity prices for the mining pages, USD per kWh.
 * US: EIA Electric Power Monthly, table 5.6.A, October 2026 (released 22 December 2026).
 * EU: Eurostat nrg_pc_204 (households, 2,500-4,999 kWh a year, all taxes) and nrg_pc_205 (business, 500-1,999 MWh a year,
 * without VAT), first half of 2026, converted at the ECB rate of 31 December 2026.
 */
export const EUR_USD = 1.0585;

export interface PowerPrice { en: string; ru: string; usd: number }

export const POWER_PRICES: PowerPrice[] = [
  { en: 'Texas, industry', ru: 'Техас, промышленность', usd: 0.0719 },
  { en: 'USA, industry', ru: 'США, промышленность', usd: 0.0916 },
  { en: 'Hungary, homes', ru: 'Венгрия, население', usd: 0.1139 * EUR_USD },
  { en: 'Bulgaria, homes', ru: 'Болгария, население', usd: 0.1341 * EUR_USD },
  { en: 'EU, business', ru: 'ЕС, бизнес', usd: 0.1466 * EUR_USD },
  { en: 'Texas, homes', ru: 'Техас, население', usd: 0.1617 },
  { en: 'USA, homes', ru: 'США, население', usd: 0.1864 },
  { en: 'EU, homes', ru: 'ЕС, население', usd: 0.2832 * EUR_USD },
  { en: 'Germany, homes', ru: 'Германия, население', usd: 0.3618 * EUR_USD },
];
