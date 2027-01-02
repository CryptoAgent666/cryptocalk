import { useState, useCallback, useRef, useEffect } from 'react';
import { getUiString } from '../i18n/ui-strings';
import { getHistoricalPrice, getLatestPrice, getDailyCloses, PriceDataError } from '../utils/cryptoPriceService';
import {
    Search,
    Calendar,
    DollarSign,
    TrendingUp,
    Loader2,
    RotateCcw,
    Info,
    X,
    Share2,
    Sparkles,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { useToday } from '../utils/use-today';
import { fmtCoinPrice, fmtCompactUsd, fmtDay, loc, fmtFixed, fmtSpan } from '../i18n/format';
import SharedCoin from './SharedCoin';

interface CoinSuggestion {
    id: string;
    symbol: string;
    name: string;
    thumb?: string;
}

interface WhatIfResult {
    coinsBought: number;
    priceThen: number;
    priceNow: number;
    /** Day of the last stored price (ms), when today's could not be loaded. */
    pricesUntil: number | null;
    investedAmount: number;
    currentValue: number;
    profit: number;
    roi: number;
    coinName: string;
    coinSymbol: string;
    datePurchased: string;
    priceHistory: { date: string; value: number }[];
}

export const QUICK_SCENARIOS = [
    { label: '$100 in BTC (2013)', amount: 100, coinId: 'bitcoin', coinName: 'Bitcoin', coinSymbol: 'BTC', date: '2013-01-01' },
    { label: '$1,000 in ETH (2015)', amount: 1000, coinId: 'ethereum', coinName: 'Ethereum', coinSymbol: 'ETH', date: '2015-08-07' },
    { label: '$500 in SOL (2020)', amount: 500, coinId: 'solana', coinName: 'Solana', coinSymbol: 'SOL', date: '2020-04-10' },
    { label: '$200 in BNB (2017)', amount: 200, coinId: 'binancecoin', coinName: 'BNB', coinSymbol: 'BNB', date: '2017-09-01' },
    { label: '$100 in DOGE (2019)', amount: 100, coinId: 'dogecoin', coinName: 'Dogecoin', coinSymbol: 'DOGE', date: '2019-01-01' },
    { label: '$1,000 in ADA (2017)', amount: 1000, coinId: 'cardano', coinName: 'Cardano', coinSymbol: 'ADA', date: '2017-10-01' },
];
const AMOUNT_PILLS = ['100', '500', '1000', '5000', '10000'];
const DATE_PRESET_YEARS = [1, 2, 3, 5, 10];
const EARLIEST_DATE = '2010-07-17';
/** The page opens filled in, so that the first press of Calculate gives an answer and not a complaint. */
const START_AMOUNT = '1000';
const START_YEARS = 5;

function WhatIfCalculator({ lang = 'en' }: { lang?: string }) {
    const [amount, setAmount] = useState(START_AMOUNT);
    const [coinId, setCoinId] = useState('bitcoin');
    const [coinName, setCoinName] = useState('Bitcoin');
    const [coinSymbol, setCoinSymbol] = useState('BTC');
    const [date, setDate] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState<CoinSuggestion[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [result, setResult] = useState<WhatIfResult | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);
    const maxDate = useToday();

    const formatISODate = (value: Date) => value.toISOString().split('T')[0];

    const setDateYearsAgo = (years: number) => {
        const presetDate = new Date();
        presetDate.setFullYear(presetDate.getFullYear() - years);
        const lowerBound = new Date(EARLIEST_DATE);
        const clamped = presetDate < lowerBound ? lowerBound : presetDate;
        setDate(formatISODate(clamped));
        setResult(null);
        setError('');
    };

    // Counted from the visitor's own day, so it is set here and not in the built page
    useEffect(() => setDateYearsAgo(START_YEARS), []);

    // Click outside to close dropdown
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    // Coin search (still uses CoinGecko search — it's not rate-limited the same way)
    const searchCoins = useCallback((query: string) => {
        setSearchQuery(query);
        if (searchTimeout.current) clearTimeout(searchTimeout.current);
        if (query.length < 2) { setSuggestions([]); setShowDropdown(false); return; }
        searchTimeout.current = setTimeout(async () => {
            try {
                const res = await fetch(`https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(query)}&x_cg_demo_api_key=${import.meta.env.PUBLIC_COINGECKO_API_KEY || ''}`);
                if (!res.ok) throw new Error('Search failed');
                const data = await res.json();
                setSuggestions((data.coins || []).slice(0, 8));
                setShowDropdown(true);
            } catch {
                setSuggestions([]);
            }
        }, 300);
    }, []);

    const selectCoin = (coin: CoinSuggestion) => {
        setCoinId(coin.id);
        setCoinName(coin.name);
        setCoinSymbol(coin.symbol.toUpperCase());
        setSearchQuery('');
        setShowDropdown(false);
        setResult(null);
    };

    const calculate = useCallback(async (overrideAmount?: number, overrideCoinId?: string, overrideDate?: string) => {
        const amt = overrideAmount || parseFloat(amount);
        const cid = overrideCoinId || coinId;
        const dt = overrideDate || date;
        const scenario = overrideCoinId ? QUICK_SCENARIOS.find((s) => s.coinId === overrideCoinId) : undefined;
        const finalName = scenario?.coinName ?? coinName;
        const finalSymbol = scenario?.coinSymbol ?? coinSymbol;

        if (!amt || !cid || !dt) {
            setError(getUiString(lang, 'Please fill in all fields.'));
            return;
        }

        setLoading(true);
        setError('');
        setResult(null);

        try {
            // Get historical and current price via fallback service
            const [priceThen, latest, chartPrices] = await Promise.all([
                getHistoricalPrice(cid, dt, finalSymbol),
                getLatestPrice(cid, finalSymbol),
                // The chart is an extra: without it the result still stands
                getDailyCloses(cid, Date.parse(dt), Date.now(), finalSymbol).catch(() => []),
            ]);
            const priceNow = latest.price;

            // Sample ~60 points for the chart
            let priceHistory: { date: string; value: number }[] = [];
            if (chartPrices.length > 0) {
                const step = Math.max(1, Math.floor(chartPrices.length / 60));
                priceHistory = chartPrices
                    .filter((_: [number, number], i: number) => i % step === 0 || i === chartPrices.length - 1)
                    .map(([ts, price]: [number, number]) => ({
                        date: new Date(ts).toLocaleDateString(loc(lang), { month: 'short', year: '2-digit', timeZone: 'UTC' }),
                        value: (amt / priceThen) * price,
                    }));
            }

            const coinsBought = amt / priceThen;
            const currentValue = coinsBought * priceNow;
            const profit = currentValue - amt;
            const roi = ((currentValue - amt) / amt) * 100;

            setResult({
                coinsBought,
                priceThen,
                priceNow,
                pricesUntil: latest.stale,
                investedAmount: amt,
                currentValue,
                profit,
                roi,
                coinName: finalName,
                coinSymbol: finalSymbol,
                datePurchased: dt,
                priceHistory,
            });
        } catch (e: unknown) {
            if (e instanceof PriceDataError && e.code === 'before-history' && e.firstDay) {
                setError(getUiString(lang, 'Prices for {coin} start on {date}. Choose that day or a later one.')
                    .replace('{coin}', finalName)
                    .replace('{date}', fmtDay(e.firstDay, lang)));
            } else {
                setError(getUiString(lang, e instanceof PriceDataError
                    ? 'Prices could not be loaded. Check your connection and try again.'
                    : 'Something went wrong.'));
            }
        } finally {
            setLoading(false);
        }
    }, [amount, coinId, coinName, coinSymbol, date, lang]);

    const handleQuickScenario = (s: typeof QUICK_SCENARIOS[0]) => {
        setAmount(s.amount.toString());
        setCoinId(s.coinId);
        setCoinName(s.coinName);
        setCoinSymbol(s.coinSymbol);
        setDate(s.date);
        calculate(s.amount, s.coinId, s.date);
    };

    const reset = () => {
        setAmount(START_AMOUNT);
        setDateYearsAgo(START_YEARS);
    };

    const shareOnX = () => {
        if (!result) return;
        const text = getUiString(lang, 'If I had invested {amount} in {coin} on {date}, it would be worth {value} today ({roi}).')
            .replace('{amount}', formatBig(result.investedAmount))
            .replace('{coin}', result.coinName)
            .replace('{date}', fmtDay(result.datePurchased, lang))
            .replace('{value}', formatBig(result.currentValue))
            .replace('{roi}', `${result.roi >= 0 ? '+' : ''}${result.roi.toLocaleString(loc(lang), { maximumFractionDigits: 0 })}%`)
            + '\n\nCryptoCalk.com';
        try { window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_system'); } catch { window.location.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`; }
    };

    const formatPrice = (n: number) => fmtCoinPrice(n, lang);

    const formatBig = (n: number) => {
        if (n >= 1_000_000) return fmtCompactUsd(n, lang);
        return new Intl.NumberFormat(loc(lang), {
            style: 'currency', currency: 'USD', minimumFractionDigits: n >= 1000 ? 0 : 2, maximumFractionDigits: n >= 1000 ? 0 : 2,
        }).format(n);
    };

    // SVG Chart
    const renderChart = () => {
        if (!result || result.priceHistory.length < 2) return null;

        const data = result.priceHistory;
        const W = 540, H = 200, padX = 0, padY = 20;
        const values = data.map(d => d.value);
        const maxV = Math.max(...values);
        const minV = Math.min(...values);
        const range = maxV - minV || 1;

        const points = data.map((d, i) => ({
            x: padX + (i / (data.length - 1)) * (W - padX * 2),
            y: padY + (1 - (d.value - minV) / range) * (H - padY * 2),
        }));

        const linePoints = points.map(p => `${p.x},${p.y}`).join(' ');
        const gradientPoints = `${points[0].x},${H} ${linePoints} ${points[points.length - 1].x},${H}`;
        const isPositive = result.roi >= 0;

        return (
            <div className="whatif-chart">
                <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="whatif-svg">
                    <defs>
                        <linearGradient id="whatifGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={isPositive ? 'var(--color-accent-green)' : 'var(--color-accent-red)'} stopOpacity="0.2" />
                            <stop offset="100%" stopColor={isPositive ? 'var(--color-accent-green)' : 'var(--color-accent-red)'} stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <polygon points={gradientPoints} fill="url(#whatifGrad)" />
                    <polyline
                        points={linePoints}
                        fill="none"
                        stroke={isPositive ? 'var(--color-accent-green)' : 'var(--color-accent-red)'}
                        strokeWidth="2"
                    />
                    {/* Invested line */}
                    {(() => {
                        const investedY = padY + (1 - (result.investedAmount - minV) / range) * (H - padY * 2);
                        return (
                            <line
                                x1={padX} y1={investedY} x2={W - padX} y2={investedY}
                                stroke="var(--color-text-muted)" strokeWidth="1" strokeDasharray="4 4" opacity="0.5"
                            />
                        );
                    })()}
                </svg>
                <div className="chart-labels">
                    <span>{data[0].date}</span>
                    <span style={{ opacity: 0.5 }}>── {getUiString(lang, 'invested')}</span>
                    <span>{data[data.length - 1].date}</span>
                </div>
            </div>
        );
    };

    return (
        <div className="whatif-wrapper">
            <div className="whatif-grid">
                {/* Left: Inputs */}
                <div className="whatif-input-panel">
                    <p className="whatif-prompt">{getUiString(lang, 'If I had invested...')}</p>

                    {/* Amount */}
                    <div className="input-group">
                        <label htmlFor="whatif-amount" className="input-label">
                            <DollarSign size={14} />
                            {getUiString(lang, 'INVESTMENT AMOUNT')}
                        </label>
                        <div className="pills-row">
                            {AMOUNT_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${amount === preset ? 'active' : ''}`} aria-pressed={amount === preset}
                                    onClick={() => {
                                        setAmount(preset);
                                        setResult(null);
                                        setError('');
                                    }}
                                >
                                    ${Number(preset).toLocaleString(loc(lang))}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-unit">
                            <input
                                type="number" inputMode="decimal"
                                value={amount}
                                onChange={(e) => { setAmount(e.target.value); setResult(null); }}
                                placeholder=""
                                id="whatif-amount"
                                min="1"
                                step="any"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Coin */}
                    <div className="input-group" ref={dropdownRef}>
                        <SharedCoin name="coin" coin={{ id: coinId, symbol: coinSymbol, name: coinName }} onRestore={(coin) => { if (coin) { setCoinId(coin.id); setCoinName(coin.name); setCoinSymbol(coin.symbol); } }} />
                        <label htmlFor="whatif-coin-search" className="input-label">
                            <Search size={14} />
                            {getUiString(lang, 'IN CRYPTOCURRENCY')}
                        </label>
                        <div className="coin-selected">
                            <span className="coin-selected-name">{coinName} ({coinSymbol})</span>
                        </div>
                        <div className="input-with-icon">
                            <input
                                type="text"
                                value={searchQuery} data-share-skip
                                onChange={(e) => searchCoins(e.target.value)}
                                onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
                                placeholder={getUiString(lang, 'Search another coin...')}
                                id="whatif-coin-search"
                            />
                            {searchQuery && (
                                <button className="input-clear" onClick={() => { setSearchQuery(''); setSuggestions([]); setShowDropdown(false); }}>
                                    <X size={14} />
                                </button>
                            )}
                        </div>
                        {showDropdown && suggestions.length > 0 && (
                            <div className="coin-dropdown">
                                {suggestions.map(c => (
                                    <button key={c.id} className="coin-option" onClick={() => selectCoin(c)}>
                                        {c.thumb && <img src={c.thumb} alt={c.name} width={20} height={20} />}
                                        <span className="coin-option-name">{c.name}</span>
                                        <span className="coin-option-symbol">{c.symbol.toUpperCase()}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Date */}
                    <div className="input-group">
                        <label htmlFor="whatif-date" className="input-label">
                            <Calendar size={14} />
                            {getUiString(lang, 'ON DATE')}
                        </label>
                        <div className="pills-row">
                            {DATE_PRESET_YEARS.map((years) => {
                                const now = new Date();
                                now.setFullYear(now.getFullYear() - years);
                                const presetValue = formatISODate(now < new Date(EARLIEST_DATE) ? new Date(EARLIEST_DATE) : now);
                                return (
                                    <button
                                        key={years}
                                        className={`pill-btn ${date === presetValue ? 'active' : ''}`} aria-pressed={date === presetValue}
                                        onClick={() => setDateYearsAgo(years)}
                                    >
                                        {lang === 'ru' ? `${fmtSpan(years, 'y', lang)} назад` : `${years}Y ago`}
                                    </button>
                                );
                            })}
                        </div>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => { setDate(e.target.value); setResult(null); }}
                            max={maxDate}
                            min={EARLIEST_DATE}
                            className="date-input"
                            id="whatif-date"
                            style={{ marginTop: '8px' }}
                        />
                    </div>

                    {/* Calculate */}
                    <div className="btn-row">
                        <button className="calculate-btn" data-share-run onClick={() => calculate()} disabled={loading}>
                            {loading ? <><Loader2 size={16} className="spin" /> {getUiString(lang, 'Calculating...')}</> : <>
                                <Sparkles size={16} />
                                {getUiString(lang, 'Calculate')}
                            </>}
                        </button>

                        <button className="reset-btn" onClick={reset}>
                            <RotateCcw size={14} />
                            {getUiString(lang, 'Reset')}
                        </button>
                    </div>
                    <span className="input-hint">
                        {getUiString(lang, 'Use amount and date presets for quick setup, or pick a scenario and tap Calculate What If.')}
                    </span>

                    {error && <p className="calc-error">{error}</p>}

                    {/* Quick Scenarios */}
                    <div className="quick-scenarios">
                        <label className="input-label">
                            ⚡ {getUiString(lang, 'Quick Scenarios').toUpperCase()}
                        </label>
                        <div className="scenario-chips">
                            {QUICK_SCENARIOS.map((s, i) => (
                                <button key={i} className="scenario-chip" onClick={() => handleQuickScenario(s)}>
                                    {getUiString(lang, s.label)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right: Results */}
                <div className="whatif-results-panel">
                    {result ? (
                        <>
                            {/* Hero */}
                            <div className={`whatif-hero ${result.roi >= 0 ? 'gain' : 'loss'}`} data-share-result>
                                <span className="whatif-hero-label">{getUiString(lang, 'Your {amount} would be worth').replace('{amount}', formatBig(result.investedAmount))}</span>
                                <span className="whatif-hero-value">{formatBig(result.currentValue)}</span>
                                <span className={`whatif-hero-roi ${result.roi >= 0 ? 'positive' : 'negative'}`}>
                                    {result.roi >= 0 ? <TrendingUp size={16} /> : null}
                                    {result.roi >= 0 ? '+' : ''}{result.roi.toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% {getUiString(lang, 'ROI')}
                                </span>
                            </div>

                            {result.pricesUntil !== null && (
                                <p className="calc-disclaimer">
                                    <Info size={12} />
                                    {getUiString(lang, "Today's prices did not load. The last price used is from {date}.").replace('{date}', fmtDay(result.pricesUntil, lang))}
                                </p>
                            )}

                            {/* Chart */}
                            {renderChart()}

                            {/* Stats Grid */}
                            <div className="whatif-stats">
                                <div className="whatif-stat">
                                    <span className="stat-label">{getUiString(lang, 'Invested')}</span>
                                    <span className="stat-value">{formatBig(result.investedAmount)}</span>
                                </div>
                                <div className="whatif-stat">
                                    <span className="stat-label">{getUiString(lang, 'Coins Bought')}</span>
                                    <span className="stat-value">{result.coinsBought < 1 ? fmtFixed(result.coinsBought, 6, lang) : fmtFixed(result.coinsBought, 4, lang)} {result.coinSymbol}</span>
                                </div>
                                <div className="whatif-stat">
                                    <span className="stat-label">{getUiString(lang, 'Price Then')}</span>
                                    <span className="stat-value">{formatPrice(result.priceThen)}</span>
                                </div>
                                <div className="whatif-stat">
                                    <span className="stat-label">{getUiString(lang, 'Price Now')}</span>
                                    <span className="stat-value">{formatPrice(result.priceNow)}</span>
                                </div>
                                <div className="whatif-stat">
                                    <span className="stat-label">{result.profit >= 0 ? getUiString(lang, 'Profit') : getUiString(lang, 'Loss')}</span>
                                    <span className={`stat-value ${result.profit >= 0 ? 'text-profit' : 'text-loss'}`}>
                                        {result.profit >= 0 ? '+' : '−'}{formatBig(Math.abs(result.profit))}
                                    </span>
                                </div>
                                <div className="whatif-stat">
                                    <span className="stat-label">{getUiString(lang, 'Purchased On')}</span>
                                    <span className="stat-value">{fmtDay(result.datePurchased, lang)}</span>
                                </div>
                            </div>

                            {/* Share */}
                            {result.pricesUntil === null && (
                                <button className="share-btn" onClick={shareOnX}>
                                    <Share2 size={14} />
                                    {getUiString(lang, 'Share Result on X')}
                                </button>
                            )}

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'Past performance does not guarantee future results. This is for educational purposes only.')}
                            </p>
                        </>
                    ) : (
                        <div className="whatif-empty">
                            <Sparkles size={40} strokeWidth={1} />
                            <h2>{getUiString(lang, 'Travel Back in Time')}</h2>
                            <p>{getUiString(lang, 'See what your investment would be worth if you had bought crypto in the past. Try a quick scenario or enter your own!')}</p>
                            <div className="whatif-features">
                                <span>🕰️ {getUiString(lang, 'Historical prices')}</span>
                                <span>📈 {getUiString(lang, 'Growth chart')}</span>
                                <span>🐦 {getUiString(lang, 'Share on X')}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(WhatIfCalculator);
