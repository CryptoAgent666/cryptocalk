import { getUiString } from '../i18n/ui-strings';
import { useState, useEffect, useMemo } from 'react';
import {
    DollarSign,
    Info,
    RotateCcw,
    BarChart3,
    ArrowUpDown,
    Target,
    AlertTriangle,
    CheckCircle,
    XCircle,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtCoinPrice, fmtCompact, fmtCompactUsd, fmtFixed, fmtUsdFixed } from '../i18n/format';
import CoinSearch from './CoinSearch';
import type { Coin } from '../data/coins';
import { useCoinPrice } from '../utils/useCoinPrice';
import { getCoinMarket, getMarketCaps, storedCap } from '../utils/market-cap';

interface CoinData {
    id: string;
    name: string;
    symbol: string;
    price: number;
    marketCap: number;
    circulatingSupply: number;
}

interface ComparisonCoin {
    id: string;
    name: string;
    symbol: string;
    marketCap: number;
}

interface Results {
    mode: 'price' | 'marketcap';
    calculatedPrice?: number;
    calculatedMarketCap?: number;
    currentPrice: number;
    currentMarketCap: number;
    circulatingSupply: number;
    growthMultiplier: number;
    realism: 'green' | 'yellow' | 'red';
    realismLabel: string;
    coinName: string;
    coinSymbol: string;
    comparisons: { name: string; symbol: string; marketCap: number; impliedPrice: number; multiplier: number; realism: 'green' | 'yellow' | 'red' }[];
}

const TOP_COMPARISON_COINS: ComparisonCoin[] = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', marketCap: 0 },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', marketCap: 0 },
    { id: 'binancecoin', name: 'BNB', symbol: 'BNB', marketCap: 0 },
    { id: 'solana', name: 'Solana', symbol: 'SOL', marketCap: 0 },
    { id: 'ripple', name: 'XRP', symbol: 'XRP', marketCap: 0 },
];

const QUICK_COMPARE_COINS = [
    { id: 'bitcoin', label: 'BTC', symbol: 'BTC' },
    { id: 'ethereum', label: 'ETH', symbol: 'ETH' },
    { id: 'binancecoin', label: 'BNB', symbol: 'BNB' },
    { id: 'solana', label: 'SOL', symbol: 'SOL' },
    { id: 'ripple', label: 'XRP', symbol: 'XRP' },
];

const TARGET_MARKET_CAP_PRESETS = [1_000_000_000, 10_000_000_000, 100_000_000_000, 1_000_000_000_000];
const TARGET_PRICE_PRESETS = [1, 5, 10, 100];
const SUPPLY_PRESETS = [1_000_000, 10_000_000, 100_000_000, 1_000_000_000];
const MARKET_CAP_SCENARIOS = [
    {
        label: 'Microcap to $1B',
        mode: 'price' as const,
        targetMarketCap: '1000000000',
        targetPrice: '',
        circulatingSupply: '1000000000',
    },
    {
        label: 'Alt to $10B',
        mode: 'price' as const,
        targetMarketCap: '10000000000',
        targetPrice: '',
        circulatingSupply: '100000000',
    },
    {
        label: '$1 Token Check',
        mode: 'marketcap' as const,
        targetMarketCap: '',
        targetPrice: '1',
        circulatingSupply: '1000000000',
    },
] as const;
/** The page opens with it, so that the answer is there before the first number is typed. Reset empties the fields. */
const EXAMPLE = MARKET_CAP_SCENARIOS[0];

function MarketCapCalculator({ lang = 'en' }: { lang?: string }) {
    const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
    const [coinData, setCoinData] = useState<CoinData | null>(null);
    const [mode, setMode] = useState<'price' | 'marketcap'>(EXAMPLE.mode);
    const [targetMarketCap, setTargetMarketCap] = useState<string>(EXAMPLE.targetMarketCap);
    const [targetPrice, setTargetPrice] = useState<string>(EXAMPLE.targetPrice);
    const [circulatingSupply, setCirculatingSupply] = useState<string>(EXAMPLE.circulatingSupply);
    const [topCoins, setTopCoins] = useState<ComparisonCoin[]>(() => TOP_COMPARISON_COINS.map((coin) => ({ ...coin, marketCap: storedCap(coin.id) })));
    const [btcMarketCap, setBtcMarketCap] = useState(() => storedCap('bitcoin'));

    // Market caps of the large coins: for the comparisons and for the verdict against Bitcoin
    useEffect(() => {
        let mounted = true;
        void getMarketCaps(TOP_COMPARISON_COINS.map((coin) => coin.id)).then(({ caps }) => {
            if (!mounted) return;
            setTopCoins(TOP_COMPARISON_COINS.map((coin) => ({ ...coin, marketCap: caps[coin.id] ?? 0 })));
            setBtcMarketCap(caps.bitcoin ?? 0);
        });
        return () => { mounted = false; };
    }, []);

    /** `keepFields`: coming back to the page or opening a shared link, where the fields hold the visitor's own numbers. */
    const quote = useCoinPrice(lang, getCoinMarket);
    const selectCoin = async (coin: Coin, keepFields = false) => {
        setSelectedCoin(coin);
        setCoinData(null);
        if (!keepFields) setCirculatingSupply('');
        const now = await quote.load(coin);
        if (!now) return;
        setCoinData({ id: coin.id, name: coin.name, symbol: coin.symbol, price: now.price, marketCap: now.marketCap, circulatingSupply: now.supply });
        if (!keepFields) setCirculatingSupply(String(Math.round(now.supply)));
    };

    const clearCoin = () => {
        setSelectedCoin(null);
        quote.cancel();
        setCoinData(null);
        setCirculatingSupply('');
        setTargetMarketCap('');
        setTargetPrice('');
    };
    const applyScenario = (scenario: (typeof MARKET_CAP_SCENARIOS)[number]) => {
        clearCoin();
        setMode(scenario.mode);
        setTargetMarketCap(scenario.targetMarketCap);
        setTargetPrice(scenario.targetPrice);
        setCirculatingSupply(scenario.circulatingSupply);
    };
    const isScenarioActive = (scenario: (typeof MARKET_CAP_SCENARIOS)[number]) => (
        mode === scenario.mode
        && targetMarketCap === scenario.targetMarketCap
        && targetPrice === scenario.targetPrice
        && circulatingSupply === scenario.circulatingSupply
    );

    const getRealism = (targetCap: number): { realism: 'green' | 'yellow' | 'red'; label: string } => {
        if (btcMarketCap <= 0) return { realism: 'yellow', label: getUiString(lang, 'Unable to determine') };
        if (targetCap <= btcMarketCap) return { realism: 'green', label: getUiString(lang, 'Achievable — within current BTC market cap') };
        if (targetCap <= btcMarketCap * 2) return { realism: 'yellow', label: getUiString(lang, 'Ambitious — exceeds BTC market cap') };
        return { realism: 'red', label: getUiString(lang, 'Extremely unlikely — exceeds 2x BTC market cap') };
    };

    const results = useMemo<Results | null>(() => {
        const supply = parseFloat(circulatingSupply);
        if (isNaN(supply) || supply <= 0) {
            return null;
        }

        const currentPrice = coinData?.price || 0;
        const currentMarketCap = coinData?.marketCap || 0;

        if (mode === 'price') {
            // User enters target market cap -> get price
            const tmc = parseFloat(targetMarketCap);
            if (isNaN(tmc) || tmc <= 0) {
                return null;
            }
            const calcPrice = tmc / supply;
            const multiplier = currentMarketCap > 0 ? tmc / currentMarketCap : 0;
            const { realism, label } = getRealism(tmc);

            const comparisons = topCoins
                .filter(c => c.marketCap > 0 && c.id !== selectedCoin?.id)
                .map(c => {
                    const impliedPrice = c.marketCap / supply;
                    const mult = currentMarketCap > 0 ? c.marketCap / currentMarketCap : 0;
                    const r = getRealism(c.marketCap);
                    return {
                        name: c.name,
                        symbol: c.symbol,
                        marketCap: c.marketCap,
                        impliedPrice,
                        multiplier: mult,
                        realism: r.realism,
                    };
                });

            return {
                mode: 'price',
                calculatedPrice: calcPrice,
                currentPrice,
                currentMarketCap,
                circulatingSupply: supply,
                growthMultiplier: multiplier,
                realism,
                realismLabel: label,
                coinName: coinData?.name || selectedCoin?.name || 'Unknown',
                coinSymbol: coinData?.symbol || selectedCoin?.symbol || '???',
                comparisons,
            };
        } else {
            // User enters target price -> get market cap
            const tp = parseFloat(targetPrice);
            if (isNaN(tp) || tp <= 0) {
                return null;
            }
            const calcMC = tp * supply;
            const multiplier = currentMarketCap > 0 ? calcMC / currentMarketCap : 0;
            const { realism, label } = getRealism(calcMC);

            const comparisons = topCoins
                .filter(c => c.marketCap > 0 && c.id !== selectedCoin?.id)
                .map(c => {
                    const impliedPrice = c.marketCap / supply;
                    const mult = currentMarketCap > 0 ? c.marketCap / currentMarketCap : 0;
                    const r = getRealism(c.marketCap);
                    return {
                        name: c.name,
                        symbol: c.symbol,
                        marketCap: c.marketCap,
                        impliedPrice,
                        multiplier: mult,
                        realism: r.realism,
                    };
                });

            return {
                mode: 'marketcap',
                calculatedMarketCap: calcMC,
                currentPrice,
                currentMarketCap,
                circulatingSupply: supply,
                growthMultiplier: multiplier,
                realism,
                realismLabel: label,
                coinName: coinData?.name || selectedCoin?.name || 'Unknown',
                coinSymbol: coinData?.symbol || selectedCoin?.symbol || '???',
                comparisons,
            };
        }
    }, [mode, targetMarketCap, targetPrice, circulatingSupply, coinData, selectedCoin, topCoins, btcMarketCap]);

    const handleQuickCompare = (compareId: string) => {
        const coin = topCoins.find(c => c.id === compareId);
        if (!coin || coin.marketCap <= 0) return;
        if (mode === 'price') {
            setTargetMarketCap(String(Math.round(coin.marketCap)));
        } else {
            const supply = parseFloat(circulatingSupply);
            if (!isNaN(supply) && supply > 0) {
                setTargetPrice(String(coin.marketCap / supply));
            }
        }
    };

    const reset = () => {
        setMode('price');
        setTargetMarketCap('');
        setTargetPrice('');
        setCirculatingSupply('');
        clearCoin();
    };

    const formatUSD = (n: number) => {
        if (Math.abs(n) < 0.01 && n !== 0) {
            return fmtUsdFixed(n, 8, lang);
        }
        return new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(n);
    };

    const formatPrice = (n: number) => fmtCoinPrice(n, lang);

    const formatBigNumber = (n: number) => fmtCompactUsd(n, lang);

    const formatSupply = (n: number) => fmtCompact(n, lang);

    const getRealismIcon = (realism: 'green' | 'yellow' | 'red') => {
        switch (realism) {
            case 'green': return <CheckCircle size={16} />;
            case 'yellow': return <AlertTriangle size={16} />;
            case 'red': return <XCircle size={16} />;
        }
    };

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Left: Input Panel */}
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {MARKET_CAP_SCENARIOS.map((scenario) => (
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
                        lang={lang} id="mcap-coin-search" label={getUiString(lang, 'Select Cryptocurrency')}
                        coin={selectedCoin} onPick={selectCoin} onClear={clearCoin}
                        share="coin" onRestore={(coin) => { if (coin) void selectCoin(coin, true); else clearCoin(); }} note={quote.note}
                    />

                    {/* Current coin info */}
                    {coinData && (
                        <div className="input-group">
                            <label>
                                <Info size={14} />
                                {getUiString(lang, 'Current Data')}{quote.live && <span className="label-hint">{getUiString(lang, 'Auto-filled')}</span>}
                            </label>
                            <div className="coin-info-grid">
                                <div className="coin-info-item">
                                    <span className="coin-info-label">{getUiString(lang, 'Price')}</span>
                                    <span className="coin-info-value">{formatPrice(coinData.price)}</span>
                                </div>
                                <div className="coin-info-item">
                                    <span className="coin-info-label">{getUiString(lang, 'Market Cap')}</span>
                                    <span className="coin-info-value">{formatBigNumber(coinData.marketCap)}</span>
                                </div>
                                <div className="coin-info-item">
                                    <span className="coin-info-label">{getUiString(lang, 'Supply')}</span>
                                    <span className="coin-info-value">{formatSupply(coinData.circulatingSupply)}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Mode Toggle */}
                    <div className="input-group">
                        <label>
                            <ArrowUpDown size={14} />
                            {getUiString(lang, 'Calculation Mode')}
                        </label>
                        <div className="toggle-group">
                            <button
                                className={`toggle-btn ${mode === 'price' ? 'active' : ''}`} aria-pressed={mode === 'price'}
                                onClick={() => setMode('price')}
                            >
                                <DollarSign size={14} />
                                {getUiString(lang, 'What price?')}
                            </button>
                            <button
                                className={`toggle-btn ${mode === 'marketcap' ? 'active' : ''}`} aria-pressed={mode === 'marketcap'}
                                onClick={() => setMode('marketcap')}
                            >
                                <BarChart3 size={14} />
                                {getUiString(lang, 'What market cap?')}
                            </button>
                        </div>
                    </div>

                    {/* Target Input */}
                    {mode === 'price' ? (
                        <div className="input-group">
                            <label htmlFor="mcap-target-marketcap">
                                <Target size={14} />
                                {getUiString(lang, 'Target Market Cap')}
                            </label>
                            <div className="pills-row">
                                {TARGET_MARKET_CAP_PRESETS.map((preset) => (
                                    <button
                                        key={preset}
                                        className={`pill-btn ${targetMarketCap === String(preset) ? 'active' : ''}`} aria-pressed={targetMarketCap === String(preset)}
                                        onClick={() => setTargetMarketCap(String(preset))}
                                    >
                                        {formatBigNumber(preset)}
                                    </button>
                                ))}
                            </div>
                            <div className="input-with-prefix">
                                <input
                                    type="number" inputMode="decimal"
                                    value={targetMarketCap}
                                    onChange={(e) => setTargetMarketCap(e.target.value)}
                                    placeholder=""
                                    id="mcap-target-marketcap"
                                    step="any"
                                    min="0"
                                    onFocus={(e) => e.target.select()} />
                            </div>
                        </div>
                    ) : (
                        <div className="input-group">
                            <label htmlFor="mcap-target-price">
                                <DollarSign size={14} />
                                {getUiString(lang, 'Target Price')}
                            </label>
                            <div className="pills-row">
                                {TARGET_PRICE_PRESETS.map((preset) => (
                                    <button
                                        key={preset}
                                        className={`pill-btn ${targetPrice === String(preset) ? 'active' : ''}`} aria-pressed={targetPrice === String(preset)}
                                        onClick={() => setTargetPrice(String(preset))}
                                    >
                                        ${preset}
                                    </button>
                                ))}
                            </div>
                            <div className="input-with-prefix">
                                <input
                                    type="number" inputMode="decimal"
                                    value={targetPrice}
                                    onChange={(e) => setTargetPrice(e.target.value)}
                                    placeholder=""
                                    id="mcap-target-price"
                                    step="any"
                                    min="0"
                                    onFocus={(e) => e.target.select()} />
                            </div>
                        </div>
                    )}

                    {/* Quick Comparison */}
                    <div className="input-group">
                        <label>
                            <BarChart3 size={14} />
                            {selectedCoin ? `${getUiString(lang, 'If')} ${selectedCoin.symbol.toUpperCase()} ${getUiString(lang, 'had the market cap of...')}` : getUiString(lang, 'Compare with top coins')}
                        </label>
                        <div className="pills-row">
                            {QUICK_COMPARE_COINS.filter(c => c.id !== selectedCoin?.id).map((coin) => (
                                <button
                                    key={coin.id}
                                    className="pill-btn"
                                    onClick={() => handleQuickCompare(coin.id)}
                                >
                                    {coin.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Circulating Supply */}
                    <div className="input-group">
                        <label htmlFor="mcap-supply">
                            <BarChart3 size={14} />
                            {getUiString(lang, 'Circulating Supply')}
                            {coinData && (
                                <span className="label-hint">{getUiString(lang, 'Auto-filled')}</span>
                            )}
                        </label>
                        <div className="pills-row">
                            {SUPPLY_PRESETS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${circulatingSupply === String(preset) ? 'active' : ''}`} aria-pressed={circulatingSupply === String(preset)}
                                    onClick={() => setCirculatingSupply(String(preset))}
                                >
                                    {formatSupply(preset)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input
                                type="number" inputMode="decimal"
                                value={circulatingSupply}
                                onChange={(e) => setCirculatingSupply(e.target.value)}
                                placeholder=""
                                id="mcap-supply"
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
                        {getUiString(lang, 'Auto-calculates as you type. Use top-coin comparisons as a reality check for target cap and implied price.')}
                    </span>
                </div>

                {/* Right: Results Panel */}
                <div className="calc-results-panel">
                    {results ? (
                        <>
                            {/* Main Result */}
                            <div className={`result-hero ${results.growthMultiplier >= 1 ? 'profit' : 'loss'}`}>
                                <span className="result-hero-label">
                                    {results.mode === 'price' ? getUiString(lang, 'Price per Coin') : getUiString(lang, 'Market Cap')}
                                </span>
                                <span className="result-hero-value">
                                    {results.mode === 'price'
                                        ? <>{results.calculatedPrice !== undefined ? formatPrice(results.calculatedPrice) : '—'}</>
                                        : <><BarChart3 size={28} />{results.calculatedMarketCap !== undefined ? formatBigNumber(results.calculatedMarketCap) : '—'}</>
                                    }
                                </span>
                                <span className={`result-hero-roi ${results.growthMultiplier >= 1 ? 'profit' : 'fee'}`}>
                                    {results.growthMultiplier > 0
                                        ? `${results.growthMultiplier >= 1 ? '+' : ''}${fmtFixed(results.growthMultiplier, 2, lang)}x ${getUiString(lang, 'from current')}`
                                        : getUiString(lang, 'Select a coin to see multiplier')}
                                </span>
                            </div>

                            {/* Growth & Realism */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Growth Multiplier')}</span>
                                    <span className={`result-value ${results.growthMultiplier >= 1 ? 'profit' : 'fee'}`}>
                                        {results.growthMultiplier > 0
                                            ? `${fmtFixed(results.growthMultiplier, 2, lang)}x`
                                            : getUiString(lang, 'N/A')}
                                    </span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Is This Realistic?')}</span>
                                    <span className={`result-value realism-${results.realism}`}>
                                        {getRealismIcon(results.realism)}
                                        {' '}
                                        {results.realism === 'green' ? getUiString(lang, 'Achievable') : results.realism === 'yellow' ? getUiString(lang, 'Ambitious') : getUiString(lang, 'Unlikely')}
                                    </span>
                                </div>
                                <div className="result-divider" />
                                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                                    {results.realismLabel}
                                </p>
                            </div>

                            {/* Current Stats */}
                            <div className="result-breakdown">
                                <div className="result-row" style={{ marginBottom: '4px' }}>
                                    <span className="result-label"><strong>{getUiString(lang, 'Current Data')} ({results.coinSymbol.toUpperCase()})</strong></span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Current Price')}</span>
                                    <span className="result-value">{results.currentPrice > 0 ? formatPrice(results.currentPrice) : getUiString(lang, 'N/A')}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Current Market Cap')}</span>
                                    <span className="result-value">{results.currentMarketCap > 0 ? formatBigNumber(results.currentMarketCap) : getUiString(lang, 'N/A')}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Circulating Supply')}</span>
                                    <span className="result-value">{formatSupply(results.circulatingSupply)}</span>
                                </div>
                            </div>

                            {/* Top Coin Comparisons */}
                            {results.comparisons.length > 0 && (
                                <div className="result-breakdown">
                                    <div className="result-row" style={{ marginBottom: '4px' }}>
                                        <span className="result-label"><strong>{getUiString(lang, 'If')} {results.coinSymbol.toUpperCase()} {getUiString(lang, 'had the market cap of...')}</strong></span>
                                    </div>
                                    <div className="result-divider" />
                                    {results.comparisons.map((comp) => (
                                        <div className="result-row" key={comp.symbol}>
                                            <span className="result-label">
                                                <span className={`realism-dot realism-${comp.realism}`} />
                                                {comp.name} ({formatBigNumber(comp.marketCap)})
                                            </span>
                                            <span className="result-value">
                                                {formatPrice(comp.impliedPrice)}
                                                <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', marginLeft: '4px' }}>
                                                    ({fmtFixed(comp.multiplier, 1, lang)}x)
                                                </span>
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}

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
                            <h2>{getUiString(lang, 'Market Cap Calculator')}</h2>
                            <p>{getUiString(lang, 'Search for a cryptocurrency, set a target market cap or price, and see what the implied value would be. Compare with top coins like BTC, ETH, and more.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(MarketCapCalculator);
