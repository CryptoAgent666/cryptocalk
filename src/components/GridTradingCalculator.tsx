import { getUiString } from '../i18n/ui-strings';
import { capInput, finiteOr } from '../utils/input-limits';
import { gridBot } from '../utils/grid-bot';
import { btcx, ethx, solx } from '../data/market-snapshot';
import { useMemo, useState } from 'react';
import { AlertTriangle, Grid3x3, Info, RotateCcw, TrendingUp } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtPctValue } from '../i18n/format';

const GRID_COUNT_PRESETS = [10, 20, 50, 100];
// Ranges are fractions of the snapshot prices (src/data/market-snapshot.ts), so every preset covers the market.
const SCENARIOS = [
  {
    label: 'BTC Tight Range',
    upperPrice: btcx(1.1),
    lowerPrice: btcx(0.9),
    gridCount: '20',
    investment: '10000',
    gridType: 'arithmetic' as const,
    tradingFee: '0.1',
    volatility: '60',
    spot: btcx(1),
  },
  {
    label: 'ETH Wide Swing',
    upperPrice: ethx(1.4),
    lowerPrice: ethx(0.7),
    gridCount: '50',
    investment: '5000',
    gridType: 'arithmetic' as const,
    tradingFee: '0.1',
    volatility: '80',
    spot: ethx(1),
  },
  {
    label: 'SOL Volatile',
    upperPrice: solx(1.6),
    lowerPrice: solx(0.65),
    gridCount: '30',
    investment: '3000',
    gridType: 'geometric' as const,
    tradingFee: '0.1',
    volatility: '120',
    spot: solx(1),
  },
] as const;

function GridTradingCalculator({ lang = 'en' }: { lang?: string }) {
  const fmtUSD = (value: number): string =>
    new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
      style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
    }).format(value);

  const fmtNum = (value: number, digits = 2): string =>
    new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
      minimumFractionDigits: digits, maximumFractionDigits: digits,
    }).format(value);

  const [upperPrice, setUpperPrice] = useState(btcx(1.1));
  const [lowerPrice, setLowerPrice] = useState(btcx(0.9));
  const [gridCount, setGridCount] = useState('20');
  const [investment, setInvestment] = useState('10000');
  const [gridType, setGridType] = useState<'arithmetic' | 'geometric'>('arithmetic');
  const [tradingFee, setTradingFee] = useState('0.1');
  const [volatility, setVolatility] = useState('60');
  const [spotPrice, setSpotPrice] = useState(btcx(1));

  const applyScenario = (s: (typeof SCENARIOS)[number]) => {
    setUpperPrice(s.upperPrice); setLowerPrice(s.lowerPrice); setGridCount(s.gridCount);
    setInvestment(s.investment); setGridType(s.gridType); setTradingFee(s.tradingFee);
    setVolatility(s.volatility); setSpotPrice(s.spot);
  };

  const isActive = (s: (typeof SCENARIOS)[number]) =>
    upperPrice === s.upperPrice && lowerPrice === s.lowerPrice && gridCount === s.gridCount &&
    investment === s.investment && gridType === s.gridType && tradingFee === s.tradingFee && volatility === s.volatility && spotPrice === s.spot;

  const result = useMemo(() => gridBot({
    lower: parseFloat(lowerPrice) || 0,
    upper: parseFloat(upperPrice) || 0,
    grids: parseFloat(gridCount) || 0,
    invest: parseFloat(investment) || 0,
    fee: (parseFloat(tradingFee) || 0) / 100,
    vol: (parseFloat(volatility) || 0) / 100,
    type: gridType,
    spot: parseFloat(spotPrice) || 0,
  }), [upperPrice, lowerPrice, gridCount, investment, gridType, tradingFee, volatility, spotPrice]);

  const reset = () => {
    setUpperPrice(btcx(1.1)); setLowerPrice(btcx(0.9)); setGridCount('20');
    setInvestment('10000'); setGridType('arithmetic'); setTradingFee('0.1');
    setVolatility('60'); setSpotPrice(btcx(1));
  };

  const money = (n: number) => finiteOr(n, fmtUSD);
  const num = (n: number, digits = 1) => finiteOr(n, (v) => fmtNum(v, digits));
  const pct = (n: number, digits = 2) => finiteOr(n * 100, (v) => `${fmtPctValue(fmtNum(v, digits), lang)}%`);
  const invested = parseFloat(investment) || 1;
  const cyclesToCover = result && result.atLower < 0 && result.netPerCycle > 0 ? Math.ceil(-result.atLower / result.netPerCycle) : null;
  const pctRange = !result ? '' : pct(result.netPctMin) === pct(result.netPctMax) ? pct(result.netPctMin) : `${pct(result.netPctMin)} … ${pct(result.netPctMax)}`;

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
            <label htmlFor="grid-upper">{getUiString(lang, 'Upper Price (USD)')}</label>
            <input type="number" inputMode="decimal" id="grid-upper" value={upperPrice} onChange={(e) => setUpperPrice(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="grid-lower">{getUiString(lang, 'Lower Price (USD)')}</label>
            <input type="number" inputMode="decimal" id="grid-lower" value={lowerPrice} onChange={(e) => setLowerPrice(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="grid-count">{getUiString(lang, 'Number of Grids')}</label>
            <div className="pills-row">
              {GRID_COUNT_PRESETS.map((p) => (
                <button key={p} className={`pill-btn ${gridCount === String(p) ? 'active' : ''}`} aria-pressed={gridCount === String(p)} onClick={() => setGridCount(String(p))}>
                  {p}
                </button>
              ))}
            </div>
            <input type="number" inputMode="decimal" id="grid-count" value={gridCount} onChange={(e) => setGridCount(capInput(e.target.value, 1000))} min="2" max="1000" step="1" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="grid-invest">{getUiString(lang, 'Total Investment (USD)')}</label>
            <input type="number" inputMode="decimal" id="grid-invest" value={investment} onChange={(e) => setInvestment(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Grid Type')}</label>
            <div className="toggle-group" role="group" aria-label={getUiString(lang, 'Grid type')}>
              {(['arithmetic', 'geometric'] as const).map((t) => (
                <button key={t} type="button" className={`toggle-btn ${gridType === t ? 'active' : ''}`} aria-pressed={gridType === t} onClick={() => setGridType(t)}>
                  {getUiString(lang, t === 'arithmetic' ? 'Arithmetic' : 'Geometric')}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="grid-fee">{getUiString(lang, 'Trading Fee (%)')}</label>
            <input type="number" inputMode="decimal" id="grid-fee" value={tradingFee} onChange={(e) => setTradingFee(e.target.value)} min="0" step="0.01" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="grid-vol">{getUiString(lang, 'Historical Volatility (%/year)')}</label>
            <input type="number" inputMode="decimal" id="grid-vol" value={volatility} onChange={(e) => setVolatility(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="grid-spot">{getUiString(lang, 'Current Price (USD)')}</label>
            <input type="number" inputMode="decimal" id="grid-spot" value={spotPrice} onChange={(e) => setSpotPrice(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
            <span className="input-hint">{getUiString(lang, 'Price when the bot starts. Leave empty to use the middle of the range.')}</span>
          </div>

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">{getUiString(lang, 'Auto-calculates as you type. Volatility sets the pace of the grid: twice the volatility means four times as many completed cycles.')}</span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className={`result-hero ${result.netPerCycle > 0 ? 'profit' : 'loss'}`}>
                <span className="result-hero-label">{getUiString(lang, 'Net Profit per Completed Grid')}</span>
                <span className="result-hero-value"><Grid3x3 size={28} />{money(result.netPerCycle)}</span>
                <span className={`result-hero-roi ${result.netPerCycle > 0 ? 'profit' : 'loss'}`}>{pctRange}</span>
              </div>

              {result.netPerCycle <= 0 && (
                <p className="calc-disclaimer"><AlertTriangle size={14} />{getUiString(lang, 'The grid step is too small: two trading fees cost more than the price difference between the lines. Use fewer grids or a wider range.')}</p>
              )}

              <div className="result-breakdown">
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Grid Step')}</span><span className="result-value">{money(result.step)} ({pct(result.stepPct)})</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Investment per Grid')}</span><span className="result-value">{money(result.perGrid)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Profit per Grid before Fees')}</span><span className="result-value">{money(result.grossPerCycle)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Fees per Completed Grid (buy + sell)')}</span><span className="result-value fee">{money(-result.feePerCycle)}</span></div>
              </div>

              <div className="result-breakdown" style={{ marginTop: '1rem' }}>
                <h2 style={{ margin: '0 0 0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>{getUiString(lang, 'While the Price Stays in the Range')}</h2>
                {result.cyclesPerDay > 0 ? (
                  <>
                    <div className="result-row"><span className="result-label">{getUiString(lang, 'Completed Grids per Day (estimate)')}</span><span className="result-value">{num(result.cyclesPerDay)}</span></div>
                    <div className="result-row"><span className="result-label">{getUiString(lang, 'Grid Profit per Day (estimate)')}</span><span className={`result-value ${result.netPerDay > 0 ? 'profit' : 'loss'}`}>{money(result.netPerDay)}</span></div>
                    <div className="result-row"><span className="result-label">{getUiString(lang, 'Average Days until the Price Leaves the Range')}</span><span className="result-value">{num(result.daysInRange)}</span></div>
                  </>
                ) : (
                  <div className="result-row"><span className="result-label">{getUiString(lang, result.inRange ? 'Enter volatility to estimate the pace of the grid.' : 'The current price is outside the range, so the bot waits and earns nothing.')}</span></div>
                )}
              </div>

              <div className="result-breakdown" style={{ marginTop: '1rem' }}>
                <h2 style={{ margin: '0 0 0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>{getUiString(lang, 'When the Price Leaves the Range')}</h2>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Straight Fall to the Lower Price')}</span><span className={`result-value ${result.atLower < 0 ? 'loss' : 'profit'}`}>{money(result.atLower)} ({pct(result.atLower / invested, 1)})</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Straight Rise to the Upper Price')}</span><span className={`result-value ${result.atUpper < 0 ? 'loss' : 'profit'}`}>{money(result.atUpper)} ({pct(result.atUpper / invested, 1)})</span></div>
                {cyclesToCover !== null && (
                  <div className="result-row"><span className="result-label">{getUiString(lang, 'Completed Grids Needed to Cover the Fall')}</span><span className="result-value">{num(cyclesToCover, 0)}</span></div>
                )}
              </div>

              <div className="result-breakdown" style={{ marginTop: '1rem' }}>
                <h2 style={{ margin: '0 0 0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>{getUiString(lang, 'Grid Levels')}</h2>
                {result.levels.slice(0, 10).map((level, i) => (
                  <div className="result-row" key={i}>
                    <span className="result-label">#{i + 1}</span>
                    <span className="result-value">{fmtUSD(level)}</span>
                  </div>
                ))}
                {result.levels.length > 10 && (
                  <div className="result-row">
                    <span className="result-label">...</span>
                    <span className="result-value">{getUiString(lang, 'and')} {result.levels.length - 10} {getUiString(lang, 'more levels')}</span>
                  </div>
                )}
              </div>

              <p className="calc-disclaimer"><Info size={14} />{getUiString(lang, 'The pace is the average for a price without a trend. For such a price the grid profits and the losses on leaving the range cancel out before fees, so the bot comes out ahead only when the price returns inside the range more often than chance.')}</p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><TrendingUp size={40} /></div>
              <h2>{getUiString(lang, 'Configure Your Grid')}</h2>
              <p>{getUiString(lang, 'Set upper and lower prices, grid count, and investment to estimate grid trading profitability.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(GridTradingCalculator);
