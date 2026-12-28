import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import { Vote, Info, RotateCcw, Percent } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtFixed, fmtUsdFixed } from '../i18n/format';

const PM_PRESETS = [
  { label: 'Trump 2024 Final', priceYes: '0.65', betSize: '500', side: 'yes' as const },
  { label: 'Coin Flip', priceYes: '0.50', betSize: '100', side: 'yes' as const },
  { label: 'Long Shot 10%', priceYes: '0.10', betSize: '50', side: 'yes' as const },
  { label: 'Heavy Favorite 90%', priceYes: '0.90', betSize: '900', side: 'yes' as const },
] as const;

/** Taker fee rates by market type: docs.polymarket.com/trading/fees, read 2026-12-28. Makers pay nothing. */
const FEE_OPTIONS = [
  { rate: 0, label: 'Limit order: no fee' },
  { rate: 0.01, label: 'Market order, 1% rate' },
  { rate: 0.05, label: 'Market order, 5% rate' },
] as const;

function PolymarketOddsCalculator({ lang = 'en' }: { lang?: string }) {
  const [priceYes, setPriceYes] = useState('0.65');
  const [betSize, setBetSize] = useState('500');
  const [side, setSide] = useState<'yes' | 'no'>('yes');
  const [trueProbability, setTrueProbability] = useState('70');
  const [hedgePrice, setHedgePrice] = useState('');
  const [feeRate, setFeeRate] = useState<number>(0);

  const applyPreset = (p: typeof PM_PRESETS[number]) => {
    setPriceYes(p.priceYes); setBetSize(p.betSize); setSide(p.side);
  };
  const isPresetActive = (p: typeof PM_PRESETS[number]) =>
    priceYes === p.priceYes && betSize === p.betSize && side === p.side;

  const result = useMemo(() => {
    const py = Number(priceYes);
    const bs = Number(betSize);
    const tp = Number(trueProbability) / 100;
    const hp = hedgePrice.trim() === '' ? py : Number(hedgePrice);

    if (![py, bs, tp, hp].every(Number.isFinite)) return null;
    if (py <= 0 || py >= 1 || bs <= 0 || tp < 0 || tp > 1) return null;

    const priceNo = 1 - py;
    const sidePrice = side === 'yes' ? py : priceNo;
    const oppositePrice = side === 'yes' ? priceNo : py;

    // Polymarket's taker fee is shares x rate x p x (1 - p); limit orders that wait in the book pay nothing.
    const costPerShare = sidePrice * (1 + feeRate * (1 - sidePrice));
    const sharesPurchased = bs / costPerShare;
    const takerFee = bs - sharesPurchased * sidePrice;
    const payoutIfWin = sharesPurchased; // each share pays $1
    const profitIfWin = payoutIfWin - bs;
    const lossIfLose = bs;

    const impliedProb = sidePrice * 100;
    const decimalOdds = 1 / sidePrice;
    const americanOdds = sidePrice >= 0.5
      ? -100 * sidePrice / (1 - sidePrice)
      : 100 * (1 - sidePrice) / sidePrice;
    const fractionalOdds = `${fmtFixed(1 - sidePrice, 2, lang)} / ${fmtFixed(sidePrice, 2, lang)}`;

    const sideTrueProb = side === 'yes' ? tp : 1 - tp;
    const expectedValue = (sideTrueProb * profitIfWin) - ((1 - sideTrueProb) * lossIfLose);
    const evPct = (expectedValue / bs) * 100;
    const edge = sideTrueProb - costPerShare;
    const edgePct = edge * 100;

    // Kelly criterion: f = (bp - q) / b where b = decimal_odds - 1, p = true prob, q = 1 - p
    const b = 1 / costPerShare - 1;
    const kellyFraction = b > 0 ? (b * sideTrueProb - (1 - sideTrueProb)) / b : 0;
    const kellyBetSize = Math.max(0, kellyFraction);

    // Hedge: bet on opposite side at hedgePrice to lock profit
    const hpOpp = side === 'yes' ? 1 - hp : hp;
    const hedgeBet = hpOpp > 0 ? payoutIfWin * hpOpp * (1 + feeRate * (1 - hpOpp)) : 0;
    const lockedProfit = payoutIfWin - bs - hedgeBet;

    let zone: 'profit' | 'neutral' | 'loss' = 'neutral';
    let rating = '';
    if (evPct > 10) { zone = 'profit'; rating = 'Strong +EV'; }
    else if (evPct > 0) { zone = 'profit'; rating = 'Positive EV'; }
    else if (evPct > -5) { zone = 'neutral'; rating = 'Marginal'; }
    else { zone = 'loss'; rating = 'Negative EV'; }

    return {
      priceNo, sidePrice, oppositePrice, sharesPurchased, payoutIfWin, profitIfWin, lossIfLose,
      impliedProb, decimalOdds, americanOdds, fractionalOdds,
      expectedValue, evPct, edge, edgePct, kellyFraction: kellyFraction * 100, kellyBetSize: kellyBetSize * 100,
      hedgeBet, lockedProfit, takerFee, zone, rating,
    };
  }, [priceYes, betSize, side, trueProbability, hedgePrice, feeRate]);

  const reset = () => {
    setPriceYes('0.65'); setBetSize('500'); setSide('yes'); setTrueProbability('70'); setHedgePrice(''); setFeeRate(0);
  };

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
              {PM_PRESETS.map((p) => (
                <button key={p.label}
                  className={`pill-btn ${isPresetActive(p) ? 'active' : ''}`} aria-pressed={isPresetActive(p)}
                  onClick={() => applyPreset(p)}>
                  {getUiString(lang, p.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Bet Side')}</label>
            <div className="pills-row">
              <button className={`pill-btn ${side === 'yes' ? 'active' : ''}`} aria-pressed={side === 'yes'} onClick={() => setSide('yes')}>
                {getUiString(lang, 'YES')}
              </button>
              <button className={`pill-btn ${side === 'no' ? 'active' : ''}`} aria-pressed={side === 'no'} onClick={() => setSide('no')}>
                {getUiString(lang, 'NO')}
              </button>
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="pm-price">{getUiString(lang, 'YES Market Price')} (USD, 0–1)</label>
            <input type="number" inputMode="decimal" id="pm-price" value={priceYes}
              onChange={(e) => setPriceYes(e.target.value)} min="0.01" max="0.99" step="0.01"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="pm-size">{getUiString(lang, 'Bet Size')} (USD)</label>
            <input type="number" inputMode="decimal" id="pm-size" value={betSize}
              onChange={(e) => setBetSize(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="pm-trueprob">{getUiString(lang, 'Your YES Probability Estimate')} (%)</label>
            <input type="number" inputMode="decimal" id="pm-trueprob" value={trueProbability}
              onChange={(e) => setTrueProbability(e.target.value)} min="0" max="100" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="pm-hedge">{getUiString(lang, 'Hedge at Future YES Price (optional)')}</label>
            <input type="number" inputMode="decimal" id="pm-hedge" value={hedgePrice}
              onChange={(e) => setHedgePrice(e.target.value)} min="0.01" max="0.99" step="0.01"
              onFocus={(e) => e.target.select()}
              placeholder={getUiString(lang, 'Leave blank to skip hedge')} />
          </div>

          <div className="input-group">
            <label>{getUiString(lang, 'Order and Taker Fee')}</label>
            <div className="pills-row">
              {FEE_OPTIONS.map((o) => (
                <button key={o.rate} className={`pill-btn ${feeRate === o.rate ? 'active' : ''}`} aria-pressed={feeRate === o.rate} onClick={() => setFeeRate(o.rate)}>
                  {getUiString(lang, o.label)}
                </button>
              ))}
            </div>
            <span className="input-hint">{getUiString(lang, 'A market order pays shares × rate × price × (1 − price). The rate is 5% for sports, elections, finance and tech, 1% for most crypto, economics and culture markets, 0 for geopolitics.')}</span>
          </div>

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">
            {getUiString(lang, 'Polymarket prices in USDC: $0.65 means market thinks YES is 65% likely. NO price = 1 − YES.')}
          </span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className={`result-hero ${result.zone}`}>
                <span className="result-hero-label">{getUiString(lang, 'Profit If You Win')}</span>
                <span className="result-hero-value"><Percent size={28} />
                  {formatUSD(result.profitIfWin)}
                </span>
                <span className={`result-hero-roi ${result.zone}`}>
                  {fmtFixed(result.payoutIfWin / (result.payoutIfWin - result.profitIfWin), 2, lang)}× · EV {result.evPct >= 0 ? '+' : ''}{result.evPct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% · {getUiString(lang, result.rating)}
                </span>
              </div>

              <div className="result-breakdown">
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'YES price')}</span>
                  <span className="result-value">{fmtUsdFixed(Number(priceYes), 2, lang)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'NO price')}</span>
                  <span className="result-value">{fmtUsdFixed(result.priceNo, 2, lang)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Implied probability')}</span>
                  <span className="result-value">{result.impliedProb.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Shares purchased')}</span>
                  <span className="result-value">{fmtFixed(result.sharesPurchased, 2, lang)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Payout if win')}</span>
                  <span className="result-value profit">{formatUSD(result.payoutIfWin)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Profit if win')}</span>
                  <span className="result-value profit">+{formatUSD(result.profitIfWin)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Loss if lose')}</span>
                  <span className="result-value loss">−{formatUSD(result.lossIfLose)}</span>
                </div>
                {result.takerFee > 0 && (
                  <div className="result-row">
                    <span className="result-label">{getUiString(lang, 'Taker fee (part of the bet)')}</span>
                    <span className="result-value fee">{formatUSD(result.takerFee)}</span>
                  </div>
                )}
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Decimal odds')}</span>
                  <span className="result-value">{result.decimalOdds.toLocaleString(loc(lang), { minimumFractionDigits: 3, maximumFractionDigits: 3 })}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'American odds')}</span>
                  <span className="result-value">{result.americanOdds > 0 ? '+' : ''}{Math.round(result.americanOdds)}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Fractional odds')}</span>
                  <span className="result-value">{result.fractionalOdds}</span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Expected value (EV)')}</span>
                  <span className={`result-value ${result.expectedValue >= 0 ? 'profit' : 'loss'}`}>
                    {result.expectedValue >= 0 ? '+' : ''}{formatUSD(result.expectedValue)}
                  </span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Your edge vs market')}</span>
                  <span className={`result-value ${result.edge >= 0 ? 'profit' : 'loss'}`}>
                    {result.edge >= 0 ? '+' : ''}{result.edgePct.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%
                  </span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Kelly bet size (% bankroll)')}</span>
                  <span className={`result-value ${result.kellyFraction > 0 ? 'profit' : 'fee'}`}>
                    {result.kellyFraction.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%
                  </span>
                </div>
                {hedgePrice.trim() !== '' && (
                  <>
                    <div className="result-divider" />
                    <div className="result-row">
                      <span className="result-label">{getUiString(lang, 'Hedge bet required')}</span>
                      <span className="result-value">{formatUSD(result.hedgeBet)}</span>
                    </div>
                    <div className="result-row">
                      <span className="result-label">{getUiString(lang, 'Locked profit (both outcomes)')}</span>
                      <span className={`result-value ${result.lockedProfit >= 0 ? 'profit' : 'loss'}`}>
                        {result.lockedProfit >= 0 ? '+' : ''}{formatUSD(result.lockedProfit)}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <p className="calc-disclaimer"><Info size={14} />
                {getUiString(lang, 'Prediction-market winnings are often taxed as gambling income (US). Polymarket charges no fee on winnings, but most categories carry a small taker fee when you buy; UMA disputes can affect resolution. Availability depends on your country and, in the US, your state.')}
              </p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><Vote size={40} /></div>
              <h2>{getUiString(lang, 'Enter valid inputs')}</h2>
              <p>{getUiString(lang, 'YES price must be between 0.01 and 0.99. Bet size and probability must be valid numbers.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(PolymarketOddsCalculator);
