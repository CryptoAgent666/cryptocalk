import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import { ArrowRightLeft, Info, RotateCcw, TrendingUp } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtPctValue, fmtFixed, fmtSpan } from '../i18n/format';
import { uniswapProtocolShare } from '../utils/uniswap-fee';

const DEPOSIT_PRESETS = [1000, 5000, 10000, 25000];
const POOL_TVL_PRESETS = [500000, 1000000, 5000000, 10000000];
const DAILY_VOLUME_PRESETS = [250000, 1000000, 2000000, 5000000];
const PRICE_MOVE_PRESETS = [-30, -10, 0, 10, 20, 50];
const FARMING_DAY_PRESETS = [7, 30, 90, 180];
const UNISWAP_SCENARIOS = [
  { label: 'Stable Pair', deposit: '5000', poolTvl: '10000000', dailyVolume: '1000000', feeTier: '0.05', priceMovePct: '5', days: '30' },
  { label: 'Blue-Chip LP', deposit: '10000', poolTvl: '5000000', dailyVolume: '2000000', feeTier: '0.3', priceMovePct: '20', days: '30' },
  { label: 'High-Vol LP', deposit: '25000', poolTvl: '2000000', dailyVolume: '1000000', feeTier: '1', priceMovePct: '50', days: '90' },
] as const;

function UniswapCalculator({ lang = 'en' }: { lang?: string }) {
  function formatUSD(value: number): string {
    return new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }

  const [deposit, setDeposit] = useState('10000');
  const [poolTvl, setPoolTvl] = useState('5000000');
  const [dailyVolume, setDailyVolume] = useState('2000000');
  const [feeTier, setFeeTier] = useState('0.3');
  const [priceMovePct, setPriceMovePct] = useState('20');
  const [days, setDays] = useState('30');
  const [takeProtocolFee, setTakeProtocolFee] = useState(true);
  const applyScenario = (scenario: (typeof UNISWAP_SCENARIOS)[number]) => {
    setDeposit(scenario.deposit);
    setPoolTvl(scenario.poolTvl);
    setDailyVolume(scenario.dailyVolume);
    setFeeTier(scenario.feeTier);
    setPriceMovePct(scenario.priceMovePct);
    setDays(scenario.days);
  };
  const isScenarioActive = (scenario: (typeof UNISWAP_SCENARIOS)[number]) => (
    deposit === scenario.deposit
    && poolTvl === scenario.poolTvl
    && dailyVolume === scenario.dailyVolume
    && feeTier === scenario.feeTier
    && priceMovePct === scenario.priceMovePct
    && days === scenario.days
  );

  const result = useMemo(() => {
    const dep = Number(deposit);
    const tvl = Number(poolTvl);
    const vol = Number(dailyVolume);
    const fee = Number(feeTier);
    const move = Number(priceMovePct);
    const period = Number(days);

    if ([dep, tvl, vol, fee, period].some((v) => !Number.isFinite(v)) || dep <= 0 || tvl <= 0 || period <= 0) {
      return null;
    }

    const share = dep / tvl;
    const protocol = takeProtocolFee ? uniswapProtocolShare(fee) : null;
    const dailyGross = vol * (fee / 100) * share;
    const dailyFeeIncome = dailyGross * (1 - (protocol?.share ?? 0));
    const grossFees = dailyGross * period;
    const protocolFee = grossFees * (protocol?.share ?? 0);

    const ratio = Math.max(0.01, 1 + move / 100);
    const ilFraction = 2 * Math.sqrt(ratio) / (1 + ratio) - 1;
    const ilLoss = Math.abs(ilFraction) * dep;

    const netPnL = grossFees - protocolFee - ilLoss;
    const finalValue = dep + netPnL;
    const breakEvenDays = dailyFeeIncome > 0 ? ilLoss / dailyFeeIncome : null;

    return {
      share,
      dailyFeeIncome,
      grossFees,
      protocolFee,
      protocolLabel: protocol?.label,
      ilLoss,
      netPnL,
      finalValue,
      breakEvenDays,
    };
  }, [deposit, poolTvl, dailyVolume, feeTier, priceMovePct, days, takeProtocolFee]);

  const reset = () => {
    setDeposit('10000');
    setPoolTvl('5000000');
    setDailyVolume('2000000');
    setFeeTier('0.3');
    setPriceMovePct('20');
    setDays('30');
    setTakeProtocolFee(true);
  };

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        <div className="calc-input-panel">
          <div className="input-group">
            <label>{getUiString(lang, 'Quick Scenarios')}</label>
            <div className="pills-row">
              {UNISWAP_SCENARIOS.map((scenario) => (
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
            <label htmlFor="uni-deposit">{getUiString(lang, 'Deposit Amount (USD)')}</label>
            <div className="pills-row">
              {DEPOSIT_PRESETS.map((preset) => (
                <button
                  key={preset}
                  className={`pill-btn ${deposit === String(preset) ? 'active' : ''}`} aria-pressed={deposit === String(preset)}
                  onClick={() => setDeposit(String(preset))}
                >
                  ${preset >= 1000 ? `${preset / 1000}k` : preset}
                </button>
              ))}
            </div>
            <div className="input-with-prefix">
              <input type="number" inputMode="decimal" value={deposit} onChange={(e) => setDeposit(e.target.value)} min="1" step="any" id="uni-deposit" onFocus={(e) => e.target.select()} />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="uni-tvl">{getUiString(lang, 'Pool TVL (USD)')}</label>
            <div className="pills-row">
              {POOL_TVL_PRESETS.map((preset) => (
                <button
                  key={preset}
                  className={`pill-btn ${poolTvl === String(preset) ? 'active' : ''}`} aria-pressed={poolTvl === String(preset)}
                  onClick={() => setPoolTvl(String(preset))}
                >
                  ${preset >= 1000000 ? `${preset / 1000000}m` : `${preset / 1000}k`}
                </button>
              ))}
            </div>
            <div className="input-with-prefix">
              <input type="number" inputMode="decimal" value={poolTvl} onChange={(e) => setPoolTvl(e.target.value)} min="1" step="any" id="uni-tvl" onFocus={(e) => e.target.select()} />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="uni-volume">{getUiString(lang, 'Pool Daily Volume (USD)')}</label>
            <div className="pills-row">
              {DAILY_VOLUME_PRESETS.map((preset) => (
                <button
                  key={preset}
                  className={`pill-btn ${dailyVolume === String(preset) ? 'active' : ''}`} aria-pressed={dailyVolume === String(preset)}
                  onClick={() => setDailyVolume(String(preset))}
                >
                  ${preset >= 1000000 ? `${preset / 1000000}m` : `${preset / 1000}k`}
                </button>
              ))}
            </div>
            <div className="input-with-prefix">
              <input type="number" inputMode="decimal" value={dailyVolume} onChange={(e) => setDailyVolume(e.target.value)} min="1" step="any" id="uni-volume" onFocus={(e) => e.target.select()} />
            </div>
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Fee Tier')}</label>
            <div className="pills-row">
              {['0.01', '0.05', '0.3', '1'].map((tier) => (
                <button key={tier} className={`pill-btn ${feeTier === tier ? 'active' : ''}`} aria-pressed={feeTier === tier} onClick={() => setFeeTier(tier)}>
                  {fmtPctValue(tier, lang)}%
                </button>
              ))}
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', minHeight: '44px', cursor: 'pointer' }}>
              <input type="checkbox" id="uni-protocol-fee" checked={takeProtocolFee} onChange={(e) => setTakeProtocolFee(e.target.checked)}
                style={{ width: '18px', height: '18px', flexShrink: 0 }} />
              {getUiString(lang, "Subtract Uniswap's protocol fee")}
            </label>
            <span className="input-hint">
              {getUiString(lang, 'Uniswap keeps 1/4 of the fee in 0.01% and 0.05% pools and 1/6 in 0.3% and 1% pools (checked on 28 December 2026). Turn this off for a DEX without such a fee.')}
            </span>
          </div>

          <div className="input-group">
            <label htmlFor="uni-price-move">{getUiString(lang, 'Price Move')} (%)</label>
            <div className="pills-row">
              {PRICE_MOVE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  className={`pill-btn ${priceMovePct === String(preset) ? 'active' : ''} ${preset < 0 ? 'pill-danger' : ''}`} aria-pressed={priceMovePct === String(preset)}
                  onClick={() => setPriceMovePct(String(preset))}
                >
                  {preset > 0 ? '+' : ''}
                  {fmtPctValue(preset, lang)}%
                </button>
              ))}
            </div>
            <div className="input-with-prefix">
              <input type="number" inputMode="decimal" value={priceMovePct} onChange={(e) => setPriceMovePct(e.target.value)} step="any" id="uni-price-move" onFocus={(e) => e.target.select()} />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="uni-days">{getUiString(lang, 'Farming Period (days)')}</label>
            <div className="pills-row">
              {FARMING_DAY_PRESETS.map((preset) => (
                <button
                  key={preset}
                  className={`pill-btn ${days === String(preset) ? 'active' : ''}`} aria-pressed={days === String(preset)}
                  onClick={() => setDays(String(preset))}
                >
                  {fmtSpan(preset, 'd', lang)}
                </button>
              ))}
            </div>
            <input type="number" inputMode="decimal" value={days} onChange={(e) => setDays(e.target.value)} min="1" step="1" id="uni-days" onFocus={(e) => e.target.select()} />
          </div>

          <button className="reset-btn" onClick={reset}>
            <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
          </button>
          <span className="input-hint">
            {getUiString(lang, 'Auto-calculates as you type. Start with pool TVL and volume presets to quickly estimate realistic LP outcomes.')}
          </span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className={`result-hero ${result.netPnL >= 0 ? 'profit' : 'loss'}`}>
                <span className="result-hero-label">{getUiString(lang, 'Estimated LP Outcome')}</span>
                <span className="result-hero-value">
                  <TrendingUp size={28} />
                  {formatUSD(result.finalValue)}
                </span>
                <span className={`result-hero-roi ${result.netPnL >= 0 ? 'profit' : 'loss'}`}>
                  {getUiString(lang, 'Net')} {result.netPnL >= 0 ? '+' : ''}{formatUSD(result.netPnL)}
                </span>
              </div>

              <div className="result-breakdown">
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'LP share of pool')}</span>
                  <span className="result-value">{(result.share * 100).toLocaleString(loc(lang), { minimumFractionDigits: 4, maximumFractionDigits: 4 })}%</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Daily fee income')}</span>
                  <span className="result-value profit">{formatUSD(result.dailyFeeIncome)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Gross fees (period)')}</span>
                  <span className="result-value profit">{formatUSD(result.grossFees)}</span>
                </div>
                {result.protocolLabel && (
                  <div className="result-row">
                    <span className="result-label">{getUiString(lang, 'Uniswap protocol fee')} ({result.protocolLabel})</span>
                    <span className="result-value fee">-{formatUSD(result.protocolFee)}</span>
                  </div>
                )}
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Estimated impermanent loss')}</span>
                  <span className="result-value fee">-{formatUSD(result.ilLoss)}</span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label"><strong>{getUiString(lang, 'Break-even time')}</strong></span>
                  <span className="result-value">
                    {result.breakEvenDays ? `${fmtFixed(result.breakEvenDays, 1, lang)} ${getUiString(lang, 'days')}` : getUiString(lang, 'N/A')}
                  </span>
                </div>
              </div>

              <p className="calc-disclaimer">
                <Info size={14} />
                {getUiString(lang, 'Your share is deposit ÷ pool TVL, as in Uniswap V2. In a V3 pool most providers use narrow ranges, so a full-range position earns several times less: use the Concentrated liquidity tab there. Gas is not included.')}
              </p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><ArrowRightLeft size={40} /></div>
              <h2>{getUiString(lang, 'Enter valid values')}</h2>
              <p>{getUiString(lang, 'Add deposit, TVL, and volume assumptions to estimate Uniswap LP performance.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(UniswapCalculator);
