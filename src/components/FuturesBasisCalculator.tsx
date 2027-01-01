import { getUiString } from '../i18n/ui-strings';
import { useState, useMemo } from 'react';
import {
    TrendingUp,
    TrendingDown,
    RotateCcw,
    Info,
    DollarSign,
    Percent,
    Calendar,
    ArrowUpDown,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtPercent } from '../i18n/format';
import { btcx, ethx } from '../data/market-snapshot';

interface Results {
    basisAbsolute: number;
    basisPct: number;
    annualizedBasis: number;
    cashCarryYield: number;
    isContango: boolean;
    basisProfit: number;
    breakEvenFee: number;
    totalFees: number;
}

// Prices: spot moved to ~$50,000 BTC / ~$1,500 ETH on 10 Dec 2026 (CoinGecko/CoinPaprika; was $65,000 / $1,800 on
// 17 Nov). No new futures quotes were taken: each futures price keeps the basis % of the 17 Nov 2026 reading, when
// Deribit BTC quarterlies traded at ~5.5% annualized basis, so the default and 'BTC Quarterly' sit near 5.6%, 'ETH
// Monthly' near 5.4%, and 'Contango Hot' keeps the old ~37% to show an overheated market.
const SCENARIOS = [
    {
        label: 'BTC Quarterly',
        spotPrice: btcx(1),
        futuresPrice: btcx(1 + 0.0138),
        daysToExpiry: '90',
        positionSize: '10000',
        tradingFee: '0.05',
    },
    {
        label: 'ETH Monthly',
        spotPrice: ethx(1),
        futuresPrice: ethx(1 + 0.00447, 1),
        daysToExpiry: '30',
        positionSize: '10000',
        tradingFee: '0.05',
    },
    {
        label: 'Contango Hot',
        spotPrice: btcx(1),
        futuresPrice: btcx(1 + 0.0616),
        daysToExpiry: '60',
        positionSize: '10000',
        tradingFee: '0.05',
    },
] as const;

const POSITION_PILLS = ['5000', '10000', '25000', '50000'];

/**
 * What the same money earns elsewhere, % a year. Read 2027-01-02: Lido API, 7-day average after its fee (2.39); Aave V3
 * USDC supply rate, average of 2026 (3.60); treasury.gov, 13-week bill on 31 Dec 2026, coupon equivalent (4.43).
 * Update with the market pass.
 */
const ELSEWHERE = { ethStaking: 2.4, usdcLending: 3.6, treasuryBills: 4.4 };

function FuturesBasisCalculator({ lang = 'en' }: { lang?: string }) {
    const [spotPrice, setSpotPrice] = useState(btcx(1));
    const [futuresPrice, setFuturesPrice] = useState(btcx(1 + 0.0046));
    const [daysToExpiry, setDaysToExpiry] = useState('30');
    const [positionSize, setPositionSize] = useState('10000');
    const [tradingFee, setTradingFee] = useState('0.05');

    const loc = lang === 'en' ? 'en-US' : lang;

    const applyScenario = (s: (typeof SCENARIOS)[number]) => {
        setSpotPrice(s.spotPrice);
        setFuturesPrice(s.futuresPrice);
        setDaysToExpiry(s.daysToExpiry);
        setPositionSize(s.positionSize);
        setTradingFee(s.tradingFee);
    };

    const isScenarioActive = (s: (typeof SCENARIOS)[number]) =>
        spotPrice === s.spotPrice &&
        futuresPrice === s.futuresPrice &&
        daysToExpiry === s.daysToExpiry &&
        positionSize === s.positionSize &&
        tradingFee === s.tradingFee;

    const results = useMemo<Results | null>(() => {
        const spot = parseFloat(spotPrice) || 0;
        const futures = parseFloat(futuresPrice) || 0;
        const days = parseFloat(daysToExpiry) || 0;
        const size = parseFloat(positionSize) || 0;
        const feePct = parseFloat(tradingFee) || 0;

        if (spot <= 0 || futures <= 0 || days <= 0 || size <= 0) return null;

        const basisAbsolute = futures - spot;
        const basisPct = (basisAbsolute / spot) * 100;
        const annualizedBasis = days > 0 ? (basisPct / days) * 365 : 0;
        const isContango = basisAbsolute > 0;

        // Fees: per side means 2 sides (buy spot + sell futures, then reverse at expiry = 4 legs)
        // Cash-and-carry: buy spot + sell futures at open, then deliver at expiry = 2 sides
        const totalFees = size * (feePct / 100) * 2;

        // Profit from basis trade
        const basisProfit = (Math.abs(basisPct) / 100) * size - totalFees;

        // Cash-and-carry yield (annualized, after fees)
        const netBasisPct = Math.abs(basisPct) - (totalFees / size) * 100;
        const cashCarryYield = days > 0 ? (netBasisPct / days) * 365 : 0;

        // Break-even fee: max fee per side before trade is unprofitable
        // totalFees = size * (feePerSide/100) * 2 = basisAbsolute/spot * size
        const breakEvenFee = spot > 0 ? ((Math.abs(basisAbsolute) / spot) * 100) / 2 : 0;

        return {
            basisAbsolute,
            basisPct,
            annualizedBasis,
            cashCarryYield,
            isContango,
            basisProfit,
            breakEvenFee,
            totalFees,
        };
    }, [spotPrice, futuresPrice, daysToExpiry, positionSize, tradingFee]);

    const reset = () => {
        setSpotPrice(btcx(1));
        setFuturesPrice(btcx(1 + 0.0046));
        setDaysToExpiry('30');
        setPositionSize('10000');
        setTradingFee('0.05');
    };

    const formatUSD = (n: number) => {
        if (!Number.isFinite(n)) return '\u2014';
        return new Intl.NumberFormat(loc, {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(n);
    };

    const formatPercent = (n: number) => fmtPercent(n, lang, { decimals: 3 });

    const formatPercentApy = (n: number) => fmtPercent(n, lang, { decimals: 2 });

    const isProfitable = results ? results.basisProfit > 0 : true;

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {SCENARIOS.map((s) => (
                                <button
                                    key={s.label}
                                    className={`pill-btn ${isScenarioActive(s) ? 'active' : ''}`} aria-pressed={isScenarioActive(s)}
                                    onClick={() => applyScenario(s)}
                                >
                                    {getUiString(lang, s.label)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="basis-spot-price">
                            <DollarSign size={14} /> {getUiString(lang, 'Spot Price ($)')}
                        </label>
                        <input
                            type="number"
                            inputMode="decimal"
                            value={spotPrice}
                            onChange={(e) => setSpotPrice(e.target.value)}
                            id="basis-spot-price"
                            step="any"
                            min="0"
                            onFocus={(e) => e.target.select()}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="basis-futures-price">
                            <DollarSign size={14} /> {getUiString(lang, 'Futures Price ($)')}
                        </label>
                        <input
                            type="number"
                            inputMode="decimal"
                            value={futuresPrice}
                            onChange={(e) => setFuturesPrice(e.target.value)}
                            id="basis-futures-price"
                            step="any"
                            min="0"
                            onFocus={(e) => e.target.select()}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="basis-days">
                            <Calendar size={14} /> {getUiString(lang, 'Days to Expiry')}
                        </label>
                        <input
                            type="number"
                            inputMode="numeric"
                            value={daysToExpiry}
                            onChange={(e) => setDaysToExpiry(e.target.value)}
                            id="basis-days"
                            step="1"
                            min="1"
                            onFocus={(e) => e.target.select()}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="basis-position-size">
                            <DollarSign size={14} /> {getUiString(lang, 'Position Size ($)')}
                        </label>
                        <div className="pills-row">
                            {POSITION_PILLS.map((v) => (
                                <button
                                    key={v}
                                    className={`pill-btn ${positionSize === v ? 'active' : ''}`} aria-pressed={positionSize === v}
                                    onClick={() => setPositionSize(v)}
                                >
                                    ${Number(v).toLocaleString(loc)}
                                </button>
                            ))}
                        </div>
                        <input
                            type="number"
                            inputMode="decimal"
                            value={positionSize}
                            onChange={(e) => setPositionSize(e.target.value)}
                            id="basis-position-size"
                            step="any"
                            min="0"
                            style={{ marginTop: '8px' }}
                            onFocus={(e) => e.target.select()}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="basis-fee">
                            <Percent size={14} /> {getUiString(lang, 'Trading Fee per Side (%)')}
                        </label>
                        <input
                            type="number"
                            inputMode="decimal"
                            value={tradingFee}
                            onChange={(e) => setTradingFee(e.target.value)}
                            id="basis-fee"
                            step="0.01"
                            min="0"
                            onFocus={(e) => e.target.select()}
                        />
                    </div>

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Compare spot and futures prices to evaluate basis trade opportunities.')}
                    </span>
                </div>

                <div className="calc-results-panel">
                    {results ? (
                        <>
                            <div className={`result-hero ${isProfitable ? 'profit' : 'loss'}`}>
                                <span className="result-hero-label">
                                    {results.isContango
                                        ? getUiString(lang, 'Contango (Futures Premium)')
                                        : getUiString(lang, 'Backwardation (Futures Discount)')}
                                </span>
                                <span className="result-hero-value">
                                    {results.isContango ? <TrendingUp size={28} /> : <TrendingDown size={28} />}
                                    {formatPercent(Math.abs(results.basisPct))}
                                </span>
                                <span className="result-hero-roi">
                                    {formatPercentApy(results.annualizedBasis)} {getUiString(lang, 'annualized')}
                                </span>
                            </div>

                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Basis (Absolute)')}</span>
                                    <span className="result-value">{formatUSD(results.basisAbsolute)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Basis (%)')}</span>
                                    <span className="result-value">{formatPercent(results.basisPct)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">
                                        <strong>{getUiString(lang, 'Annualized Basis')}</strong>
                                    </span>
                                    <span className="result-value">
                                        <strong>{formatPercentApy(results.annualizedBasis)}</strong>
                                    </span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Total Trading Fees')}</span>
                                    <span className="result-value fee">{formatUSD(results.totalFees)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">
                                        <strong>{getUiString(lang, 'Cash-and-Carry Yield (APY)')}</strong>
                                    </span>
                                    <span className={`result-value ${results.cashCarryYield > 0 ? 'profit' : 'fee'}`}>
                                        <strong>{formatPercentApy(results.cashCarryYield)}</strong>
                                    </span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">
                                        <strong>{getUiString(lang, 'Basis Trade Profit')}</strong>
                                    </span>
                                    <span className={`result-value ${isProfitable ? 'profit' : 'fee'}`}>
                                        <strong>{isProfitable ? '+' : ''}{formatUSD(results.basisProfit)}</strong>
                                    </span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Break-Even Fee (per side)')}</span>
                                    <span className="result-value">{formatPercent(results.breakEvenFee)}</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Equivalent APY Comparison')}</span>
                                    <span className="result-value" />
                                </div>
                                <div className="result-row" style={{ paddingLeft: '12px' }}>
                                    <span className="result-label">{getUiString(lang, 'Basis Trade')}</span>
                                    <span className={`result-value ${results.cashCarryYield > 0 ? 'profit' : 'fee'}`}>
                                        {formatPercentApy(results.cashCarryYield)}
                                    </span>
                                </div>
                                <div className="result-row" style={{ paddingLeft: '12px' }}>
                                    <span className="result-label">{getUiString(lang, 'ETH staking at Lido')}</span>
                                    <span className="result-value">{fmtPercent(ELSEWHERE.ethStaking, lang, { decimals: 1 })}</span>
                                </div>
                                <div className="result-row" style={{ paddingLeft: '12px' }}>
                                    <span className="result-label">{getUiString(lang, 'Lending USDC on Aave, 2026 average')}</span>
                                    <span className="result-value">{fmtPercent(ELSEWHERE.usdcLending, lang, { decimals: 1 })}</span>
                                </div>
                                <div className="result-row" style={{ paddingLeft: '12px' }}>
                                    <span className="result-label">{getUiString(lang, 'US Treasury bills, 3 months')}</span>
                                    <span className="result-value">{fmtPercent(ELSEWHERE.treasuryBills, lang, { decimals: 1 })}</span>
                                </div>
                            </div>

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'Basis trades carry execution risk, margin requirements, and potential funding rate costs. Past basis levels do not guarantee future returns.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon"><ArrowUpDown size={40} /></div>
                            <h2>{getUiString(lang, 'Analyze Futures Basis')}</h2>
                            <p>{getUiString(lang, 'Enter spot and futures prices to evaluate the basis spread and potential cash-and-carry yield.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(FuturesBasisCalculator);
