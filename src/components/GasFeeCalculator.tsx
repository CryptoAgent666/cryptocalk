import { getUiString } from '../i18n/ui-strings';
import { useState, useEffect } from 'react';
import {
    DollarSign,
    Info,
    RotateCcw,
    Fuel,
    Zap,
    ArrowRight,
} from 'lucide-react';
import { countNoun, loc, fmtFixed, fmtPctValue } from '../i18n/format';
import { withErrorBoundary } from './ErrorBoundary';
import { MARKET_SNAPSHOT, ethx } from '../data/market-snapshot';

const TX_TYPES = [
    { id: 'transfer', label: 'ETH Transfer', gas: 21000 },
    { id: 'erc20', label: 'ERC-20 Transfer', gas: 65000 },
    { id: 'erc20_approve', label: 'ERC-20 Approve', gas: 46000 },
    { id: 'swap_simple', label: 'DEX Swap (simple)', gas: 150000 },
    { id: 'swap_multi', label: 'DEX Swap (multi-hop)', gas: 300000 },
    { id: 'nft_mint', label: 'NFT Mint', gas: 180000 },
    { id: 'nft_transfer', label: 'NFT Transfer', gas: 85000 },
    { id: 'bridge', label: 'Bridge Transfer', gas: 250000 },
    { id: 'stake', label: 'Stake/Unstake', gas: 120000 },
    { id: 'contract_deploy', label: 'Contract Deploy', gas: 1500000 },
    { id: 'custom', label: 'Custom Gas', gas: 0 },
];

// Gas & price fallbacks measured 2026-12-10: eth_gasPrice/eth_feeHistory on two+ public RPCs per chain
// (Ethereum: 14-day median base fee 0.148 + ~0.02 tip; drpc/publicnode eth_gasPrice 0.12), native prices
// CoinGecko + CoinPaprika. Fetch live data when available.
const NETWORKS = [
    { id: 'ethereum', label: 'Ethereum', symbol: 'ETH', baseGwei: 0.15, defaultPrice: MARKET_SNAPSHOT.eth, color: '#627EEA' },
    { id: 'polygon', label: 'Polygon', symbol: 'POL', baseGwei: 275, defaultPrice: 0.062, color: '#8247E5' },
    { id: 'arbitrum', label: 'Arbitrum', symbol: 'ETH', baseGwei: 0.02, defaultPrice: MARKET_SNAPSHOT.eth, color: '#28A0F0' },
    { id: 'optimism', label: 'Optimism', symbol: 'ETH', baseGwei: 0.001, defaultPrice: MARKET_SNAPSHOT.eth, color: '#FF0420' },
    { id: 'bsc', label: 'BNB Chain', symbol: 'BNB', baseGwei: 0.05, defaultPrice: 450, color: '#F3BA2F' },
    { id: 'avalanche', label: 'Avalanche', symbol: 'AVAX', baseGwei: 7.5, defaultPrice: 5.70, color: '#E84142' },
    { id: 'base', label: 'Base', symbol: 'ETH', baseGwei: 0.006, defaultPrice: MARKET_SNAPSHOT.eth, color: '#0052FF' },
];

const SPEED_MULTIPLIERS = [
    { id: 'slow', label: '🐢 Slow', mult: 0.8 },
    { id: 'standard', label: '⚡ Standard', mult: 1.0 },
    { id: 'fast', label: '🚀 Fast', mult: 1.3 },
    { id: 'instant', label: '💎 Instant', mult: 1.8 },
];
const GAS_SCENARIOS = [
    { label: 'Cheap Transfer', network: 'arbitrum', txType: 'transfer', speed: 'standard', txCount: '1' },
    { label: 'Swap Burst', network: 'ethereum', txType: 'swap_simple', speed: 'fast', txCount: '10' },
    { label: 'NFT Mint', network: 'base', txType: 'nft_mint', speed: 'fast', txCount: '1' },
] as const;

function GasFeeCalculator({ lang = 'en' }: { lang?: string }) {
    const [network, setNetwork] = useState('ethereum');
    const [txType, setTxType] = useState('transfer');
    const [customGas, setCustomGas] = useState('21000');
    const [gasPrice, setGasPrice] = useState('0.15');
    const [ethPrice, setEthPrice] = useState(ethx(1));
    const [speed, setSpeed] = useState('standard');
    const [txCount, setTxCount] = useState('1');
    const [liveGas, setLiveGas] = useState(false);

    // Fetch live ETH gas price + ETH/USD on mount (Ethereum only)
    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const [gasRes, priceRes] = await Promise.all([
                    fetch('https://api.etherscan.io/v2/api?chainid=1&module=gastracker&action=gasoracle').then(r => r.ok ? r.json() : null).catch(() => null),
                    fetch('https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd').then(r => r.ok ? r.json() : null).catch(() => null),
                ]);
                if (!mounted) return;
                if (gasRes?.result?.SafeGasPrice) {
                    // Only over the untouched default: the visitor may have picked another network meanwhile.
                    // Etherscan sends nine decimals; three significant digits are plenty for a fee estimate.
                    const live = Number(Number(gasRes.result.SafeGasPrice).toPrecision(3));
                    if (live > 0) setGasPrice((cur) => (cur === '0.15' ? String(live) : cur));
                }
                if (priceRes?.ethereum?.usd) {
                    setEthPrice((cur) => (cur === ethx(1) ? String(priceRes.ethereum.usd) : cur));
                }
                if (gasRes?.result?.SafeGasPrice || priceRes?.ethereum?.usd) {
                    setLiveGas(true);
                }
            } catch { /* fallback to hardcoded defaults */ }
        })();
        return () => { mounted = false; };
    }, []);

    const currentNetwork = NETWORKS.find(n => n.id === network)!;
    const currentTx = TX_TYPES.find(t => t.id === txType)!;
    const currentSpeed = SPEED_MULTIPLIERS.find(s => s.id === speed)!;
    const gasPricePresetValues = [0.7, 1, 1.5, 2.5].map((mult) => {
        const raw = currentNetwork.baseGwei * mult;
        // Sub-cent L2 presets (0.001–0.02 gwei) would round to 0 at 2 decimals.
        const precision = currentNetwork.baseGwei < 0.01 ? 4 : currentNetwork.baseGwei < 1 ? 3 : 1;
        return Number(raw.toFixed(precision));
    });

    const gasLimit = txType === 'custom' ? (parseFloat(customGas) || 0) : currentTx.gas;
    const gasPriceGwei = parseFloat(gasPrice) || 0;
    const nativePrice = parseFloat(ethPrice) || 0;
    const count = parseInt(txCount) || 1;

    const effectiveGwei = gasPriceGwei * currentSpeed.mult;
    const gasCostETH = (gasLimit * effectiveGwei) / 1e9;
    const gasCostUSD = gasCostETH * nativePrice;
    const totalCostUSD = gasCostUSD * count;

    const hasInputs = gasLimit > 0 && gasPriceGwei > 0 && nativePrice > 0;

    // Handle network change
    const handleNetworkChange = (id: string) => {
        setNetwork(id);
        const net = NETWORKS.find(n => n.id === id)!;
        setGasPrice(String(net.baseGwei));
        setEthPrice(String(net.defaultPrice));
    };
    const applyScenario = (scenario: (typeof GAS_SCENARIOS)[number]) => {
        handleNetworkChange(scenario.network);
        setTxType(scenario.txType);
        setSpeed(scenario.speed);
        setTxCount(scenario.txCount);
    };
    const isScenarioActive = (scenario: (typeof GAS_SCENARIOS)[number]) => (
        network === scenario.network
        && txType === scenario.txType
        && speed === scenario.speed
        && txCount === scenario.txCount
    );

    // Comparison table: all tx types on current network
    const comparisonRows = TX_TYPES.filter(t => t.id !== 'custom').map((t) => {
        const cost = (t.gas * effectiveGwei / 1e9) * nativePrice;
        return { label: t.label, gas: t.gas, cost };
    });

    const reset = () => {
        setNetwork('ethereum'); setTxType('transfer'); setCustomGas('21000');
        setGasPrice('0.15'); setEthPrice(ethx(1)); setSpeed('standard'); setTxCount('1');
    };

    const formatUSD = (n: number) => {
        const usdLoc = (typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US';
        // Localize the decimal separator/currency placement for small gas costs too
        // (previously the <$1 branches hardcoded a `$` prefix + period decimal, which
        // looked wrong on comma-locales — e.g. "$0.006015" next to "2 029,98 $" on ru).
        const digits = (n < 0.01 && n > 0) ? 6 : (n < 1 ? 4 : 2);
        return new Intl.NumberFormat(usdLoc, {
            style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits,
        }).format(n);
    };

    const formatETH = (n: number) => {
        if (n < 0.000001) return `${fmtFixed((n * 1e9), 4, lang)} Gwei`;
        if (n < 0.001) return `${fmtFixed(n, 8, lang)} ${currentNetwork.symbol}`;
        return `${fmtFixed(n, 6, lang)} ${currentNetwork.symbol}`;
    };

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Inputs */}
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {GAS_SCENARIOS.map((scenario) => (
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

                    {/* Network */}
                    <div className="input-group">
                        <label><Fuel size={14} /> {getUiString(lang, 'Network')}</label>
                        <div className="network-grid">
                            {NETWORKS.map((n) => (
                                <button key={n.id} onClick={() => handleNetworkChange(n.id)} className={`network-btn ${network === n.id ? 'active' : ''}`} aria-pressed={network === n.id}
                                    style={{
                                        borderColor: network === n.id ? n.color : undefined,
                                        background: network === n.id ? `${n.color}15` : undefined,
                                        color: network === n.id ? 'var(--color-text)' : undefined,
                                    }}>
                                    {getUiString(lang, n.label)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Transaction Type */}
                    <div className="input-group">
                        <label htmlFor="gas-tx-type"><ArrowRight size={14} /> {getUiString(lang, 'Transaction Type')}</label>
                        <div className="select-wrap">
                            <select value={txType} onChange={(e) => setTxType(e.target.value)} id="gas-tx-type" className="input-select">
                                {TX_TYPES.map((t) => (
                                    <option key={t.id} value={t.id}>
                                        {getUiString(lang, t.label)} {t.gas > 0 ? `(${t.gas.toLocaleString(loc(lang))} ${getUiString(lang, 'gas')})` : ''}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Custom Gas */}
                    {txType === 'custom' && (
                        <div className="input-group">
                            <label htmlFor="gas-custom">{getUiString(lang, 'Custom Gas Limit')}</label>
                            <input type="number" inputMode="decimal" value={customGas} onChange={(e) => setCustomGas(e.target.value)}
                                placeholder="" id="gas-custom" step="1000" min="21000" onFocus={(e) => e.target.select()} />
                        </div>
                    )}

                    {/* Gas Price */}
                    <div className="input-group">
                        <label htmlFor="gas-price-gwei"><Zap size={14} /> {getUiString(lang, 'Gas Price (Gwei)')}</label>
                        <div className="input-with-prefix">
                            <input type="number" inputMode="decimal" value={gasPrice} onChange={(e) => setGasPrice(e.target.value)}
                                placeholder="" id="gas-price-gwei" step="0.1" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                        <div className="pills-row">
                            {gasPricePresetValues.map((value) => (
                                <button
                                    key={value}
                                    className={`pill-btn ${gasPrice === String(value) ? 'active' : ''}`} aria-pressed={gasPrice === String(value)}
                                    onClick={() => setGasPrice(String(value))}
                                >
                                    {fmtPctValue(Number(value), lang)} Gwei
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Speed */}
                    <div className="input-group">
                        <label>{getUiString(lang, 'Transaction Speed')}</label>
                        <div className="pills-row">
                            {SPEED_MULTIPLIERS.map((s) => (
                                <button key={s.id} className={`pill-btn ${speed === s.id ? 'active' : ''}`} aria-pressed={speed === s.id}
                                    onClick={() => setSpeed(s.id)}>
                                    {getUiString(lang, s.label)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Native Price */}
                    <div className="input-group">
                        <label htmlFor="gas-eth-price"><DollarSign size={14} /> {currentNetwork.symbol} {getUiString(lang, 'Price (USD)')}</label>
                        <div className="input-with-prefix">
                            <input type="number" inputMode="decimal" value={ethPrice} onChange={(e) => setEthPrice(e.target.value)}
                                placeholder="" id="gas-eth-price" step="any" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Transaction Count */}
                    <div className="input-group">
                        <label htmlFor="gas-tx-count">{getUiString(lang, 'Number of Transactions')}</label>
                        <div className="pills-row">
                            {[1, 5, 10, 50, 100].map((c) => (
                                <button key={c} className={`pill-btn ${txCount === String(c) ? 'active' : ''}`} aria-pressed={txCount === String(c)}
                                    onClick={() => setTxCount(String(c))}>
                                    {c}
                                </button>
                            ))}
                        </div>
                        <input
                            type="number" inputMode="decimal"
                            value={txCount}
                            onChange={(e) => setTxCount(e.target.value)}
                            min="1"
                            step="1"
                            id="gas-tx-count"
                            style={{ marginTop: '8px' }}
                            onFocus={(e) => e.target.select()} />
                    </div>

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Compare speed levels to avoid overpaying for urgency.')}
                    </span>
                </div>

                {/* Results */}
                <div className="calc-results-panel">
                    {hasInputs ? (
                        <>
                            {/* Live badge */}
                            {liveGas && network === 'ethereum' && (
                                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}>
                                    <span style={{ color: 'var(--color-accent-green)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(52, 211, 153, 0.1)', padding: '2px 8px', borderRadius: '12px' }}>
                                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-accent-green)' }}></span>
                                        LIVE
                                    </span>
                                </div>
                            )}
                            {/* Hero */}
                            <div className="result-hero" style={{ borderColor: currentNetwork.color }}>
                                <span className="result-hero-label">{getUiString(lang, 'Gas Cost')} — {getUiString(lang, currentTx.label)}</span>
                                <span className="result-hero-value">
                                    <Fuel size={28} />
                                    {formatUSD(gasCostUSD)}
                                </span>
                                <span className="result-hero-roi" style={{ color: 'var(--color-text-secondary)' }}>
                                    {formatETH(gasCostETH)} {getUiString(lang, 'on')} {getUiString(lang, currentNetwork.label)}
                                </span>
                            </div>

                            {/* Speed cards */}
                            <div className="speed-cards-grid">
                                {SPEED_MULTIPLIERS.map((s) => {
                                    const c = (gasLimit * gasPriceGwei * s.mult / 1e9) * nativePrice;
                                    return (
                                        <div key={s.id} className={`speed-card ${speed === s.id ? 'active' : ''}`} style={{
                                            background: speed === s.id ? `${currentNetwork.color}10` : undefined,
                                            borderColor: speed === s.id ? currentNetwork.color : undefined,
                                        }}>
                                            <div className="speed-card-label">{getUiString(lang, s.label)}</div>
                                            <div className="speed-card-value">
                                                {formatUSD(c)}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Breakdown */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Network')}</span>
                                    <span className="result-value" style={{ fontWeight: 600 }}>{getUiString(lang, currentNetwork.label)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Gas Limit')}</span>
                                    <span className="result-value">{gasLimit.toLocaleString(loc(lang))} {getUiString(lang, 'gas')}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Gas Price')}</span>
                                    <span className="result-value">{fmtPctValue(Number(gasPriceGwei), lang)} Gwei × {fmtPctValue(currentSpeed.mult, lang)} = {fmtPctValue(Number(effectiveGwei.toPrecision(3)), lang)} Gwei</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Cost in')} {currentNetwork.symbol}</span>
                                    <span className="result-value">{formatETH(gasCostETH)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{currentNetwork.symbol} {getUiString(lang, 'Price')}</span>
                                    <span className="result-value">{formatUSD(nativePrice)}</span>
                                </div>
                                {count > 1 && (
                                    <>
                                        <div className="result-divider" />
                                        <div className="result-row">
                                            <span className="result-label">× {count} {countNoun(count, 'transaction', lang)}</span>
                                            <span className="result-value fee"><strong>{formatUSD(totalCostUSD)}</strong></span>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* All Tx Types Comparison */}
                            <div style={{ marginTop: '20px' }}>
                                <h2 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '10px', color: 'var(--color-text)' }}>
                                    {getUiString(lang, 'Fee Comparison')} — {getUiString(lang, currentNetwork.label)} {getUiString(lang, 'at')} {fmtPctValue(Number(effectiveGwei.toPrecision(3)), lang)} Gwei
                                </h2>
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                                        <thead>
                                            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                                                <th style={{ padding: '8px', textAlign: 'left', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Transaction')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Gas')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Cost')}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {comparisonRows.map((row) => (
                                                <tr key={row.label} style={{
                                                    borderBottom: '1px solid var(--color-border)',
                                                    background: row.label === currentTx.label ? `${currentNetwork.color}08` : 'transparent',
                                                }}>
                                                    <td style={{ padding: '8px', fontWeight: row.label === currentTx.label ? 600 : 400 }}>{getUiString(lang, row.label)}</td>
                                                    <td style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{row.gas.toLocaleString(loc(lang))}</td>
                                                    <td style={{ padding: '8px', textAlign: 'right', fontWeight: 600, color: row.cost > 10 ? 'var(--color-accent-red)' : row.cost > 1 ? 'var(--color-text)' : 'var(--color-accent-green)' }}>
                                                        {formatUSD(row.cost)}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'Gas prices fluctuate constantly. Check current prices on your network\'s explorer. Actual gas used may differ from estimates.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon"><Fuel size={40} /></div>
                            <h2>{getUiString(lang, 'Estimate Gas Fees')}</h2>
                            <p>{getUiString(lang, 'Select a network and transaction type to calculate gas costs in USD. Compare fees across different transaction types.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(GasFeeCalculator);
