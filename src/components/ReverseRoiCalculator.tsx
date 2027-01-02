import { getUiString } from '../i18n/ui-strings';
import { useState, useMemo } from 'react';
import {
    DollarSign, TrendingUp, Target, Info, RotateCcw, BarChart3,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtCoinPrice, fmtCompactUsd, loc, fmtFixed, fmtPreset } from '../i18n/format';
import CoinSearch from './CoinSearch';
import type { Coin } from '../data/coins';
import { useCoinPrice } from '../utils/useCoinPrice';
import { getCoinMarket } from '../utils/market-cap';

interface CoinMarketData {
    price: number;
    marketCap: number;
}

interface Results {
    coinsHeld: number;
    requiredPrice: number;
    growthMultiplier: number;
    growthPercent: number;
    currentPrice: number;
    investment: number;
    targetProfit: number;
    totalTarget: number;
    requiredMarketCap: number | null;
    currentMarketCap: number | null;
    probability: { label: string; color: string };
    milestones: { multiplier: number; label: string; value: number }[];
}

const INVESTMENT_PILLS = [
    { label: '$1K', value: 1000 },
    { label: '$5K', value: 5000 },
    { label: '$10K', value: 10000 },
    { label: '$25K', value: 25000 },
    { label: '$50K', value: 50000 },
];

const PROFIT_PILLS = [
    { label: '$10K', value: 10000 },
    { label: '$50K', value: 50000 },
    { label: '$100K', value: 100000 },
    { label: '$500K', value: 500000 },
    { label: '$1M', value: 1000000 },
];
const CURRENT_PRICE_PILLS = ['0.01', '0.1', '1', '10', '100'];
const REVERSE_ROI_SCENARIOS = [
    {
        label: '$10k -> +$100k',
        investmentAmount: '10000',
        targetProfit: '100000',
        currentPrice: '1',
        selectedInvestmentPill: '$10K',
        selectedProfitPill: '$100K',
    },
    {
        label: '$5k -> +$50k',
        investmentAmount: '5000',
        targetProfit: '50000',
        currentPrice: '0.1',
        selectedInvestmentPill: '$5K',
        selectedProfitPill: '$50K',
    },
    {
        label: '$25k -> +$500k',
        investmentAmount: '25000',
        targetProfit: '500000',
        currentPrice: '10',
        selectedInvestmentPill: '$25K',
        selectedProfitPill: '$500K',
    },
] as const;
/** The page opens with it, so that the answer is there before the first number is typed. Reset empties the fields. */
const EXAMPLE = REVERSE_ROI_SCENARIOS[0];

const MILESTONE_MULTIPLIERS = [
    { multiplier: 2, label: '2x' },
    { multiplier: 5, label: '5x' },
    { multiplier: 10, label: '10x' },
    { multiplier: 25, label: '25x' },
    { multiplier: 50, label: '50x' },
    { multiplier: 100, label: '100x' },
];

// Reference caps for the "required market cap" comparison, CoinGecko 2026-12-10. Keep sorted descending.
const TOP_COINS_REFERENCE = [
    { name: 'Bitcoin', cap: 1_000_000_000_000 },
    { name: 'Ethereum', cap: 183_000_000_000 },
    { name: 'BNB', cap: 59_000_000_000 },
    { name: 'XRP', cap: 52_000_000_000 },
    { name: 'Solana', cap: 36_000_000_000 },
];

function getProbability(multiplier: number): { label: string; color: string } {
    if (multiplier < 2) return { label: 'Very Likely', color: 'var(--color-accent-green)' };
    if (multiplier < 5) return { label: 'Possible', color: 'var(--color-accent-green)' };
    if (multiplier < 10) return { label: 'Challenging', color: 'var(--color-accent-amber)' };
    if (multiplier < 50) return { label: 'Unlikely', color: 'var(--color-accent-orange)' };
    if (multiplier < 100) return { label: 'Very Unlikely', color: 'var(--color-accent-red)' };
    return { label: 'Extremely Unlikely', color: 'var(--color-accent-red)' };
}

function ReverseRoiCalculator({ lang = 'en' }: { lang?: string }) {
    const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
    const [coinMarketData, setCoinMarketData] = useState<CoinMarketData | null>(null);

    const [investmentAmount, setInvestmentAmount] = useState<string>(EXAMPLE.investmentAmount);
    const [targetProfit, setTargetProfit] = useState<string>(EXAMPLE.targetProfit);
    const [currentPrice, setCurrentPrice] = useState<string>(EXAMPLE.currentPrice);
    const [selectedInvestmentPill, setSelectedInvestmentPill] = useState<string>(EXAMPLE.selectedInvestmentPill);
    const [selectedProfitPill, setSelectedProfitPill] = useState<string>(EXAMPLE.selectedProfitPill);


    // Select a coin and fetch its price + market cap
    /** `keepFields`: coming back to the page or opening a shared link, where the fields hold the visitor's own numbers. */
    const quote = useCoinPrice(lang, getCoinMarket);
    const selectCoin = async (coin: Coin, keepFields = false) => {
        setSelectedCoin(coin);
        setCoinMarketData(null);
        const now = await quote.load(coin, keepFields ? undefined : setCurrentPrice);
        if (now) setCoinMarketData(now);
    };

    const typeCurrentPrice = (value: string) => { quote.cancel(); setCurrentPrice(value); };
    const clearCoin = () => { setSelectedCoin(null); quote.cancel(); setCoinMarketData(null); };
    const applyScenario = (scenario: (typeof REVERSE_ROI_SCENARIOS)[number]) => {
        clearCoin();
        setInvestmentAmount(scenario.investmentAmount);
        setTargetProfit(scenario.targetProfit);
        setCurrentPrice(scenario.currentPrice);
        setSelectedInvestmentPill(scenario.selectedInvestmentPill);
        setSelectedProfitPill(scenario.selectedProfitPill);
    };
    const isScenarioActive = (scenario: (typeof REVERSE_ROI_SCENARIOS)[number]) => (
        investmentAmount === scenario.investmentAmount
        && targetProfit === scenario.targetProfit
        && currentPrice === scenario.currentPrice
    );

    // Calculate results
    const results = useMemo<Results | null>(() => {
        const investment = parseFloat(investmentAmount);
        const profit = parseFloat(targetProfit);
        const price = parseFloat(currentPrice);

        if (isNaN(investment) || isNaN(profit) || isNaN(price) || investment <= 0 || profit <= 0 || price <= 0) {
            return null;
        }

        const coinsHeld = investment / price;
        const totalTarget = investment + profit;
        const requiredPrice = totalTarget / coinsHeld;
        const growthMultiplier = requiredPrice / price;
        const growthPercent = (growthMultiplier - 1) * 100;

        let requiredMarketCap: number | null = null;
        let currentMarketCap: number | null = null;
        if (coinMarketData && coinMarketData.marketCap) {
            currentMarketCap = coinMarketData.marketCap;
            requiredMarketCap = (requiredPrice / coinMarketData.price) * coinMarketData.marketCap;
        }

        const probability = getProbability(growthMultiplier);

        const milestones = MILESTONE_MULTIPLIERS.map((m) => ({
            multiplier: m.multiplier,
            label: m.label,
            value: investment * m.multiplier,
        }));

        return {
            coinsHeld,
            requiredPrice,
            growthMultiplier,
            growthPercent,
            currentPrice: price,
            investment,
            targetProfit: profit,
            totalTarget,
            requiredMarketCap,
            currentMarketCap,
            probability,
            milestones,
        };
    }, [investmentAmount, targetProfit, currentPrice, coinMarketData]);

    const handleInvestmentPill = (label: string, value: number) => {
        setSelectedInvestmentPill(label);
        setInvestmentAmount(String(value));
    };

    const handleProfitPill = (label: string, value: number) => {
        setSelectedProfitPill(label);
        setTargetProfit(String(value));
    };

    const handleInvestmentInput = (value: string) => {
        setInvestmentAmount(value);
        setSelectedInvestmentPill('');
    };

    const handleProfitInput = (value: string) => {
        setTargetProfit(value);
        setSelectedProfitPill('');
    };

    const reset = () => {
        setInvestmentAmount('');
        setTargetProfit('');
        setCurrentPrice('');
        setSelectedInvestmentPill('');
        setSelectedProfitPill('');
        setCoinMarketData(null);
        clearCoin();
    };

    const formatUSD = (n: number) =>
        new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(n);

    const formatPrice = (n: number) => fmtCoinPrice(n, lang);

    const formatBigNumber = (n: number) => fmtCompactUsd(n, lang);

    const formatCompact = (n: number) => (n >= 1_000 ? fmtCompactUsd(n, lang, 1) : formatUSD(n));

    // The reference list runs from the largest coin down: name the one that is close, else the next larger one.
    const getMarketCapComparison = (requiredCap: number): string => {
        const fill = (key: string, name: string, cap: number) =>
            getUiString(lang, key).replace('{coin}', name).replace('{cap}', formatBigNumber(cap));
        const near = TOP_COINS_REFERENCE.find((c) => requiredCap >= c.cap * 0.8 && requiredCap <= c.cap * 1.2);
        if (near) return fill("about the same as {coin}'s market cap ({cap})", near.name, near.cap);
        const larger = [...TOP_COINS_REFERENCE].reverse().find((c) => requiredCap < c.cap);
        if (larger) return fill("less than {coin}'s market cap ({cap})", larger.name, larger.cap);
        const btc = TOP_COINS_REFERENCE[0];
        return getUiString(lang, "{n} times Bitcoin's market cap ({cap})")
            .replace('{n}', (requiredCap / btc.cap).toLocaleString(loc(lang), { maximumFractionDigits: 1 }))
            .replace('{cap}', formatBigNumber(btc.cap));
    };

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Left: Input Panel */}
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {REVERSE_ROI_SCENARIOS.map((scenario) => (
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

                    {/* Coin Search */}
                    <CoinSearch
                        lang={lang} id="reverse-roi-coin-search" label={getUiString(lang, 'Cryptocurrency (optional)')}
                        coin={selectedCoin} onPick={selectCoin} onClear={clearCoin}
                        share="coin" onRestore={(coin) => { if (coin) void selectCoin(coin, true); else clearCoin(); }} note={quote.note}
                    />

                    {/* Current Token Price */}
                    <div className="input-group">
                        <label htmlFor="reverse-roi-price">
                            <DollarSign size={14} />
                            {getUiString(lang, 'Current Token Price')}
                            {quote.live && (
                                <span className="label-hint">{getUiString(lang, 'Auto-filled')}</span>
                            )}
                        </label>
                        <div className="pills-row">
                            {CURRENT_PRICE_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${currentPrice === preset ? 'active' : ''}`} aria-pressed={currentPrice === preset}
                                    onClick={() => typeCurrentPrice(preset)}
                                >
                                    ${fmtPreset(preset, lang)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input
                                type="number" inputMode="decimal"
                                value={currentPrice}
                                onChange={(e) => typeCurrentPrice(e.target.value)}
                                placeholder=""
                                id="reverse-roi-price"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Investment Amount */}
                    <div className="input-group">
                        <label htmlFor="reverse-roi-investment">
                            <DollarSign size={14} />
                            {getUiString(lang, 'Current Investment Amount')}
                        </label>
                        <div className="pills-row">
                            {INVESTMENT_PILLS.map((p) => (
                                <button
                                    key={p.label}
                                    className={`pill-btn ${selectedInvestmentPill === p.label ? 'active' : ''}`} aria-pressed={selectedInvestmentPill === p.label}
                                    onClick={() => handleInvestmentPill(p.label, p.value)}
                                >
                                    {getUiString(lang, p.label)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={investmentAmount}
                                onChange={(e) => handleInvestmentInput(e.target.value)}
                                placeholder=""
                                id="reverse-roi-investment"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Target Profit */}
                    <div className="input-group">
                        <label htmlFor="reverse-roi-target">
                            <Target size={14} />
                            {getUiString(lang, 'Target Profit')}
                        </label>
                        <div className="pills-row">
                            {PROFIT_PILLS.map((p) => (
                                <button
                                    key={p.label}
                                    className={`pill-btn ${selectedProfitPill === p.label ? 'active' : ''}`} aria-pressed={selectedProfitPill === p.label}
                                    onClick={() => handleProfitPill(p.label, p.value)}
                                >
                                    {getUiString(lang, p.label)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={targetProfit}
                                onChange={(e) => handleProfitInput(e.target.value)}
                                placeholder=""
                                id="reverse-roi-target"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Reset Button */}
                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} />
                        {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Use price, investment, and target presets for quick planning.')}
                    </span>
                </div>

                {/* Right: Results Panel */}
                <div className="calc-results-panel">
                    {results ? (
                        <>
                            {/* Hero: Required Price */}
                            <div className="result-hero profit">
                                <span className="result-hero-label">
                                    {getUiString(lang, 'Required Token Price')}
                                </span>
                                <span className="result-hero-value">
                                    <TrendingUp size={28} />
                                    {formatPrice(results.requiredPrice)}
                                </span>
                                <span className="result-hero-roi profit">
                                    {fmtFixed(results.growthMultiplier, 2, lang)}x {getUiString(lang, 'growth needed')}
                                </span>
                            </div>

                            {/* Probability Indicator */}
                            <div
                                style={{
                                    textAlign: 'center',
                                    padding: '10px 16px',
                                    borderRadius: '8px',
                                    background: 'var(--color-bg-card)',
                                    border: '1px solid var(--color-border)',
                                    marginBottom: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px',
                                }}
                            >
                                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                                    {getUiString(lang, 'Probability:')}
                                </span>
                                <span
                                    style={{
                                        fontSize: '0.9rem',
                                        fontWeight: 700,
                                        color: results.probability.color,
                                    }}
                                >
                                    {getUiString(lang, results.probability.label)}
                                </span>
                                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                                    ({fmtFixed(results.growthMultiplier, 1, lang)}x)
                                </span>
                            </div>

                            {/* Breakdown */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Current Price')}</span>
                                    <span className="result-value">{formatPrice(results.currentPrice)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Required Price')}</span>
                                    <span className="result-value profit">{formatPrice(results.requiredPrice)}</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Growth Needed')}</strong></span>
                                    <span className="result-value profit">
                                        <strong>{fmtFixed(results.growthMultiplier, 2, lang)}x / +{results.growthPercent.toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</strong>
                                    </span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Coins Held')}</span>
                                    <span className="result-value">
                                        {results.coinsHeld < 1
                                            ? fmtFixed(results.coinsHeld, 6, lang)
                                            : results.coinsHeld.toLocaleString(loc(lang), { maximumFractionDigits: 4 })}
                                        {selectedCoin && ` ${selectedCoin.symbol.toUpperCase()}`}
                                    </span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Investment')}</span>
                                    <span className="result-value">{formatUSD(results.investment)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Target Profit')}</span>
                                    <span className="result-value profit">+{formatUSD(results.targetProfit)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Investment Value at Target')}</strong></span>
                                    <span className="result-value profit">
                                        <strong>{formatUSD(results.totalTarget)}</strong>
                                    </span>
                                </div>
                            </div>

                            {/* Market Cap Insight */}
                            {results.requiredMarketCap && results.currentMarketCap && (
                                <div
                                    style={{
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        background: 'var(--color-bg-card)',
                                        border: '1px solid var(--color-border)',
                                        marginBottom: '16px',
                                        fontSize: '0.8rem',
                                        color: 'var(--color-text-secondary)',
                                        lineHeight: 1.5,
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px', fontWeight: 600, color: 'var(--color-text)', fontSize: '0.85rem' }}>
                                        <BarChart3 size={14} />
                                        {getUiString(lang, 'Market Cap Analysis')}
                                    </div>
                                    <div style={{ marginBottom: '4px' }}>
                                        {getUiString(lang, 'Current market cap:')} <strong>{formatBigNumber(results.currentMarketCap)}</strong>
                                    </div>
                                    <div style={{ marginBottom: '4px' }}>
                                        {getUiString(lang, 'Required market cap:')} <strong style={{ color: 'var(--color-primary-text)' }}>{formatBigNumber(results.requiredMarketCap)}</strong>
                                    </div>
                                    {(() => {
                                        const comparison = getMarketCapComparison(results.requiredMarketCap!);
                                        return comparison ? (
                                            <div style={{ marginTop: '6px', fontStyle: 'italic', color: 'var(--color-text-muted)' }}>
                                                {getUiString(lang, 'This would be')} {comparison}.
                                            </div>
                                        ) : null;
                                    })()}
                                </div>
                            )}

                            {/* Milestone Table */}
                            <div style={{ marginTop: '4px' }}>
                                <h2 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '10px', color: 'var(--color-text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <TrendingUp size={16} />
                                    {getUiString(lang, 'Investment Milestones')}
                                </h2>
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                                        <thead>
                                            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                                                <th style={{ padding: '8px', textAlign: 'left', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Growth')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Token Price')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Your Investment Worth')}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {results.milestones.map((m) => {
                                                const milestonePrice = results.currentPrice * m.multiplier;
                                                const isTarget = Math.abs(m.multiplier - results.growthMultiplier) / results.growthMultiplier < 0.15;
                                                return (
                                                    <tr
                                                        key={m.label}
                                                        style={{
                                                            borderBottom: '1px solid var(--color-border)',
                                                            background: isTarget ? 'rgba(99,102,241,0.06)' : 'transparent',
                                                        }}
                                                    >
                                                        <td style={{ padding: '8px', fontWeight: isTarget ? 700 : 500, color: isTarget ? 'var(--color-primary-text)' : 'var(--color-text)' }}>
                                                            {m.label}
                                                        </td>
                                                        <td style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-secondary)' }}>
                                                            {formatPrice(milestonePrice)}
                                                        </td>
                                                        <td style={{ padding: '8px', textAlign: 'right', fontWeight: 500, color: 'var(--color-accent-green)' }}>
                                                            {formatCompact(m.value)}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Disclaimer */}
                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'For informational purposes only. Not financial advice. Cryptocurrency investments are highly volatile and carry significant risk. Past performance does not guarantee future results. Never invest more than you can afford to lose.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon">
                                <Target size={40} />
                            </div>
                            <h2>{getUiString(lang, 'Reverse ROI Calculator')}</h2>
                            <p>{getUiString(lang, 'Enter your investment amount, target profit, and current token price to see the required price growth to reach your goal.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(ReverseRoiCalculator);
