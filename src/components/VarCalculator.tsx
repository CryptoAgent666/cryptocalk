import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import { AlertTriangle, Info, RotateCcw, TrendingUp } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtPctValue, fmtSpan } from '../i18n/format';
import { valueAtRisk, type Confidence } from '../utils/value-at-risk';

const VOLATILITY_PRESETS = [2, 4, 6, 8, 10];
const HORIZON_PRESETS = [1, 7, 30, 90];
const VAR_SCENARIOS = [
  {
    label: 'Conservative',
    portfolioValue: '25000',
    dailyVolatility: '2',
    timeHorizonDays: '1',
    confidence: '95' as const,
  },
  {
    label: 'Balanced',
    portfolioValue: '25000',
    dailyVolatility: '4',
    timeHorizonDays: '7',
    confidence: '95' as const,
  },
  {
    label: 'Stress Test',
    portfolioValue: '50000',
    dailyVolatility: '8',
    timeHorizonDays: '30',
    confidence: '99' as const,
  },
] as const;

function VarCalculator({ lang = 'en' }: { lang?: string }) {
  function formatUSD(value: number): string {
    return new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }

  const [portfolioValue, setPortfolioValue] = useState('25000');
  const [dailyVolatility, setDailyVolatility] = useState('4');
  const [timeHorizonDays, setTimeHorizonDays] = useState('1');
  const [confidence, setConfidence] = useState<Confidence>('95');
  const applyScenario = (scenario: (typeof VAR_SCENARIOS)[number]) => {
    setPortfolioValue(scenario.portfolioValue);
    setDailyVolatility(scenario.dailyVolatility);
    setTimeHorizonDays(scenario.timeHorizonDays);
    setConfidence(scenario.confidence);
  };
  const isScenarioActive = (scenario: (typeof VAR_SCENARIOS)[number]) => (
    portfolioValue === scenario.portfolioValue
    && dailyVolatility === scenario.dailyVolatility
    && timeHorizonDays === scenario.timeHorizonDays
    && confidence === scenario.confidence
  );

  const result = useMemo(() => {
    const value = Number(portfolioValue);
    if (!(value > 0) || !Number.isFinite(value)) return null;
    const r = valueAtRisk(Number(dailyVolatility) / 100, Number(timeHorizonDays), confidence);
    if (!r) return null;
    return {
      varAmount: value * r.varPct,
      varPct: r.varPct * 100,
      expectedShortfall: value * r.esPct,
      expectedShortfallPct: r.esPct * 100,
    };
  }, [portfolioValue, dailyVolatility, timeHorizonDays, confidence]);

  const reset = () => {
    setPortfolioValue('25000');
    setDailyVolatility('4');
    setTimeHorizonDays('1');
    setConfidence('95');
  };

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        <div className="calc-input-panel">
          <div className="input-group">
            <label>{getUiString(lang, 'Quick Scenarios')}</label>
            <div className="pills-row">
              {VAR_SCENARIOS.map((scenario) => (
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
            <label htmlFor="var-portfolio">{getUiString(lang, 'Portfolio Value (USD)')}</label>
            <div className="input-with-prefix">
              <input type="number" inputMode="decimal" value={portfolioValue} onChange={(e) => setPortfolioValue(e.target.value)} min="0" step="any" id="var-portfolio" onFocus={(e) => e.target.select()} />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="var-daily-vol">{getUiString(lang, 'Daily Volatility (%)')}</label>
            <div className="pills-row">
              {VOLATILITY_PRESETS.map((preset) => (
                <button
                  key={preset}
                  className={`pill-btn ${dailyVolatility === String(preset) ? 'active' : ''}`} aria-pressed={dailyVolatility === String(preset)}
                  onClick={() => setDailyVolatility(String(preset))}
                >
                  {fmtPctValue(preset, lang)}%
                </button>
              ))}
            </div>
            <div className="input-with-prefix">
              <input type="number" inputMode="decimal" value={dailyVolatility} onChange={(e) => setDailyVolatility(e.target.value)} min="0" step="any" id="var-daily-vol" onFocus={(e) => e.target.select()} />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="var-horizon">{getUiString(lang, 'Time Horizon (days)')}</label>
            <div className="pills-row">
              {HORIZON_PRESETS.map((preset) => (
                <button
                  key={preset}
                  className={`pill-btn ${timeHorizonDays === String(preset) ? 'active' : ''}`} aria-pressed={timeHorizonDays === String(preset)}
                  onClick={() => setTimeHorizonDays(String(preset))}
                >
                  {fmtSpan(preset, 'd', lang)}
                </button>
              ))}
            </div>
            <input type="number" inputMode="decimal" value={timeHorizonDays} onChange={(e) => setTimeHorizonDays(e.target.value)} min="1" step="1" id="var-horizon" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Confidence Level')}</label>
            <div className="toggle-group" role="group" aria-label={getUiString(lang, 'Confidence level')}>
              {(['90', '95', '99'] as const).map((level) => (
                <button
                  type="button"
                  key={level}
                  className={`toggle-btn ${confidence === level ? 'active' : ''}`} aria-pressed={confidence === level}
                  onClick={() => setConfidence(level)}
                >
                  {fmtPctValue(level, lang)}%
                </button>
              ))}
            </div>
          </div>

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">
            {getUiString(lang, 'Auto-calculates as you type.')} {getUiString(lang, '95% confidence is the common baseline for portfolio risk checks.')}
          </span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className="result-hero loss">
                <span className="result-hero-label">{getUiString(lang, 'Value at Risk')} ({fmtPctValue(confidence, lang)}%)</span>
                <span className="result-hero-value"><AlertTriangle size={28} />{formatUSD(result.varAmount)}</span>
                <span className="result-hero-roi loss">{result.varPct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% {getUiString(lang, 'portfolio downside threshold')}</span>
              </div>

              <div className="result-breakdown">
                <div className="result-row"><span className="result-label">{getUiString(lang, 'VaR loss threshold')}</span><span className="result-value fee">-{formatUSD(result.varAmount)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'VaR as % of portfolio')}</span><span className="result-value fee">-{result.varPct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span></div>
                <div className="result-divider" />
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Expected Shortfall (CVaR)')}</span><span className="result-value fee">-{formatUSD(result.expectedShortfall)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'CVaR as % of portfolio')}</span><span className="result-value fee">-{result.expectedShortfallPct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span></div>
              </div>

              <p className="calc-disclaimer"><Info size={14} />{getUiString(lang, 'Parametric VaR assumes normally distributed returns and stable volatility. Stress scenarios can exceed these estimates.')}</p>
            </>
          ) : (
            <div className="results-empty"><div className="results-empty-icon"><TrendingUp size={40} /></div><h2>{getUiString(lang, 'Enter valid risk inputs')}</h2><p>{getUiString(lang, 'Set portfolio size, volatility, and horizon to estimate VaR and CVaR.')}</p></div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(VarCalculator);
