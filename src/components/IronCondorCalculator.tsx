import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import { TrendingUp, Info, RotateCcw, BarChart3 } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtPctValue, fmtFixed } from '../i18n/format';
import { btcx } from '../data/market-snapshot';
import { blackScholes } from '../utils/black-scholes';

/** Black-Scholes premium as a share of spot, at the implied volatility the options tab uses (Deribit DVOL: 61 on 2027-01-01). */
const premiumAt = (strike: number, days: number, call = true, iv = 60) => btcx(blackScholes(1, strike, days, iv, call).price);
/** 30 days to expiry. The third example is the same trade sold while volatility is high. */
const condor = (sp: number, lp: number, sc: number, lc: number, iv = 60) => ({
  spot: btcx(1), shortPut: btcx(sp), longPut: btcx(lp), shortCall: btcx(sc), longCall: btcx(lc),
  putPremiumShort: premiumAt(sp, 30, false, iv), putPremiumLong: premiumAt(lp, 30, false, iv),
  callPremiumShort: premiumAt(sc, 30, true, iv), callPremiumLong: premiumAt(lc, 30, true, iv), contracts: '1',
});

const IC_SCENARIOS = [
  { label: 'Tight Wings', ...condor(0.9, 0.84, 1.1, 1.16) },
  { label: 'Wide Wings', ...condor(0.8, 0.68, 1.2, 1.32) },
  { label: 'High IV Crush', ...condor(0.87, 0.78, 1.14, 1.23, 90) },
] as const;

function IronCondorCalculator({ lang = 'en' }: { lang?: string }) {
  const [spot, setSpot] = useState(btcx(1));
  const [shortPut, setShortPut] = useState(btcx(0.9));
  const [longPut, setLongPut] = useState(btcx(0.84));
  const [shortCall, setShortCall] = useState(btcx(1.1));
  const [longCall, setLongCall] = useState(btcx(1.16));
  const [putPremiumShort, setPutPremiumShort] = useState<string>(IC_SCENARIOS[0].putPremiumShort);
  const [putPremiumLong, setPutPremiumLong] = useState<string>(IC_SCENARIOS[0].putPremiumLong);
  const [callPremiumShort, setCallPremiumShort] = useState<string>(IC_SCENARIOS[0].callPremiumShort);
  const [callPremiumLong, setCallPremiumLong] = useState<string>(IC_SCENARIOS[0].callPremiumLong);
  const [contracts, setContracts] = useState('1');

  const applyScenario = (s: (typeof IC_SCENARIOS)[number]) => {
    setSpot(s.spot); setShortPut(s.shortPut); setLongPut(s.longPut);
    setShortCall(s.shortCall); setLongCall(s.longCall);
    setPutPremiumShort(s.putPremiumShort); setPutPremiumLong(s.putPremiumLong);
    setCallPremiumShort(s.callPremiumShort); setCallPremiumLong(s.callPremiumLong);
    setContracts(s.contracts);
  };
  const isScenarioActive = (s: (typeof IC_SCENARIOS)[number]) =>
    spot === s.spot && shortPut === s.shortPut && longPut === s.longPut &&
    shortCall === s.shortCall && longCall === s.longCall &&
    putPremiumShort === s.putPremiumShort && putPremiumLong === s.putPremiumLong &&
    callPremiumShort === s.callPremiumShort && callPremiumLong === s.callPremiumLong &&
    contracts === s.contracts;

  const result = useMemo(() => {
    const sp = Number(spot);
    const sPut = Number(shortPut);
    const lPut = Number(longPut);
    const sCall = Number(shortCall);
    const lCall = Number(longCall);
    const pPs = Number(putPremiumShort);
    const pPl = Number(putPremiumLong);
    const pCs = Number(callPremiumShort);
    const pCl = Number(callPremiumLong);
    const qty = Number(contracts);

    if ([sp, sPut, lPut, sCall, lCall, pPs, pPl, pCs, pCl, qty].some((v) => !Number.isFinite(v))) return null;
    if (qty <= 0 || sp <= 0) return null;
    // Iron condor structure validation: longPut < shortPut < spot < shortCall < longCall
    if (!(lPut < sPut && sPut < sp && sp < sCall && sCall < lCall)) return null;

    // Net premium received (credit)
    const netPremiumPerContract = (pPs - pPl) + (pCs - pCl);
    const netPremium = netPremiumPerContract * qty;

    // Wing widths (must be equal for symmetric IC, but we allow asymmetric)
    const putWingWidth = sPut - lPut;
    const callWingWidth = lCall - sCall;
    const maxWingWidth = Math.max(putWingWidth, callWingWidth);

    // Max profit = net premium (occurs when spot stays between short strikes at expiry)
    const maxProfit = netPremium;

    // Max loss = wing width − net premium per contract (occurs at long strikes)
    const maxLossPerContractPut = putWingWidth - netPremiumPerContract;
    const maxLossPerContractCall = callWingWidth - netPremiumPerContract;
    const maxLossPerContract = Math.max(maxLossPerContractPut, maxLossPerContractCall);
    const maxLoss = Math.max(0, maxLossPerContract * qty);

    // Breakevens
    const breakevenLow = sPut - netPremiumPerContract;
    const breakevenHigh = sCall + netPremiumPerContract;

    // Profit zone width
    const profitZoneWidth = breakevenHigh - breakevenLow;
    const profitZoneWidthPct = sp > 0 ? (profitZoneWidth / sp) * 100 : 0;

    // Risk:Reward ratio (max loss : max profit)
    const riskReward = maxProfit > 0 ? maxLoss / maxProfit : Infinity;

    // Capital required (max loss is the margin requirement for credit IC)
    const capitalRequired = maxLoss;
    const returnOnCapital = capitalRequired > 0 ? (maxProfit / capitalRequired) * 100 : 0;

    // Distance from spot to breakevens (% room)
    const downsideRoomPct = ((sp - breakevenLow) / sp) * 100;
    const upsideRoomPct = ((breakevenHigh - sp) / sp) * 100;

    // Payoff at various spot prices
    const offsets = [-30, -20, -10, -5, 0, 5, 10, 20, 30];
    const payoffPoints = offsets.map((pct) => {
      const futureSpot = sp * (1 + pct / 100);
      // Per contract:
      // Short put PnL: max(0, sPut - futureSpot) capped negatively
      const putShortPnl = -Math.max(0, sPut - futureSpot) + pPs;
      const putLongPnl = Math.max(0, lPut - futureSpot) - pPl;
      const callShortPnl = -Math.max(0, futureSpot - sCall) + pCs;
      const callLongPnl = Math.max(0, futureSpot - lCall) - pCl;
      const totalPnl = (putShortPnl + putLongPnl + callShortPnl + callLongPnl) * qty;
      return { pct, futureSpot, totalPnl };
    });

    return {
      netPremium, maxProfit, maxLoss, breakevenLow, breakevenHigh, profitZoneWidth,
      profitZoneWidthPct, riskReward, capitalRequired, returnOnCapital,
      putWingWidth, callWingWidth, maxWingWidth, downsideRoomPct, upsideRoomPct, payoffPoints,
    };
  }, [spot, shortPut, longPut, shortCall, longCall, putPremiumShort, putPremiumLong, callPremiumShort, callPremiumLong, contracts]);

  const reset = () => {
    setSpot(btcx(1)); setShortPut(btcx(0.9)); setLongPut(btcx(0.84));
    setShortCall(btcx(1.1)); setLongCall(btcx(1.16));
    setPutPremiumShort(IC_SCENARIOS[0].putPremiumShort); setPutPremiumLong(IC_SCENARIOS[0].putPremiumLong);
    setCallPremiumShort(IC_SCENARIOS[0].callPremiumShort); setCallPremiumLong(IC_SCENARIOS[0].callPremiumLong);
    setContracts('1');
  };

  const formatUSD = (v: number) => {
    if (!Number.isFinite(v)) return '—';
    return new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
      style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
    }).format(v);
  };

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        <div className="calc-input-panel">
          <div className="input-group">
            <label>{getUiString(lang, 'Quick Scenarios')}</label>
            <div className="pills-row">
              {IC_SCENARIOS.map((s) => (
                <button key={s.label}
                  className={`pill-btn ${isScenarioActive(s) ? 'active' : ''}`} aria-pressed={isScenarioActive(s)}
                  onClick={() => applyScenario(s)}>
                  {getUiString(lang, s.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="ic-spot">{getUiString(lang, 'Current Spot Price')} (USD)</label>
            <input type="number" inputMode="decimal" id="ic-spot" value={spot}
              onChange={(e) => setSpot(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Put Spread (lower wing)')}</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', alignItems: 'end' }}>
              <div>
                <label htmlFor="ic-spk" style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Short Put Strike')}</label>
                <input type="number" inputMode="decimal" id="ic-spk" value={shortPut}
                  onChange={(e) => setShortPut(e.target.value)} min="0" step="any"
                  onFocus={(e) => e.target.select()} />
              </div>
              <div>
                <label htmlFor="ic-lpk" style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Long Put Strike (lower)')}</label>
                <input type="number" inputMode="decimal" id="ic-lpk" value={longPut}
                  onChange={(e) => setLongPut(e.target.value)} min="0" step="any"
                  onFocus={(e) => e.target.select()} />
              </div>
              <div>
                <label htmlFor="ic-sps" style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Short Put Premium')}</label>
                <input type="number" inputMode="decimal" id="ic-sps" value={putPremiumShort}
                  onChange={(e) => setPutPremiumShort(e.target.value)} min="0" step="any"
                  onFocus={(e) => e.target.select()} />
              </div>
              <div>
                <label htmlFor="ic-lps" style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Long Put Premium')}</label>
                <input type="number" inputMode="decimal" id="ic-lps" value={putPremiumLong}
                  onChange={(e) => setPutPremiumLong(e.target.value)} min="0" step="any"
                  onFocus={(e) => e.target.select()} />
              </div>
            </div>
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Call Spread (upper wing)')}</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', alignItems: 'end' }}>
              <div>
                <label htmlFor="ic-sck" style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Short Call Strike')}</label>
                <input type="number" inputMode="decimal" id="ic-sck" value={shortCall}
                  onChange={(e) => setShortCall(e.target.value)} min="0" step="any"
                  onFocus={(e) => e.target.select()} />
              </div>
              <div>
                <label htmlFor="ic-lck" style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Long Call Strike (higher)')}</label>
                <input type="number" inputMode="decimal" id="ic-lck" value={longCall}
                  onChange={(e) => setLongCall(e.target.value)} min="0" step="any"
                  onFocus={(e) => e.target.select()} />
              </div>
              <div>
                <label htmlFor="ic-scs" style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Short Call Premium')}</label>
                <input type="number" inputMode="decimal" id="ic-scs" value={callPremiumShort}
                  onChange={(e) => setCallPremiumShort(e.target.value)} min="0" step="any"
                  onFocus={(e) => e.target.select()} />
              </div>
              <div>
                <label htmlFor="ic-lcs" style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Long Call Premium')}</label>
                <input type="number" inputMode="decimal" id="ic-lcs" value={callPremiumLong}
                  onChange={(e) => setCallPremiumLong(e.target.value)} min="0" step="any"
                  onFocus={(e) => e.target.select()} />
              </div>
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="ic-contracts">{getUiString(lang, 'Number of Contracts')}</label>
            <input type="number" inputMode="decimal" id="ic-contracts" value={contracts}
              onChange={(e) => setContracts(e.target.value)} min="0.01" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">
            {getUiString(lang, 'Iron Condor: 4 legs (sell put + buy further OTM put + sell call + buy further OTM call). Profits when price stays between short strikes.')}
          </span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className={`result-hero ${result.maxProfit > 0 ? 'profit' : 'loss'}`}>
                <span className="result-hero-label">{getUiString(lang, 'Net Premium (Max Profit)')}</span>
                <span className="result-hero-value"><BarChart3 size={28} />{formatUSD(result.maxProfit)}</span>
                <span className="result-hero-roi">
                  {getUiString(lang, 'Profit zone')}: {formatUSD(result.breakevenLow)} – {formatUSD(result.breakevenHigh)}
                </span>
              </div>

              <div className="result-breakdown">
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Max Profit')}</span>
                  <span className="result-value profit">{formatUSD(result.maxProfit)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Max Loss')}</span>
                  <span className="result-value fee">−{formatUSD(result.maxLoss)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Risk:Reward')}</span>
                  <span className="result-value">{Number.isFinite(result.riskReward) ? `${fmtFixed(result.riskReward, 2, lang)}:1` : '—'}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Return on Capital')}</span>
                  <span className="result-value profit">{result.returnOnCapital.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Breakeven (low)')}</span>
                  <span className="result-value">{formatUSD(result.breakevenLow)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Breakeven (high)')}</span>
                  <span className="result-value">{formatUSD(result.breakevenHigh)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Profit Zone Width')}</span>
                  <span className="result-value">{formatUSD(result.profitZoneWidth)} ({result.profitZoneWidthPct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)</span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Downside room from spot')}</span>
                  <span className="result-value">−{result.downsideRoomPct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Upside room from spot')}</span>
                  <span className="result-value">+{result.upsideRoomPct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span>
                </div>
              </div>

              <h2 style={{ fontSize: '0.85rem', fontWeight: 600, marginTop: '12px', marginBottom: '6px' }}>
                {getUiString(lang, 'Payoff at expiry')}
              </h2>
              <table style={{ width: '100%', fontSize: '0.8rem', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <th style={{ textAlign: 'left', padding: '4px' }}>{getUiString(lang, 'Spot move')}</th>
                    <th style={{ textAlign: 'right', padding: '4px' }}>{getUiString(lang, 'Spot price')}</th>
                    <th style={{ textAlign: 'right', padding: '4px' }}>{getUiString(lang, 'P&L')}</th>
                  </tr>
                </thead>
                <tbody>
                  {result.payoffPoints.map((pt) => (
                    <tr key={pt.pct} style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '4px' }}>{pt.pct >= 0 ? '+' : ''}{fmtPctValue(pt.pct, lang)}%</td>
                      <td style={{ textAlign: 'right', padding: '4px' }}>{formatUSD(pt.futureSpot)}</td>
                      <td style={{ textAlign: 'right', padding: '4px', color: pt.totalPnl >= 0 ? 'var(--color-accent-green)' : 'var(--color-accent-red)' }}>
                        {pt.totalPnl >= 0 ? '+' : ''}{formatUSD(pt.totalPnl)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="calc-disclaimer"><Info size={14} />
                {getUiString(lang, 'The full profit needs the price to stay between the two short strikes until expiry. Options on Deribit, Binance and OKX can be exercised only at expiry, so nobody can claim them from you earlier.')}
              </p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><TrendingUp size={40} /></div>
              <h2>{getUiString(lang, 'Enter valid Iron Condor inputs')}</h2>
              <p>{getUiString(lang, 'Strikes must satisfy: Long Put < Short Put < Spot < Short Call < Long Call.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(IronCondorCalculator);
