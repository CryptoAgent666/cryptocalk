import { getUiString } from '../i18n/ui-strings';
import { useState } from 'react';
import {
    DollarSign,
    Percent,
    Info,
    RotateCcw,
    TrendingUp,
    TrendingDown,
    AlertTriangle,
    Image,
    Fuel,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtPctValue, fmtFixed, fmtUsdFixed, fmtPreset } from '../i18n/format';
import { ethx } from '../data/market-snapshot';
import { useLivePrice } from '../utils/useCoinPrice';

/**
 * Seller fees on Ethereum, checked 29 December 2026: OpenSea 1% (its developer changelog, and most Seaport sales on chain
 * that day), Rarible 2% (rarible.com/faq). Blur closed its website on 12 November 2026, Magic Eden left Ethereum on
 * 9 March 2026, LooksRare and X2Y2 have no trades.
 */
const MARKETPLACES = [
    { id: 'opensea', label: 'OpenSea', fee: 1 },
    { id: 'rarible', label: 'Rarible', fee: 2 },
    { id: 'custom', label: 'Custom', fee: 0 },
];

const BUY_PRICE_PILLS = ['0.2', '0.5', '1', '2'];
const SELL_PRICE_PILLS = ['0.5', '1', '2', '4'];
const MARKETPLACE_FEE_PILLS = ['0.5', '1', '2', '2.5', '5'];
const ROYALTY_PILLS = ['0', '2.5', '5', '7.5', '10'];
// Gas in USD per side. December 2026: an NFT buy (~150-200k gas) costs ~$0.03-0.05 at an ordinary 0.15 gwei and ETH $1,500;
// $2 and $10 are what the same trade costs during sell-off spikes (roughly 7 and 35-45 gwei).
const GAS_COST_PILLS = ['0.05', '0.5', '2', '10'];
const ETH_PRICE_PILLS = ['1200', '1500', '2000', '3000'];
const NFT_SCENARIOS = [
    {
        label: 'Starter Flip',
        buyPrice: '0.2',
        sellPrice: '0.5',
        marketplace: 'opensea',
        marketplaceFee: '1',
        royalty: '5',
        gasBuy: '0.05',
        gasSell: '0.05',
        ethPrice: ethx(1),
    },
    {
        label: 'Low Fee',
        buyPrice: '1',
        sellPrice: '2',
        marketplace: 'opensea',
        marketplaceFee: '1',
        royalty: '0',
        gasBuy: '0.05',
        gasSell: '0.05',
        ethPrice: ethx(1),
    },
    {
        label: 'High Gas',
        buyPrice: '0.5',
        sellPrice: '1',
        marketplace: 'rarible',
        marketplaceFee: '2',
        royalty: '5',
        gasBuy: '10',
        gasSell: '10',
        ethPrice: ethx(1),
    },
] as const;
/** The page opens with it, so that the answer is there before the first number is typed. Reset empties the fields. */
const EXAMPLE = NFT_SCENARIOS[0];

function NftProfitCalculator({ lang = 'en' }: { lang?: string }) {
    const [buyPrice, setBuyPrice] = useState<string>(EXAMPLE.buyPrice);
    const [sellPrice, setSellPrice] = useState<string>(EXAMPLE.sellPrice);
    const [marketplace, setMarketplace] = useState<string>(EXAMPLE.marketplace);
    const [marketplaceFee, setMarketplaceFee] = useState<string>(EXAMPLE.marketplaceFee);
    const [royalty, setRoyalty] = useState<string>(EXAMPLE.royalty);
    const [gasBuy, setGasBuy] = useState<string>(EXAMPLE.gasBuy);
    const [gasSell, setGasSell] = useState<string>(EXAMPLE.gasSell);
    const { value: ethPrice, set: setEthPrice, reset: resetEthPrice, note: priceNote } = useLivePrice('ethereum', 'ETH', ethx(1), lang);

    // Handle marketplace change
    const handleMarketplaceChange = (id: string) => {
        setMarketplace(id);
        const mp = MARKETPLACES.find(m => m.id === id);
        if (mp && id !== 'custom') {
            setMarketplaceFee(String(mp.fee));
        }
    };
    const applyScenario = (scenario: (typeof NFT_SCENARIOS)[number]) => {
        setBuyPrice(scenario.buyPrice);
        setSellPrice(scenario.sellPrice);
        setMarketplace(scenario.marketplace);
        setMarketplaceFee(scenario.marketplaceFee);
        setRoyalty(scenario.royalty);
        setGasBuy(scenario.gasBuy);
        setGasSell(scenario.gasSell);
        setEthPrice(scenario.ethPrice);
    };
    const isScenarioActive = (scenario: (typeof NFT_SCENARIOS)[number]) => (
        buyPrice === scenario.buyPrice
        && sellPrice === scenario.sellPrice
        && marketplace === scenario.marketplace
        && marketplaceFee === scenario.marketplaceFee
        && royalty === scenario.royalty
        && gasBuy === scenario.gasBuy
        && gasSell === scenario.gasSell
        && ethPrice === scenario.ethPrice
    );

    // Parse inputs
    const buy = parseFloat(buyPrice) || 0;
    const sell = parseFloat(sellPrice) || 0;
    const mpFeePct = parseFloat(marketplaceFee) || 0;
    const royaltyPct = parseFloat(royalty) || 0;
    const gasBuyUsd = parseFloat(gasBuy) || 0;
    const gasSellUsd = parseFloat(gasSell) || 0;
    const ethPriceUsd = parseFloat(ethPrice) || 0;

    const hasInputs = buy > 0 && sell > 0 && ethPriceUsd > 0;

    // Calculations
    const grossProfit = sell - buy;
    const marketplaceFeeEth = sell * mpFeePct / 100;
    const royaltyEth = sell * royaltyPct / 100;
    const gasTotalUsd = gasBuyUsd + gasSellUsd;
    const gasTotalEth = ethPriceUsd > 0 ? gasTotalUsd / ethPriceUsd : 0;
    const netProfitEth = grossProfit - marketplaceFeeEth - royaltyEth - gasTotalEth;
    const netProfitUsd = netProfitEth * ethPriceUsd;
    const totalFees = marketplaceFeeEth + royaltyEth + gasTotalEth;
    const totalFeesUsd = totalFees * ethPriceUsd;
    const effectiveFeeRate = grossProfit > 0 ? (totalFees / grossProfit) * 100 : 0;
    const breakEvenSell = (mpFeePct + royaltyPct) < 100
        ? (buy + gasTotalEth) / (1 - (mpFeePct + royaltyPct) / 100)
        : 0;

    const isProfit = netProfitEth >= 0;

    const reset = () => {
        setBuyPrice(''); setSellPrice(''); setMarketplace('opensea');
        setMarketplaceFee('1'); setRoyalty('5'); setGasBuy('0.05');
        setGasSell('0.05'); resetEthPrice();
    };

    const formatETH = (n: number) => {
        if (Math.abs(n) < 0.0001 && n !== 0) return `${fmtFixed(n, 6, lang)} ETH`;
        if (Math.abs(n) < 0.01) return `${fmtFixed(n, 4, lang)} ETH`;
        return `${fmtFixed(n, 4, lang)} ETH`;
    };

    const formatUSD = (n: number) => {
        if (Math.abs(n) < 0.01 && n !== 0) return fmtUsdFixed(n, 4, lang);
        return new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
            style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
        }).format(n);
    };

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Inputs */}
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {NFT_SCENARIOS.map((scenario) => (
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

                    {/* Buy Price */}
                    <div className="input-group">
                        <label htmlFor="nft-buy-price"><DollarSign size={14} /> {getUiString(lang, 'Buy Price')}</label>
                        <div className="pills-row">
                            {BUY_PRICE_PILLS.map((value) => (
                                <button
                                    key={value}
                                    className={`pill-btn ${buyPrice === value ? 'active' : ''}`} aria-pressed={buyPrice === value}
                                    onClick={() => setBuyPrice(value)}
                                >
                                    {fmtPreset(value, lang)} ETH
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={buyPrice}
                                onChange={(e) => setBuyPrice(e.target.value)}
                                onFocus={(e) => e.target.select()}
                                placeholder=""
                                id="nft-buy-price"
                                step="any"
                                min="0"
                            />
                        </div>
                    </div>

                    {/* Sell Price */}
                    <div className="input-group">
                        <label htmlFor="nft-sell-price"><DollarSign size={14} /> {getUiString(lang, 'Sell Price')}</label>
                        <div className="pills-row">
                            {SELL_PRICE_PILLS.map((value) => (
                                <button
                                    key={value}
                                    className={`pill-btn ${sellPrice === value ? 'active' : ''}`} aria-pressed={sellPrice === value}
                                    onClick={() => setSellPrice(value)}
                                >
                                    {fmtPreset(value, lang)} ETH
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={sellPrice}
                                onChange={(e) => setSellPrice(e.target.value)}
                                onFocus={(e) => e.target.select()}
                                placeholder=""
                                id="nft-sell-price"
                                step="any"
                                min="0"
                            />
                        </div>
                    </div>

                    {/* Marketplace */}
                    <div className="input-group">
                        <label><Image size={14} /> {getUiString(lang, 'Marketplace')}</label>
                        <div className="pills-row">
                            {MARKETPLACES.map((mp) => (
                                <button
                                    key={mp.id}
                                    className={`pill-btn ${marketplace === mp.id ? 'active' : ''}`} aria-pressed={marketplace === mp.id}
                                    onClick={() => handleMarketplaceChange(mp.id)}
                                >
                                    {getUiString(lang, mp.label)} {mp.id !== 'custom' ? `(${mp.fee}%)` : ''}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Marketplace Fee */}
                    <div className="input-group">
                        <label htmlFor="nft-mp-fee">
                            <Percent size={14} /> {getUiString(lang, 'Marketplace Fee')} (%)
                            {marketplace !== 'custom' && (
                                <span className="label-hint">{getUiString(lang, 'Auto-filled')}</span>
                            )}
                        </label>
                        <div className="pills-row">
                            {MARKETPLACE_FEE_PILLS.map((value) => (
                                <button
                                    key={value}
                                    className={`pill-btn ${marketplaceFee === value ? 'active' : ''}`} aria-pressed={marketplaceFee === value}
                                    onClick={() => {
                                        setMarketplace('custom');
                                        setMarketplaceFee(value);
                                    }}
                                >
                                    {fmtPctValue(value, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={marketplaceFee}
                                onChange={(e) => { setMarketplaceFee(e.target.value); setMarketplace('custom'); }}
                                onFocus={(e) => e.target.select()}
                                placeholder=""
                                id="nft-mp-fee"
                                step="0.1"
                                min="0"
                            />
                        </div>
                    </div>

                    {/* Creator Royalty */}
                    <div className="input-group">
                        <label htmlFor="nft-royalty"><Percent size={14} /> {getUiString(lang, 'Creator Royalty')} (%)</label>
                        <div className="pills-row">
                            {ROYALTY_PILLS.map((value) => (
                                <button
                                    key={value}
                                    className={`pill-btn ${royalty === value ? 'active' : ''}`} aria-pressed={royalty === value}
                                    onClick={() => setRoyalty(value)}
                                >
                                    {fmtPctValue(value, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={royalty}
                                onChange={(e) => setRoyalty(e.target.value)}
                                onFocus={(e) => e.target.select()}
                                placeholder=""
                                id="nft-royalty"
                                step="0.5"
                                min="0"
                                max="10"
                            />
                        </div>
                    </div>

                    {/* Gas Cost: Buy */}
                    <div className="input-group">
                        <label htmlFor="nft-gas-buy"><Fuel size={14} /> {getUiString(lang, 'Gas Cost')}: {getUiString(lang, 'Buy')} ($)</label>
                        <div className="pills-row">
                            {GAS_COST_PILLS.map((value) => (
                                <button
                                    key={value}
                                    className={`pill-btn ${gasBuy === value ? 'active' : ''}`} aria-pressed={gasBuy === value}
                                    onClick={() => setGasBuy(value)}
                                >
                                    ${fmtPreset(value, lang)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={gasBuy}
                                onChange={(e) => setGasBuy(e.target.value)}
                                onFocus={(e) => e.target.select()}
                                placeholder=""
                                id="nft-gas-buy"
                                step="any"
                                min="0"
                            />
                        </div>
                    </div>

                    {/* Gas Cost: Sell */}
                    <div className="input-group">
                        <label htmlFor="nft-gas-sell"><Fuel size={14} /> {getUiString(lang, 'Gas Cost')}: {getUiString(lang, 'Sell')} ($)</label>
                        <div className="pills-row">
                            {GAS_COST_PILLS.map((value) => (
                                <button
                                    key={value}
                                    className={`pill-btn ${gasSell === value ? 'active' : ''}`} aria-pressed={gasSell === value}
                                    onClick={() => setGasSell(value)}
                                >
                                    ${fmtPreset(value, lang)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={gasSell}
                                onChange={(e) => setGasSell(e.target.value)}
                                onFocus={(e) => e.target.select()}
                                placeholder=""
                                id="nft-gas-sell"
                                step="any"
                                min="0"
                            />
                        </div>
                    </div>

                    {/* ETH Price */}
                    <div className="input-group">
                        <label htmlFor="nft-eth-price">
                            <DollarSign size={14} /> {getUiString(lang, 'ETH Price')} ($)
                            {priceNote && <span className="label-hint">{priceNote}</span>}
                        </label>
                        <div className="pills-row">
                            {ETH_PRICE_PILLS.map((value) => (
                                <button
                                    key={value}
                                    className={`pill-btn ${ethPrice === value ? 'active' : ''}`} aria-pressed={ethPrice === value}
                                    onClick={() => setEthPrice(value)}
                                >
                                    ${fmtPreset(Number(value) / 1000, lang)}k
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={ethPrice}
                                onChange={(e) => setEthPrice(e.target.value)}
                                onFocus={(e) => e.target.select()}
                                placeholder=""
                                id="nft-eth-price"
                                step="any"
                                min="0"
                            />
                        </div>
                    </div>

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Compare low-fee and high-fee presets before listing.')}
                    </span>
                </div>

                {/* Results */}
                <div className="calc-results-panel">
                    {hasInputs ? (
                        <>
                            {/* Hero */}
                            <div className="result-hero" style={{ borderColor: isProfit ? 'var(--color-accent-green)' : 'var(--color-accent-red)' }}>
                                <span className="result-hero-label">{getUiString(lang, 'Net Profit')}</span>
                                <span className="result-hero-value" style={{ color: isProfit ? 'var(--color-accent-green)' : 'var(--color-accent-red)' }}>
                                    {isProfit ? <TrendingUp size={28} /> : <TrendingDown size={28} />}
                                    {netProfitEth >= 0 ? '' : '-'}{formatETH(Math.abs(netProfitEth))}
                                </span>
                                <span className="result-hero-roi" style={{ color: isProfit ? 'var(--color-accent-green)' : 'var(--color-accent-red)' }}>
                                    {netProfitUsd >= 0 ? '+' : '-'}{formatUSD(Math.abs(netProfitUsd))}
                                </span>
                            </div>

                            {/* Breakdown */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Gross Profit')}</span>
                                    <span className={`result-value ${grossProfit >= 0 ? 'profit' : 'fee'}`}>
                                        {formatETH(grossProfit)} / {formatUSD(grossProfit * ethPriceUsd)}
                                    </span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Marketplace Fee')} ({fmtPctValue(mpFeePct, lang)}%)</span>
                                    <span className="result-value fee">
                                        -{formatETH(marketplaceFeeEth)} / -{formatUSD(marketplaceFeeEth * ethPriceUsd)}
                                    </span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Creator Royalty')} ({fmtPctValue(royaltyPct, lang)}%)</span>
                                    <span className="result-value fee">
                                        -{formatETH(royaltyEth)} / -{formatUSD(royaltyEth * ethPriceUsd)}
                                    </span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Gas Fees')}</span>
                                    <span className="result-value fee">
                                        -{formatETH(gasTotalEth)} / -{formatUSD(gasTotalUsd)}
                                    </span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Total Fees')}</strong></span>
                                    <span className="result-value fee">
                                        <strong>-{formatETH(totalFees)} / -{formatUSD(totalFeesUsd)}</strong>
                                    </span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Effective Fee Rate')}</span>
                                    <span className="result-value fee">
                                        {grossProfit > 0 ? `${effectiveFeeRate.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%` : 'N/A'}
                                    </span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Net Profit')}</strong></span>
                                    <span className={`result-value ${isProfit ? 'profit' : 'fee'}`}>
                                        <strong>{netProfitEth >= 0 ? '+' : ''}{formatETH(netProfitEth)} / {netProfitUsd >= 0 ? '+' : ''}{formatUSD(netProfitUsd)}</strong>
                                    </span>
                                </div>
                            </div>

                            {/* Break-even */}
                            {breakEvenSell > 0 && (
                                <div style={{
                                    padding: '10px 14px',
                                    background: 'rgba(99,102,241,0.08)',
                                    border: '1px solid rgba(99,102,241,0.25)',
                                    borderRadius: '10px', fontSize: '0.85rem',
                                    color: 'var(--color-text)',
                                    display: 'flex', gap: '8px', alignItems: 'center', margin: '12px 0',
                                }}>
                                    <Info size={16} style={{ flexShrink: 0, color: 'var(--color-primary-text)' }} />
                                    {getUiString(lang, 'You need to sell above')} {formatETH(breakEvenSell)} ({formatUSD(breakEvenSell * ethPriceUsd)}) {getUiString(lang, 'to break even')}
                                </div>
                            )}

                            {/* High fee warning */}
                            {grossProfit > 0 && effectiveFeeRate > 15 && (
                                <div style={{
                                    padding: '10px 14px',
                                    background: 'rgba(249,115,22,0.1)',
                                    border: '1px solid rgba(249,115,22,0.3)',
                                    borderRadius: '10px', fontSize: '0.85rem',
                                    color: 'var(--color-accent-orange)',
                                    display: 'flex', gap: '8px', alignItems: 'center', margin: '12px 0',
                                }}>
                                    <AlertTriangle size={16} style={{ flexShrink: 0 }} />
                                    {getUiString(lang, 'Fees consume over 15% of your profit. Consider lower-fee marketplaces.')}
                                </div>
                            )}

                            {/* Fee Comparison Table */}
                            <div style={{ marginTop: '20px' }}>
                                <h2 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '10px', color: 'var(--color-text)' }}>
                                    {getUiString(lang, 'Marketplace Fee Comparison')}
                                </h2>
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                                        <thead>
                                            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                                                <th style={{ padding: '8px', textAlign: 'left', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Marketplace')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Fee')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Cost on this trade')}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {MARKETPLACES.filter((m) => m.id !== 'custom').map((row) => {
                                                const feeEth = sell * row.fee / 100;
                                                const isSelected = row.id === marketplace;
                                                return (
                                                    <tr key={row.id} style={{
                                                        borderBottom: '1px solid var(--color-border)',
                                                        background: isSelected ? 'rgba(99,102,241,0.06)' : 'transparent',
                                                    }}>
                                                        <td style={{ padding: '8px', fontWeight: isSelected ? 600 : 400 }}>
                                                            {row.label}
                                                        </td>
                                                        <td style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-secondary)' }}>
                                                            {row.fee}%
                                                        </td>
                                                        <td style={{
                                                            padding: '8px', textAlign: 'right', fontWeight: 600,
                                                            color: row.fee > 2 ? 'var(--color-accent-red)' : row.fee > 1 ? 'var(--color-text)' : 'var(--color-accent-green)',
                                                        }}>
                                                            {formatETH(feeEth)} ({formatUSD(feeEth * ethPriceUsd)})
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'Fees and royalties vary by collection and marketplace. Gas costs fluctuate with network congestion. This is an estimate, not financial advice.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon"><Image size={40} /></div>
                            <h2>{getUiString(lang, 'Calculate NFT Profit')}</h2>
                            <p>{getUiString(lang, 'Enter your buy and sell prices to see your real profit after marketplace fees, creator royalties, and gas costs.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(NftProfitCalculator);
