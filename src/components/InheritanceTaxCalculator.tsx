import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import { ChevronDown, Info, RotateCcw, Shield, TrendingUp } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtPctValue } from '../i18n/format';

type DeathYear = '2026' | '2027';

interface CountryRule {
  name: string;
  /** The country's own currency: thresholds and amounts are all in it, nothing is converted. */
  currency: string;
  exemption: (rel: string, heirs: number, year: DeathYear) => number;
  rate: (taxable: number, rel: string, heirs: number) => number;
  /**
   * Statutory override for jurisdictions whose tax is NOT simply
   * `taxableEstate × rate`. Japan splits the taxable estate across the
   * statutory heirs and taxes each share separately, so a flat rate on the
   * whole estate overstates the bill. When absent, the flat model is used.
   */
  computeTax?: (taxable: number, rel: string, heirs: number) => number;
  /** Show the "statutory heirs" input — only meaningful where heirs affect the maths. */
  usesHeirCount?: boolean;
  /** Thresholds are published for both years and differ, so ask for the year of death. */
  usesYear?: boolean;
  /** The heir's own cost basis becomes the market value at death, with no tax on the earlier gain. */
  stepUp: boolean;
  notes: string;
}

/**
 * Japan 相続税の速算表 (NTA No.4155): [upper bound of the heir's share, rate %, quick-calc deduction].
 * Applied per statutory heir's share, not to the whole estate.
 */
const JP_RATE_TABLE: ReadonlyArray<readonly [number, number, number]> = [
  [10_000_000, 10, 0],
  [30_000_000, 15, 500_000],
  [50_000_000, 20, 2_000_000],
  [100_000_000, 30, 7_000_000],
  [200_000_000, 40, 17_000_000],
  [300_000_000, 45, 27_000_000],
  [600_000_000, 50, 42_000_000],
  [Number.POSITIVE_INFINITY, 55, 72_000_000],
];

const jpBandFor = (share: number) =>
  JP_RATE_TABLE.find(([cap]) => share <= cap) ?? JP_RATE_TABLE[JP_RATE_TABLE.length - 1];

const COUNTRIES: Record<string, CountryRule> = {
  us: {
    name: 'United States',
    currency: 'USD',
    // Basic exclusion amount, irs.gov estate tax page and Rev. Proc. 2026-35 (read 2026-12-27).
    // Property left to a spouse is deducted in full (IRC § 2056).
    exemption: (rel, _heirs, year) => rel === 'spouse' ? 1e15 : year === '2027' ? 15480000 : 15000000,
    usesYear: true,
    rate: (taxable) => taxable > 0 ? 40 : 0,
    stepUp: true,
    notes: 'US federal estate tax applies above $15M for deaths in 2026 and $15.48M in 2027. Whatever passes to a spouse who is a US citizen is exempt. The heir\'s cost basis resets to the market value at death. Some states charge their own estate or inheritance tax with much lower thresholds.',
  },
  uk: {
    name: 'United Kingdom',
    currency: 'GBP',
    exemption: (rel) => rel === 'spouse' ? 1e15 : 325000,
    rate: (taxable) => taxable > 0 ? 40 : 0,
    // TCGA 1992 s.62(1): personal representatives acquire at market value at death, and no gain arises.
    stepUp: true,
    notes: 'UK: 40% above the £325K nil-rate band. Transfers to a spouse are exempt. For capital gains tax the heir is treated as having acquired the crypto at its market value on the date of death, so earlier gains are not taxed. The extra £175K allowance for a home left to children is not included.',
  },
  de: {
    name: 'Germany',
    currency: 'EUR',
    exemption: (rel) => rel === 'spouse' ? 500000 : rel === 'child' ? 400000 : 20000,
    rate: (taxable, rel) => {
      if (taxable <= 0) return 0;
      if (rel === 'other') {
        // ErbStG §19 Steuerklasse III: flat 30% up to €6,000,000, then 50% above.
        if (taxable <= 6000000) return 30;
        return 50;
      }
      if (taxable <= 75000) return 7;
      if (taxable <= 300000) return 11;
      if (taxable <= 600000) return 15;
      if (taxable <= 6000000) return 19;
      if (taxable <= 13000000) return 23;
      if (taxable <= 26000000) return 27;
      return 30;
    },
    // EStG § 23(1) sentence 3: the heir takes over the deceased's purchase date and price.
    stepUp: false,
    notes: 'Germany: the exemption depends on the relationship: spouse €500K, child €400K, others €20K (brothers and sisters are in between on rates). Rates run from 7% to 50%. There is no step-up: the heir takes over the original purchase date and price, so coins the deceased held for over a year can be sold free of income tax.',
  },
  jp: {
    name: 'Japan',
    currency: 'JPY',
    // 基礎控除 = ¥30M + ¥6M × number of statutory heirs (NTA No.4152).
    exemption: (_rel, heirs) => 30000000 + 6000000 * heirs,
    // Marginal band of a single heir's statutory share — shown as "Tax Rate".
    rate: (taxable, _rel, heirs) => {
      if (taxable <= 0) return 0;
      return jpBandFor(taxable / Math.max(1, heirs))[1];
    },
    // 相続税の総額: split the taxable estate into statutory shares, tax each
    // share via the 速算表 (rate − quick-calc deduction), then sum (NTA No.4155).
    computeTax: (taxable, _rel, heirs) => {
      if (taxable <= 0) return 0;
      const n = Math.max(1, heirs);
      const share = taxable / n;
      const [, rate, deduction] = jpBandFor(share);
      return Math.max(0, share * (rate / 100) - deduction) * n;
    },
    usesHeirCount: true,
    stepUp: false,
    notes: 'Japan: basic exemption ¥30M + ¥6M per statutory heir. The taxable estate is split into statutory shares and each share is taxed at 10%-55% with the NTA quick-calc deduction. Assumes equal shares; the spouse tax credit (tax-free up to ¥160M or the statutory share) is not modelled, so a spouse\'s bill is lower in practice. No step-up in basis; heirs inherit original cost basis.',
  },
  au: {
    name: 'Australia',
    currency: 'AUD',
    exemption: () => 0,
    rate: () => 0,
    stepUp: false,
    notes: 'Australia has no inheritance or estate tax. However, CGT may apply when heirs sell inherited crypto. Cost basis inherited from decedent.',
  },
  ca: {
    name: 'Canada',
    currency: 'CAD',
    exemption: () => 0,
    rate: () => 0,
    stepUp: false,
    notes: 'Canada has no inheritance tax. A deemed disposition occurs at death — the estate pays capital gains tax on unrealized gains at the deceased\'s marginal rate, and the heir then starts from the market value at death.',
  },
  in: {
    name: 'India',
    currency: 'INR',
    exemption: () => 0,
    rate: () => 0,
    stepUp: false,
    notes: 'India abolished inheritance tax in 1985. No tax on receiving crypto inheritance. However, 30% tax applies when heirs sell (cost basis inherited).',
  },
  br: {
    name: 'Brazil',
    currency: 'BRL',
    exemption: () => 0,
    rate: () => 8,
    stepUp: false,
    notes: 'Brazil: ITCMD (inheritance tax) varies by state, typically 4%-8% of asset value. No federal inheritance tax. Cost basis passes to heirs.',
  },
};

const SCENARIOS = [
  {
    label: 'US Large Estate',
    portfolioValue: '20000000',
    country: 'us',
    relationship: 'child',
    costBasis: '2000000',
  },
  {
    label: 'UK Moderate',
    portfolioValue: '500000',
    country: 'uk',
    relationship: 'child',
    costBasis: '100000',
  },
  {
    label: 'Germany Child',
    portfolioValue: '800000',
    country: 'de',
    relationship: 'child',
    costBasis: '200000',
  },
] as const;

export { COUNTRIES as INHERITANCE_COUNTRIES };

function InheritanceTaxCalculator({ lang = 'en' }: { lang?: string }) {
  const [portfolioValue, setPortfolioValue] = useState('500000');
  const [country, setCountry] = useState('us');
  const [relationship, setRelationship] = useState('child');
  const [costBasis, setCostBasis] = useState('100000');
  const [deathYear, setDeathYear] = useState<DeathYear>('2026');
  const [heirCount, setHeirCount] = useState('1');

  const applyScenario = (s: (typeof SCENARIOS)[number]) => {
    setPortfolioValue(s.portfolioValue); setCountry(s.country);
    setRelationship(s.relationship); setCostBasis(s.costBasis); setDeathYear('2026');
  };

  const isActive = (s: (typeof SCENARIOS)[number]) =>
    portfolioValue === s.portfolioValue && country === s.country && relationship === s.relationship &&
    costBasis === s.costBasis && deathYear === '2026';

  const config = COUNTRIES[country];
  const fmtMoney = (value: number): string =>
    new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
      style: 'currency', currency: config.currency, minimumFractionDigits: 0, maximumFractionDigits: 0,
    }).format(value);

  const result = useMemo(() => {
    const value = parseFloat(portfolioValue) || 0;
    const basis = parseFloat(costBasis) || 0;

    if (value <= 0) return null;

    const heirs = Math.max(1, Math.floor(parseFloat(heirCount) || 1));
    const exemption = config.exemption(relationship, heirs, deathYear);
    const taxableEstate = Math.max(0, value - exemption);
    const taxRate = config.rate(taxableEstate, relationship, heirs);
    const estimatedTax = config.computeTax
      ? config.computeTax(taxableEstate, relationship, heirs)
      : taxableEstate * (taxRate / 100);
    const effectiveRate = value > 0 ? (estimatedTax / value) * 100 : 0;
    const netInheritance = value - estimatedTax;
    const stepUpBenefit = config.stepUp ? (value - basis) : 0;

    return {
      taxableEstate,
      exemption: Math.min(exemption, value),
      taxRate,
      estimatedTax,
      effectiveRate,
      netInheritance,
      stepUpBenefit,
      unrealizedGain: value - basis,
    };
  }, [portfolioValue, country, relationship, costBasis, heirCount, deathYear, config]);

  const reset = () => {
    setPortfolioValue('500000'); setCountry('us'); setRelationship('child');
    setCostBasis('100000'); setDeathYear('2026'); setHeirCount('1');
  };

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        <div className="calc-input-panel">
          <div className="input-group">
            <label>{getUiString(lang, 'Quick Scenarios')}</label>
            <div className="pills-row">
              {SCENARIOS.map((s) => (
                <button key={s.label} className={`pill-btn ${isActive(s) ? 'active' : ''}`} aria-pressed={isActive(s)} onClick={() => applyScenario(s)}>
                  {getUiString(lang, s.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="inh-value">{getUiString(lang, 'Portfolio Value')} ({config.currency})</label>
            <input type="number" inputMode="decimal" id="inh-value" value={portfolioValue} onChange={(e) => setPortfolioValue(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="inh-country">{getUiString(lang, 'Country')}</label>
            <div className="select-wrap">
              <select id="inh-country" value={country} onChange={(e) => setCountry(e.target.value)} className="select-input">
                {Object.entries(COUNTRIES).map(([key, c]) => (
                  <option key={key} value={key}>{getUiString(lang, c.name)}</option>
                ))}
              </select>
              <ChevronDown size={14} className="select-icon" />
            </div>
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Relationship to Decedent')}</label>
            <div className="toggle-group" role="group" aria-label={getUiString(lang, 'Relationship')}>
              {(['spouse', 'child', 'other'] as const).map((r) => (
                <button key={r} type="button" className={`toggle-btn ${relationship === r ? 'active' : ''}`} aria-pressed={relationship === r} onClick={() => setRelationship(r)}>
                  {getUiString(lang, r === 'spouse' ? 'Spouse' : r === 'child' ? 'Child' : 'Other')}
                </button>
              ))}
            </div>
          </div>

          {config.usesHeirCount && (
            <div className="input-group">
              <label htmlFor="inh-heirs">{getUiString(lang, 'Statutory Heirs')}</label>
              <input type="number" inputMode="numeric" id="inh-heirs" value={heirCount} onChange={(e) => setHeirCount(e.target.value)} min="1" step="1" onFocus={(e) => e.target.select()} />
              <span className="input-hint">{getUiString(lang, 'Raises the basic exemption by ¥6M each and splits the estate into statutory shares.')}</span>
            </div>
          )}

          <div className="input-group">
            <label htmlFor="inh-basis">{getUiString(lang, 'Cost Basis')} ({config.currency})</label>
            <input type="number" inputMode="decimal" id="inh-basis" value={costBasis} onChange={(e) => setCostBasis(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
          </div>

          {config.usesYear && (
            <div className="input-group">
              <label>{getUiString(lang, 'Year of Death')}</label>
              <div className="pills-row">
                {(['2026', '2027'] as const).map((y) => (
                  <button key={y} type="button" className={`pill-btn ${deathYear === y ? 'active' : ''}`} aria-pressed={deathYear === y} onClick={() => setDeathYear(y)}>{y}</button>
                ))}
              </div>
            </div>
          )}

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">{getUiString(lang, 'Auto-calculates as you type. Tax rules are simplified estimates for comparison purposes.')}</span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className={`result-hero ${result.estimatedTax === 0 ? 'profit' : 'loss'}`}>
                <span className="result-hero-label">{getUiString(lang, 'Estimated Inheritance Tax')}</span>
                <span className="result-hero-value"><Shield size={28} />{fmtMoney(result.estimatedTax)}</span>
                <span className={`result-hero-roi ${result.effectiveRate === 0 ? 'profit' : 'loss'}`}>{result.effectiveRate.toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% {getUiString(lang, 'effective rate')}</span>
              </div>

              <div className="result-breakdown">
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Taxable Estate')}</span><span className="result-value">{fmtMoney(result.taxableEstate)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Exemption Applied')}</span><span className="result-value profit">{fmtMoney(result.exemption)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Tax Rate')}</span><span className="result-value">{fmtPctValue(result.taxRate, lang)}%</span></div>
                <div className="result-divider" />
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Net Inheritance')}</span><span className="result-value profit">{fmtMoney(result.netInheritance)}</span></div>
                {config.stepUp && result.stepUpBenefit > 0 && (
                  <div className="result-row"><span className="result-label">{getUiString(lang, 'Step-Up Benefit')}</span><span className="result-value profit">{fmtMoney(result.stepUpBenefit)}</span></div>
                )}
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Unrealized Gain')}</span><span className="result-value">{fmtMoney(result.unrealizedGain)}</span></div>
              </div>

              <div className="result-breakdown" style={{ marginTop: '1rem' }}>
                <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', margin: 0 }}>
                  <Info size={12} style={{ marginRight: '0.25rem', verticalAlign: 'middle' }} />
                  {getUiString(lang, config.notes)}
                </p>
              </div>

              <p className="calc-disclaimer"><Info size={14} />{getUiString(lang, 'This is a simplified estimate. Inheritance tax laws are complex and vary by jurisdiction. Consult an estate planning attorney for your specific situation.')}</p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><TrendingUp size={40} /></div>
              <h2>{getUiString(lang, 'Estimate Inheritance Tax')}</h2>
              <p>{getUiString(lang, 'Enter portfolio value, select country and relationship to estimate crypto inheritance tax liability.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(InheritanceTaxCalculator);
