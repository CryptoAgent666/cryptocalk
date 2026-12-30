import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import { TrendingUp, Info, RotateCcw, Layers } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtPctValue, fmtFixed, fmtSpan } from '../i18n/format';
import { ethx } from '../data/market-snapshot';
import { impermanentLoss, rangeEfficiency, rangeForecast } from '../utils/concentrated-liquidity';
import { activeShare, uniswapProtocolShare } from '../utils/uniswap-fee';

const FEE_TIERS = ['0.01', '0.05', '0.30', '1.00'] as const;

// ETH/USDC 0.05% and USDC/USDT 0.01% on Ethereum, 28 December 2026: pool size, average daily volume over 30 days, and
// how concentrated the other providers are (see activeShare). Volatility: daily closes on Kraken over a year.
const CL_SCENARIOS = [
  { label: 'Tight ±5%', deposit: '10000', currentPrice: ethx(1), priceLower: ethx(0.95), priceUpper: ethx(1.05), feeTier: '0.05', dailyVolume: '50000000', poolTvl: '60000000', others: '5', volatility: '62' },
  { label: 'Medium ±20%', deposit: '10000', currentPrice: ethx(1), priceLower: ethx(0.8), priceUpper: ethx(1.2), feeTier: '0.05', dailyVolume: '50000000', poolTvl: '60000000', others: '5', volatility: '62' },
  { label: 'Wide ±50%', deposit: '10000', currentPrice: ethx(1), priceLower: ethx(0.5), priceUpper: ethx(1.5), feeTier: '0.05', dailyVolume: '50000000', poolTvl: '60000000', others: '5', volatility: '62' },
  { label: 'Stable Pair (USDC/USDT)', deposit: '10000', currentPrice: '1', priceLower: '0.999', priceUpper: '1.001', feeTier: '0.01', dailyVolume: '17000000', poolTvl: '32000000', others: '3300', volatility: '0.5' },
] as const;

function ConcentratedLiquidityCalculator({ lang = 'en' }: { lang?: string }) {
  const [deposit, setDeposit] = useState('10000');
  const [currentPrice, setCurrentPrice] = useState(ethx(1));
  const [priceLower, setPriceLower] = useState(ethx(0.8));
  const [priceUpper, setPriceUpper] = useState(ethx(1.2));
  const [feeTier, setFeeTier] = useState('0.05');
  const [dailyVolume, setDailyVolume] = useState('50000000');
  const [poolTvl, setPoolTvl] = useState('60000000');
  const [others, setOthers] = useState('5');
  const [volatility, setVolatility] = useState('62');
  const [daysHeld, setDaysHeld] = useState('30');
  const [takeProtocolFee, setTakeProtocolFee] = useState(true);

  const applyScenario = (s: (typeof CL_SCENARIOS)[number]) => {
    setDeposit(s.deposit); setCurrentPrice(s.currentPrice);
    setPriceLower(s.priceLower); setPriceUpper(s.priceUpper);
    setFeeTier(s.feeTier); setDailyVolume(s.dailyVolume);
    setPoolTvl(s.poolTvl); setOthers(s.others); setVolatility(s.volatility);
  };
  const isScenarioActive = (s: (typeof CL_SCENARIOS)[number]) =>
    deposit === s.deposit && currentPrice === s.currentPrice &&
    priceLower === s.priceLower && priceUpper === s.priceUpper &&
    feeTier === s.feeTier && dailyVolume === s.dailyVolume && poolTvl === s.poolTvl && others === s.others && volatility === s.volatility;

  const result = useMemo(() => {
    const dep = Number(deposit);
    const p = Number(currentPrice);
    const pa = Number(priceLower);
    const pb = Number(priceUpper);
    const fee = Number(feeTier);
    const vol = Number(dailyVolume);
    const tvl = Number(poolTvl);
    const othersEfficiency = Number(others);
    const yearlyVolatility = Number(volatility);
    const days = Number(daysHeld);

    if (![dep, p, pa, pb, fee, vol, tvl, days, yearlyVolatility].every(Number.isFinite)) return null;
    if (dep <= 0 || p <= 0 || days <= 0 || tvl <= 0 || !(othersEfficiency > 0) || yearlyVolatility < 0) return null;
    if (pa < 0 || !(pa < pb)) return null;

    const range = { p, pa, pb };
    const efficiencyMultiplier = rangeEfficiency(range);

    // In-range fee revenue: the position's share of active liquidity × volume × fee
    const positionShare = activeShare(dep, efficiencyMultiplier, tvl, othersEfficiency);
    const protocolShare = takeProtocolFee ? uniswapProtocolShare(fee).share : 0;
    const dailyFeeIncome = vol * (fee / 100) * positionShare * (1 - protocolShare);

    const { timeInRange, expectedLoss } = rangeForecast(range, yearlyVolatility, days);
    const expectedDailyFees = dailyFeeIncome * timeInRange;
    const totalFees = expectedDailyFees * days;
    const expectedLossUsd = dep * expectedLoss;

    return {
      efficiencyMultiplier, rangeWidthPct: ((pb - pa) / p) * 100,
      dailyFeeIncome, expectedDailyFees, totalFees, timeInRange,
      ilAtLower: impermanentLoss(range, pa) * 100, ilAtUpper: impermanentLoss(range, pb) * 100,
      expectedLossUsd, netPnl: totalFees - expectedLossUsd,
    };
  }, [deposit, currentPrice, priceLower, priceUpper, feeTier, dailyVolume, poolTvl, others, volatility, daysHeld, takeProtocolFee]);

  const reset = () => {
    setDeposit('10000'); setCurrentPrice(ethx(1));
    setPriceLower(ethx(0.8)); setPriceUpper(ethx(1.2));
    setFeeTier('0.05'); setDailyVolume('50000000'); setTakeProtocolFee(true);
    setPoolTvl('60000000'); setOthers('5'); setVolatility('62'); setDaysHeld('30');
  };

  const formatUSD = (v: number) =>
    new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
      style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
    }).format(v);

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        <div className="calc-input-panel">
          <div className="input-group">
            <label>{getUiString(lang, 'Quick Scenarios')}</label>
            <div className="pills-row">
              {CL_SCENARIOS.map((s) => (
                <button key={s.label}
                  className={`pill-btn ${isScenarioActive(s) ? 'active' : ''}`} aria-pressed={isScenarioActive(s)}
                  onClick={() => applyScenario(s)}>
                  {getUiString(lang, s.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="cl-deposit">{getUiString(lang, 'Deposit Amount')} (USD)</label>
            <input type="number" inputMode="decimal" id="cl-deposit" value={deposit}
              onChange={(e) => setDeposit(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="cl-price">{getUiString(lang, 'Current Price (token0)')} (USD)</label>
            <input type="number" inputMode="decimal" id="cl-price" value={currentPrice}
              onChange={(e) => setCurrentPrice(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Price Range')}</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', alignItems: 'end' }}>
              <div>
                <label htmlFor="cl-lower" style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Lower')}</label>
                <input type="number" inputMode="decimal" id="cl-lower" value={priceLower}
                  onChange={(e) => setPriceLower(e.target.value)} min="0" step="any"
                  onFocus={(e) => e.target.select()} />
              </div>
              <div>
                <label htmlFor="cl-upper" style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Upper')}</label>
                <input type="number" inputMode="decimal" id="cl-upper" value={priceUpper}
                  onChange={(e) => setPriceUpper(e.target.value)} min="0" step="any"
                  onFocus={(e) => e.target.select()} />
              </div>
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="cl-fee">{getUiString(lang, 'Fee Tier')} (%)</label>
            <div className="pills-row">
              {FEE_TIERS.map((p) => (
                <button key={p}
                  className={`pill-btn ${feeTier === p ? 'active' : ''}`} aria-pressed={feeTier === p}
                  onClick={() => setFeeTier(p)}>
                  {fmtPctValue(p, lang)}%
                </button>
              ))}
            </div>
            <input type="number" inputMode="decimal" id="cl-fee" value={feeTier}
              onChange={(e) => setFeeTier(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', minHeight: '44px', cursor: 'pointer' }}>
              <input type="checkbox" id="cl-protocol-fee" checked={takeProtocolFee} onChange={(e) => setTakeProtocolFee(e.target.checked)}
                style={{ width: '18px', height: '18px', flexShrink: 0 }} />
              {getUiString(lang, "Subtract Uniswap's protocol fee")}
            </label>
            <span className="input-hint">
              {getUiString(lang, 'Uniswap keeps 1/4 of the fee in 0.01% and 0.05% pools and 1/6 in 0.3% and 1% pools (checked on 28 December 2026). Turn this off for a DEX without such a fee.')}
            </span>
          </div>

          <div className="input-group">
            <label htmlFor="cl-volume">{getUiString(lang, 'Pool Daily Volume')} (USD)</label>
            <input type="number" inputMode="decimal" id="cl-volume" value={dailyVolume}
              onChange={(e) => setDailyVolume(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="cl-tvl">{getUiString(lang, 'Pool TVL')} (USD)</label>
            <input type="number" inputMode="decimal" id="cl-tvl" value={poolTvl}
              onChange={(e) => setPoolTvl(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="cl-others">{getUiString(lang, 'Concentration of the other providers')} (×)</label>
            <input type="number" inputMode="decimal" id="cl-others" value={others}
              onChange={(e) => setOthers(e.target.value)} min="1" step="any"
              onFocus={(e) => e.target.select()} />
            <span className="input-hint">
              {getUiString(lang, 'You share the fees with providers who use narrow ranges too. 1 means the whole price range. On 28 December 2026 we measured 2 to 19 in large ETH and BTC pools (about 5 in the middle) and about 3,300 in USDC/USDT.')}
            </span>
          </div>

          <div className="input-group">
            <label htmlFor="cl-volatility">{getUiString(lang, 'Price volatility, % a year')}</label>
            <input type="number" inputMode="decimal" id="cl-volatility" value={volatility}
              onChange={(e) => setVolatility(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
            <span className="input-hint">
              {getUiString(lang, 'Decides how long the price stays in your range. Over the last year, from daily prices on Kraken: ETH 62%, BTC 50%, USDC/USDT 0.5% (28 December 2026).')}
            </span>
          </div>

          <div className="input-group">
            <label htmlFor="cl-days">{getUiString(lang, 'Holding Period')} ({getUiString(lang, 'days')})</label>
            <div className="pills-row">
              {['7', '30', '90', '180', '365'].map((p) => (
                <button key={p}
                  className={`pill-btn ${daysHeld === p ? 'active' : ''}`} aria-pressed={daysHeld === p}
                  onClick={() => setDaysHeld(p)}>
                  {fmtSpan(p, 'd', lang)}
                </button>
              ))}
            </div>
            <input type="number" inputMode="decimal" id="cl-days" value={daysHeld}
              onChange={(e) => setDaysHeld(e.target.value)} min="0.1" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">
            {getUiString(lang, 'Concentrated liquidity (Uniswap V3): tighter range = higher fees but higher IL and out-of-range risk.')}
          </span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className="result-hero neutral">
                <span className="result-hero-label">{getUiString(lang, 'Capital Efficiency')}</span>
                <span className="result-hero-value"><Layers size={28} />{fmtFixed(result.efficiencyMultiplier, 1, lang)}×</span>
                <span className="result-hero-roi neutral">
                  {getUiString(lang, 'vs full range V2')}
                </span>
              </div>

              <div className="result-breakdown">
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Range width')}</span>
                  <span className="result-value">±{(result.rangeWidthPct / 2).toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Share of time in range')}</span>
                  <span className="result-value">{(result.timeInRange * 100).toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Daily fee income (in range)')}</span>
                  <span className="result-value profit">{formatUSD(result.dailyFeeIncome)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Average per day, including time out of range')}</span>
                  <span className="result-value">{formatUSD(result.expectedDailyFees)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Total fees over period')}</span>
                  <span className="result-value profit">{formatUSD(result.totalFees)}</span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'IL at lower bound')}</span>
                  <span className="result-value fee">{result.ilAtLower.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'IL at upper bound')}</span>
                  <span className="result-value fee">{result.ilAtUpper.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Average impermanent loss on the last day')}</span>
                  <span className="result-value fee">-{formatUSD(result.expectedLossUsd)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Net P&L estimate')}</span>
                  <span className={`result-value ${result.netPnl >= 0 ? 'profit' : 'loss'}`}>
                    {result.netPnl >= 0 ? '+' : ''}{formatUSD(result.netPnl)}
                  </span>
                </div>
              </div>

              <p className="calc-disclaimer"><Info size={14} />
                {getUiString(lang, 'The forecast assumes that the price wanders without a trend and that volume stays the same. Outside your range you earn no fees, and the gap to simply holding the tokens keeps growing. Gas and moving the range are not included.')}
              </p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><TrendingUp size={40} /></div>
              <h2>{getUiString(lang, 'Enter valid range')}</h2>
              <p>{getUiString(lang, 'Lower must be less than upper, both must be positive.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(ConcentratedLiquidityCalculator);
