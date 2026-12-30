import { getUiString } from '../i18n/ui-strings';
import { capInput } from '../utils/input-limits';
import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowUpDown, Info, RotateCcw, TrendingDown, TrendingUp } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtSpan } from '../i18n/format';
import { btcx, ethx, solx } from '../data/market-snapshot';
import { perpetual } from '../utils/perpetual';

const SCENARIOS = [
  { label: 'BTC Long 10x 24h', direction: 'long' as const, entry: btcx(1), exit: btcx(1 + 0.023), size: '10000', leverage: '10', funding: '0.01', hours: '24', makerFee: '0.05', takerFee: '0.05', mmr: '0.5' },
  { label: 'ETH Short 5x 72h', direction: 'short' as const, entry: ethx(1), exit: ethx(1 - 0.0667), size: '5000', leverage: '5', funding: '0.01', hours: '72', makerFee: '0.05', takerFee: '0.05', mmr: '0.5' },
  { label: 'SOL Long 20x 8h', direction: 'long' as const, entry: solx(1), exit: solx(1 + 0.033), size: '2000', leverage: '20', funding: '0.015', hours: '8', makerFee: '0.05', takerFee: '0.05', mmr: '0.5' },
] as const;

function PerpetualFuturesCalculator({ lang = 'en' }: { lang?: string }) {
  const fmtUSD = (v: number) => new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
  const signed = (v: number) => (v > 0 ? `+${fmtUSD(v)}` : fmtUSD(v));
  const fmtPct = (v: number) => `${v >= 0 ? '+' : ''}${v.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;

  const [direction, setDirection] = useState<'long' | 'short'>('long');
  const [entry, setEntry] = useState(btcx(1));
  const [exit, setExit] = useState(btcx(1 + 0.023));
  const [size, setSize] = useState('10000');
  const [leverage, setLeverage] = useState('10');
  const [funding, setFunding] = useState('0.01');
  const [hours, setHours] = useState('24');
  const [makerFee, setMakerFee] = useState('0.05');
  const [takerFee, setTakerFee] = useState('0.05');
  const [mmr, setMmr] = useState('0.5');

  const applyScenario = (s: (typeof SCENARIOS)[number]) => {
    setDirection(s.direction); setEntry(s.entry); setExit(s.exit);
    setSize(s.size); setLeverage(s.leverage); setFunding(s.funding);
    setHours(s.hours); setMakerFee(s.makerFee); setTakerFee(s.takerFee); setMmr(s.mmr);
  };
  const isScenarioActive = (s: (typeof SCENARIOS)[number]) =>
    direction === s.direction && entry === s.entry && exit === s.exit &&
    size === s.size && leverage === s.leverage && funding === s.funding &&
    hours === s.hours && makerFee === s.makerFee && takerFee === s.takerFee && mmr === s.mmr;

  const result = useMemo(() => {
    const h = parseFloat(hours) || 0;
    const r = perpetual({
      direction,
      entry: parseFloat(entry) || 0,
      exit: parseFloat(exit) || 0,
      size: parseFloat(size) || 0,
      leverage: parseFloat(leverage) || 0,
      fundingPct: parseFloat(funding) || 0,
      hours: h,
      entryFeePct: parseFloat(makerFee) || 0,
      exitFeePct: parseFloat(takerFee) || 0,
      maintenancePct: parseFloat(mmr) || 0,
    });
    if (!r) return null;

    const perPeriod = h > 0 ? r.fundingPaid / (h / 8) : 0;
    let cumulative = 0;
    const fundingByDay = Array.from({ length: Math.ceil(h / 24) }, (_, i) => {
      const cost = perPeriod * Math.max(0, Math.min(3, (h - i * 24) / 8));
      cumulative += cost;
      return { day: i + 1, cost, cumulative };
    });
    return { ...r, fundingByDay };
  }, [direction, entry, exit, size, leverage, funding, hours, makerFee, takerFee, mmr]);

  const reset = () => {
    setDirection('long'); setEntry(btcx(1)); setExit(btcx(1 + 0.023)); setSize('10000');
    setLeverage('10'); setFunding('0.01'); setHours('24'); setMakerFee('0.05'); setTakerFee('0.05'); setMmr('0.5');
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
            <label>{getUiString(lang, 'Direction')}</label>
            <div className="pills-row">
              <button className={`pill-btn ${direction === 'long' ? 'active' : ''}`} aria-pressed={direction === 'long'} onClick={() => setDirection('long')}>{getUiString(lang, 'Long')}</button>
              <button className={`pill-btn ${direction === 'short' ? 'active' : ''}`} aria-pressed={direction === 'short'} onClick={() => setDirection('short')}>{getUiString(lang, 'Short')}</button>
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="pf-entry">{getUiString(lang, 'Entry Price ($)')}</label>
            <input type="number" inputMode="decimal" value={entry} onChange={(e) => setEntry(e.target.value)} min="0" step="any" id="pf-entry" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="pf-exit">{getUiString(lang, 'Exit Price ($)')}</label>
            <input type="number" inputMode="decimal" value={exit} onChange={(e) => setExit(e.target.value)} min="0" step="any" id="pf-exit" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="pf-size">{getUiString(lang, 'Position Size ($)')}</label>
            <div className="pills-row">
              {[1000, 5000, 10000, 50000].map((p) => (
                <button key={p} className={`pill-btn ${size === String(p) ? 'active' : ''}`} aria-pressed={size === String(p)} onClick={() => setSize(String(p))}>${p >= 1000 ? `${p / 1000}k` : p}</button>
              ))}
            </div>
            <input type="number" inputMode="decimal" value={size} onChange={(e) => setSize(e.target.value)} min="0" step="any" id="pf-size" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="pf-lev">{getUiString(lang, 'Leverage (x)')}</label>
            <div className="pills-row">
              {[2, 5, 10, 20, 50].map((l) => (
                <button key={l} className={`pill-btn ${leverage === String(l) ? 'active' : ''}`} aria-pressed={leverage === String(l)} onClick={() => setLeverage(String(l))}>{l}x</button>
              ))}
            </div>
            <input type="number" inputMode="decimal" value={leverage} onChange={(e) => setLeverage(e.target.value)} min="1" step="any" id="pf-lev" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="pf-funding">{getUiString(lang, 'Funding Rate (% per 8h)')}</label>
            <input type="number" inputMode="decimal" value={funding} onChange={(e) => setFunding(e.target.value)} step="any" id="pf-funding" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="pf-hours">{getUiString(lang, 'Holding Period (hours)')}</label>
            <div className="pills-row">
              {[8, 24, 72, 168].map((h) => (
                <button key={h} className={`pill-btn ${hours === String(h) ? 'active' : ''}`} aria-pressed={hours === String(h)} onClick={() => setHours(String(h))}>{fmtSpan(h, 'h', lang)}</button>
              ))}
            </div>
            <input type="number" inputMode="decimal" value={hours} onChange={(e) => setHours(capInput(e.target.value, 17520))} min="1" step="1" id="pf-hours" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="pf-maker">{getUiString(lang, 'Entry Fee (%)')}</label>
            <input type="number" inputMode="decimal" value={makerFee} onChange={(e) => setMakerFee(e.target.value)} min="0" step="any" id="pf-maker" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="pf-taker">{getUiString(lang, 'Exit Fee (%)')}</label>
            <input type="number" inputMode="decimal" value={takerFee} onChange={(e) => setTakerFee(e.target.value)} min="0" step="any" id="pf-taker" onFocus={(e) => e.target.select()} />
            <span className="input-hint">{getUiString(lang, 'A market order pays the taker fee, a limit order that waits in the order book pays the lower maker fee.')}</span>
          </div>

          <div className="input-group">
            <label htmlFor="pf-mmr">{getUiString(lang, 'Maintenance Margin (%)')}</label>
            <input type="number" inputMode="decimal" value={mmr} onChange={(e) => setMmr(e.target.value)} min="0" step="any" id="pf-mmr" onFocus={(e) => e.target.select()} />
            <span className="input-hint">{getUiString(lang, 'BTC in December 2026: 0.33% on Bybit up to $300,000, 0.4% on OKX up to 10 BTC. It grows with the position size.')}</span>
          </div>

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">{getUiString(lang, 'Auto-calculates as you type. With a positive funding rate longs pay and shorts receive; a negative rate reverses it.')}</span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className={`result-hero ${result.net >= 0 ? 'profit' : 'loss'}`}>
                <span className="result-hero-label">{getUiString(lang, 'Net P&L')}</span>
                <span className="result-hero-value">{result.net >= 0 ? <TrendingUp size={28} /> : <TrendingDown size={28} />}{fmtUSD(result.net)}</span>
                <span className={`result-hero-roi ${result.roe >= 0 ? 'profit' : 'loss'}`}>{fmtPct(result.roe)} ROE</span>
              </div>

              <div className="result-breakdown">
                <div className="result-row"><span className="result-label">{getUiString(lang, 'P&L from the Price')}</span><span className={`result-value ${result.pricePnl >= 0 ? 'profit' : 'loss'}`}>{fmtUSD(result.pricePnl)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, result.fundingPaid < 0 ? 'Funding Received' : 'Funding Paid')}</span><span className={`result-value ${result.fundingPaid < 0 ? 'profit' : 'loss'}`}>{signed(-result.fundingPaid)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Trading Fees Total')}</span><span className="result-value loss">{signed(-result.fees)}</span></div>
                <div className="result-divider" />
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Margin')}</span><span className="result-value">{fmtUSD(result.margin)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Liquidation Price')}</span><span className="result-value">{fmtUSD(result.liquidation)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Leverage at the Exit Price')}</span><span className="result-value">{result.leverageAtExit === null ? '—' : `${result.leverageAtExit.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}x`}</span></div>
              </div>

              {result.liquidated && (
                <p className="calc-disclaimer"><AlertTriangle size={14} />{getUiString(lang, 'The exit price lies beyond the liquidation price. The exchange would close the position earlier, and with isolated margin you would lose the margin, not the whole amount shown above.')}</p>
              )}

              {result.fundingByDay.length > 1 && (
                <>
                  <h2 style={{ margin: '1rem 0 0.5rem', fontWeight: 600 }}>{getUiString(lang, 'Funding by Day')}</h2>
                  <div className="result-breakdown">
                    {result.fundingByDay.map((d) => (
                      <div key={d.day} className="result-row">
                        <span className="result-label">{getUiString(lang, 'Day')} {d.day}</span>
                        <span className={`result-value ${d.cost < 0 ? 'profit' : 'loss'}`}>{signed(-d.cost)} ({signed(-d.cumulative)})</span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <p className="calc-disclaimer"><Info size={14} />{getUiString(lang, 'Funding rates fluctuate each period. Actual liquidation depends on exchange maintenance margin. Not financial advice.')}</p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><ArrowUpDown size={40} /></div>
              <h2>{getUiString(lang, 'Enter trade parameters')}</h2>
              <p>{getUiString(lang, 'Set entry, exit, leverage, and funding rate to calculate perpetual futures P&L.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(PerpetualFuturesCalculator);
