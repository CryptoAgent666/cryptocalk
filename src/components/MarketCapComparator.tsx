import { getUiString } from '../i18n/ui-strings';
import { useState, useEffect } from 'react';
import {
    TrendingUp,
    Info,
    RotateCcw,
    BarChart3,
    ArrowRightLeft,
    Share2,
    Loader2,
    Zap,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtCoinPrice, fmtCompact, fmtCompactUsd, loc, fmtFixed } from '../i18n/format';
import CoinSearch from './CoinSearch';
import { coinById, type Coin } from '../data/coins';
import { useCoinPrice } from '../utils/useCoinPrice';
import { getCoinMarket, getMarketCaps, storedCap, storedMarket, type CoinMarket } from '../utils/market-cap';

interface CoinData {
    id: string;
    name: string;
    symbol: string;
    price: number;
    marketCap: number;
    circulatingSupply: number;
}

interface ComparisonRow {
    name: string;
    symbol: string;
    marketCap: number;
    hypotheticalPrice: number;
    multiplier: number;
}

const TOP_COINS = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
    { id: 'binancecoin', name: 'BNB', symbol: 'BNB' },
    { id: 'solana', name: 'Solana', symbol: 'SOL' },
    { id: 'ripple', name: 'XRP', symbol: 'XRP' },
    { id: 'cardano', name: 'Cardano', symbol: 'ADA' },
    { id: 'dogecoin', name: 'Dogecoin', symbol: 'DOGE' },
    { id: 'polkadot', name: 'Polkadot', symbol: 'DOT' },
    { id: 'avalanche-2', name: 'Avalanche', symbol: 'AVAX' },
    { id: 'polygon-ecosystem-token', name: 'Polygon', symbol: 'POL' },
];

const QUICK_SCENARIOS = [
    { targetId: 'dogecoin', targetLabel: 'DOGE', refId: 'ethereum', refLabel: 'ETH' },
    { targetId: 'solana', targetLabel: 'SOL', refId: 'bitcoin', refLabel: 'BTC' },
    { targetId: 'shiba-inu', targetLabel: 'SHIB', refId: 'binancecoin', refLabel: 'BNB' },
    { targetId: 'cardano', targetLabel: 'ADA', refId: 'ethereum', refLabel: 'ETH' },
    { targetId: 'ripple', targetLabel: 'XRP', refId: 'bitcoin', refLabel: 'BTC' },
];

const dataOf = (coin: Coin, { price, marketCap, supply }: CoinMarket): CoinData => ({ id: coin.id, name: coin.name, symbol: coin.symbol, price, marketCap, circulatingSupply: supply });
/** The page opens with the first scenario: stored figures at once, live ones a moment later. */
const EXAMPLE = { target: coinById(QUICK_SCENARIOS[0].targetId)!, ref: coinById(QUICK_SCENARIOS[0].refId)! };
const stored = (coin: Coin): CoinData | null => { const market = storedMarket(coin.id); return market && dataOf(coin, market); };

function MarketCapComparator({ lang = 'en' }: { lang?: string }) {
    // Target coin (A) state
    const [targetCoin, setTargetCoin] = useState<Coin | null>(EXAMPLE.target);
    const [targetData, setTargetData] = useState<CoinData | null>(() => stored(EXAMPLE.target));

    // Reference coin (B) state
    const [refCoin, setRefCoin] = useState<Coin | null>(EXAMPLE.ref);
    const [refData, setRefData] = useState<CoinData | null>(() => stored(EXAMPLE.ref));

    const [top, setTop] = useState<{ caps: Record<string, number>; stale: number | null }>(() => ({ caps: Object.fromEntries(TOP_COINS.map((coin) => [coin.id, storedCap(coin.id)])), stale: null }));

    // Market caps for the table under the answer
    useEffect(() => {
        let mounted = true;
        void getMarketCaps(TOP_COINS.map((coin) => coin.id)).then((answer) => { if (mounted) setTop(answer); });
        return () => { mounted = false; };
    }, []);

    const targetQuote = useCoinPrice(lang, getCoinMarket);
    const refQuote = useCoinPrice(lang, getCoinMarket);

    useEffect(() => {
        void targetQuote.load(EXAMPLE.target).then((now) => { if (now) setTargetData(dataOf(EXAMPLE.target, now)); });
        void refQuote.load(EXAMPLE.ref).then((now) => { if (now) setRefData(dataOf(EXAMPLE.ref, now)); });
    }, []);

    const selectTargetCoin = async (coin: Coin) => {
        setTargetCoin(coin);
        setTargetData(null);
        const now = await targetQuote.load(coin);
        if (now) setTargetData(dataOf(coin, now));
    };

    const selectRefCoin = async (coin: Coin) => {
        setRefCoin(coin);
        setRefData(null);
        const now = await refQuote.load(coin);
        if (now) setRefData(dataOf(coin, now));
    };

    const clearTargetCoin = () => { setTargetCoin(null); setTargetData(null); targetQuote.cancel(); };
    const clearRefCoin = () => { setRefCoin(null); setRefData(null); refQuote.cancel(); };

    const isActive = (scenario: typeof QUICK_SCENARIOS[0]) => targetCoin?.id === scenario.targetId && refCoin?.id === scenario.refId;
    const handleQuickScenario = (scenario: typeof QUICK_SCENARIOS[0]) => {
        const coin = (id: string, symbol: string) => coinById(id) ?? { id, name: symbol, symbol };
        void selectTargetCoin(coin(scenario.targetId, scenario.targetLabel));
        void selectRefCoin(coin(scenario.refId, scenario.refLabel));
    };

    // Calculations
    const hypotheticalPrice = targetData && refData && targetData.circulatingSupply > 0
        ? refData.marketCap / targetData.circulatingSupply
        : null;

    const growthMultiplier = hypotheticalPrice && targetData && targetData.price > 0
        ? hypotheticalPrice / targetData.price
        : null;

    const hasResults = hypotheticalPrice !== null && growthMultiplier !== null;

    // Comparison table rows
    const comparisonRows: ComparisonRow[] = targetData && targetData.circulatingSupply > 0
        ? TOP_COINS
            .filter(c => c.id !== targetData.id && top.caps[c.id] > 0)
            .map(c => {
                const cap = top.caps[c.id];
                const hypPrice = cap / targetData.circulatingSupply;
                const mult = targetData.price > 0 ? hypPrice / targetData.price : 0;
                return {
                    name: c.name,
                    symbol: c.symbol,
                    marketCap: cap,
                    hypotheticalPrice: hypPrice,
                    multiplier: mult,
                };
            })
        : [];

    const reset = () => {
        clearTargetCoin();
        clearRefCoin();
    };

    const formatPrice = (n: number) => fmtCoinPrice(n, lang);

    const formatBigNumber = (n: number) => fmtCompactUsd(n, lang);

    const formatSupply = (n: number) => fmtCompact(n, lang);

    const shareOnX = () => {
        if (!targetData || !refData || !hypotheticalPrice || !growthMultiplier) return;
        const text = getUiString(lang, "If {target} had {ref}'s market cap, its price would be {price}: {n} times today's.")
            .replace('{target}', targetData.symbol.toUpperCase())
            .replace('{ref}', refData.symbol.toUpperCase())
            .replace('{price}', formatPrice(hypotheticalPrice))
            .replace('{n}', growthMultiplier.toLocaleString(loc(lang), { maximumFractionDigits: 1 }))
            + '\n\nCryptoCalk.com';
        try { window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_system'); } catch { window.location.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`; }
    };

    const isFetching = (targetCoin !== null && !targetData) || (refCoin !== null && !refData);

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Left: Input Panel */}
                <div className="calc-input-panel">
                    {/* Target Coin (A) Search */}
                    <CoinSearch
                        lang={lang} id="mcc-target-search" label={getUiString(lang, 'Target Token (A)')}
                        placeholder={getUiString(lang, 'Search coin (e.g. Dogecoin)...')}
                        coin={targetCoin} onPick={selectTargetCoin} onClear={clearTargetCoin} note={targetQuote.note}
                        share="target" onRestore={(coin) => { if (coin) void selectTargetCoin(coin); else clearTargetCoin(); }}
                    />

                    {/* Target coin info */}
                    {targetData && (
                        <div className="input-group">
                            <label>
                                <Info size={14} />
                                {targetData.symbol.toUpperCase()} — {getUiString(lang, 'Current Data')}
                            </label>
                            <div className="coin-info-grid">
                                <div className="coin-info-item">
                                    <span className="coin-info-label">{getUiString(lang, 'Price')}</span>
                                    <span className="coin-info-value">{formatPrice(targetData.price)}</span>
                                </div>
                                <div className="coin-info-item">
                                    <span className="coin-info-label">{getUiString(lang, 'Market Cap')}</span>
                                    <span className="coin-info-value">{formatBigNumber(targetData.marketCap)}</span>
                                </div>
                                <div className="coin-info-item">
                                    <span className="coin-info-label">{getUiString(lang, 'Supply')}</span>
                                    <span className="coin-info-value">{formatSupply(targetData.circulatingSupply)}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Reference Coin (B) Search */}
                    <CoinSearch
                        lang={lang} id="mcc-ref-search" label={getUiString(lang, 'Reference Token (B)')}
                        placeholder={getUiString(lang, 'Search coin (e.g. Ethereum)...')}
                        coin={refCoin} onPick={selectRefCoin} onClear={clearRefCoin} note={refQuote.note}
                        share="ref" onRestore={(coin) => { if (coin) void selectRefCoin(coin); else clearRefCoin(); }}
                    />

                    {/* Reference coin info */}
                    {refData && (
                        <div className="input-group">
                            <label>
                                <Info size={14} />
                                {refData.symbol.toUpperCase()} — {getUiString(lang, 'Current Data')}
                            </label>
                            <div className="coin-info-grid">
                                <div className="coin-info-item">
                                    <span className="coin-info-label">{getUiString(lang, 'Price')}</span>
                                    <span className="coin-info-value">{formatPrice(refData.price)}</span>
                                </div>
                                <div className="coin-info-item">
                                    <span className="coin-info-label">{getUiString(lang, 'Market Cap')}</span>
                                    <span className="coin-info-value">{formatBigNumber(refData.marketCap)}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick Scenarios */}
                    <div className="input-group">
                        <label>
                            <Zap size={14} />
                            {getUiString(lang, 'Quick Scenarios')}
                        </label>
                        <div className="pills-row">
                            {QUICK_SCENARIOS.map((s, i) => (
                                <button
                                    key={i}
                                    className={`pill-btn ${isActive(s) ? 'active' : ''}`} aria-pressed={isActive(s)}
                                    onClick={() => handleQuickScenario(s)}
                                >
                                    {s.targetLabel} → {s.refLabel}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                </div>

                {/* Right: Results Panel */}
                <div className="calc-results-panel">
                    {hasResults && targetData && refData ? (
                        <>
                            {/* Hero Result */}
                            <div className={`result-hero ${growthMultiplier >= 1 ? 'profit' : 'loss'}`}>
                                <span className="result-hero-label">
                                    {/* One key with placeholders: Russian needs a different word order than "If X had Y's market cap". */}
                                    {getUiString(lang, "If {target} had {ref}'s market cap")
                                        .replace('{target}', targetData.symbol.toUpperCase())
                                        .replace('{ref}', refData.symbol.toUpperCase())}
                                </span>
                                <span className="result-hero-value">
                                    {formatPrice(hypotheticalPrice)}
                                </span>
                                <span className={`result-hero-roi ${growthMultiplier >= 1 ? 'profit' : 'fee'}`}>
                                    <TrendingUp size={16} />
                                    {fmtFixed(growthMultiplier, 2, lang)}x {getUiString(lang, 'from current price')}
                                </span>
                            </div>

                            {/* Breakdown */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Hypothetical Price')}</span>
                                    <span className="result-value profit">{formatPrice(hypotheticalPrice)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Current Price')} ({targetData.symbol.toUpperCase()})</span>
                                    <span className="result-value">{formatPrice(targetData.price)}</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Growth Multiplier')}</span>
                                    <span className={`result-value ${growthMultiplier >= 1 ? 'profit' : 'loss'}`}><strong>{fmtFixed(growthMultiplier, 2, lang)}x</strong></span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Price Change')}</span>
                                    <span className={`result-value ${growthMultiplier >= 1 ? 'profit' : 'loss'}`}>
                                        {growthMultiplier >= 1 ? '+' : ''}{((growthMultiplier - 1) * 100).toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%
                                    </span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{targetData.symbol.toUpperCase()} {getUiString(lang, 'Market Cap')}</span>
                                    <span className="result-value">{formatBigNumber(targetData.marketCap)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{refData.symbol.toUpperCase()} {getUiString(lang, 'Market Cap')}</span>
                                    <span className="result-value">{formatBigNumber(refData.marketCap)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{targetData.symbol.toUpperCase()} {getUiString(lang, 'Circulating Supply')}</span>
                                    <span className="result-value">{formatSupply(targetData.circulatingSupply)}</span>
                                </div>
                            </div>

                            {/* Top Coin Comparison Table */}
                            {comparisonRows.length > 0 && (
                                <div className="result-breakdown">
                                    <div className="result-row" style={{ marginBottom: '4px' }}>
                                        <span className="result-label">
                                            <strong>
                                                <ArrowRightLeft size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                                                {targetData.symbol.toUpperCase()} {getUiString(lang, 'at other market caps')}
                                            </strong>
                                        </span>
                                    </div>
                                    <div className="result-divider" />
                                    {comparisonRows.map((row) => (
                                        <div className="result-row" key={row.symbol}>
                                            <span className="result-label">
                                                {row.name} ({formatBigNumber(row.marketCap)})
                                            </span>
                                            <span className="result-value">
                                                {formatPrice(row.hypotheticalPrice)}
                                                <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', marginLeft: '4px' }}>
                                                    ({fmtFixed(row.multiplier, 1, lang)}x)
                                                </span>
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Share Button */}
                            <button
                                className="pill-btn active"
                                onClick={shareOnX}
                                style={{ width: '100%', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', margin: '12px 0' }}
                            >
                                <Share2 size={14} />
                                {getUiString(lang, 'Share on X')}
                            </button>

                            {/* Disclaimer */}
                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'For informational purposes only. Not financial advice. Market cap comparisons are hypothetical scenarios.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon">
                                <BarChart3 size={40} />
                            </div>
                            <h2>{getUiString(lang, 'Market Cap Comparator')}</h2>
                            <p>
                                {getUiString(lang, 'Select two coins to compare:')} {getUiString(lang, 'what if the market cap of {a} were that of {b}?')
                                    .replace('{a}', targetCoin?.symbol.toUpperCase() ?? getUiString(lang, 'coin A'))
                                    .replace('{b}', refCoin?.symbol.toUpperCase() ?? getUiString(lang, 'coin B'))}
                                {isFetching && (
                                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '12px', color: 'var(--color-text-muted)' }}>
                                        <Loader2 size={16} className="spin" /> {getUiString(lang, 'Loading coin data...')}
                                    </span>
                                )}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(MarketCapComparator);
