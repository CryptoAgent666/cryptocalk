import { getUiString } from '../i18n/ui-strings';
import { useState, useMemo } from 'react';
import {
    DollarSign,
    Percent,
    Info,
    RotateCcw,
    TrendingUp,
    TrendingDown,
    Calendar,
    BarChart3,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtPercent, fmtPctValue, loc, fmtSpan } from '../i18n/format';
import { btcx, ethx } from '../data/market-snapshot';
import { blackScholes } from '../utils/black-scholes';

interface Results {
    breakEven: number;
    maxProfit: number;
    maxLoss: number;
    intrinsicValue: number;
    timeValue: number;
    pnlAtExpiry: number;
    fairValue: number;        // Black-Scholes theoretical price (uses IV + days to expiry)
    delta: number;            // ∂price/∂spot
    impliedMispricing: number; // (premium - fairValue) / fairValue × 100
}

interface PayoffRow {
    label: string;
    spotPrice: number;
    pnl: number;
}

const SCENARIOS = [
    {
        label: 'BTC Call ATM',
        optionType: 'call' as const,
        spotPrice: btcx(1),
        strikePrice: btcx(1),
        premium: btcx(0.07),
        contracts: '1',
        daysToExpiry: '30',
        iv: '60',
    },
    {
        label: 'ETH Put OTM',
        optionType: 'put' as const,
        spotPrice: ethx(1),
        strikePrice: ethx(0.9375),
        premium: ethx(0.028),
        contracts: '5',
        daysToExpiry: '14',
        iv: '65',
    },
    {
        label: 'BTC Call Deep ITM',
        optionType: 'call' as const,
        spotPrice: btcx(1),
        strikePrice: btcx(0.8),
        premium: btcx(0.224),
        contracts: '1',
        daysToExpiry: '60',
        iv: '60',
    },
] as const;
/** The page opens with it, so that the answer is there before the first number is typed. Reset empties the fields. */
const EXAMPLE = SCENARIOS[0];

function OptionsCalculator({ lang = 'en' }: { lang?: string }) {
    const [optionType, setOptionType] = useState<'call' | 'put'>(EXAMPLE.optionType);
    const [spotPrice, setSpotPrice] = useState<string>(EXAMPLE.spotPrice);
    const [strikePrice, setStrikePrice] = useState<string>(EXAMPLE.strikePrice);
    const [premium, setPremium] = useState<string>(EXAMPLE.premium);
    const [contracts, setContracts] = useState<string>(EXAMPLE.contracts);
    const [daysToExpiry, setDaysToExpiry] = useState<string>(EXAMPLE.daysToExpiry);
    const [iv, setIv] = useState<string>(EXAMPLE.iv);

    const applyScenario = (s: (typeof SCENARIOS)[number]) => {
        setOptionType(s.optionType);
        setSpotPrice(s.spotPrice);
        setStrikePrice(s.strikePrice);
        setPremium(s.premium);
        setContracts(s.contracts);
        setDaysToExpiry(s.daysToExpiry);
        setIv(s.iv);
    };
    const isScenarioActive = (s: (typeof SCENARIOS)[number]) =>
        optionType === s.optionType && spotPrice === s.spotPrice && strikePrice === s.strikePrice &&
        premium === s.premium && contracts === s.contracts && daysToExpiry === s.daysToExpiry && iv === s.iv;

    const { results, payoffTable } = useMemo<{ results: Results | null; payoffTable: PayoffRow[] }>(() => {
        const spot = parseFloat(spotPrice) || 0;
        const strike = parseFloat(strikePrice) || 0;
        const prem = parseFloat(premium) || 0;
        const qty = parseFloat(contracts) || 0;
        const days = parseFloat(daysToExpiry) || 0;
        const ivPct = parseFloat(iv) || 0;

        if (spot <= 0 || strike <= 0 || prem <= 0 || qty <= 0) return { results: null, payoffTable: [] };

        const totalPremium = prem * qty;

        // Intrinsic value
        const intrinsicValue = optionType === 'call'
            ? Math.max(spot - strike, 0)
            : Math.max(strike - spot, 0);
        const timeValue = Math.max(prem - intrinsicValue, 0);

        // Break-even
        const breakEven = optionType === 'call' ? strike + prem : strike - prem;

        // P&L at expiry (at current spot)
        const pnlPerContract = optionType === 'call'
            ? Math.max(spot - strike, 0) - prem
            : Math.max(strike - spot, 0) - prem;
        const pnlAtExpiry = pnlPerContract * qty;

        // Max profit / loss
        const maxLoss = totalPremium;
        const maxProfit = optionType === 'put' ? (strike - prem) * qty : Infinity;

        // Black-Scholes fair value (uses IV and days to expiry)
        const bs = blackScholes(spot, strike, days, ivPct, optionType === 'call');
        const fairValue = bs.price;
        const delta = bs.delta;
        const impliedMispricing = fairValue > 0 ? ((prem - fairValue) / fairValue) * 100 : 0;

        const results = {
            breakEven, maxProfit, maxLoss, intrinsicValue, timeValue, pnlAtExpiry,
            fairValue, delta, impliedMispricing,
        };

        // Payoff table at different spot prices
        const offsets = [-50, -30, -20, -10, 0, 10, 20, 30, 50];
        const rows: PayoffRow[] = offsets.map((pct) => {
            const futureSpot = spot * (1 + pct / 100);
            const futurePnl = optionType === 'call'
                ? (Math.max(futureSpot - strike, 0) - prem) * qty
                : (Math.max(strike - futureSpot, 0) - prem) * qty;
            return {
                label: `${pct >= 0 ? '+' : ''}${pct}%`,
                spotPrice: futureSpot,
                pnl: futurePnl,
            };
        });
        return { results, payoffTable: rows };
    }, [spotPrice, strikePrice, premium, contracts, optionType, daysToExpiry, iv]);

    const reset = () => {
        setOptionType('call'); setSpotPrice(''); setStrikePrice(''); setPremium('');
        setContracts('1'); setDaysToExpiry('30'); setIv('60');
    };

    const formatUSD = (n: number) => {
        if (!isFinite(n)) return getUiString(lang, 'Unlimited');
        return new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
            style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
        }).format(n);
    };

    const isProfit = results ? results.pnlAtExpiry >= 0 : true;

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {SCENARIOS.map((s) => (
                                <button key={s.label} className={`pill-btn ${isScenarioActive(s) ? 'active' : ''}`} aria-pressed={isScenarioActive(s)}
                                    onClick={() => applyScenario(s)}>
                                    {getUiString(lang, s.label)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="input-group">
                        <label>{getUiString(lang, 'Option Type')}</label>
                        <div className="toggle-group">
                            <button className={`toggle-btn ${optionType === 'call' ? 'active' : ''}`} aria-pressed={optionType === 'call'}
                                onClick={() => setOptionType('call')}>
                                <TrendingUp size={14} /> {getUiString(lang, 'Call')}
                            </button>
                            <button className={`toggle-btn toggle-short ${optionType === 'put' ? 'active' : ''}`} aria-pressed={optionType === 'put'}
                                onClick={() => setOptionType('put')}>
                                <TrendingDown size={14} /> {getUiString(lang, 'Put')}
                            </button>
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="opt-spot"><DollarSign size={14} /> {getUiString(lang, 'Spot Price ($)')}</label>
                        <input type="number" inputMode="decimal" value={spotPrice} onChange={(e) => setSpotPrice(e.target.value)}
                            id="opt-spot" step="any" min="0" onFocus={(e) => e.target.select()} />
                    </div>

                    <div className="input-group">
                        <label htmlFor="opt-strike"><DollarSign size={14} /> {getUiString(lang, 'Strike Price ($)')}</label>
                        <input type="number" inputMode="decimal" value={strikePrice} onChange={(e) => setStrikePrice(e.target.value)}
                            id="opt-strike" step="any" min="0" onFocus={(e) => e.target.select()} />
                    </div>

                    <div className="input-group">
                        <label htmlFor="opt-premium"><DollarSign size={14} /> {getUiString(lang, 'Premium Paid ($)')}</label>
                        <input type="number" inputMode="decimal" value={premium} onChange={(e) => setPremium(e.target.value)}
                            id="opt-premium" step="any" min="0" onFocus={(e) => e.target.select()} />
                    </div>

                    <div className="input-group">
                        <label htmlFor="opt-contracts">{getUiString(lang, 'Contracts')}</label>
                        <div className="pills-row">
                            {['1', '2', '5', '10'].map((v) => (
                                <button key={v} className={`pill-btn ${contracts === v ? 'active' : ''}`} aria-pressed={contracts === v}
                                    onClick={() => setContracts(v)}>{v}</button>
                            ))}
                        </div>
                        <input type="number" inputMode="decimal" value={contracts} onChange={(e) => setContracts(e.target.value)}
                            id="opt-contracts" step="1" min="1" onFocus={(e) => e.target.select()} style={{ marginTop: '8px' }} />
                    </div>

                    <div className="input-group">
                        <label htmlFor="opt-days"><Calendar size={14} /> {getUiString(lang, 'Days to Expiry')}</label>
                        <div className="pills-row">
                            {['7', '14', '30', '60', '90'].map((v) => (
                                <button key={v} className={`pill-btn ${daysToExpiry === v ? 'active' : ''}`} aria-pressed={daysToExpiry === v}
                                    onClick={() => setDaysToExpiry(v)}>{fmtSpan(v, 'd', lang)}</button>
                            ))}
                        </div>
                        <input type="number" inputMode="decimal" value={daysToExpiry} onChange={(e) => setDaysToExpiry(e.target.value)}
                            id="opt-days" step="1" min="1" onFocus={(e) => e.target.select()} style={{ marginTop: '8px' }} />
                    </div>

                    <div className="input-group">
                        <label htmlFor="opt-iv"><Percent size={14} /> {getUiString(lang, 'Implied Volatility (%)')}</label>
                        <div className="pills-row">
                            {['40', '50', '60', '70', '100'].map((v) => (
                                <button key={v} className={`pill-btn ${iv === v ? 'active' : ''}`} aria-pressed={iv === v}
                                    onClick={() => setIv(v)}>{fmtPctValue(v, lang)}%</button>
                            ))}
                        </div>
                        <input type="number" inputMode="decimal" value={iv} onChange={(e) => setIv(e.target.value)}
                            id="opt-iv" step="1" min="0" onFocus={(e) => e.target.select()} style={{ marginTop: '8px' }} />
                    </div>

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Toggle Call/Put and use presets for common crypto options strategies.')}
                    </span>
                </div>

                <div className="calc-results-panel">
                    {results ? (
                        <>
                            <div className={`result-hero ${isProfit ? 'profit' : 'loss'}`}>
                                <span className="result-hero-label">
                                    {getUiString(lang, 'P&L at Expiry (Current Spot)')}
                                </span>
                                <span className="result-hero-value">
                                    {isProfit ? <TrendingUp size={28} /> : <TrendingDown size={28} />}
                                    {isProfit ? '+' : ''}{formatUSD(results.pnlAtExpiry)}
                                </span>
                                <span className={`result-hero-roi ${isProfit ? 'profit' : 'loss'}`}>
                                    {optionType === 'call' ? getUiString(lang, 'Call') : getUiString(lang, 'Put')} &middot; {contracts} {getUiString(lang, 'contract(s)')}
                                </span>
                            </div>

                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Break-Even Price')}</span>
                                    <span className="result-value">{formatUSD(results.breakEven)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Max Loss')}</span>
                                    <span className="result-value fee">{formatUSD(results.maxLoss)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Max Profit')}</span>
                                    <span className="result-value profit">{formatUSD(results.maxProfit)}</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Intrinsic Value')}</span>
                                    <span className="result-value">{formatUSD(results.intrinsicValue)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Time Value')}</span>
                                    <span className="result-value">{formatUSD(results.timeValue)}</span>
                                </div>
                                {results.fairValue > 0 && (
                                    <>
                                        <div className="result-divider" />
                                        <div className="result-row">
                                            <span className="result-label">{getUiString(lang, 'Fair Value (Black-Scholes)')}</span>
                                            <span className="result-value">{formatUSD(results.fairValue)}</span>
                                        </div>
                                        <div className="result-row">
                                            <span className="result-label">{getUiString(lang, 'Your Premium vs Fair Value')}</span>
                                            <span className="result-value">{fmtPercent(results.impliedMispricing, lang, { decimals: 1, signed: true })}</span>
                                        </div>
                                        <div className="result-row">
                                            <span className="result-label">{getUiString(lang, 'Delta')}</span>
                                            <span className="result-value">{results.delta.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Payoff Table */}
                            <div style={{ marginTop: '20px' }}>
                                <h2 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '10px', color: 'var(--color-text)' }}>
                                    <BarChart3 size={14} style={{ marginRight: '6px', verticalAlign: '-2px' }} />
                                    {getUiString(lang, 'Payoff at Expiry')}
                                </h2>
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                                        <thead>
                                            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                                                <th style={{ padding: '8px', textAlign: 'left', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Move')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Spot Price')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'P&L')}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {payoffTable.map((row) => (
                                                <tr key={row.label} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                                    <td style={{ padding: '8px', fontWeight: 500 }}>{row.label}</td>
                                                    <td style={{ padding: '8px', textAlign: 'right' }}>{formatUSD(row.spotPrice)}</td>
                                                    <td style={{
                                                        padding: '8px', textAlign: 'right', fontWeight: 600,
                                                        color: row.pnl >= 0 ? 'var(--color-accent-green)' : 'var(--color-accent-red)',
                                                    }}>
                                                        {row.pnl >= 0 ? '+' : ''}{formatUSD(row.pnl)}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'Payoff is shown at expiry. Fair value uses Black-Scholes with the days and volatility you enter and a zero interest rate; before expiry the option\'s price also moves with volatility, time and liquidity.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon"><BarChart3 size={40} /></div>
                            <h2>{getUiString(lang, 'Calculate Options P&L')}</h2>
                            <p>{getUiString(lang, 'Enter option details to see break-even, max profit/loss, and payoff at different price levels.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(OptionsCalculator);
