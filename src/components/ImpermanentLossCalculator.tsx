import { getUiString } from '../i18n/ui-strings';
import { useState } from 'react';
import {
    DollarSign,
    Percent,
    Info,
    RotateCcw,
    AlertTriangle,
    Droplets,
    ArrowUpDown,
    TrendingUp,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtPercent, loc, fmtPctValue, fmtPeriod, fmtSpan } from '../i18n/format';
import CoinSearch from './CoinSearch';
import type { Coin } from '../data/coins';

const PRICE_CHANGE_PRESETS = [-75, -50, -25, 0, 25, 50, 100, 200, 500];
const LIQUIDITY_PRESETS = [500, 1000, 5000, 10000, 25000];
const POOL_FEE_PRESETS = [5, 10, 20, 50, 100];
const HOLDING_DAY_PRESETS = [7, 30, 90, 180, 365];
const IL_SCENARIOS = [
    { label: 'Stable Pair', investmentAmount: '1000', priceChangeA: '0', priceChangeB: '0', poolFeeApr: '8', holdingDays: '30' },
    { label: 'ETH Rally', investmentAmount: '5000', priceChangeA: '50', priceChangeB: '0', poolFeeApr: '20', holdingDays: '30' },
    { label: 'Volatile Season', investmentAmount: '10000', priceChangeA: '100', priceChangeB: '-25', poolFeeApr: '50', holdingDays: '180' },
] as const;

function ImpermanentLossCalculator({ lang = 'en' }: { lang?: string }) {
    const [selectedTokenA, setSelectedTokenA] = useState<Coin | null>(null);
    const [selectedTokenB, setSelectedTokenB] = useState<Coin | null>(null);
    const [investmentAmount, setInvestmentAmount] = useState('1000');
    const [priceChangeA, setPriceChangeA] = useState('50');
    const [priceChangeB, setPriceChangeB] = useState('0');
    const [poolFeeApr, setPoolFeeApr] = useState('20');
    const [holdingDays, setHoldingDays] = useState('30');

    const applyScenario = (scenario: (typeof IL_SCENARIOS)[number]) => {
        setInvestmentAmount(scenario.investmentAmount);
        setPriceChangeA(scenario.priceChangeA);
        setPriceChangeB(scenario.priceChangeB);
        setPoolFeeApr(scenario.poolFeeApr);
        setHoldingDays(scenario.holdingDays);
    };
    const isScenarioActive = (scenario: (typeof IL_SCENARIOS)[number]) => (
        investmentAmount === scenario.investmentAmount
        && priceChangeA === scenario.priceChangeA
        && priceChangeB === scenario.priceChangeB
        && poolFeeApr === scenario.poolFeeApr
        && holdingDays === scenario.holdingDays
    );

    // Calculations
    const investment = parseFloat(investmentAmount) || 0;
    const changeA = parseFloat(priceChangeA) || 0;
    const changeB = parseFloat(priceChangeB) || 0;
    const feeApr = parseFloat(poolFeeApr) || 0;
    const days = parseFloat(holdingDays) || 30;

    const hasInputs = investment > 0;

    // Price ratio change
    const priceRatioA = Math.max(0, 1 + changeA / 100);
    const priceRatioB = Math.max(0, 1 + changeB / 100);
    // For IL calculation, what matters is the relative price change
    const relativeRatio = priceRatioB > 0 ? priceRatioA / priceRatioB : Infinity;

    // IL formula: IL = 2 * sqrt(r) / (1 + r) - 1, where r = price ratio
    const sqrtR = Math.sqrt(relativeRatio);
    // If one token falls to zero, the pool is left with only that token: everything a holder would still have is lost.
    const ilPercent = priceRatioA === 0 && priceRatioB === 0 ? 0
        : Number.isFinite(relativeRatio) ? (2 * sqrtR / (1 + relativeRatio) - 1) * 100 : -100;
    // HODL value: half in token A, half in token B
    const hodlValue = investment * (priceRatioA * 0.5 + priceRatioB * 0.5);

    // LP value = hodlValue * (2 * sqrt(r) / (1 + r))
    // IL is relative to HODL value, not initial investment
    const ilAbsolute = (ilPercent / 100) * hodlValue;
    const lpValueBeforeFees = hodlValue + ilAbsolute;

    // Fee earnings (prorated for holding period)
    const feeEarnings = investment * (feeApr / 100) * (days / 365);

    // Total LP value with fees
    const lpValueWithFees = lpValueBeforeFees + feeEarnings;

    // Net outcome vs HODL
    const netVsHodl = lpValueWithFees - hodlValue;
    const netVsHodlPercent = hodlValue > 0 ? (netVsHodl / hodlValue) * 100 : 0;

    // Net outcome vs initial
    const totalReturn = lpValueWithFees - investment;
    const totalReturnPercent = investment > 0 ? (totalReturn / investment) * 100 : 0;

    const isFeesOvercomeIL = feeEarnings > Math.abs(ilAbsolute);

    // IL data for different price changes (chart data)
    const ilCurve = [-90, -75, -50, -25, 0, 25, 50, 100, 200, 300, 500].map(pct => {
        const r = (1 + pct / 100);
        const il = r > 0 ? (2 * Math.sqrt(r) / (1 + r) - 1) * 100 : -100;
        return { pct, il };
    });

    const reset = () => {
        setInvestmentAmount('1000'); setPriceChangeA('50'); setPriceChangeB('0');
        setPoolFeeApr('20'); setHoldingDays('30');
        setSelectedTokenA(null); setSelectedTokenB(null);
    };

    const formatUSD = (n: number) => new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
        style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
    }).format(n);

    const formatPercent = (n: number) => fmtPercent(n, lang, { decimals: 2, signed: true });

    const tokenALabel = selectedTokenA ? selectedTokenA.symbol.toUpperCase() : getUiString(lang, 'Token A');
    const tokenBLabel = selectedTokenB ? selectedTokenB.symbol.toUpperCase() : getUiString(lang, 'Token B');

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Inputs */}
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {IL_SCENARIOS.map((scenario) => (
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

                    {/* Token A Search */}
                    <CoinSearch
                        lang={lang} id="il-token-a" label={getUiString(lang, 'Token A (optional)')} placeholder={getUiString(lang, 'e.g. Ethereum')}
                        coin={selectedTokenA} onPick={setSelectedTokenA} onClear={() => setSelectedTokenA(null)}
                        share="tokenA" onRestore={setSelectedTokenA}
                    />

                    {/* Token B Search */}
                    <CoinSearch
                        lang={lang} id="il-token-b" label={getUiString(lang, 'Token B (optional)')} placeholder={getUiString(lang, 'e.g. USDC')}
                        coin={selectedTokenB} onPick={setSelectedTokenB} onClear={() => setSelectedTokenB(null)}
                        share="tokenB" onRestore={setSelectedTokenB}
                    />

                    {/* Investment */}
                    <div className="input-group">
                        <label htmlFor="il-investment"><DollarSign size={14} /> {getUiString(lang, 'Total Liquidity Provided')}</label>
                        <div className="pills-row">
                            {LIQUIDITY_PRESETS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${investmentAmount === String(preset) ? 'active' : ''}`} aria-pressed={investmentAmount === String(preset)}
                                    onClick={() => setInvestmentAmount(String(preset))}
                                >
                                    ${preset >= 1000 ? `${preset / 1000}k` : preset}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input type="number" inputMode="decimal" value={investmentAmount} onChange={(e) => setInvestmentAmount(e.target.value)}
                                placeholder="" id="il-investment" step="any" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Token A Price Change */}
                    <div className="input-group">
                        <label htmlFor="il-change-a"><ArrowUpDown size={14} /> {tokenALabel} {getUiString(lang, 'Price Change (%)')}</label>
                        <div className="pills-row">
                            {PRICE_CHANGE_PRESETS.map((p) => (
                                <button key={p} className={`pill-btn ${priceChangeA === String(p) ? 'active' : ''} ${p < 0 ? 'pill-danger' : ''}`} aria-pressed={priceChangeA === String(p)}
                                    onClick={() => setPriceChangeA(String(p))}>
                                    {p > 0 ? '+' : ''}{fmtPctValue(p, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input type="number" inputMode="decimal" value={priceChangeA} onChange={(e) => setPriceChangeA(e.target.value)}
                                placeholder="" id="il-change-a" step="1" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Token B Price Change */}
                    <div className="input-group">
                        <label htmlFor="il-change-b"><ArrowUpDown size={14} /> {tokenBLabel} {getUiString(lang, 'Price Change (%)')}</label>
                        <div className="pills-row">
                            {PRICE_CHANGE_PRESETS.map((p) => (
                                <button key={p} className={`pill-btn ${priceChangeB === String(p) ? 'active' : ''} ${p < 0 ? 'pill-danger' : ''}`} aria-pressed={priceChangeB === String(p)}
                                    onClick={() => setPriceChangeB(String(p))}>
                                    {p > 0 ? '+' : ''}{fmtPctValue(p, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input type="number" inputMode="decimal" value={priceChangeB} onChange={(e) => setPriceChangeB(e.target.value)}
                                placeholder="" id="il-change-b" step="1" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Pool Fee APR */}
                    <div className="input-group">
                        <label htmlFor="il-fee"><Percent size={14} /> {getUiString(lang, 'Pool Fee APR')}</label>
                        <div className="pills-row">
                            {POOL_FEE_PRESETS.map((f) => (
                                <button key={f} className={`pill-btn ${poolFeeApr === String(f) ? 'active' : ''}`} aria-pressed={poolFeeApr === String(f)}
                                    onClick={() => setPoolFeeApr(String(f))}>
                                    {fmtPctValue(f, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input type="number" inputMode="decimal" value={poolFeeApr} onChange={(e) => setPoolFeeApr(e.target.value)}
                                placeholder="" id="il-fee" step="1" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Holding Period */}
                    <div className="input-group">
                        <label htmlFor="il-days">{getUiString(lang, 'Holding Period (days)')}</label>
                        <div className="pills-row">
                            {HOLDING_DAY_PRESETS.map((d) => (
                                <button key={d} className={`pill-btn ${holdingDays === String(d) ? 'active' : ''}`} aria-pressed={holdingDays === String(d)}
                                    onClick={() => setHoldingDays(String(d))}>
                                    {d === 365 ? fmtSpan(1, 'y', lang) : d === 7 ? fmtSpan(1, 'w', lang) : fmtSpan(d / 30, 'mo', lang)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input type="number" inputMode="decimal" value={holdingDays} onChange={(e) => setHoldingDays(e.target.value)}
                                placeholder="" id="il-days" step="1" min="1" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Test multiple price-ratio scenarios to see when fee APR can or cannot offset impermanent loss.')}
                    </span>
                </div>

                {/* Results */}
                <div className="calc-results-panel">
                    {hasInputs ? (
                        <>
                            {/* IL Hero */}
                            <div className="result-hero" style={{ borderColor: ilPercent < -5 ? 'var(--color-accent-red)' : ilPercent < -1 ? 'var(--color-accent-amber)' : 'var(--color-accent-green)' }}>
                                <span className="result-hero-label">{getUiString(lang, 'Impermanent Loss')}</span>
                                <span className="result-hero-value" style={{ color: 'var(--color-accent-red)' }}>
                                    <Droplets size={28} />
                                    {ilPercent.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%
                                </span>
                                <span className="result-hero-roi" style={{ color: 'var(--color-accent-red)' }}>
                                    {formatUSD(Math.abs(ilAbsolute))} {getUiString(lang, 'lost vs HODLing')}
                                </span>
                            </div>

                            {/* Net Outcome */}
                            <div className="calc-two-col-grid" style={{ margin: '16px 0' }}>
                                <div style={{
                                    padding: '14px', background: 'var(--color-bg-card)',
                                    border: '1px solid var(--color-border)', borderRadius: '12px', textAlign: 'center',
                                }}>
                                    <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                                        {getUiString(lang, 'HODL Value')}
                                    </div>
                                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-text)' }}>
                                        {formatUSD(hodlValue)}
                                    </div>
                                </div>
                                <div style={{
                                    padding: '14px',
                                    background: isFeesOvercomeIL ? 'rgba(34,197,94,0.06)' : 'rgba(239,68,68,0.06)',
                                    border: `1px solid ${isFeesOvercomeIL ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
                                    borderRadius: '12px', textAlign: 'center',
                                }}>
                                    <div style={{ fontSize: '0.7rem', fontWeight: 600, color: isFeesOvercomeIL ? 'var(--color-accent-green)' : 'var(--color-accent-red)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                                        {getUiString(lang, 'LP Value (with fees)')}
                                    </div>
                                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: isFeesOvercomeIL ? 'var(--color-accent-green)' : 'var(--color-accent-red)' }}>
                                        {formatUSD(lpValueWithFees)}
                                    </div>
                                </div>
                            </div>

                            {/* Fees vs IL Banner */}
                            <div style={{
                                padding: '10px 14px',
                                background: isFeesOvercomeIL ? 'rgba(34,197,94,0.1)' : 'rgba(249,115,22,0.1)',
                                border: `1px solid ${isFeesOvercomeIL ? 'rgba(34,197,94,0.3)' : 'rgba(249,115,22,0.3)'}`,
                                borderRadius: '10px', fontSize: '0.85rem',
                                color: isFeesOvercomeIL ? 'var(--color-accent-green)' : 'var(--color-accent-orange)',
                                display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px',
                            }}>
                                {isFeesOvercomeIL ? <TrendingUp size={16} /> : <AlertTriangle size={16} />}
                                {isFeesOvercomeIL
                                    ? `${getUiString(lang, 'Fee earnings')} (${formatUSD(feeEarnings)}) ${getUiString(lang, 'overcome IL')} (${formatUSD(Math.abs(ilAbsolute))}) — ${getUiString(lang, 'LP is profitable vs HODL!')}`
                                    : `${getUiString(lang, 'Fee earnings')} (${formatUSD(feeEarnings)}) ${getUiString(lang, 'do NOT overcome IL')} (${formatUSD(Math.abs(ilAbsolute))}) — ${getUiString(lang, 'HODL is better.')}`
                                }
                            </div>

                            {/* Breakdown */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Initial Investment')}</span>
                                    <span className="result-value">{formatUSD(investment)}</span>
                                </div>
                                <div className="result-divider" />

                                <div className="result-row">
                                    <span className="result-label">{tokenALabel} {getUiString(lang, 'Price Change')}</span>
                                    <span className={`result-value ${changeA >= 0 ? 'profit' : 'fee'}`}>{formatPercent(changeA)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{tokenBLabel} {getUiString(lang, 'Price Change')}</span>
                                    <span className={`result-value ${changeB >= 0 ? 'profit' : 'fee'}`}>{formatPercent(changeB)}</span>
                                </div>
                                <div className="result-divider" />

                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Impermanent Loss')}</strong></span>
                                    <span className="result-value fee"><strong>{ilPercent.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% ({formatUSD(Math.abs(ilAbsolute))})</strong></span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'LP Value (before fees)')}</span>
                                    <span className="result-value">{formatUSD(lpValueBeforeFees)}</span>
                                </div>
                                <div className="result-divider" />

                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Fee Earnings')} ({fmtPeriod(days, 'd', lang)})</span>
                                    <span className="result-value profit">+{formatUSD(feeEarnings)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'LP Value (with fees)')}</strong></span>
                                    <span className={`result-value ${lpValueWithFees >= investment ? 'profit' : 'fee'}`}>
                                        <strong>{formatUSD(lpValueWithFees)}</strong>
                                    </span>
                                </div>
                                <div className="result-divider" />

                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Net vs HODL')}</strong></span>
                                    <span className={`result-value ${netVsHodl >= 0 ? 'profit' : 'fee'}`}>
                                        <strong>{netVsHodl >= 0 ? '+' : ''}{formatUSD(netVsHodl)} ({formatPercent(netVsHodlPercent)})</strong>
                                    </span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Total Return')}</strong></span>
                                    <span className={`result-value ${totalReturn >= 0 ? 'profit' : 'fee'}`}>
                                        <strong>{totalReturn >= 0 ? '+' : ''}{formatUSD(totalReturn)} ({formatPercent(totalReturnPercent)})</strong>
                                    </span>
                                </div>
                            </div>

                            {/* IL Reference Table */}
                            <div style={{ marginTop: '20px' }}>
                                <h2 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '10px', color: 'var(--color-text)' }}>
                                    {getUiString(lang, 'IL at Different Price Changes (Token A vs B)')}
                                </h2>
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                                        <thead>
                                            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                                                <th style={{ padding: '8px', textAlign: 'left', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Price Δ')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'IL %')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'IL $')}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {ilCurve.map((d) => (
                                                <tr key={d.pct} style={{
                                                    borderBottom: '1px solid var(--color-border)',
                                                    background: d.pct === changeA ? 'rgba(99,102,241,0.06)' : undefined,
                                                }}>
                                                    <td style={{ padding: '8px', fontWeight: d.pct === changeA ? 600 : 400 }}>
                                                        {d.pct > 0 ? '+' : ''}{fmtPctValue(d.pct, lang)}%
                                                    </td>
                                                    <td style={{ padding: '8px', textAlign: 'right', color: 'var(--color-accent-red)', fontWeight: 500 }}>
                                                        {d.il.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%
                                                    </td>
                                                    <td style={{ padding: '8px', textAlign: 'right', color: 'var(--color-accent-red)' }}>
                                                        {formatUSD(Math.abs(d.il / 100 * investment))}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'Based on constant product AMM (Uniswap V2 style). Concentrated liquidity pools (V3) have different IL characteristics.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon"><Droplets size={40} /></div>
                            <h2>{getUiString(lang, 'Calculate Impermanent Loss')}</h2>
                            <p>{getUiString(lang, 'Enter your liquidity and expected price changes to see how impermanent loss compares to fee earnings in an AMM pool.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(ImpermanentLossCalculator);
