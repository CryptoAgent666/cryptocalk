import { getUiString } from '../i18n/ui-strings';
import { useState } from 'react';
import {
    DollarSign,
    Percent,
    Info,
    RotateCcw,
    Plus,
    Trash2,
    AlertTriangle,
    Scissors,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtPctValue } from '../i18n/format';
import { btcx, ethx, solx } from '../data/market-snapshot';

interface Position {
    coin: string;
    buyPrice: string;
    currentPrice: string;
    quantity: string;
    isEtf?: boolean;          // shares of a crypto ETF, i.e. a security: the wash-sale rule applies
    sellDate?: string;        // ISO date YYYY-MM-DD (optional)
    rebuyDate?: string;       // ISO date YYYY-MM-DD (optional, for wash sale check)
}

const emptyPosition = (): Position => ({ coin: '', buyPrice: '', currentPrice: '', quantity: '', isEtf: false, sellDate: '', rebuyDate: '' });

// IRC § 1091 disallows a loss when the same security is bought within 30 days before or after the sale. It
// covers "stock or securities" only: coins held directly are property, so their losses stand even after an
// immediate rebuy (still the law on 2026-12-27). Shares of a spot crypto ETF are securities and are caught.
function washSaleGap(sellDate?: string, rebuyDate?: string): number | null {
    if (!sellDate || !rebuyDate) return null;
    const gap = Math.abs(new Date(rebuyDate).getTime() - new Date(sellDate).getTime()) / 86_400_000;
    return isNaN(gap) ? null : gap;
}

type FilingStatus = 'single' | 'joint' | 'separate';

/** IRC § 1211(b): net capital loss deductible from ordinary income per year. */
const ORDINARY_INCOME_LIMIT: Record<FilingStatus, number> = { single: 3000, joint: 3000, separate: 1500 };

const FILING_OPTIONS: { value: FilingStatus; label: string }[] = [
    { value: 'single', label: 'Single' },
    { value: 'joint', label: 'Married, joint return' },
    { value: 'separate', label: 'Married, separate returns' },
];

const SCENARIOS = [
    {
        label: 'Bear Market Portfolio',
        positions: [
            { coin: 'BTC', buyPrice: '65000', currentPrice: btcx(1), quantity: '0.5' },
            { coin: 'ETH', buyPrice: '3800', currentPrice: ethx(1), quantity: '5' },
            { coin: 'SOL', buyPrice: '180', currentPrice: solx(1), quantity: '50' },
        ],
        taxBracket: '24',
        realizedGains: '',
        filingStatus: 'single' as const,
    },
    {
        label: 'Mixed Bag',
        positions: [
            { coin: 'BTC', buyPrice: '30000', currentPrice: btcx(1), quantity: '0.2' },
            { coin: 'ETH', buyPrice: '4000', currentPrice: ethx(1), quantity: '3' },
            { coin: 'AVAX', buyPrice: '50', currentPrice: '5.70', quantity: '100' },
        ],
        taxBracket: '22',
        realizedGains: '5000',
        filingStatus: 'single' as const,
    },
    {
        label: 'Recovery Dip',
        positions: [
            { coin: 'BTC', buyPrice: btcx(1.07), currentPrice: btcx(1), quantity: '0.3' },
            { coin: 'LINK', buyPrice: '9.50', currentPrice: '7.77', quantity: '200' },
            { coin: 'DOT', buyPrice: '0.70', currentPrice: '0.54', quantity: '500' },
        ],
        taxBracket: '32',
        realizedGains: '',
        filingStatus: 'joint' as const,
    },
] as const;
/** The page opens with it, so that the answer is there before the first number is typed. Reset empties the fields. */
const EXAMPLE = SCENARIOS[0];

function TaxLossHarvestingCalculator({ lang = 'en' }: { lang?: string }) {
    const [positions, setPositions] = useState<Position[]>(EXAMPLE.positions.map((p) => ({ ...p })));
    const [taxBracket, setTaxBracket] = useState<string>(EXAMPLE.taxBracket);
    const [filingStatus, setFilingStatus] = useState<FilingStatus>(EXAMPLE.filingStatus);
    const [realizedGains, setRealizedGains] = useState<string>(EXAMPLE.realizedGains);

    const updatePosition = (index: number, field: keyof Position, value: string | boolean) => {
        setPositions((prev) => prev.map((p, i) => i === index ? { ...p, [field]: value } : p));
    };

    const addPosition = () => {
        if (positions.length < 5) setPositions((prev) => [...prev, emptyPosition()]);
    };

    const removePosition = (index: number) => {
        if (positions.length > 1) setPositions((prev) => prev.filter((_, i) => i !== index));
    };

    const applyScenario = (s: (typeof SCENARIOS)[number]) => {
        setPositions(s.positions.map((p) => ({ ...p })));
        setTaxBracket(s.taxBracket);
        setFilingStatus(s.filingStatus);
        setRealizedGains(s.realizedGains);
    };
    const isScenarioActive = (s: (typeof SCENARIOS)[number]) =>
        taxBracket === s.taxBracket && filingStatus === s.filingStatus && realizedGains === s.realizedGains &&
        positions.length === s.positions.length &&
        positions.every((p, i) => s.positions[i] &&
            p.coin === s.positions[i].coin && p.buyPrice === s.positions[i].buyPrice &&
            p.currentPrice === s.positions[i].currentPrice && p.quantity === s.positions[i].quantity);

    // Calculations
    const bracket = (parseFloat(taxBracket) || 0) / 100;
    const annualLimit = ORDINARY_INCOME_LIMIT[filingStatus];

    const positionResults = positions.map((p) => {
        const buy = parseFloat(p.buyPrice) || 0;
        const current = parseFloat(p.currentPrice) || 0;
        const qty = parseFloat(p.quantity) || 0;
        const costBasis = buy * qty;
        const currentValue = current * qty;
        const unrealizedGainLoss = currentValue - costBasis;
        const gap = p.isEtf ? washSaleGap(p.sellDate, p.rebuyDate) : null;
        const washSale = { triggered: gap !== null && gap <= 30, daysGap: gap };
        // A wash sale disallows the loss; it is added to the cost of the new shares instead.
        const harvestable = unrealizedGainLoss < 0 && !washSale.triggered ? Math.abs(unrealizedGainLoss) : 0;
        return { coin: p.coin || '?', costBasis, currentValue, unrealizedGainLoss, harvestable, washSale };
    });

    const totalHarvestable = positionResults.reduce((sum, r) => sum + r.harvestable, 0);
    const totalGains = positionResults.reduce((sum, r) => sum + Math.max(r.unrealizedGainLoss, 0), 0);
    // Losses cancel gains already realized this year first, then up to the yearly limit of ordinary income.
    // Paper gains on positions you keep are not taxed, so there is nothing to offset there.
    const realized = Math.max(0, parseFloat(realizedGains) || 0);
    const usedOnGains = Math.min(totalHarvestable, realized);
    const usedOnIncome = Math.min(totalHarvestable - usedOnGains, annualLimit);
    const carriedForward = totalHarvestable - usedOnGains - usedOnIncome;
    const taxSavings = (usedOnGains + usedOnIncome) * bracket;
    const totalPortfolioValue = positionResults.reduce((sum, r) => sum + r.currentValue, 0);

    const hasPositions = positions.some((p) =>
        (parseFloat(p.buyPrice) || 0) > 0 && (parseFloat(p.currentPrice) || 0) > 0 && (parseFloat(p.quantity) || 0) > 0
    );

    const reset = () => {
        setPositions([emptyPosition()]);
        setTaxBracket('24');
        setFilingStatus('single');
        setRealizedGains('');
    };

    const formatUSD = (n: number) => {
        if (!isFinite(n)) return '\u2014';
        return new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
            style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
        }).format(n);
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
                    </div>

                    {/* Filing Status */}
                    <div className="input-group">
                        <label>{getUiString(lang, 'Filing Status')}</label>
                        <div className="pills-row">
                            {FILING_OPTIONS.map((o) => (
                                <button key={o.value} className={`pill-btn ${filingStatus === o.value ? 'active' : ''}`} aria-pressed={filingStatus === o.value}
                                    onClick={() => setFilingStatus(o.value)}>
                                    {getUiString(lang, o.label)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Realized gains */}
                    <div className="input-group">
                        <label htmlFor="tlh-realized"><DollarSign size={14} /> {getUiString(lang, 'Gains Already Realized This Year ($)')}</label>
                        <input type="number" inputMode="decimal" value={realizedGains} onChange={(e) => setRealizedGains(e.target.value)}
                            id="tlh-realized" step="any" min="0" onFocus={(e) => e.target.select()} />
                    </div>

                    {/* Tax Bracket */}
                    <div className="input-group">
                        <label htmlFor="tlh-bracket"><Percent size={14} /> {getUiString(lang, 'Tax Bracket (%)')}</label>
                        <div className="pills-row">
                            {['10', '12', '22', '24', '32', '35', '37'].map((v) => (
                                <button key={v} className={`pill-btn ${taxBracket === v ? 'active' : ''}`} aria-pressed={taxBracket === v}
                                    onClick={() => setTaxBracket(v)}>{fmtPctValue(v, lang)}%</button>
                            ))}
                        </div>
                        <input type="number" inputMode="decimal" value={taxBracket} onChange={(e) => setTaxBracket(e.target.value)}
                            id="tlh-bracket" step="1" min="0" max="100" onFocus={(e) => e.target.select()} style={{ marginTop: '8px' }} />
                    </div>

                    {/* Positions */}
                    {positions.map((pos, idx) => (
                        <div key={idx} data-share-row style={{
                            padding: '12px', background: 'var(--color-bg-card)', border: '1px solid var(--color-border)',
                            borderRadius: '10px', marginBottom: '8px',
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text)' }}>
                                    {getUiString(lang, 'Position')} {idx + 1}
                                </span>
                                {positions.length > 1 && (
                                    <button type="button" data-share-remove aria-label={getUiString(lang, 'Remove position')} onClick={() => removePosition(idx)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-accent-red)', padding: '4px', minWidth: '44px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Trash2 size={14} />
                                    </button>
                                )}
                            </div>
                            <div className="input-group compact">
                                <label>{getUiString(lang, 'Coin')}</label>
                                <input type="text" value={pos.coin} onChange={(e) => updatePosition(idx, 'coin', e.target.value)}
                                    placeholder="BTC, ETH..." aria-label={getUiString(lang, 'Coin')} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginTop: '8px' }}>
                                <div className="input-group compact">
                                    <label>{getUiString(lang, 'Buy Price')}</label>
                                    <input type="number" inputMode="decimal" value={pos.buyPrice}
                                        onChange={(e) => updatePosition(idx, 'buyPrice', e.target.value)}
                                        step="any" min="0" onFocus={(e) => e.target.select()}
                                        aria-label={getUiString(lang, 'Buy Price')} />
                                </div>
                                <div className="input-group compact">
                                    <label>{getUiString(lang, 'Current Price')}</label>
                                    <input type="number" inputMode="decimal" value={pos.currentPrice}
                                        onChange={(e) => updatePosition(idx, 'currentPrice', e.target.value)}
                                        step="any" min="0" onFocus={(e) => e.target.select()}
                                        aria-label={getUiString(lang, 'Current Price')} />
                                </div>
                                <div className="input-group compact">
                                    <label>{getUiString(lang, 'Quantity')}</label>
                                    <input type="number" inputMode="decimal" value={pos.quantity}
                                        onChange={(e) => updatePosition(idx, 'quantity', e.target.value)}
                                        step="any" min="0" onFocus={(e) => e.target.select()}
                                        aria-label={getUiString(lang, 'Quantity')} />
                                </div>
                            </div>
                            {/* 30-day rule, for ETF shares only */}
                            <details style={{ marginTop: '8px', fontSize: '0.85rem' }}>
                                <summary style={{ cursor: 'pointer', color: 'var(--color-text-muted)' }}>
                                    {getUiString(lang, 'Crypto ETF shares? Check the 30-day rule')}
                                </summary>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', minHeight: '44px', cursor: 'pointer' }}>
                                    <input type="checkbox" checked={!!pos.isEtf} onChange={(e) => updatePosition(idx, 'isEtf', e.target.checked)}
                                        style={{ width: '18px', height: '18px', flexShrink: 0 }} />
                                    {getUiString(lang, 'This position is ETF shares, not coins')}
                                </label>
                                {pos.isEtf && (
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '8px' }}>
                                    <div>
                                        <label style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Sell date')}</label>
                                        <input type="date" value={pos.sellDate || ''}
                                            onChange={(e) => updatePosition(idx, 'sellDate', e.target.value)}
                                            aria-label={getUiString(lang, 'Sell date')} />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '0.75rem' }}>{getUiString(lang, 'Re-buy date')}</label>
                                        <input type="date" value={pos.rebuyDate || ''}
                                            onChange={(e) => updatePosition(idx, 'rebuyDate', e.target.value)}
                                            aria-label={getUiString(lang, 'Re-buy date')} />
                                    </div>
                                </div>
                                )}
                                {positionResults[idx]?.washSale.triggered && (
                                    <div style={{ marginTop: '8px', padding: '8px', background: 'rgba(239, 68, 68, 0.1)',
                                        border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '6px', fontSize: '0.8rem' }}>
                                        <AlertTriangle size={14} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
                                        <strong>{getUiString(lang, 'Wash sale triggered')}</strong> ({positionResults[idx].washSale.daysGap?.toFixed(0)} {getUiString(lang, 'days gap')}).
                                        {' '}{getUiString(lang, 'The loss is disallowed and added to the cost of the new shares. Wait more than 30 days to rebuy.')}
                                    </div>
                                )}
                            </details>
                        </div>
                    ))}

                    {positions.length < 5 && (
                        <button data-share-add onClick={addPosition} style={{
                            display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px',
                            background: 'var(--color-bg-card)', border: '1px dashed var(--color-border)',
                            borderRadius: '8px', cursor: 'pointer', color: 'var(--color-primary-text)', fontSize: '0.85rem',
                            width: '100%', justifyContent: 'center', minHeight: '44px',
                        }}>
                            <Plus size={14} /> {getUiString(lang, 'Add Position')}
                        </button>
                    )}

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Add up to 5 positions to identify tax-loss harvesting opportunities.')}
                    </span>
                </div>

                <div className="calc-results-panel">
                    {hasPositions ? (
                        <>
                            <div className="result-hero" style={{ borderColor: 'var(--color-accent-green)' }}>
                                <span className="result-hero-label">{getUiString(lang, 'Estimated Tax Savings')}</span>
                                <span className="result-hero-value" style={{ color: 'var(--color-accent-green)' }}>
                                    <Scissors size={28} />
                                    {formatUSD(taxSavings)}
                                </span>
                                <span className="result-hero-roi" style={{ color: 'var(--color-text-muted)' }}>
                                    {getUiString(lang, 'From')} {formatUSD(totalHarvestable)} {getUiString(lang, 'in harvestable losses')}
                                </span>
                            </div>

                            {/* Per-position breakdown */}
                            <div style={{ marginTop: '12px' }}>
                                <h2 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '10px', color: 'var(--color-text)' }}>
                                    {getUiString(lang, 'Position Breakdown')}
                                </h2>
                                {positionResults.map((r, idx) => {
                                    if (r.costBasis <= 0) return null;
                                    const isLoss = r.unrealizedGainLoss < 0;
                                    return (
                                        <div key={idx} className="result-breakdown" style={{ marginBottom: '8px' }}>
                                            <div className="result-row">
                                                <span className="result-label" style={{ fontWeight: 600 }}>{r.coin}</span>
                                                <span className={`result-value ${isLoss ? 'fee' : 'profit'}`} style={{ fontWeight: 600 }}>
                                                    {r.unrealizedGainLoss >= 0 ? '+' : ''}{formatUSD(r.unrealizedGainLoss)}
                                                </span>
                                            </div>
                                            <div className="result-row">
                                                <span className="result-label">{getUiString(lang, 'Cost Basis')}</span>
                                                <span className="result-value">{formatUSD(r.costBasis)}</span>
                                            </div>
                                            <div className="result-row">
                                                <span className="result-label">{getUiString(lang, 'Current Value')}</span>
                                                <span className="result-value">{formatUSD(r.currentValue)}</span>
                                            </div>
                                            {r.harvestable > 0 && (
                                                <div className="result-row">
                                                    <span className="result-label">{getUiString(lang, 'Harvestable Loss')}</span>
                                                    <span className="result-value fee">{formatUSD(r.harvestable)}</span>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Summary */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Total Harvestable Losses')}</strong></span>
                                    <span className="result-value fee"><strong>{formatUSD(totalHarvestable)}</strong></span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Total Unrealized Gains')}</span>
                                    <span className="result-value profit">{formatUSD(totalGains)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Used Against Realized Gains')}</span>
                                    <span className="result-value">{formatUSD(usedOnGains)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Used Against Ordinary Income')}</span>
                                    <span className="result-value">{formatUSD(usedOnIncome)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Carried Forward to Next Year')}</span>
                                    <span className="result-value">{formatUSD(carriedForward)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Tax Bracket')}</span>
                                    <span className="result-value">{fmtPctValue(taxBracket, lang)}%</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Estimated Tax Savings')}</strong></span>
                                    <span className="result-value profit"><strong>{formatUSD(taxSavings)}</strong></span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Net Portfolio Value')}</span>
                                    <span className="result-value">{formatUSD(totalPortfolioValue)}</span>
                                </div>
                            </div>

                            {/* Wash-sale note */}
                            {totalHarvestable > 0 && (
                                <div style={{
                                    padding: '12px 16px', background: '#fef3c7', border: '1px solid #f59e0b',
                                    borderRadius: '10px', fontSize: '0.85rem', lineHeight: 1.5, marginTop: '8px',
                                    color: '#92400e', display: 'flex', gap: '8px', alignItems: 'flex-start',
                                }}>
                                    <Info size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                                    <span>{getUiString(lang, 'US 30-day wash-sale rule: it covers stocks and securities, not coins you hold directly, so you can sell a coin at a loss and buy it back at once. Shares of a spot crypto ETF are securities, and buying them back within 30 days cancels the loss. A bill that would cover coins as well had not become law by January 2027.')}</span>
                                </div>
                            )}

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'Not tax advice. Tax rules vary by jurisdiction. Consult a qualified tax professional before harvesting losses.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon"><Scissors size={40} /></div>
                            <h2>{getUiString(lang, 'Calculate Tax-Loss Harvesting')}</h2>
                            <p>{getUiString(lang, 'Add your crypto positions to see which losses you can harvest to reduce your tax bill.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(TaxLossHarvestingCalculator);
