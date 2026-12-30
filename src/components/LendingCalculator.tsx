import { getUiString } from '../i18n/ui-strings';
import { capInput, finiteOr, MAX_MONTHS } from '../utils/input-limits';
import { useMemo, useState } from 'react';
import { BadgeDollarSign, Info, RotateCcw, TrendingUp } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtPctValue } from '../i18n/format';

type CompoundingMode = 'simple' | 'monthly' | 'daily';

const DEPOSIT_PRESETS = [1000, 5000, 10000, 25000];
const APY_PRESETS = [2, 3.6, 5, 7.4];
const TERM_PRESETS = [3, 6, 12, 24];
const FEE_PRESETS = [0, 5, 10, 20];
/** Average rate for lending USDC on Aave V3 (Ethereum) in each year, from the contract's interest index, read 2026-12-29. */
const LENDING_SCENARIOS: Array<{
  label: string;
  principal: string;
  apy: string;
  termMonths: string;
  platformFee: string;
  compounding: CompoundingMode;
}> = [
    { label: 'USDC on Aave, 2026', principal: '5000', apy: '3.6', termMonths: '12', platformFee: '0', compounding: 'daily' },
    { label: 'USDC on Aave, 2025', principal: '5000', apy: '4.2', termMonths: '12', platformFee: '0', compounding: 'daily' },
    { label: 'USDC on Aave, 2024', principal: '5000', apy: '7.4', termMonths: '12', platformFee: '0', compounding: 'daily' },
  ];



function LendingCalculator({ lang = 'en' }: { lang?: string }) {
  const formatUSD = (value: number): string =>
    finiteOr(value, (v) => new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(v));

  const [principal, setPrincipal] = useState('5000');
  const [apy, setApy] = useState('3.6');
  const [termMonths, setTermMonths] = useState('12');
  const [platformFee, setPlatformFee] = useState('0');
  const [compounding, setCompounding] = useState<CompoundingMode>('daily');
  const applyScenario = (scenario: (typeof LENDING_SCENARIOS)[number]) => {
    setPrincipal(scenario.principal);
    setApy(scenario.apy);
    setTermMonths(scenario.termMonths);
    setPlatformFee(scenario.platformFee);
    setCompounding(scenario.compounding);
  };
  const isScenarioActive = (scenario: (typeof LENDING_SCENARIOS)[number]) => (
    principal === scenario.principal
    && apy === scenario.apy
    && termMonths === scenario.termMonths
    && platformFee === scenario.platformFee
    && compounding === scenario.compounding
  );

  const result = useMemo(() => {
    const p = Number(principal);
    const annualRate = Number(apy);
    const months = Number(termMonths);
    const fee = Number(platformFee);

    if ([p, annualRate, months, fee].some((v) => !Number.isFinite(v)) || p <= 0 || annualRate < 0 || months <= 0 || fee < 0) {
      return null;
    }

    const yearlyRate = annualRate / 100;
    let grossFinal = p;

    if (compounding === 'simple') {
      grossFinal = p * (1 + yearlyRate * (months / 12));
    } else if (compounding === 'monthly') {
      grossFinal = p * Math.pow(1 + yearlyRate / 12, months);
    } else {
      const dayCount = months * 30.4375;
      grossFinal = p * Math.pow(1 + yearlyRate / 365, dayCount);
    }

    const grossInterest = grossFinal - p;
    const feeCost = grossInterest * (fee / 100);
    const netInterest = grossInterest - feeCost;
    const netFinal = p + netInterest;
    const annualizedReturn = Math.pow(netFinal / p, 12 / months) - 1;

    return {
      grossFinal,
      grossInterest,
      feeCost,
      netInterest,
      netFinal,
      annualizedReturn,
    };
  }, [principal, apy, termMonths, platformFee, compounding]);

  const reset = () => {
    setPrincipal('5000');
    setApy('3.6');
    setTermMonths('12');
    setPlatformFee('0');
    setCompounding('daily');
  };

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        <div className="calc-input-panel">
          <div className="input-group">
            <label>{getUiString(lang, 'Quick Scenarios')}</label>
            <div className="pills-row">
              {LENDING_SCENARIOS.map((scenario) => (
                <button
                  key={scenario.label}
                  className={`pill-btn ${isScenarioActive(scenario) ? 'active' : ''}`} aria-pressed={isScenarioActive(scenario)}
                  onClick={() => applyScenario(scenario)}
                >
                  {getUiString(lang, scenario.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="lending-principal">{getUiString(lang, 'Deposit Amount (USD)')}</label>
            <div className="pills-row">
              {DEPOSIT_PRESETS.map((preset) => (
                <button
                  key={preset}
                  className={`pill-btn ${principal === String(preset) ? 'active' : ''}`} aria-pressed={principal === String(preset)}
                  onClick={() => setPrincipal(String(preset))}
                >
                  ${preset >= 1000 ? `${preset / 1000}k` : preset}
                </button>
              ))}
            </div>
            <div className="input-with-prefix">
              <input type="number" inputMode="decimal" value={principal} onChange={(e) => setPrincipal(e.target.value)} min="0" step="any" id="lending-principal" onFocus={(e) => e.target.select()} />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="lending-apy">{getUiString(lang, 'Annual Interest Rate, APR (%)')}</label>
            <div className="pills-row">
              {APY_PRESETS.map((preset) => (
                <button
                  key={preset}
                  className={`pill-btn ${apy === String(preset) ? 'active' : ''}`} aria-pressed={apy === String(preset)}
                  onClick={() => setApy(String(preset))}
                >
                  {fmtPctValue(preset, lang)}%
                </button>
              ))}
            </div>
            <div className="input-with-prefix">
              <input type="number" inputMode="decimal" value={apy} onChange={(e) => setApy(e.target.value)} min="0" step="any" id="lending-apy" onFocus={(e) => e.target.select()} />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="lending-term">{getUiString(lang, 'Term (months)')}</label>
            <div className="pills-row">
              {TERM_PRESETS.map((preset) => (
                <button
                  key={preset}
                  className={`pill-btn ${termMonths === String(preset) ? 'active' : ''}`} aria-pressed={termMonths === String(preset)}
                  onClick={() => setTermMonths(String(preset))}
                >
                  {preset} {getUiString(lang, 'mo')}
                </button>
              ))}
            </div>
            <input type="number" inputMode="decimal" value={termMonths} onChange={(e) => setTermMonths(capInput(e.target.value, MAX_MONTHS))} min="1" step="1" id="lending-term" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="lending-fee">{getUiString(lang, 'Platform Performance Fee (%)')}</label>
            <div className="pills-row">
              {FEE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  className={`pill-btn ${platformFee === String(preset) ? 'active' : ''}`} aria-pressed={platformFee === String(preset)}
                  onClick={() => setPlatformFee(String(preset))}
                >
                  {fmtPctValue(preset, lang)}%
                </button>
              ))}
            </div>
            <div className="input-with-prefix">
              <input type="number" inputMode="decimal" value={platformFee} onChange={(e) => setPlatformFee(capInput(e.target.value, 100))} min="0" step="any" id="lending-fee" onFocus={(e) => e.target.select()} />
            </div>
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Compounding Model')}</label>
            <div className="toggle-group" role="group" aria-label={getUiString(lang, 'Compounding model')}>
              <button type="button" className={`toggle-btn ${compounding === 'simple' ? 'active' : ''}`} aria-pressed={compounding === 'simple'} onClick={() => setCompounding('simple')}>
                {getUiString(lang, 'Simple')}
              </button>
              <button type="button" className={`toggle-btn ${compounding === 'monthly' ? 'active' : ''}`} aria-pressed={compounding === 'monthly'} onClick={() => setCompounding('monthly')}>
                {getUiString(lang, 'Monthly')}
              </button>
              <button type="button" className={`toggle-btn ${compounding === 'daily' ? 'active' : ''}`} aria-pressed={compounding === 'daily'} onClick={() => setCompounding('daily')}>
                {getUiString(lang, 'Daily')}
              </button>
            </div>
          </div>

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">
            {getUiString(lang, 'Auto-calculates as you type. Compare net return across compounding models after platform fee.')}
          </span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className={`result-hero ${result.netInterest >= 0 ? 'profit' : 'loss'}`}>
                <span className="result-hero-label">{getUiString(lang, 'Projected Final Balance')}</span>
                <span className="result-hero-value"><BadgeDollarSign size={28} />{formatUSD(result.netFinal)}</span>
                <span className={`result-hero-roi ${result.netInterest >= 0 ? 'profit' : 'loss'}`}>
                  {getUiString(lang, 'Net interest')} {result.netInterest >= 0 ? '+' : ''}{formatUSD(result.netInterest)}
                </span>
              </div>

              <div className="result-breakdown">
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Gross final balance')}</span><span className="result-value">{formatUSD(result.grossFinal)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Gross interest')}</span><span className="result-value">{formatUSD(result.grossInterest)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Performance fee')}</span><span className="result-value fee">-{formatUSD(result.feeCost)}</span></div>
                <div className="result-divider" />
                <div className="result-row"><span className="result-label"><strong>{getUiString(lang, 'Net final balance')}</strong></span><span className="result-value"><strong>{formatUSD(result.netFinal)}</strong></span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Annualized net APY')}</span><span className={`result-value ${result.annualizedReturn >= 0 ? 'profit' : 'loss'}`}>{(result.annualizedReturn * 100).toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span></div>
              </div>

              <p className="calc-disclaimer"><Info size={14} />{getUiString(lang, 'Rates, lock periods, and real payout schedules vary by protocol and platform. Use conservative assumptions for planning.')}</p>
            </>
          ) : (
            <div className="results-empty"><div className="results-empty-icon"><TrendingUp size={40} /></div><h2>{getUiString(lang, 'Enter valid lending inputs')}</h2><p>{getUiString(lang, 'Set deposit amount, APY, and duration to model your net lending return.')}</p></div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(LendingCalculator);
