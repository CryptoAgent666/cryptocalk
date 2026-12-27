/** «1 калькулятор, 2 калькулятора, 5 калькуляторов» */
export const pluralRu = (n: number, one: string, few: string, many: string): string => {
  const m10 = n % 10, m100 = n % 100;
  return `${n} ${m10 === 1 && m100 !== 11 ? one : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many}`;
};

/** "4 calculators" / «4 калькулятора» */
export const countCalculators = (n: number, lang: string): string =>
  lang === 'ru' ? pluralRu(n, 'калькулятор', 'калькулятора', 'калькуляторов') : `${n} ${n === 1 ? 'calculator' : 'calculators'}`;
