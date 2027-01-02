import { getUiString } from '../i18n/ui-strings';
import { useState, useCallback, useEffect, useRef } from 'react';
import {
    TrendingUp,
    TrendingDown,
    DollarSign,
    Percent,
    Info,
    RotateCcw,
    Search,
    X,
    Shield,
    AlertTriangle,
    Scale,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtPercent, loc, fmtPctValue } from '../i18n/format';
import { btcx } from '../data/market-snapshot';
import { finiteOr } from '../utils/input-limits';
import { MOVES_YEARS, RISK_COLOR, RISK_LABEL, reached, riskByDistance, type RiskLevel } from '../utils/position-risk';
import SharedCoin from './SharedCoin';

interface CoinSuggestion {
    id: string;
    name: string;
    symbol: string;
    thumb?: string;
}

interface Results {
    requiredMargin: number;
    positionValue: number;
    marginLevel: number;
    freeMargin: number;
    marginCallPrice: number;
    maxLoss: number;
    effectiveLeverage: number;
    marginUsagePercent: number;
    /** How far the price can move against the position before the margin call, percent of the entry price. */
    distance: number;
    /** `unopened`: less than the required margin; `closed`: maintenance margin not covered; `unknown`: no maintenance rate. */
    risk: RiskLevel | 'unopened' | 'closed' | 'unknown';
}

const LEVERAGE_PRESETS = [1, 2, 3, 5, 10, 20, 25, 50, 75, 100, 125];
const ENTRY_PRICE_PILLS = ['1000', '30000', '50000', '100000'];
const POSITION_SIZE_PILLS = ['1000', '5000', '10000', '25000'];
const WALLET_BALANCE_PILLS = ['1000', '5000', '10000', '25000'];
const MARGIN_SCENARIOS = [
    {
        label: 'Long 10x',
        entryPrice: btcx(1),
        positionSize: '10000',
        leverage: '10',
        walletBalance: '',
        maintenanceRate: '0.5',
        isShort: false,
    },
    {
        label: 'Short 10x',
        entryPrice: btcx(1),
        positionSize: '10000',
        leverage: '10',
        walletBalance: '',
        maintenanceRate: '0.5',
        isShort: true,
    },
    {
        label: 'Conservative 5x',
        entryPrice: btcx(1),
        positionSize: '10000',
        leverage: '5',
        walletBalance: '5000',
        maintenanceRate: '0.5',
        isShort: false,
    },
] as const;

function MarginCalculator({ lang = 'en' }: { lang?: string }) {
    const [coinSearch, setCoinSearch] = useState('');
    const [selectedCoin, setSelectedCoin] = useState<CoinSuggestion | null>(null);
    const [suggestions, setSuggestions] = useState<CoinSuggestion[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [entryPrice, setEntryPrice] = useState('');
    const [positionSize, setPositionSize] = useState('');
    const [leverage, setLeverage] = useState('10');
    const [walletBalance, setWalletBalance] = useState('');
    const [isShort, setIsShort] = useState(false);
    const [maintenanceRate, setMaintenanceRate] = useState('0.5');
    const [results, setResults] = useState<Results | null>(null);
    const [loading, setLoading] = useState(false);
    const [searchError, setSearchError] = useState('');
    const [validationHint, setValidationHint] = useState('');

    const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
    const suggestionsRef = useRef<HTMLDivElement>(null);
    const CG_KEY = import.meta.env.PUBLIC_COINGECKO_API_KEY || '';

    // Coin search
    const searchCoins = useCallback(async (query: string) => {
        if (query.length < 2) { setSuggestions([]); return; }
        setLoading(true);
        try {
            const res = await fetch(`https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(query)}&x_cg_demo_api_key=${CG_KEY}`);
            if (!res.ok) throw new Error('Search failed');
            const data = await res.json();
            setSuggestions((data.coins || []).slice(0, 8).map((c: { id: string; name: string; symbol: string; thumb: string }) => ({
                id: c.id, name: c.name, symbol: c.symbol, thumb: c.thumb,
            })));
            setShowSuggestions(true);
        } catch {
            setSuggestions([]);
            setSearchError(getUiString(lang, 'Failed to search. Check your connection and try again.'));
        }
        setLoading(false);
    }, []);

    const handleCoinSearch = (v: string) => {
        setCoinSearch(v);
        if (searchTimeout.current) clearTimeout(searchTimeout.current);
        searchTimeout.current = setTimeout(() => searchCoins(v), 400);
    };

    const selectCoin = async (coin: CoinSuggestion) => {
        setSelectedCoin(coin);
        setCoinSearch(coin.name);
        setShowSuggestions(false);
        try {
            const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coin.id}&vs_currencies=usd&x_cg_demo_api_key=${CG_KEY}`);
            if (!res.ok) throw new Error('Failed to fetch price');
            const data = await res.json();
            if (data[coin.id]?.usd) setEntryPrice(String(data[coin.id].usd));
        } catch {
            setSearchError(getUiString(lang, 'Failed to fetch price. You can enter it manually.'));
        }
    };

    const clearCoin = () => { setSelectedCoin(null); setCoinSearch(''); setSuggestions([]); };
    const applyScenario = (scenario: (typeof MARGIN_SCENARIOS)[number]) => {
        clearCoin();
        setShowSuggestions(false);
        setEntryPrice(scenario.entryPrice);
        setPositionSize(scenario.positionSize);
        setLeverage(scenario.leverage);
        setWalletBalance(scenario.walletBalance);
        setMaintenanceRate(scenario.maintenanceRate);
        setIsShort(scenario.isShort);
    };
    const isScenarioActive = (scenario: (typeof MARGIN_SCENARIOS)[number]) => (
        entryPrice === scenario.entryPrice
        && positionSize === scenario.positionSize
        && leverage === scenario.leverage
        && walletBalance === scenario.walletBalance
        && maintenanceRate === scenario.maintenanceRate
        && isShort === scenario.isShort
    );

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (suggestionsRef.current && !suggestionsRef.current.contains(e.target as Node))
                setShowSuggestions(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    // Calculate
    const calculate = useCallback(() => {
        const entry = parseFloat(entryPrice);
        const size = parseFloat(positionSize);
        const lev = parseFloat(leverage) || 1;
        const wallet = parseFloat(walletBalance);
        const mmr = parseFloat(maintenanceRate) / 100;

        if (isNaN(entry) || isNaN(size) || entry <= 0 || size <= 0 || lev < 1) {
            setResults(null);
            setValidationHint(getUiString(lang, 'Enter a valid entry price, position size, and leverage (≥ 1).'));
            return;
        }
        setValidationHint('');

        const positionValue = size;
        const requiredMargin = positionValue / lev;
        const effectiveBalance = isNaN(wallet) || wallet <= 0 ? requiredMargin : wallet;
        const maintenanceMargin = positionValue * mmr;
        const freeMargin = effectiveBalance - requiredMargin;
        const marginLevel = requiredMargin > 0 ? (effectiveBalance / requiredMargin) * 100 : 0;
        const marginUsagePercent = effectiveBalance > 0 ? (requiredMargin / effectiveBalance) * 100 : 0;

        // Margin call price (when equity = maintenance margin)
        const qty = positionValue / entry;
        let marginCallPrice: number;
        if (isShort) {
            marginCallPrice = entry + ((effectiveBalance - maintenanceMargin) / qty);
        } else {
            marginCallPrice = entry - ((effectiveBalance - maintenanceMargin) / qty);
        }
        marginCallPrice = Math.max(marginCallPrice, 0);

        // Max loss before margin call. A long cannot lose more than the position is worth.
        const cushion = effectiveBalance - maintenanceMargin;
        const maxLoss = isShort ? cushion : Math.min(cushion, positionValue);

        // The risk is the distance to the margin call, not the margin level: a new isolated position always has a level of 100%.
        const distance = (cushion / positionValue) * 100;
        const risk: Results['risk'] = effectiveBalance < requiredMargin ? 'unopened'
            : Number.isNaN(distance) ? 'unknown'
            : distance <= 0 ? 'closed'
            : riskByDistance(distance);

        setResults({
            requiredMargin,
            positionValue,
            marginLevel,
            freeMargin,
            marginCallPrice,
            maxLoss: Math.max(maxLoss, 0),
            effectiveLeverage: lev,
            marginUsagePercent: Math.min(marginUsagePercent, 100),
            distance,
            risk,
        });
    }, [entryPrice, positionSize, leverage, walletBalance, isShort, maintenanceRate]);

    useEffect(() => { calculate(); }, [calculate]);

    const reset = () => {
        setEntryPrice(''); setPositionSize(''); setLeverage('10');
        setWalletBalance(''); setIsShort(false); setMaintenanceRate('0.5');
        setResults(null); clearCoin();
    };

    // A cleared maintenance rate leaves the call price unknown: a dash, not "$NaN".
    const formatUSD = (value: number) => finiteOr(value, (n) => new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
        style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
    }).format(n));

    const formatPercent = (n: number) => fmtPercent(n, lang, { decimals: 2 });

    const lev = parseFloat(leverage) || 1;
    const highLev = lev > 20;

    const riskColor = (risk: Results['risk']) => (
        risk === 'unknown' ? 'var(--color-text-secondary)'
            : risk === 'unopened' || risk === 'closed' ? RISK_COLOR.extreme
            : RISK_COLOR[risk]
    );

    const riskLine = ({ risk, distance, marginLevel }: Results): string => {
        if (risk === 'unknown') return `${getUiString(lang, 'Margin Level')} ${formatPercent(marginLevel)}`;
        if (risk === 'unopened') return getUiString(lang, 'Not enough margin');
        if (risk === 'closed') return getUiString(lang, 'Margin Call Zone');
        const call = !isShort && distance >= 100
            ? getUiString(lang, 'no margin call at any price')
            : getUiString(lang, 'margin call after a {pct} move').replace('{pct}', formatPercent(distance));
        return `${getUiString(lang, RISK_LABEL[risk])} — ${call}`;
    };

    const riskTip = (risk: Results['risk']): string => {
        const side = isShort ? 'short' : 'long';
        const share = (coin: 'BTC' | 'ETH', distance: number, window: 'week' | 'month') => fmtPercent(reached(coin, side, distance, window), lang, { decimals: 0 });
        const fill = (text: string, a: string, b = '') => text.replace('{years}', MOVES_YEARS).replace('{a}', a).replace('{b}', b);
        switch (risk) {
            case 'unknown': return getUiString(lang, 'Enter the maintenance margin rate to see the margin call price and the risk.');
            case 'unopened': return getUiString(lang, 'Your balance is below the required margin, so this position cannot be opened. Reduce it or add funds.');
            case 'closed': return getUiString(lang, 'Your margin does not cover the maintenance margin, so the position would be closed at once. Use less leverage or add funds.');
            case 'extreme': return fill(getUiString(lang, 'In {years} Bitcoin moved 5% against such a position within a week in {a} of cases. Use less leverage or add margin.'), share('BTC', 5, 'week'));
            case 'danger': return fill(getUiString(lang, 'In {years} Bitcoin moved 5% against such a position within a week in {a} of cases, and 10% in {b}. Use less leverage or add margin.'), share('BTC', 5, 'week'), share('BTC', 10, 'week'));
            case 'moderate': return fill(getUiString(lang, 'In {years} Bitcoin moved 10% against such a position within a month in {a} of cases, and 20% in {b}. Keep funds ready to add.'), share('BTC', 10, 'month'), share('BTC', 20, 'month'));
            case 'safe': return fill(getUiString(lang, 'Low risk is not zero risk: in {years} Bitcoin moved 20% against such a position within a month in {a} of cases, and Ethereum in {b}.'), share('BTC', 20, 'month'), share('ETH', 20, 'month'));
        }
    };

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Inputs */}
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {MARGIN_SCENARIOS.map((scenario) => (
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
                    <div className="input-group" ref={suggestionsRef}>
                        <SharedCoin name="coin" coin={selectedCoin} onRestore={(coin) => { setSelectedCoin(coin); setCoinSearch(coin?.name ?? ''); }} />
                        <label htmlFor="margin-coin-search"><Search size={14} /> {getUiString(lang, 'Cryptocurrency (optional)')}</label>
                        <div className="coin-search-wrapper">
                            <input type="text" value={coinSearch} data-share-skip onChange={(e) => handleCoinSearch(e.target.value)}
                                placeholder={getUiString(lang, 'Search coin...')} id="margin-coin-search" />
                            {selectedCoin && (
                                <button className="coin-clear" onClick={clearCoin} aria-label={getUiString(lang, 'Clear selection')}><X size={14} /></button>
                            )}
                        </div>
                        {showSuggestions && suggestions.length > 0 && (
                            <div className="suggestions-dropdown">
                                {suggestions.map((coin) => (
                                    <button key={coin.id} className="suggestion-item" onClick={() => selectCoin(coin)}>
                                        {coin.thumb && <img src={coin.thumb} alt={coin.name} width={20} height={20} loading="lazy" />}
                                        <span className="suggestion-name">{coin.name}</span>
                                        <span className="suggestion-symbol">{coin.symbol.toUpperCase()}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                        {searchError && <span className="input-hint" style={{ color: 'var(--color-accent-orange)' }}>{searchError}</span>}
                    </div>

                    {/* Direction */}
                    <div className="input-group">
                        <label>{getUiString(lang, 'Position Type')}</label>
                        <div className="toggle-group">
                            <button className={`toggle-btn ${!isShort ? 'active' : ''}`} aria-pressed={!isShort} onClick={() => setIsShort(false)}>
                                <TrendingUp size={14} /> {getUiString(lang, 'Long')}
                            </button>
                            <button className={`toggle-btn toggle-short ${isShort ? 'active' : ''}`} aria-pressed={isShort} onClick={() => setIsShort(true)}>
                                <TrendingDown size={14} /> {getUiString(lang, 'Short')}
                            </button>
                        </div>
                    </div>

                    {/* Entry Price */}
                    <div className="input-group">
                        <label htmlFor="margin-entry"><DollarSign size={14} /> {getUiString(lang, 'Entry Price')}</label>
                        <div className="pills-row">
                            {ENTRY_PRICE_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${entryPrice === preset ? 'active' : ''}`} aria-pressed={entryPrice === preset}
                                    onClick={() => setEntryPrice(preset)}
                                >
                                    ${Number(preset).toLocaleString(loc(lang))}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input type="number" inputMode="decimal" value={entryPrice} onChange={(e) => setEntryPrice(e.target.value)}
                                placeholder="" id="margin-entry" step="any" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Position Size */}
                    <div className="input-group">
                        <label htmlFor="margin-size"><DollarSign size={14} /> {getUiString(lang, 'Position Size (total value)')}</label>
                        <div className="pills-row">
                            {POSITION_SIZE_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${positionSize === preset ? 'active' : ''}`} aria-pressed={positionSize === preset}
                                    onClick={() => setPositionSize(preset)}
                                >
                                    ${Number(preset).toLocaleString(loc(lang))}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input type="number" inputMode="decimal" value={positionSize} onChange={(e) => setPositionSize(e.target.value)}
                                placeholder="" id="margin-size" step="any" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Leverage */}
                    <div className="input-group">
                        <label htmlFor="margin-leverage">
                            <Scale size={14} /> {getUiString(lang, 'Leverage')}
                            {highLev && <span style={{ color: 'var(--color-accent-orange)', fontSize: '0.75rem', marginLeft: '6px' }}>⚠ {getUiString(lang, 'High risk')}</span>}
                        </label>
                        <div className="pills-row">
                            {LEVERAGE_PRESETS.map((l) => (
                                <button key={l} className={`pill-btn ${leverage === String(l) ? 'active' : ''} ${l > 20 ? 'pill-danger' : ''}`} aria-pressed={leverage === String(l)}
                                    onClick={() => setLeverage(String(l))}>
                                    {l}×
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input type="number" inputMode="decimal" value={leverage} onChange={(e) => setLeverage(e.target.value)}
                                placeholder="" id="margin-leverage" step="1" min="1" max="200" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Wallet Balance */}
                    <div className="input-group">
                        <label htmlFor="margin-wallet"><DollarSign size={14} /> {getUiString(lang, 'Wallet Balance (optional)')}</label>
                        <div className="pills-row">
                            <button
                                className={`pill-btn ${walletBalance === '' ? 'active' : ''}`} aria-pressed={walletBalance === ''}
                                onClick={() => setWalletBalance('')}
                            >
                                {getUiString(lang, 'Auto')}
                            </button>
                            {WALLET_BALANCE_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${walletBalance === preset ? 'active' : ''}`} aria-pressed={walletBalance === preset}
                                    onClick={() => setWalletBalance(preset)}
                                >
                                    ${Number(preset).toLocaleString(loc(lang))}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input type="number" inputMode="decimal" value={walletBalance} onChange={(e) => setWalletBalance(e.target.value)}
                                placeholder={getUiString(lang, 'Auto (= required margin)')} id="margin-wallet" step="any" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                        <span className="input-hint">
                            {getUiString(lang, 'If empty, assumes isolated margin = required margin.')}
                        </span>
                    </div>

                    {/* Maintenance Margin Rate */}
                    <div className="input-group">
                        <label htmlFor="margin-mmr"><Percent size={14} /> {getUiString(lang, 'Maintenance Margin Rate')}</label>
                        <div className="pills-row">
                            {[0.4, 0.5, 1.0].map((r) => (
                                <button key={r} className={`pill-btn ${maintenanceRate === String(r) ? 'active' : ''}`} aria-pressed={maintenanceRate === String(r)}
                                    onClick={() => setMaintenanceRate(String(r))}>
                                    {fmtPctValue(r, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input type="number" inputMode="decimal" value={maintenanceRate} onChange={(e) => setMaintenanceRate(e.target.value)}
                                placeholder="" id="margin-mmr" step="0.1" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Leave wallet empty to estimate isolated margin.')}
                    </span>
                    {validationHint && <span className="input-hint" style={{ color: 'var(--color-accent-orange)' }}>{validationHint}</span>}
                </div>

                {/* Results */}
                <div className="calc-results-panel">
                    {results ? (
                        <>
                            {highLev && (
                                <div style={{
                                    padding: '10px 14px', background: 'rgba(249,115,22,0.1)',
                                    border: '1px solid rgba(249,115,22,0.3)', borderRadius: '10px',
                                    fontSize: '0.85rem', color: 'var(--color-accent-orange)', display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px',
                                }}>
                                    <AlertTriangle size={16} /> {getUiString(lang, 'High leverage')} ({lev}×) {getUiString(lang, 'significantly increases liquidation risk.')}
                                </div>
                            )}

                            {/* Required Margin */}
                            <div className="result-hero" style={{ borderColor: riskColor(results.risk) }}>
                                <span className="result-hero-label">{getUiString(lang, 'Required Margin')}</span>
                                <span className="result-hero-value" style={{ color: 'var(--color-primary-text)' }}>
                                    <Shield size={28} />
                                    {formatUSD(results.requiredMargin)}
                                </span>
                                <span className="result-hero-roi" style={{ color: riskColor(results.risk) }}>
                                    {riskLine(results)}
                                </span>
                            </div>

                            {/* Margin Usage Bar */}
                            <div style={{ margin: '16px 0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '6px', color: 'var(--color-text-secondary)' }}>
                                    <span>{getUiString(lang, 'Margin Usage')}</span>
                                    <span style={{ color: 'var(--color-text)', fontWeight: 600 }}>
                                        {formatPercent(results.marginUsagePercent)}
                                    </span>
                                </div>
                                <div style={{
                                    width: '100%', height: '8px', borderRadius: '4px',
                                    background: 'var(--color-bg-card)', border: '1px solid var(--color-border)',
                                }}>
                                    <div style={{
                                        width: `${Math.min(results.marginUsagePercent, 100)}%`,
                                        height: '100%', borderRadius: '4px',
                                        background: 'var(--color-primary)',
                                        transition: 'width 0.4s ease',
                                    }} />
                                </div>
                            </div>

                            {/* Breakdown */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Position Value')}</span>
                                    <span className="result-value">{formatUSD(results.positionValue)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Effective Leverage')}</span>
                                    <span className="result-value">{results.effectiveLeverage}×</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Required Margin')}</strong></span>
                                    <span className="result-value"><strong>{formatUSD(results.requiredMargin)}</strong></span>
                                </div>
                                <div className="result-divider" />

                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Free Margin')}</span>
                                    <span className={`result-value ${results.freeMargin >= 0 ? 'profit' : 'fee'}`}>
                                        {formatUSD(results.freeMargin)}
                                    </span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Margin Level')}</span>
                                    <span className="result-value">{formatPercent(results.marginLevel)}</span>
                                </div>
                                <div className="result-divider" />

                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Margin Call Price')}</strong></span>
                                    <span className="result-value fee"><strong>{formatUSD(results.marginCallPrice)}</strong></span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Max Loss Before Call')}</span>
                                    <span className="result-value fee">{formatUSD(results.maxLoss)}</span>
                                </div>
                            </div>

                            {/* What the distance means */}
                            <div style={{
                                padding: '12px 16px', background: 'var(--color-bg-card)',
                                border: '1px solid var(--color-border)',
                                borderRadius: '10px', fontSize: '0.85rem', lineHeight: 1.5,
                                color: 'var(--color-text-secondary)', marginTop: '8px',
                            }}>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                                    <Info size={16} style={{ flexShrink: 0, marginTop: '2px', color: riskColor(results.risk) }} />
                                    <span>{riskTip(results.risk)}</span>
                                </div>
                            </div>

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'This is an estimate. Actual margin requirements vary by exchange, tier level, and market conditions.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon"><Shield size={40} /></div>
                            <h2>{getUiString(lang, 'Calculate Required Margin')}</h2>
                            <p>{getUiString(lang, 'Enter position details and leverage to see how much margin is required and when you\'ll face a margin call.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(MarginCalculator);
