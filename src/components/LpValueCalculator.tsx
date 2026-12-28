import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import { Droplets, Info, RotateCcw, Layers } from 'lucide-react';
import { MARKET_SNAPSHOT, btcx, ethx, solx } from '../data/market-snapshot';
import { withErrorBoundary } from './ErrorBoundary';
import { loc } from '../i18n/format';

const { btc, eth, sol } = MARKET_SNAPSHOT;
const LP_PRESETS = [
  { label: 'ETH/USDC V2', tokenAQty: '5', tokenAPrice: ethx(1), tokenBQty: String(5 * eth), tokenBPrice: '1', initialAPrice: ethx(0.85), initialBPrice: '1', feesEarned: '300', daysHeld: '90' },
  { label: 'WBTC/ETH V2', tokenAQty: '0.3', tokenAPrice: btcx(1), tokenBPrice: ethx(1), tokenBQty: String(Number((0.3 * btc / eth).toFixed(3))), initialAPrice: btcx(0.95), initialBPrice: ethx(1), feesEarned: '380', daysHeld: '60' },
  { label: 'Stable Pair', tokenAQty: '5000', tokenAPrice: '1', tokenBQty: '5000', tokenBPrice: '1', initialAPrice: '1', initialBPrice: '1', feesEarned: '120', daysHeld: '180' },
  { label: 'SOL/USDC', tokenAQty: '50', tokenAPrice: solx(1), tokenBQty: String(50 * sol), tokenBPrice: '1', initialAPrice: solx(0.85), initialBPrice: '1', feesEarned: '150', daysHeld: '120' },
] as const;

function LpValueCalculator({ lang = 'en' }: { lang?: string }) {
  const [tokenAQty, setTokenAQty] = useState('5');
  const [tokenAPrice, setTokenAPrice] = useState<string>(LP_PRESETS[0].tokenAPrice);
  const [tokenBQty, setTokenBQty] = useState<string>(LP_PRESETS[0].tokenBQty);
  const [tokenBPrice, setTokenBPrice] = useState('1');
  const [initialAPrice, setInitialAPrice] = useState<string>(LP_PRESETS[0].initialAPrice);
  const [initialBPrice, setInitialBPrice] = useState('1');
  const [feesEarned, setFeesEarned] = useState<string>(LP_PRESETS[0].feesEarned);
  const [daysHeld, setDaysHeld] = useState('90');
  const [feesIncluded, setFeesIncluded] = useState(true);

  const applyPreset = (p: typeof LP_PRESETS[number]) => {
    setTokenAQty(p.tokenAQty); setTokenAPrice(p.tokenAPrice);
    setTokenBQty(p.tokenBQty); setTokenBPrice(p.tokenBPrice);
    setInitialAPrice(p.initialAPrice); setInitialBPrice(p.initialBPrice);
    setFeesEarned(p.feesEarned); setDaysHeld(p.daysHeld);
  };
  const isPresetActive = (p: typeof LP_PRESETS[number]) =>
    tokenAQty === p.tokenAQty && tokenAPrice === p.tokenAPrice &&
    tokenBQty === p.tokenBQty && tokenBPrice === p.tokenBPrice;

  const result = useMemo(() => {
    const aQ = Number(tokenAQty);
    const aP = Number(tokenAPrice);
    const bQ = Number(tokenBQty);
    const bP = Number(tokenBPrice);
    const aPi = Number(initialAPrice);
    const bPi = Number(initialBPrice);
    const fees = Number(feesEarned);
    const days = Number(daysHeld);

    if (![aQ, aP, bQ, bP, aPi, bPi, fees, days].every(Number.isFinite)) return null;
    if (aQ < 0 || aP <= 0 || bQ < 0 || bP <= 0 || aPi <= 0 || bPi <= 0 || days <= 0) return null;

    // Uniswap V2 adds fees to the pool, so the token amounts a holder sees already contain them. Take them out first:
    // the price-only part of the position is what impermanent loss is measured on.
    const amountsValue = aQ * aP + bQ * bP;
    const currentLpValue = feesIncluded ? amountsValue - fees : amountsValue;
    if (currentLpValue < 0) return null;
    const share = amountsValue > 0 ? currentLpValue / amountsValue : 1;
    // Constant product: k = a x b does not change with the price, which gives the amounts deposited at the initial prices.
    const k = aQ * share * (bQ * share);
    const aQ0 = Math.sqrt(k * (bPi / aPi));
    const bQ0 = Math.sqrt(k * (aPi / bPi));
    const initialDeposit = aQ0 * aPi + bQ0 * bPi;
    const hodlValueProper = aQ0 * aP + bQ0 * bP;

    const ilUsd = currentLpValue - hodlValueProper;
    const ilPct = hodlValueProper > 0 ? (ilUsd / hodlValueProper) * 100 : 0;

    const totalReturn = currentLpValue + fees - initialDeposit;
    const totalReturnPct = initialDeposit > 0 ? (totalReturn / initialDeposit) * 100 : 0;
    const hodlReturn = hodlValueProper - initialDeposit;
    const hodlReturnPct = initialDeposit > 0 ? (hodlReturn / initialDeposit) * 100 : 0;
    const lpVsHodl = totalReturn - hodlReturn;
    const lpVsHodlPct = hodlValueProper > 0 ? (lpVsHodl / initialDeposit) * 100 : 0;

    const annualizedReturn = days > 0 ? totalReturnPct * (365 / days) : 0;
    const feesApr = days > 0 && initialDeposit > 0 ? (fees / initialDeposit) * (365 / days) * 100 : 0;

    let zone: 'profit' | 'neutral' | 'loss' = 'neutral';
    let rating = '';
    if (lpVsHodl > 0) { zone = 'profit'; rating = 'Beating HODL'; }
    else if (totalReturn > 0) { zone = 'neutral'; rating = 'Positive but trailing HODL'; }
    else { zone = 'loss'; rating = 'Net loss'; }

    return {
      currentLpValue, initialDeposit, hodlValueProper, ilUsd, ilPct,
      totalReturn, totalReturnPct, hodlReturn, hodlReturnPct,
      lpVsHodl, lpVsHodlPct, annualizedReturn, feesApr,
      aQ0, bQ0, zone, rating,
    };
  }, [tokenAQty, tokenAPrice, tokenBQty, tokenBPrice, initialAPrice, initialBPrice, feesEarned, daysHeld, feesIncluded]);

  const reset = () => { applyPreset(LP_PRESETS[0]); setFeesIncluded(true); };

  const formatUSD = (v: number) => {
    if (!Number.isFinite(v)) return '—';
    return new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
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
              {LP_PRESETS.map((p) => (
                <button key={p.label}
                  className={`pill-btn ${isPresetActive(p) ? 'active' : ''}`} aria-pressed={isPresetActive(p)}
                  onClick={() => applyPreset(p)}>
                  {getUiString(lang, p.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="lp-aqty">{getUiString(lang, 'Token A Quantity (current)')}</label>
            <input type="number" inputMode="decimal" id="lp-aqty" value={tokenAQty}
              onChange={(e) => setTokenAQty(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="lp-aprice">{getUiString(lang, 'Token A Price (current)')} (USD)</label>
            <input type="number" inputMode="decimal" id="lp-aprice" value={tokenAPrice}
              onChange={(e) => setTokenAPrice(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="lp-bqty">{getUiString(lang, 'Token B Quantity (current)')}</label>
            <input type="number" inputMode="decimal" id="lp-bqty" value={tokenBQty}
              onChange={(e) => setTokenBQty(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="lp-bprice">{getUiString(lang, 'Token B Price (current)')} (USD)</label>
            <input type="number" inputMode="decimal" id="lp-bprice" value={tokenBPrice}
              onChange={(e) => setTokenBPrice(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="lp-aiprice">{getUiString(lang, 'Token A Initial Price')} (USD)</label>
            <input type="number" inputMode="decimal" id="lp-aiprice" value={initialAPrice}
              onChange={(e) => setInitialAPrice(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="lp-biprice">{getUiString(lang, 'Token B Initial Price')} (USD)</label>
            <input type="number" inputMode="decimal" id="lp-biprice" value={initialBPrice}
              onChange={(e) => setInitialBPrice(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="lp-fees">{getUiString(lang, 'Fees Earned to Date')} (USD)</label>
            <input type="number" inputMode="decimal" id="lp-fees" value={feesEarned}
              onChange={(e) => setFeesEarned(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="lp-days">{getUiString(lang, 'Days Held')}</label>
            <input type="number" inputMode="decimal" id="lp-days" value={daysHeld}
              onChange={(e) => setDaysHeld(e.target.value)} min="1" step="1"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="lp-fees-included" style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', cursor: 'pointer' }}>
              <input type="checkbox" id="lp-fees-included" checked={feesIncluded}
                onChange={(e) => setFeesIncluded(e.target.checked)} style={{ width: 'auto', marginTop: '3px' }} />
              <span>{getUiString(lang, 'The token amounts above already include these fees (Uniswap V2 works this way)')}</span>
            </label>
          </div>

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">
            {getUiString(lang, 'V2 LPs follow x×y=k. Quantities shift as prices move. We back-calculate initial deposit from current state and price ratio.')}
          </span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className={`result-hero ${result.zone}`}>
                <span className="result-hero-label">{getUiString(lang, 'Net P&L vs HODL')}</span>
                <span className="result-hero-value"><Layers size={28} />
                  {result.lpVsHodl >= 0 ? '+' : ''}{formatUSD(result.lpVsHodl)}
                </span>
                <span className={`result-hero-roi ${result.zone}`}>
                  {result.lpVsHodlPct >= 0 ? '+' : ''}{result.lpVsHodlPct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% · {getUiString(lang, result.rating)}
                </span>
              </div>

              <div className="result-breakdown">
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Current LP value')}</span>
                  <span className="result-value">{formatUSD(result.currentLpValue)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Initial deposit (estimated)')}</span>
                  <span className="result-value">{formatUSD(result.initialDeposit)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'HODL value (no LP)')}</span>
                  <span className="result-value">{formatUSD(result.hodlValueProper)}</span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Impermanent loss')}</span>
                  <span className={`result-value ${result.ilUsd >= 0 ? 'profit' : 'loss'}`}>
                    {result.ilUsd >= 0 ? '+' : ''}{formatUSD(result.ilUsd)} ({result.ilPct >= 0 ? '+' : ''}{result.ilPct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)
                  </span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Fees earned')}</span>
                  <span className="result-value profit">+{formatUSD(Number(feesEarned))}</span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Total LP return')}</span>
                  <span className={`result-value ${result.totalReturn >= 0 ? 'profit' : 'loss'}`}>
                    {result.totalReturn >= 0 ? '+' : ''}{formatUSD(result.totalReturn)} ({result.totalReturnPct >= 0 ? '+' : ''}{result.totalReturnPct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)
                  </span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'HODL return')}</span>
                  <span className={`result-value ${result.hodlReturn >= 0 ? 'profit' : 'loss'}`}>
                    {result.hodlReturn >= 0 ? '+' : ''}{formatUSD(result.hodlReturn)} ({result.hodlReturnPct >= 0 ? '+' : ''}{result.hodlReturnPct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)
                  </span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Annualized total return')}</span>
                  <span className={`result-value ${result.annualizedReturn >= 0 ? 'profit' : 'loss'}`}>
                    {result.annualizedReturn >= 0 ? '+' : ''}{result.annualizedReturn.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%
                  </span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Fees-only APR')}</span>
                  <span className="result-value profit">+{result.feesApr.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span>
                </div>
              </div>

              <p className="calc-disclaimer"><Info size={14} />
                {getUiString(lang, 'V3 concentrated liquidity has different IL math (see our Concentrated Liquidity calculator). This calc uses V2 constant-product. Initial deposit is estimated from current state.')}
              </p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><Droplets size={40} /></div>
              <h2>{getUiString(lang, 'Enter valid inputs')}</h2>
              <p>{getUiString(lang, 'All quantities and prices must be positive numbers.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(LpValueCalculator);
