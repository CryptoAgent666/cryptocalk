import { getUiString } from '../i18n/ui-strings';
import { capInput, MAX_MONTHS } from '../utils/input-limits';
import { useMemo, useState } from 'react';
import { BarChart3, Info, RotateCcw, TrendingUp } from 'lucide-react';
import { compareAveraging } from '../utils/value-averaging';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtSpan } from '../i18n/format';
import { btcx } from '../data/market-snapshot';

const SCENARIOS = [
  { label: 'Steady BTC', budget: '12000', period: '12', baseMo: '1000', volatility: 'low' as const, startPrice: btcx(1), targetPath: 'linear' as const },
  { label: 'Volatile ALT', budget: '6000', period: '12', baseMo: '500', volatility: 'high' as const, startPrice: '5', targetPath: 'aggressive' as const },
  { label: 'Bear Market', budget: '12000', period: '12', baseMo: '1000', volatility: 'med' as const, startPrice: '30000', targetPath: 'linear' as const },
] as const;

type Volatility = 'low' | 'med' | 'high';
type TargetPath = 'linear' | 'aggressive';

/** Monthly volatility. Bitcoin moved about 14% a month over 2026, close to the middle setting. */
const MONTHLY_VOLATILITY: Record<Volatility, number> = { low: 0.05, med: 0.12, high: 0.25 };

function DvaCalculator({ lang = 'en' }: { lang?: string }) {
  const fmtUSD = (v: number) => new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
  const fmtNum = (v: number) => v.toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const fmtShare = (v: number) => `${Math.round(v * 100).toLocaleString(loc(lang))}%`;
  const fmtPct = (v: number) => `${v >= 0 ? '+' : ''}${v.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;

  const [budget, setBudget] = useState('12000');
  const [period, setPeriod] = useState('12');
  const [targetPath, setTargetPath] = useState<TargetPath>('linear');
  const [baseMo, setBaseMo] = useState('1000');
  const [volatility, setVolatility] = useState<Volatility>('low');
  const [startPrice, setStartPrice] = useState(btcx(1));

  const applyScenario = (s: (typeof SCENARIOS)[number]) => {
    setBudget(s.budget); setPeriod(s.period); setBaseMo(s.baseMo);
    setVolatility(s.volatility); setStartPrice(s.startPrice); setTargetPath(s.targetPath);
  };
  const isScenarioActive = (s: (typeof SCENARIOS)[number]) =>
    budget === s.budget && period === s.period && baseMo === s.baseMo &&
    volatility === s.volatility && startPrice === s.startPrice && targetPath === s.targetPath;

  const result = useMemo(() => {
    const b = parseFloat(budget) || 0;
    const m = parseInt(period) || 0;
    const base = parseFloat(baseMo) || 0;
    const sp = parseFloat(startPrice) || 0;
    if (b <= 0 || m <= 0 || base <= 0 || sp <= 0) return null;

    return compareAveraging({
      budget: b, months: m, monthly: base, startPrice: sp,
      volatility: MONTHLY_VOLATILITY[volatility], backLoaded: targetPath === 'aggressive',
    });
  }, [budget, period, baseMo, volatility, startPrice, targetPath]);

  const reset = () => {
    setBudget('12000'); setPeriod('12'); setBaseMo('1000');
    setVolatility('low'); setStartPrice(btcx(1)); setTargetPath('linear');
  };

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        <div className="calc-input-panel">
          <div className="input-group">
            <label>{getUiString(lang, 'Quick Scenarios')}</label>
            <div className="pills-row">
              {SCENARIOS.map((s) => (
                <button key={s.label} className={`pill-btn ${isScenarioActive(s) ? 'active' : ''}`} aria-pressed={isScenarioActive(s)} onClick={() => applyScenario(s)}>
                  {getUiString(lang, s.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="dva-budget">{getUiString(lang, 'Total Budget ($)')}</label>
            <div className="pills-row">
              {[3000, 6000, 12000, 24000].map((p) => (
                <button key={p} className={`pill-btn ${budget === String(p) ? 'active' : ''}`} aria-pressed={budget === String(p)} onClick={() => setBudget(String(p))}>${p >= 1000 ? `${p / 1000}k` : p}</button>
              ))}
            </div>
            <input type="number" inputMode="decimal" value={budget} onChange={(e) => setBudget(e.target.value)} min="0" step="any" id="dva-budget" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="dva-period">{getUiString(lang, 'Investment Period (months)')}</label>
            <div className="pills-row">
              {[6, 12, 18, 24].map((p) => (
                <button key={p} className={`pill-btn ${period === String(p) ? 'active' : ''}`} aria-pressed={period === String(p)} onClick={() => setPeriod(String(p))}>{fmtSpan(p, 'mo', lang)}</button>
              ))}
            </div>
            <input type="number" inputMode="decimal" value={period} onChange={(e) => setPeriod(capInput(e.target.value, MAX_MONTHS))} min="1" step="1" id="dva-period" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Target Value Path')}</label>
            <div className="pills-row">
              <button className={`pill-btn ${targetPath === 'linear' ? 'active' : ''}`} aria-pressed={targetPath === 'linear'} onClick={() => setTargetPath('linear')}>{getUiString(lang, 'Linear')}</button>
              <button className={`pill-btn ${targetPath === 'aggressive' ? 'active' : ''}`} aria-pressed={targetPath === 'aggressive'} onClick={() => setTargetPath('aggressive')}>{getUiString(lang, 'Aggressive')}</button>
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="dva-base">{getUiString(lang, 'Base Monthly Investment ($)')}</label>
            <input type="number" inputMode="decimal" value={baseMo} onChange={(e) => setBaseMo(e.target.value)} min="0" step="any" id="dva-base" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Asset Volatility')}</label>
            <div className="pills-row">
              <button className={`pill-btn ${volatility === 'low' ? 'active' : ''}`} aria-pressed={volatility === 'low'} onClick={() => setVolatility('low')}>{getUiString(lang, 'Low')}</button>
              <button className={`pill-btn ${volatility === 'med' ? 'active' : ''}`} aria-pressed={volatility === 'med'} onClick={() => setVolatility('med')}>{getUiString(lang, 'Medium')}</button>
              <button className={`pill-btn ${volatility === 'high' ? 'active' : ''}`} aria-pressed={volatility === 'high'} onClick={() => setVolatility('high')}>{getUiString(lang, 'High')}</button>
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="dva-price">{getUiString(lang, 'Starting Asset Price ($)')}</label>
            <input type="number" inputMode="decimal" value={startPrice} onChange={(e) => setStartPrice(e.target.value)} min="0" step="any" id="dva-price" onFocus={(e) => e.target.select()} />
          </div>

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">{getUiString(lang, 'Auto-calculates as you type. DVA adjusts each month based on target value path.')}</span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className={`result-hero ${result.medianGapPct >= 0 ? 'profit' : 'loss'}`}>
                <span className="result-hero-label">{getUiString(lang, 'DVA ended ahead of DCA')}</span>
                <span className="result-hero-value"><BarChart3 size={28} />{fmtShare(result.dvaAhead)}</span>
                <span className={`result-hero-roi ${result.medianGapPct >= 0 ? 'profit' : 'loss'}`}>
                  {getUiString(lang, 'of {n} simulated price paths').replace('{n}', String(result.paths))}
                </span>
              </div>

              <div className="result-breakdown">
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Typical Difference (% of budget)')}</span><span className="result-value">{fmtPct(result.medianGapPct)}</span></div>
                <div className="result-divider" />
                <div className="result-row"><span className="result-label">{getUiString(lang, 'DVA Total Invested')}</span><span className="result-value">{fmtUSD(result.dva.invested)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'DCA Total Invested')}</span><span className="result-value">{fmtUSD(result.dca.invested)}</span></div>
                <div className="result-divider" />
                <div className="result-row"><span className="result-label">{getUiString(lang, 'DVA Final Value with Unspent Cash')}</span><span className="result-value">{fmtUSD(result.dva.wealth)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'DCA Final Value with Unspent Cash')}</span><span className="result-value">{fmtUSD(result.dca.wealth)}</span></div>
                <div className="result-divider" />
                <div className="result-row"><span className="result-label">{getUiString(lang, 'DVA Avg Cost')}</span><span className="result-value">{fmtUSD(result.dva.averageCost)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'DCA Avg Cost')}</span><span className="result-value">{fmtUSD(result.dca.averageCost)}</span></div>
                <div className="result-divider" />
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Months DVA invested more')}</span><span className="result-value">{fmtNum(result.monthsMore)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Months DVA invested less')}</span><span className="result-value">{fmtNum(result.monthsLess)}</span></div>
              </div>

              <p className="calc-disclaimer"><Info size={14} />{getUiString(lang, 'Medians over simulated price paths without a trend: 5%, 12% or 25% volatility a month. In a steadily rising market DCA usually wins, because DVA buys less. Not financial advice.')}</p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><TrendingUp size={40} /></div>
              <h2>{getUiString(lang, 'Enter DVA parameters')}</h2>
              <p>{getUiString(lang, 'Set budget, period, and volatility to compare Dollar Value Averaging vs DCA.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(DvaCalculator);
