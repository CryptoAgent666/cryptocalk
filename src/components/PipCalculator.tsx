import { getUiString } from '../i18n/ui-strings';
import { btcx, ethx } from '../data/market-snapshot';
import { useState, useMemo } from 'react';
import {
    TrendingUp, TrendingDown, DollarSign, Info, RotateCcw, Hash, ArrowUpDown, Ruler,
} from 'lucide-react';
import { countNoun, fmtFixed, fmtUsdFixed } from '../i18n/format';
import { withErrorBoundary } from './ErrorBoundary';
import CoinSearch from './CoinSearch';
import { coinById, type Coin } from '../data/coins';
import { useCoinPrice } from '../utils/useCoinPrice';

interface Results {
    pipValue: number;
    positionCoins: number;
    positionUSD: number;
    currentPrice: number;
    tickSize: number;
    pnlTable: { pips: number; value: number }[];
}

const POPULAR_PAIRS = [
    { label: 'BTC/USDT', id: 'bitcoin', symbol: 'BTC', tickPresets: [0.1, 1, 10, 100] },
    { label: 'ETH/USDT', id: 'ethereum', symbol: 'ETH', tickPresets: [0.01, 0.1, 1, 10] },
    { label: 'SOL/USDT', id: 'solana', symbol: 'SOL', tickPresets: [0.001, 0.01, 0.1, 1] },
    { label: 'XRP/USDT', id: 'ripple', symbol: 'XRP', tickPresets: [0.0001, 0.001, 0.01, 0.1] },
    { label: 'DOGE/USDT', id: 'dogecoin', symbol: 'DOGE', tickPresets: [0.00001, 0.0001, 0.001, 0.01] },
];

const PIP_STEPS = [1, 10, 50, 100, 500, 1000];
const PIP_SCENARIOS = [
    {
        label: 'BTC Swing Long',
        currentPrice: btcx(1),
        positionSize: '10000',
        sizeMode: 'usd' as const,
        tickSize: '10',
        isShort: false,
    },
    {
        label: 'ETH Day Trade',
        currentPrice: ethx(1),
        positionSize: '5000',
        sizeMode: 'usd' as const,
        tickSize: '1',
        isShort: false,
    },
    {
        label: 'XRP Short',
        currentPrice: '0.81',
        positionSize: '20000',
        sizeMode: 'usd' as const,
        tickSize: '0.01',
        isShort: true,
    },
] as const;
/** The page opens with it, so that the answer is there before the first number is typed. Reset empties the fields. */
const EXAMPLE = PIP_SCENARIOS[0];

function getDefaultTickSize(price: number): number {
    if (price >= 10000) return 1;
    if (price >= 1000) return 0.1;
    if (price >= 100) return 0.01;
    if (price >= 10) return 0.001;
    if (price >= 1) return 0.0001;
    if (price >= 0.01) return 0.000001;
    return 0.00000001;
}

function PipCalculator({ lang = 'en' }: { lang?: string }) {
    const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
    const [currentPrice, setCurrentPrice] = useState<string>(EXAMPLE.currentPrice);
    const [positionSize, setPositionSize] = useState<string>(EXAMPLE.positionSize);
    const [sizeMode, setSizeMode] = useState<'usd' | 'coins'>(EXAMPLE.sizeMode);
    const [tickSize, setTickSize] = useState<string>(EXAMPLE.tickSize);
    const [isShort, setIsShort] = useState<boolean>(EXAMPLE.isShort);

    const quote = useCoinPrice(lang);
    const selectCoin = async (coin: Coin, tick?: number) => {
        setSelectedCoin(coin);
        const now = await quote.load(coin, setCurrentPrice);
        if (now) setTickSize(String(tick ?? getDefaultTickSize(now.price)));
    };

    const selectQuickPair = (pair: typeof POPULAR_PAIRS[0]) =>
        void selectCoin(coinById(pair.id) ?? { id: pair.id, name: pair.symbol, symbol: pair.symbol }, pair.tickPresets[1]);

    const typeCurrentPrice = (value: string) => { quote.cancel(); setCurrentPrice(value); };
    const clearCoin = () => { setSelectedCoin(null); quote.cancel(); setCurrentPrice(''); setTickSize(''); };
    const applyScenario = (scenario: (typeof PIP_SCENARIOS)[number]) => {
        clearCoin();
        setCurrentPrice(scenario.currentPrice);
        setPositionSize(scenario.positionSize);
        setSizeMode(scenario.sizeMode);
        setTickSize(scenario.tickSize);
        setIsShort(scenario.isShort);
    };
    const isScenarioActive = (scenario: (typeof PIP_SCENARIOS)[number]) => (
        currentPrice === scenario.currentPrice
        && positionSize === scenario.positionSize
        && sizeMode === scenario.sizeMode
        && tickSize === scenario.tickSize
        && isShort === scenario.isShort
    );

    const results = useMemo<Results | null>(() => {
        const price = parseFloat(currentPrice);
        const size = parseFloat(positionSize);
        const tick = parseFloat(tickSize);

        if (isNaN(price) || isNaN(size) || isNaN(tick) || price <= 0 || size <= 0 || tick <= 0) {
            return null;
        }

        const positionCoins = sizeMode === 'usd' ? size / price : size;
        const positionUSD = sizeMode === 'usd' ? size : size * price;
        const pipValue = positionCoins * tick;

        const pnlTable = PIP_STEPS.map((pips) => ({
            pips,
            value: pipValue * pips,
        }));

        return {
            pipValue,
            positionCoins,
            positionUSD,
            currentPrice: price,
            tickSize: tick,
            pnlTable,
        };
    }, [currentPrice, positionSize, tickSize, sizeMode]);

    const reset = () => {
        setPositionSize('');
        setCurrentPrice('');
        setTickSize('');
        setSizeMode('usd');
        setIsShort(false);
        clearCoin();
    };

    const formatUSD = (n: number) => {
        if (Math.abs(n) < 0.01 && n !== 0) {
            return fmtUsdFixed(n, 6, lang);
        }
        return new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(n);
    };

    const formatCoins = (n: number) => {
        if (n >= 1) return fmtFixed(n, 4, lang);
        if (n >= 0.001) return fmtFixed(n, 6, lang);
        return fmtFixed(n, 8, lang);
    };

    // Locale-aware currency formatter for prices/ticks/movements so comma-locales
    // (es/pt/tr/ru) match the P&L formatting instead of leaking en-US ("$83,000.00").
    const usdLoc = (typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US';
    const formatCurrencyDyn = (n: number) => {
        const d = n >= 1 ? 2 : n >= 0.01 ? 4 : n >= 0.0001 ? 6 : 8;
        return new Intl.NumberFormat(usdLoc, {
            style: 'currency', currency: 'USD', minimumFractionDigits: d, maximumFractionDigits: d,
        }).format(n);
    };

    const formatPrice = (n: number) => formatCurrencyDyn(n);

    const formatTick = (n: number) => formatCurrencyDyn(n);

    const getTickPresets = (): number[] => {
        const pair = POPULAR_PAIRS.find((p) => p.id === selectedCoin?.id);
        if (pair) return pair.tickPresets;
        const price = parseFloat(currentPrice);
        if (isNaN(price) || price <= 0) return [0.01, 0.1, 1, 10];
        const base = getDefaultTickSize(price);
        return [base, base * 10, base * 100, base * 1000];
    };

    const tickRange = (from: number, to: number) =>
        [from, to].map((v) => fmtUsdFixed(v, Math.max(2, Math.round(-Math.log10(v))), lang)).join(' — ');

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Left: Input Panel */}
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {PIP_SCENARIOS.map((scenario) => (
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

                    {/* Quick Pair Buttons */}
                    <div className="input-group">
                        <label>
                            <ArrowUpDown size={14} />
                            {getUiString(lang, 'Quick Pairs')}
                        </label>
                        <div className="pills-row">
                            {POPULAR_PAIRS.map((pair) => (
                                <button
                                    key={pair.id}
                                    className={`pill-btn ${selectedCoin?.id === pair.id ? 'active' : ''}`} aria-pressed={selectedCoin?.id === pair.id}
                                    onClick={() => selectQuickPair(pair)}
                                >
                                    {pair.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Coin Search */}
                    <CoinSearch
                        lang={lang} id="pip-coin-search" label={getUiString(lang, 'Cryptocurrency')}
                        coin={selectedCoin} onPick={selectCoin} onClear={clearCoin}
                        share="coin" onRestore={setSelectedCoin} note={quote.note}
                    />

                    {/* Current Price */}
                    <div className="input-group">
                        <label htmlFor="pip-current-price">
                            <DollarSign size={14} />
                            {getUiString(lang, 'Current Price')}
                            {quote.live && (
                                <span className="label-hint">{getUiString(lang, 'Auto-filled')}</span>
                            )}
                        </label>
                        <div className="input-with-prefix">
                            <input
                                type="number" inputMode="decimal"
                                value={currentPrice}
                                onChange={(e) => typeCurrentPrice(e.target.value)}
                                placeholder=""
                                id="pip-current-price"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Position Type */}
                    <div className="input-group">
                        <label>{getUiString(lang, 'Direction')}</label>
                        <div className="toggle-group">
                            <button
                                className={`toggle-btn ${!isShort ? 'active' : ''}`} aria-pressed={!isShort}
                                onClick={() => setIsShort(false)}
                            >
                                <TrendingUp size={14} />
                                {getUiString(lang, 'Long')}
                            </button>
                            <button
                                className={`toggle-btn toggle-short ${isShort ? 'active' : ''}`} aria-pressed={isShort}
                                onClick={() => setIsShort(true)}
                            >
                                <TrendingDown size={14} />
                                {getUiString(lang, 'Short')}
                            </button>
                        </div>
                    </div>

                    {/* Position Size */}
                    <div className="input-group">
                        <label htmlFor="pip-position-size">
                            <Hash size={14} />
                            {getUiString(lang, 'Position Size')}
                        </label>
                        <div className="toggle-group" style={{ marginBottom: '8px' }}>
                            <button
                                className={`toggle-btn ${sizeMode === 'usd' ? 'active' : ''}`} aria-pressed={sizeMode === 'usd'}
                                onClick={() => setSizeMode('usd')}
                            >
                                <DollarSign size={14} />
                                {getUiString(lang, 'USD')}
                            </button>
                            <button
                                className={`toggle-btn ${sizeMode === 'coins' ? 'active' : ''}`} aria-pressed={sizeMode === 'coins'}
                                onClick={() => setSizeMode('coins')}
                            >
                                <Hash size={14} />
                                {getUiString(lang, 'Coins')}
                            </button>
                        </div>
                        <div className="input-with-prefix">
                            <input
                                type="number" inputMode="decimal"
                                value={positionSize}
                                onChange={(e) => setPositionSize(e.target.value)}
                                placeholder=""
                                id="pip-position-size"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Tick / Pip Size */}
                    <div className="input-group">
                        <label htmlFor="pip-tick-size">
                            <Ruler size={14} />
                            {getUiString(lang, 'Tick / Pip Size')}
                        </label>
                        <div className="pills-row">
                            {getTickPresets().map((t) => (
                                <button
                                    key={t}
                                    className={`pill-btn ${tickSize === String(t) ? 'active' : ''}`} aria-pressed={tickSize === String(t)}
                                    onClick={() => setTickSize(String(t))}
                                >
                                    {formatTick(t)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={tickSize}
                                onChange={(e) => setTickSize(e.target.value)}
                                placeholder=""
                                id="pip-tick-size"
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
                        {getUiString(lang, 'Auto-calculates as you type. Choose USD or Coins to match your position model.')}
                    </span>
                </div>

                {/* Right: Results Panel */}
                <div className="calc-results-panel">
                    {results ? (
                        <>
                            {/* Main Result: Value of 1 Pip */}
                            <div className="result-hero profit">
                                <span className="result-hero-label">
                                    {getUiString(lang, 'Value of 1 Pip / Tick')}
                                </span>
                                <span className="result-hero-value">
                                    <Ruler size={28} />
                                    {formatUSD(results.pipValue)}
                                </span>
                                <span className="result-hero-roi profit">
                                    {getUiString(lang, 'per')} {formatTick(results.tickSize)} {getUiString(lang, 'move')}
                                </span>
                            </div>

                            {/* Position Info */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Position Size')}</span>
                                    <span className="result-value">{formatUSD(results.positionUSD)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Position in Coins')}</span>
                                    <span className="result-value">
                                        {formatCoins(results.positionCoins)} {selectedCoin ? selectedCoin.symbol.toUpperCase() : countNoun(formatCoins(results.positionCoins), 'coin', lang)}
                                    </span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Current Price')}</span>
                                    <span className="result-value">{formatPrice(results.currentPrice)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Tick Size')}</span>
                                    <span className="result-value">{formatTick(results.tickSize)}</span>
                                </div>
                            </div>

                            {/* P&L per N Pips Table */}
                            <div className="result-breakdown">
                                <div className="result-row" style={{ marginBottom: '4px' }}>
                                    <span className="result-label"><strong>{getUiString(lang, 'Price Move')}</strong></span>
                                    <span className="result-value"><strong>{getUiString(lang, 'P&L')}</strong></span>
                                </div>
                                <div className="result-divider" />
                                {results.pnlTable.map(({ pips, value }) => (
                                    <div className="result-row" key={pips}>
                                        <span className="result-label">
                                            {pips} {pips === 1 ? getUiString(lang, 'pip') : getUiString(lang, 'pips')} ({formatTick(results.tickSize * pips)})
                                        </span>
                                        <span className={`result-value ${isShort ? 'fee' : 'profit'}`}>
                                            {isShort ? '−' : '+'}{formatUSD(value)}
                                        </span>
                                    </div>
                                ))}
                                <div className="result-divider" />
                                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                                    {isShort ? getUiString(lang, 'Values shown as profit for short (price moves down). Reverse sign if price moves up.') : getUiString(lang, 'Values shown as profit for long (price moves up). Reverse sign if price moves down.')}
                                </p>
                            </div>

                            {/* Quick Reference */}
                            <div className="result-breakdown">
                                <div className="result-row" style={{ marginBottom: '4px' }}>
                                    <span className="result-label"><strong>{getUiString(lang, 'Common Tick Sizes')}</strong></span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'BTC/USDT')}</span>
                                    <span className="result-value">{tickRange(0.1, 10)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'ETH/USDT')}</span>
                                    <span className="result-value">{tickRange(0.01, 1)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'SOL/USDT')}</span>
                                    <span className="result-value">{tickRange(0.001, 0.1)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'XRP/USDT')}</span>
                                    <span className="result-value">{tickRange(0.0001, 0.01)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'DOGE/USDT')}</span>
                                    <span className="result-value">{tickRange(0.00001, 0.001)}</span>
                                </div>
                            </div>

                            {/* Disclaimer */}
                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'For informational purposes only. Not financial advice. Tick sizes vary by exchange and trading pair.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon">
                                <Ruler size={40} />
                            </div>
                            <h2>{getUiString(lang, 'Calculate Pip / Tick Value')}</h2>
                            <p>{getUiString(lang, 'Select a trading pair, enter your position size and tick size to see the dollar value of each price movement.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(PipCalculator);
