import { getUiString } from '../i18n/ui-strings';
import { useState } from 'react';
import {
    DollarSign,
    Info,
    RotateCcw,
    ArrowRight,
    Trophy,
    TrendingDown,
    BarChart3,
} from 'lucide-react';
import { EXCHANGES, ratesFor, type VolumeTier } from '../data/exchange-fees';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtUsdFixed } from '../i18n/format';

type TradeType = 'spot' | 'futures';
type OrderType = 'maker' | 'taker';
const VOLUME_TIERS: { id: VolumeTier; label: string }[] = [
    { id: '<10K', label: '<$10K' },
    { id: '10K-50K', label: '$10K-$50K' },
    { id: '50K-1M', label: '$50K-$1M' },
    { id: '>1M', label: '>$1M' },
];

const AMOUNT_PRESETS = [100, 500, 1000, 5000, 10000, 50000];

function ExchangeFeeComparator({ lang = 'en' }: { lang?: string }) {
    const [tradeType, setTradeType] = useState<TradeType>('spot');
    const [orderType, setOrderType] = useState<OrderType>('taker');
    const [volumeTier, setVolumeTier] = useState<VolumeTier>('<10K');
    const [tradeAmount, setTradeAmount] = useState('1000');

    const amount = parseFloat(tradeAmount) || 0;
    const hasInputs = amount > 0;

    // Calculate fees for each exchange
    const results = EXCHANGES.map((exchange) => {
        const rates = ratesFor(exchange, tradeType, volumeTier);
        const effectiveRate = orderType === 'maker' ? rates.maker : rates.taker;
        const feeAmount = amount * (effectiveRate / 100);
        const discountPct = exchange.discount?.[tradeType] ?? 0;
        const discountedRate = discountPct > 0 && effectiveRate > 0 ? effectiveRate * (1 - discountPct / 100) : null;
        const discountedFee = discountedRate !== null ? amount * (discountedRate / 100) : null;

        return {
            ...exchange,
            effectiveRate,
            published: rates.published,
            discountPct,
            feeAmount,
            discountedRate,
            discountedFee,
            bestFee: discountedFee !== null ? discountedFee : feeAmount,
        };
    }).sort((a, b) => a.bestFee - b.bestFee);

    const cheapest = results[0];
    const mostExpensive = results[results.length - 1];
    const savings = mostExpensive && cheapest ? mostExpensive.bestFee - cheapest.bestFee : 0;

    const reset = () => {
        setTradeType('spot');
        setOrderType('taker');
        setVolumeTier('<10K');
        setTradeAmount('1000');
    };

    const formatUSD = (n: number) => {
        if (n < 0.01 && n > 0) return fmtUsdFixed(n, 6, lang);
        if (n < 1 && n > 0) return fmtUsdFixed(n, 4, lang);
        return new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
            style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
        }).format(n);
    };

    const formatRate = (n: number) => `${n.toLocaleString(loc(lang), { minimumFractionDigits: 4, maximumFractionDigits: 4 })}%`;

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Inputs */}
                <div className="calc-input-panel">
                    {/* Trade Type */}
                    <div className="input-group">
                        <label><BarChart3 size={14} /> {getUiString(lang, 'Trade Type')}</label>
                        <div className="toggle-group">
                            <button
                                className={`toggle-btn ${tradeType === 'spot' ? 'active' : ''}`} aria-pressed={tradeType === 'spot'}
                                onClick={() => setTradeType('spot')}
                            >
                                {getUiString(lang, 'Spot')}
                            </button>
                            <button
                                className={`toggle-btn ${tradeType === 'futures' ? 'active' : ''}`} aria-pressed={tradeType === 'futures'}
                                onClick={() => setTradeType('futures')}
                            >
                                {getUiString(lang, 'Futures')}
                            </button>
                        </div>
                    </div>

                    {/* Order Type */}
                    <div className="input-group">
                        <label><ArrowRight size={14} /> {getUiString(lang, 'Order Type')}</label>
                        <div className="toggle-group">
                            <button
                                className={`toggle-btn ${orderType === 'maker' ? 'active' : ''}`} aria-pressed={orderType === 'maker'}
                                onClick={() => setOrderType('maker')}
                            >
                                {getUiString(lang, 'Maker')}
                            </button>
                            <button
                                className={`toggle-btn ${orderType === 'taker' ? 'active' : ''}`} aria-pressed={orderType === 'taker'}
                                onClick={() => setOrderType('taker')}
                            >
                                {getUiString(lang, 'Taker')}
                            </button>
                        </div>
                    </div>

                    {/* 30-Day Volume Tier */}
                    <div className="input-group">
                        <label><TrendingDown size={14} /> {getUiString(lang, '30-Day Volume Tier')}</label>
                        <div className="pills-row">
                            {VOLUME_TIERS.map((tier) => (
                                <button
                                    key={tier.id}
                                    className={`pill-btn ${volumeTier === tier.id ? 'active' : ''}`} aria-pressed={volumeTier === tier.id}
                                    onClick={() => setVolumeTier(tier.id)}
                                >
                                    {getUiString(lang, tier.label)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Trade Amount */}
                    <div className="input-group">
                        <label htmlFor="exchange-fee-amount"><DollarSign size={14} /> {getUiString(lang, 'Trade Amount')}</label>
                        <div className="input-with-prefix">
                            <input
                                type="number" inputMode="decimal"
                                value={tradeAmount}
                                onChange={(e) => setTradeAmount(e.target.value)}
                                placeholder=""
                                id="exchange-fee-amount"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                        <div className="pills-row" style={{ marginTop: '8px' }}>
                            {AMOUNT_PRESETS.map((a) => (
                                <button
                                    key={a}
                                    className={`pill-btn ${tradeAmount === String(a) ? 'active' : ''}`} aria-pressed={tradeAmount === String(a)}
                                    onClick={() => setTradeAmount(String(a))}
                                >
                                    ${a >= 1000 ? `${(a / 1000).toFixed(0)}K` : a}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                </div>

                {/* Results */}
                <div className="calc-results-panel">
                    {hasInputs ? (
                        <>
                            {/* Hero */}
                            <div className="result-hero" style={{ borderColor: 'var(--color-accent-green)' }}>
                                <span className="result-hero-label">{getUiString(lang, 'Cheapest Exchange')}</span>
                                <span className="result-hero-value" style={{ color: 'var(--color-accent-green)' }}>
                                    <Trophy size={28} />
                                    {cheapest.name}
                                </span>
                                <span className="result-hero-roi" style={{ color: 'var(--color-accent-green)' }}>
                                    {formatUSD(cheapest.bestFee)} {getUiString(lang, 'fee')} ({formatRate(cheapest.discountedRate !== null ? cheapest.discountedRate : cheapest.effectiveRate)})
                                </span>
                            </div>

                            {/* Savings banner */}
                            {savings > 0 && (
                                <div style={{
                                    padding: '10px 14px',
                                    background: 'rgba(34,197,94,0.1)',
                                    border: '1px solid rgba(34,197,94,0.3)',
                                    borderRadius: '10px', fontSize: '0.85rem',
                                    color: 'var(--color-accent-green)',
                                    display: 'flex', gap: '8px', alignItems: 'center', margin: '12px 0',
                                }}>
                                    <TrendingDown size={16} />
                                    {getUiString(lang, 'Save')} {formatUSD(savings)} {getUiString(lang, 'vs most expensive')} ({mostExpensive.name})
                                </div>
                            )}

                            {/* Breakdown */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Trade Type')}</span>
                                    <span className="result-value" style={{ fontWeight: 600 }}>{tradeType === 'spot' ? getUiString(lang, 'Spot') : getUiString(lang, 'Futures')}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Order Type')}</span>
                                    <span className="result-value">{orderType === 'maker' ? getUiString(lang, 'Maker') : getUiString(lang, 'Taker')}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Volume Tier')}</span>
                                    <span className="result-value">{getUiString(lang, VOLUME_TIERS.find(t => t.id === volumeTier)?.label || '')}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Trade Amount')}</span>
                                    <span className="result-value">{formatUSD(amount)}</span>
                                </div>
                            </div>

                            {/* Ranking Table */}
                            <div style={{ marginTop: '20px' }}>
                                <h2 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '10px', color: 'var(--color-text)' }}>
                                    {getUiString(lang, 'Fee Comparison')} — {tradeType === 'spot' ? getUiString(lang, 'Spot') : getUiString(lang, 'Futures')} {orderType === 'maker' ? getUiString(lang, 'Maker') : getUiString(lang, 'Taker')}
                                </h2>
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                                        <thead>
                                            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                                                <th style={{ padding: '8px', textAlign: 'left', color: 'var(--color-text-muted)', fontWeight: 500 }}>#</th>
                                                <th style={{ padding: '8px', textAlign: 'left', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Exchange')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Fee Rate')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Fee ($)')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'With Discount')}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {results.map((row, idx) => (
                                                <tr key={row.name} style={{
                                                    borderBottom: '1px solid var(--color-border)',
                                                    background: idx === 0 ? 'rgba(34,197,94,0.06)' : 'transparent',
                                                }}>
                                                    <td style={{
                                                        padding: '8px',
                                                        fontWeight: idx === 0 ? 700 : 400,
                                                        color: idx === 0 ? 'var(--color-accent-green)' : 'var(--color-text-muted)',
                                                    }}>
                                                        {idx + 1}
                                                    </td>
                                                    <td style={{
                                                        padding: '8px',
                                                        fontWeight: idx === 0 ? 600 : 400,
                                                        color: idx === 0 ? 'var(--color-accent-green)' : 'var(--color-text)',
                                                    }}>
                                                        {row.name}
                                                        {idx === 0 && ' 🏆'}
                                                    </td>
                                                    <td style={{
                                                        padding: '8px', textAlign: 'right',
                                                        color: 'var(--color-text-secondary)',
                                                    }}>
                                                        {formatRate(row.effectiveRate)}{row.published ? '' : '*'}
                                                    </td>
                                                    <td style={{
                                                        padding: '8px', textAlign: 'right', fontWeight: 600,
                                                        color: idx === 0 ? 'var(--color-accent-green)' : row.feeAmount > amount * 0.003 ? 'var(--color-accent-red)' : 'var(--color-text)',
                                                    }}>
                                                        {formatUSD(row.feeAmount)}
                                                    </td>
                                                    <td style={{
                                                        padding: '8px', textAlign: 'right',
                                                        color: row.discountedFee !== null ? 'var(--color-accent-green)' : 'var(--color-text-muted)',
                                                        fontSize: '0.78rem',
                                                    }}>
                                                        {row.discountedFee !== null
                                                            ? `${formatUSD(row.discountedFee)} (${row.discount!.token} −${row.discountPct}%)`
                                                            : '—'
                                                        }
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {volumeTier !== '<10K' && getUiString(lang, '* Entry rate: no published rate for this volume, so an active account may pay less.') + ' '}
                                {getUiString(lang, 'Rates checked in December 2026 (Coinbase in October, US accounts). They change and depend on your country, so check the exchange before trading.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon"><BarChart3 size={40} /></div>
                            <h2>{getUiString(lang, 'Compare Exchange Fees')}</h2>
                            <p>{getUiString(lang, 'Enter your trade details to compare fees across 10 major exchanges. Find the cheapest place to trade.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(ExchangeFeeComparator);
