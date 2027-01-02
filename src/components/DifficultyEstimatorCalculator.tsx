import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import { Activity, BarChart3, DollarSign, Info, Percent, RotateCcw } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtPctValue } from '../i18n/format';
import { MARKET_SNAPSHOT } from '../data/market-snapshot';

// Difficulty pills (T): round levels around the snapshot value, which is a pill itself.
// Default = the dated market snapshot (src/data/market-snapshot.ts), rounded to whole T (was a hard-coded 133, October 2026).
const DEFAULT_DIFFICULTY = String(Math.round(MARKET_SNAPSHOT.btcDifficultyT));
const DIFFICULTY_PILLS = ['100', DEFAULT_DIFFICULTY, '135', '145', '170'];
const CHANGE_PILLS = ['-10', '-5', '3', '5', '15'];
const REVENUE_PILLS = ['50', '120', '250', '500'];
// 2026 had changes of -11% to +15%; half of the 185 changes since 2020 were under 3.5% (mempool.space, 2027-01-02).
const DIFFICULTY_SCENARIOS = [
  { label: 'Base Case', currentDifficulty: DEFAULT_DIFFICULTY, expectedChange: '3', dailyRevenue: '120' },
  { label: 'Difficulty Drop', currentDifficulty: DEFAULT_DIFFICULTY, expectedChange: '-10', dailyRevenue: '120' },
  { label: 'Hashrate Surge', currentDifficulty: DEFAULT_DIFFICULTY, expectedChange: '15', dailyRevenue: '250' },
] as const;

// formatUSD is defined inside the component to access `lang` prop

function DifficultyEstimatorCalculator({ lang = 'en' }: { lang?: string }) {
  const formatUSD = (value: number): string => {
    return new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const usd0 = (v: number) => v.toLocaleString(loc(lang), { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  const [currentDifficulty, setCurrentDifficulty] = useState(DEFAULT_DIFFICULTY);
  const [expectedChange, setExpectedChange] = useState('3');
  const [dailyRevenue, setDailyRevenue] = useState('120');
  const applyScenario = (scenario: (typeof DIFFICULTY_SCENARIOS)[number]) => {
    setCurrentDifficulty(scenario.currentDifficulty);
    setExpectedChange(scenario.expectedChange);
    setDailyRevenue(scenario.dailyRevenue);
  };
  const isScenarioActive = (scenario: (typeof DIFFICULTY_SCENARIOS)[number]) => (
    currentDifficulty === scenario.currentDifficulty
    && expectedChange === scenario.expectedChange
    && dailyRevenue === scenario.dailyRevenue
  );

  const result = useMemo(() => {
    const diff = Number(currentDifficulty);
    const change = Number(expectedChange);
    const revenue = Number(dailyRevenue);

    if ([diff, change, revenue].some((v) => !Number.isFinite(v)) || revenue <= 0 || diff <= 0 || change <= -100) {
      return null;
    }

    const projectedDifficulty = diff * (1 + change / 100);
    const projectedRevenue = revenue / (1 + change / 100);
    const dailyDelta = projectedRevenue - revenue;
    const monthlyDelta = dailyDelta * 30;

    return {
      projectedDifficulty,
      projectedRevenue,
      dailyDelta,
      monthlyDelta,
      // Hashrate that earns this revenue today: revenue / price = coins a day; coins a day x difficulty x 2^32 / (86,400 s x reward).
      hashrateTh: ((revenue / MARKET_SNAPSHOT.btc) * diff * 1e12 * 2 ** 32) / (86_400 * 3.125) / 1e12,
      networkSharePct: (revenue / MARKET_SNAPSHOT.btc / (144 * 3.125)) * 100,
    };
  }, [currentDifficulty, expectedChange, dailyRevenue]);

  const reset = () => {
    setCurrentDifficulty(DEFAULT_DIFFICULTY);
    setExpectedChange('3');
    setDailyRevenue('120');
  };

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        <div className="calc-input-panel">
          <div className="input-group">
            <label>{getUiString(lang, 'Quick Scenarios')}</label>
            <div className="pills-row">
              {DIFFICULTY_SCENARIOS.map((scenario) => (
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
            <label htmlFor="difficulty-current">
              <Activity size={14} />
              {getUiString(lang, 'Current Difficulty (T)')}
            </label>
            <div className="pills-row">
              {DIFFICULTY_PILLS.map((pill) => (
                <button
                  key={pill}
                  className={`pill-btn ${currentDifficulty === pill ? 'active' : ''}`} aria-pressed={currentDifficulty === pill}
                  onClick={() => setCurrentDifficulty(pill)}
                >
                  {pill}T
                </button>
              ))}
            </div>
            <div className="input-with-prefix" style={{ marginTop: '8px' }}>
              <input type="number" inputMode="decimal" value={currentDifficulty} onChange={(e) => setCurrentDifficulty(e.target.value)} min="0" step="any" id="difficulty-current" onFocus={(e) => e.target.select()} />
            </div>
          </div>
          <div className="input-group">
            <label htmlFor="difficulty-change">
              <Percent size={14} />
              {getUiString(lang, 'Expected Difficulty Change (%)')}
            </label>
            <div className="pills-row">
              {CHANGE_PILLS.map((pill) => (
                <button
                  key={pill}
                  className={`pill-btn ${expectedChange === pill ? 'active' : ''}`} aria-pressed={expectedChange === pill}
                  onClick={() => setExpectedChange(pill)}
                >
                  {fmtPctValue(pill, lang)}%
                </button>
              ))}
            </div>
            <div className="input-with-prefix" style={{ marginTop: '8px' }}>
              <input type="number" inputMode="decimal" value={expectedChange} onChange={(e) => setExpectedChange(e.target.value)} step="any" id="difficulty-change" onFocus={(e) => e.target.select()} />
            </div>
          </div>
          <div className="input-group">
            <label htmlFor="difficulty-revenue">
              <DollarSign size={14} />
              {getUiString(lang, 'Current Daily Revenue (USD)')}
            </label>
            <div className="pills-row">
              {REVENUE_PILLS.map((pill) => (
                <button
                  key={pill}
                  className={`pill-btn ${dailyRevenue === pill ? 'active' : ''}`} aria-pressed={dailyRevenue === pill}
                  onClick={() => setDailyRevenue(pill)}
                >
                  ${pill}
                </button>
              ))}
            </div>
            <div className="input-with-prefix" style={{ marginTop: '8px' }}>
              <input type="number" inputMode="decimal" value={dailyRevenue} onChange={(e) => setDailyRevenue(e.target.value)} min="0" step="any" id="difficulty-revenue" onFocus={(e) => e.target.select()} />
            </div>
          </div>
          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">
            {getUiString(lang, 'Half of the changes since 2020 were under 3.5%, one in three was over 5%. The largest were −28% in July 2021 and +22% in May 2021.')}
          </span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className={`result-hero ${result.dailyDelta >= 0 ? 'profit' : 'loss'}`}>
                <span className="result-hero-label">{getUiString(lang, 'Projected Daily Revenue')}</span>
                <span className="result-hero-value"><BarChart3 size={28} />{formatUSD(result.projectedRevenue)}</span>
                <span className={`result-hero-roi ${result.dailyDelta >= 0 ? 'profit' : 'loss'}`}>
                  {result.dailyDelta >= 0 ? '+' : ''}{formatUSD(result.dailyDelta)} / {getUiString(lang, 'day')}
                </span>
              </div>

              <div className="result-breakdown">
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Projected difficulty')}</span><span className="result-value">{result.projectedDifficulty.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })} T</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Revenue delta (monthly)')}</span><span className={`result-value ${result.monthlyDelta >= 0 ? 'profit' : 'fee'}`}>{result.monthlyDelta >= 0 ? '+' : ''}{formatUSD(result.monthlyDelta)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Hashrate that earns this now')}</span><span className="result-value">≈ {result.hashrateTh.toLocaleString(loc(lang), { maximumFractionDigits: result.hashrateTh < 100 ? 1 : 0 })} TH/s</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Estimated network share')}</span><span className="result-value">{result.networkSharePct.toLocaleString(loc(lang), { maximumSignificantDigits: 2 })}%</span></div>
              </div>

              <p className="calc-disclaimer"><Info size={14} />{getUiString(lang, 'Hashrate and share are worked out at a Bitcoin price of {price}. The price also moves between adjustments, so read this as the effect of difficulty alone.').replace('{price}', usd0(MARKET_SNAPSHOT.btc))}</p>
            </>
          ) : (
            <div className="results-empty"><div className="results-empty-icon"><BarChart3 size={40} /></div><h2>{getUiString(lang, 'Enter valid mining assumptions')}</h2><p>{getUiString(lang, 'Provide difficulty and revenue inputs to model the next adjustment impact.')}</p></div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(DifficultyEstimatorCalculator);
