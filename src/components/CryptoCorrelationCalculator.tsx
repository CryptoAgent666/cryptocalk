import { getUiString } from '../i18n/ui-strings';
import { useState, useMemo } from 'react';
import {
    Info,
    RotateCcw,
    TrendingUp,
    BarChart3,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtFixed } from '../i18n/format';

interface Results {
    correlation: number;
    rSquared: number;
    interpretation: string;
    diversificationBenefit: string;
}

// Monthly returns for January to December 2026, in percent. Coins and gold (the PAXG token): month-end closes at
// Binance, the same as in public/data/price-history. S&P 500: Yahoo Finance, checked against FRED.
const BTC_2026 = '-10.2, -14.9, 2.0, 11.8, -3.5, -20.4, 7.3, 25.0, 6.4, -7.2, -23.2, -17.2';
const SCENARIOS = [
    {
        label: 'BTC vs ETH (High)',
        returnsA: BTC_2026,
        returnsB: '-17.5, -19.9, 7.2, 7.2, -11.1, -21.7, 18.5, 32.5, 8.8, -16.0, -26.2, -4.0',
    },
    {
        label: 'BTC vs Gold (Low)',
        returnsA: BTC_2026,
        returnsB: '11.6, 10.9, -12.7, -1.5, -1.8, -11.7, 1.1, 10.0, -6.4, -6.4, -7.3, -1.5',
    },
    {
        label: 'BTC vs S&P500 (Medium)',
        returnsA: BTC_2026,
        returnsB: '1.4, -0.9, -5.1, 10.4, 5.1, -1.1, -0.1, 2.6, -0.5, -0.9, -3.1, -1.1',
    },
] as const;
/** The page opens with it, so that the answer is there before the first number is typed. Reset empties the fields. */
const EXAMPLE = SCENARIOS[0];

function pearsonCorrelation(x: number[], y: number[]): number {
    const n = Math.min(x.length, y.length);
    if (n < 2) return 0;

    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0, sumY2 = 0;
    for (let i = 0; i < n; i++) {
        sumX += x[i];
        sumY += y[i];
        sumXY += x[i] * y[i];
        sumX2 += x[i] * x[i];
        sumY2 += y[i] * y[i];
    }

    const numerator = n * sumXY - sumX * sumY;
    const denominator = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
    if (denominator === 0) return 0;
    return numerator / denominator;
}

function getInterpretation(r: number, lang: string): string {
    const abs = Math.abs(r);
    if (abs >= 0.8) return r > 0 ? getUiString(lang, 'Strong Positive') : getUiString(lang, 'Strong Negative');
    if (abs >= 0.5) return r > 0 ? getUiString(lang, 'Moderate Positive') : getUiString(lang, 'Moderate Negative');
    if (abs >= 0.2) return r > 0 ? getUiString(lang, 'Weak Positive') : getUiString(lang, 'Weak Negative');
    return getUiString(lang, 'Very Weak / No Correlation');
}

function getDiversificationBenefit(r: number, lang: string): string {
    // A negative r is a HEDGE, not independence — only r near zero means the assets move
    // independently. Before 2026-08-24 everything below +0.2 (down to a perfect -1) was
    // described as "assets move independently", which is the opposite of what it means.
    if (r <= -0.5) return getUiString(lang, 'Strong hedge. The assets move in opposite directions — one tends to rise when the other falls.');
    if (r < -0.2) return getUiString(lang, 'Partial hedge. The assets often move in opposite directions.');
    if (r < 0.2) return getUiString(lang, 'Excellent diversification benefit. Assets move independently.');
    if (r < 0.5) return getUiString(lang, 'Good diversification benefit. Moderate independence between assets.');
    if (r < 0.8) return getUiString(lang, 'Limited diversification. Assets tend to move together.');
    return getUiString(lang, 'Poor diversification. Assets are highly correlated.');
}

function parseReturns(str: string): number[] {
    return str.split(',')
        .map((s) => parseFloat(s.trim()))
        .filter((n) => isFinite(n));
}

function CryptoCorrelationCalculator({ lang = 'en' }: { lang?: string }) {
    const [returnsA, setReturnsA] = useState<string>(EXAMPLE.returnsA);
    const [returnsB, setReturnsB] = useState<string>(EXAMPLE.returnsB);

    const applyScenario = (s: (typeof SCENARIOS)[number]) => {
        setReturnsA(s.returnsA);
        setReturnsB(s.returnsB);
    };
    const isScenarioActive = (s: (typeof SCENARIOS)[number]) =>
        returnsA === s.returnsA && returnsB === s.returnsB;

    const results = useMemo<Results | null>(() => {
        const a = parseReturns(returnsA);
        const b = parseReturns(returnsB);
        const n = Math.min(a.length, b.length);
        if (n < 2) return null;

        const correlation = pearsonCorrelation(a, b);
        const rSquared = correlation * correlation;
        const interpretation = getInterpretation(correlation, lang);
        const diversificationBenefit = getDiversificationBenefit(correlation, lang);

        return { correlation, rSquared, interpretation, diversificationBenefit };
    }, [returnsA, returnsB, lang]);

    const reset = () => {
        setReturnsA(''); setReturnsB('');
    };

    const getCorrelationColor = (r: number): string => {
        if (r >= 0.5) return 'var(--color-accent-green)';
        if (r >= 0) return 'var(--color-accent-amber)';
        return 'var(--color-accent-red)';
    };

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
                        <span className="input-hint">{getUiString(lang, 'Real monthly returns for 2026. Gold is the PAXG token.')}</span>
                    </div>

                    <div className="input-group">
                        <label htmlFor="corr-returns-a"><BarChart3 size={14} /> {getUiString(lang, 'Asset A Returns (%, comma-separated)')}</label>
                        <textarea
                            id="corr-returns-a"
                            value={returnsA}
                            onChange={(e) => setReturnsA(e.target.value)}
                            rows={3}
                            placeholder="-10.2, -14.9, 2.0, 11.8, ..."
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="corr-returns-b"><BarChart3 size={14} /> {getUiString(lang, 'Asset B Returns (%, comma-separated)')}</label>
                        <textarea
                            id="corr-returns-b"
                            value={returnsB}
                            onChange={(e) => setReturnsB(e.target.value)}
                            rows={3}
                            placeholder="-17.5, -19.9, 7.2, 7.2, ..."
                        />
                    </div>

                    <div className="input-group">
                        <span className="input-hint" style={{ display: 'block', marginTop: 0 }}>
                            {getUiString(lang, 'Data Points')}: {parseReturns(returnsA).length} / {parseReturns(returnsB).length}
                        </span>
                    </div>

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Enter monthly return percentages to measure asset correlation.')}
                    </span>
                </div>

                <div className="calc-results-panel">
                    {results ? (
                        <>
                            <div className="result-hero profit">
                                <span className="result-hero-label">
                                    {getUiString(lang, 'Pearson Correlation')}
                                </span>
                                <span className="result-hero-value" style={{ color: getCorrelationColor(results.correlation) }}>
                                    <TrendingUp size={28} />
                                    {fmtFixed(results.correlation, 4, lang)}
                                </span>
                                <span className="result-hero-roi profit">
                                    {results.interpretation}
                                </span>
                            </div>

                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Correlation (r)')}</span>
                                    <span className="result-value">{fmtFixed(results.correlation, 4, lang)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'R-Squared (R\u00B2)')}</span>
                                    <span className="result-value">{(results.rSquared * 100).toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Interpretation')}</span>
                                    <span className="result-value">{results.interpretation}</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Diversification Benefit')}</strong></span>
                                    <span className="result-value" style={{ maxWidth: '60%', textAlign: 'right' }}>
                                        {results.diversificationBenefit}
                                    </span>
                                </div>
                            </div>

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'Correlation is based on historical data and does not guarantee future co-movement. Crypto correlations can shift rapidly during market stress.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon"><BarChart3 size={40} /></div>
                            <h2>{getUiString(lang, 'Calculate Asset Correlation')}</h2>
                            <p>{getUiString(lang, 'Enter monthly returns for two assets to compute their Pearson correlation coefficient.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(CryptoCorrelationCalculator);
