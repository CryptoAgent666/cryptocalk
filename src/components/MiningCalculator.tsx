import { getUiString } from '../i18n/ui-strings';
import { useState, useCallback, useEffect } from 'react';
import {
    Cpu,
    Zap,
    DollarSign,
    TrendingUp,
    Calendar,
    ChevronDown,
    RotateCcw,
    Info,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtPctValue } from '../i18n/format';
import { MARKET_SNAPSHOT, MARKET_TEXT } from '../data/market-snapshot';

interface AsicPreset {
    name: string;
    hashrate: number; // TH/s
    power: number; // Watts
    price: number; // USD
}

// Shown until live data arrives, and kept if it does not. Values are updated in src/data/market-snapshot.ts.
const SNAPSHOT_NETWORK: NetworkData = {
    difficulty: MARKET_SNAPSHOT.btcDifficultyT * 1e12,
    btcPrice: MARKET_SNAPSHOT.btc,
    blockReward: 3.125,
};

const ASIC_PRESETS: AsicPreset[] = [
    { name: 'Custom', hashrate: 0, power: 0, price: 0 },
    { name: 'Antminer S21 Hyd', hashrate: 335, power: 5360, price: 5200 },
    { name: 'Antminer S21 Pro', hashrate: 234, power: 3510, price: 4500 },
    { name: 'Antminer S21', hashrate: 200, power: 3500, price: 3500 },
    { name: 'Antminer S19 XP', hashrate: 140, power: 3010, price: 1200 },
    { name: 'Antminer S19k Pro', hashrate: 120, power: 2760, price: 1800 },
    { name: 'Whatsminer M60S', hashrate: 186, power: 3344, price: 3200 },
    { name: 'Whatsminer M56S++', hashrate: 230, power: 5290, price: 4500 },
    { name: 'Whatsminer M50S++', hashrate: 150, power: 3450, price: 2500 },
    { name: 'Avalon A1466', hashrate: 150, power: 3300, price: 2900 },
];
const HASHRATE_PILLS = ['120', '140', '200', '335'];
const POWER_PILLS = ['2760', '3010', '3500', '5360'];
const ELECTRICITY_PILLS = ['0.04', '0.06', '0.08', '0.10', '0.15'];
const POOL_FEE_PILLS = ['1', '2', '3', '4'];
const HARDWARE_COST_PILLS = ['2000', '3500', '5000', '8000'];
const MINING_SCENARIOS = [
    {
        label: 'S19 XP Standard',
        selectedPreset: 'Antminer S19 XP',
        hashrate: '140',
        power: '3010',
        electricityCost: '0.10',
        poolFee: '2',
        hardwareCost: '2800',
    },
    {
        label: 'S21 Hyd Low Cost',
        selectedPreset: 'Antminer S21 Hyd',
        hashrate: '335',
        power: '5360',
        electricityCost: '0.06',
        poolFee: '1',
        hardwareCost: '5200',
    },
    {
        label: 'Custom 200 TH/s',
        selectedPreset: 'Custom',
        hashrate: '200',
        power: '3500',
        electricityCost: '0.04',
        poolFee: '2',
        hardwareCost: '3500',
    },
] as const;

interface NetworkData {
    difficulty: number;
    btcPrice: number;
    blockReward: number;
}

interface MiningResult {
    period: string;
    revenueBtc: number;
    revenueUsd: number;
    electricityCost: number;
    poolFeeCost: number;
    netProfit: number;
}

function MiningCalculator({ lang = 'en' }: { lang?: string }) {
    // Inputs
    const [selectedPreset, setSelectedPreset] = useState('Custom');
    const [hashrate, setHashrate] = useState('140');
    const [power, setPower] = useState('3010');
    const [electricityCost, setElectricityCost] = useState('0.10');
    const [poolFee, setPoolFee] = useState('2');
    const [hardwareCost, setHardwareCost] = useState('');

    // Network data
    const [network, setNetwork] = useState<NetworkData>(SNAPSHOT_NETWORK);
    const [loadingNetwork, setLoadingNetwork] = useState(true);
    const [missingLiveData, setMissingLiveData] = useState(false);

    // Results
    const [results, setResults] = useState<MiningResult[]>([]);
    const [breakEvenDays, setBreakEvenDays] = useState<number | null>(null);

    // Start from the snapshot so the result is there at once, then swap in live figures as they arrive.
    useEffect(() => {
        let mounted = true;
        const get = async <V,>(url: string, read: (r: Response) => Promise<V>): Promise<V | null> => {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 8000);
            try {
                const res = await fetch(url, { signal: controller.signal });
                return res.ok ? await read(res) : null;
            } catch {
                return null;
            } finally {
                clearTimeout(timer);
            }
        };
        const positive = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : null);
        const loadPrice = async () => {
            const data = await get(
                `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&x_cg_demo_api_key=${import.meta.env.PUBLIC_COINGECKO_API_KEY || ''}`,
                (r) => r.json(),
            );
            const btcPrice = positive(data?.bitcoin?.usd);
            if (mounted && btcPrice) setNetwork((n) => ({ ...n, btcPrice }));
            return btcPrice !== null;
        };
        const loadDifficulty = async () => {
            const pool = await get('https://mempool.space/api/v1/mining/hashrate/3d', (r) => r.json());
            const difficulty = positive(pool?.currentDifficulty)
                ?? positive(parseFloat((await get('https://blockchain.info/q/getdifficulty', (r) => r.text())) ?? ''));
            if (mounted && difficulty) setNetwork((n) => ({ ...n, difficulty }));
            return difficulty !== null;
        };
        Promise.all([loadPrice(), loadDifficulty()]).then(([price, difficulty]) => {
            if (!mounted) return;
            setLoadingNetwork(false);
            setMissingLiveData(!price || !difficulty);
        });
        return () => { mounted = false; };
    }, []);

    // Select ASIC preset
    const selectPreset = (presetName: string) => {
        setSelectedPreset(presetName);
        const preset = ASIC_PRESETS.find((p) => p.name === presetName);
        if (preset && presetName !== 'Custom') {
            setHashrate(String(preset.hashrate));
            setPower(String(preset.power));
            setHardwareCost(String(preset.price));
        }
    };
    const applyScenario = (scenario: (typeof MINING_SCENARIOS)[number]) => {
        setSelectedPreset(scenario.selectedPreset);
        setHashrate(scenario.hashrate);
        setPower(scenario.power);
        setElectricityCost(scenario.electricityCost);
        setPoolFee(scenario.poolFee);
        setHardwareCost(scenario.hardwareCost);
    };
    const isScenarioActive = (scenario: (typeof MINING_SCENARIOS)[number]) => (
        selectedPreset === scenario.selectedPreset
        && hashrate === scenario.hashrate
        && power === scenario.power
        && electricityCost === scenario.electricityCost
        && poolFee === scenario.poolFee
        && hardwareCost === scenario.hardwareCost
    );

    // Calculate mining profitability
    const calculate = useCallback(() => {
        const hr = parseFloat(hashrate);
        const pw = parseFloat(power);
        const elCost = parseFloat(electricityCost);
        const pFee = parseFloat(poolFee);

        if (!hr || hr <= 0) {
            setResults([]);
            return;
        }

        // Bitcoin mining formula:
        // Daily BTC = (hashrate * 10^12 * 86400 * blockReward) / (difficulty * 2^32)
        const hashrateHashPerSec = hr * 1e12; // TH/s → H/s
        const dailyBtc =
            (hashrateHashPerSec * 86400 * network.blockReward) /
            (network.difficulty * Math.pow(2, 32));

        // Pool fee deduction
        const dailyBtcAfterPool = dailyBtc * (1 - (pFee || 0) / 100);

        const periods = [
            { period: 'Daily', days: 1 },
            { period: 'Weekly', days: 7 },
            { period: 'Monthly', days: 30 },
            { period: 'Yearly', days: 365 },
        ];

        const newResults = periods.map(({ period, days }) => {
            const revenueBtc = dailyBtcAfterPool * days;
            const revenueUsd = revenueBtc * network.btcPrice;
            const electricityCostTotal = ((pw || 0) / 1000) * (elCost || 0) * 24 * days;
            const poolFeeCost = dailyBtc * (pFee || 0) / 100 * network.btcPrice * days;
            const netProfit = revenueUsd - electricityCostTotal;

            return {
                period,
                revenueBtc,
                revenueUsd,
                electricityCost: electricityCostTotal,
                poolFeeCost,
                netProfit,
            };
        });

        setResults(newResults);

        // Break-even calculation
        const hwCost = parseFloat(hardwareCost);
        if (hwCost > 0) {
            const dailyProfit = newResults[0].netProfit;
            if (dailyProfit > 0) {
                setBreakEvenDays(Math.ceil(hwCost / dailyProfit));
            } else {
                setBreakEvenDays(-1); // Never
            }
        } else {
            setBreakEvenDays(null);
        }
    }, [hashrate, power, electricityCost, poolFee, hardwareCost, network]);

    // Auto-calculate
    useEffect(() => {
        calculate();
    }, [calculate]);

    // Reset
    const reset = () => {
        setSelectedPreset('Custom');
        setHashrate('140');
        setPower('3010');
        setElectricityCost('0.10');
        setPoolFee('2');
        setHardwareCost('');
        setResults([]);
        setBreakEvenDays(null);
    };

    const formatUSD = (n: number) =>
        new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(n);

    const formatBTC = (n: number) => {
        if (n < 0.00001) return n.toExponential(4) + ' BTC';
        return n.toLocaleString(loc(lang), { minimumFractionDigits: 8, maximumFractionDigits: 8 }) + ' BTC';
    };

    const isProfit = results.length > 0 && results[0].netProfit >= 0;

    return (
        <div className="mining-wrapper">
            <div className="mining-grid">
                {/* Left: Inputs */}
                <div className="mining-input-panel">
                    <div className="input-group">
                        <label className="input-label">{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {MINING_SCENARIOS.map((scenario) => (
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

                    {/* ASIC Preset */}
                    <div className="input-group">
                        <label className="input-label" htmlFor="asic-select">
                            <Cpu size={14} />
                            {getUiString(lang, 'ASIC Miner')}
                        </label>
                        <div className="select-wrap">
                            <select
                                value={selectedPreset}
                                onChange={(e) => selectPreset(e.target.value)}
                                className="input-select"
                                id="asic-select"
                            >
                                {ASIC_PRESETS.map((p) => (
                                    <option key={p.name} value={p.name}>
                                        {p.name === 'Custom' ? getUiString(lang, 'Custom') : p.name}
                                        {p.hashrate > 0 ? ` — ${p.hashrate} TH/s` : ''}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown size={14} className="select-arrow" />
                        </div>
                    </div>

                    {/* Hashrate */}
                    <div className="input-group">
                        <label className="input-label" htmlFor="hashrate-input">
                            <Zap size={14} />
                            {getUiString(lang, 'Hashrate')}
                        </label>
                        <div className="pills-row">
                            {HASHRATE_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${hashrate === preset ? 'active' : ''}`} aria-pressed={hashrate === preset}
                                    onClick={() => {
                                        setHashrate(preset);
                                        setSelectedPreset('Custom');
                                    }}
                                >
                                    {preset}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-unit">
                            <input
                                type="number" inputMode="decimal"
                                value={hashrate}
                                onChange={(e) => {
                                    setHashrate(e.target.value);
                                    setSelectedPreset('Custom');
                                }}
                                placeholder=""
                                id="hashrate-input"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                            <span className="input-unit">TH/s</span>
                        </div>
                    </div>

                    {/* Power Consumption */}
                    <div className="input-group">
                        <label className="input-label" htmlFor="power-input">
                            <Zap size={14} />
                            {getUiString(lang, 'Power Consumption')}
                        </label>
                        <div className="pills-row">
                            {POWER_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${power === preset ? 'active' : ''}`} aria-pressed={power === preset}
                                    onClick={() => {
                                        setPower(preset);
                                        setSelectedPreset('Custom');
                                    }}
                                >
                                    {preset}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-unit">
                            <input
                                type="number" inputMode="decimal"
                                value={power}
                                onChange={(e) => {
                                    setPower(e.target.value);
                                    setSelectedPreset('Custom');
                                }}
                                placeholder=""
                                id="power-input"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                            <span className="input-unit">{getUiString(lang, 'Watts')}</span>
                        </div>
                    </div>

                    {/* Electricity Cost */}
                    <div className="input-group">
                        <label className="input-label" htmlFor="electricity-input">
                            <DollarSign size={14} />
                            {getUiString(lang, 'Electricity Cost')}
                        </label>
                        <div className="pills-row">
                            {ELECTRICITY_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${electricityCost === preset ? 'active' : ''}`} aria-pressed={electricityCost === preset}
                                    onClick={() => setElectricityCost(preset)}
                                >
                                    ${preset}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-unit">
                            <input
                                type="number" inputMode="decimal"
                                value={electricityCost}
                                onChange={(e) => setElectricityCost(e.target.value)}
                                placeholder=""
                                id="electricity-input"
                                step="0.01"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                            <span className="input-unit">{getUiString(lang, 'per kWh')}</span>
                        </div>
                    </div>

                    {/* Pool Fee */}
                    <div className="input-group">
                        <label className="input-label" htmlFor="pool-fee-input">
                            <TrendingUp size={14} />
                            {getUiString(lang, 'Pool Fee')}
                        </label>
                        <div className="pills-row">
                            {POOL_FEE_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${poolFee === preset ? 'active' : ''}`} aria-pressed={poolFee === preset}
                                    onClick={() => setPoolFee(preset)}
                                >
                                    {fmtPctValue(preset, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-unit">
                            <input
                                type="number" inputMode="decimal"
                                value={poolFee}
                                onChange={(e) => setPoolFee(e.target.value)}
                                placeholder=""
                                id="pool-fee-input"
                                step="0.1"
                                min="0"
                                max="100"
                                onFocus={(e) => e.target.select()} />
                            <span className="input-unit">%</span>
                        </div>
                    </div>

                    {/* Hardware Cost */}
                    <div className="input-group">
                        <label className="input-label" htmlFor="hardware-cost-input">
                            <Calendar size={14} />
                            {getUiString(lang, 'Hardware Cost (optional)')}
                        </label>
                        <div className="pills-row">
                            {HARDWARE_COST_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${hardwareCost === preset ? 'active' : ''}`} aria-pressed={hardwareCost === preset}
                                    onClick={() => setHardwareCost(preset)}
                                >
                                    ${Number(preset).toLocaleString(loc(lang))}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-unit">
                            <input
                                type="number" inputMode="decimal"
                                value={hardwareCost}
                                onChange={(e) => setHardwareCost(e.target.value)}
                                placeholder={getUiString(lang, 'For break-even calculation')}
                                id="hardware-cost-input"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Reset */}
                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} />
                        {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Use hashrate, power, and cost presets for faster setup.')}
                    </span>
                    {loadingNetwork && <span className="input-hint">{getUiString(lang, 'Fetching network data...')}</span>}
                    {missingLiveData && (
                        <span className="input-hint" style={{ color: 'var(--color-accent-amber)' }}>
                            {getUiString(lang, 'Live data did not load. Some figures come from our snapshot: {date}.').replace('{date}', lang === 'ru' ? MARKET_TEXT.asof_ru : MARKET_TEXT.asof)}
                        </span>
                    )}
                </div>

                {/* Right: Results */}
                <div className="mining-results-panel">
                    {results.length > 0 ? (
                        <>
                            {/* Network Info Bar */}
                            <div className="network-info">
                                <div className="network-item">
                                    <span className="network-label">{getUiString(lang, 'BTC Price')}</span>
                                    <span className="network-value">{formatUSD(network.btcPrice)}</span>
                                </div>
                                <div className="network-item">
                                    <span className="network-label">{getUiString(lang, 'Block Reward')}</span>
                                    <span className="network-value">{network.blockReward.toLocaleString(loc(lang), { maximumFractionDigits: 8 })} BTC</span>
                                </div>
                                <div className="network-item">
                                    <span className="network-label">{getUiString(lang, 'Difficulty')}</span>
                                    <span className="network-value">
                                        {(network.difficulty / 1e12).toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}T
                                    </span>
                                </div>
                            </div>

                            {/* Daily Highlight */}
                            <div className={`mining-hero ${isProfit ? 'profit' : 'loss'}`}>
                                <span className="mining-hero-label">{getUiString(lang, 'Daily Net Profit')}</span>
                                <span className="mining-hero-value">
                                    {isProfit ? <TrendingUp size={24} /> : <span>⚠️</span>}
                                    {formatUSD(results[0].netProfit)}
                                    {!isProfit && <span className="mining-hero-neg">({getUiString(lang, 'Loss')})</span>}
                                </span>
                                <span className="mining-hero-sub">
                                    {getUiString(lang, 'Revenue')}: {formatBTC(results[0].revenueBtc)}
                                </span>
                            </div>

                            {/* Breakdown Table */}
                            <div className="mining-table-wrap">
                                <table className="mining-table">
                                    <thead>
                                        <tr>
                                            <th>{getUiString(lang, 'Period')}</th>
                                            <th>{getUiString(lang, 'Revenue')} (BTC)</th>
                                            <th>{getUiString(lang, 'Revenue')} (USD)</th>
                                            <th>{getUiString(lang, 'Electricity')}</th>
                                            <th>{getUiString(lang, 'Net Profit')}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {results.map((r) => (
                                            <tr key={r.period}>
                                                <td className="period-cell">{getUiString(lang, r.period)}</td>
                                                <td className="btc-cell">{r.revenueBtc.toLocaleString(loc(lang), { minimumFractionDigits: 8, maximumFractionDigits: 8 })}</td>
                                                <td>{formatUSD(r.revenueUsd)}</td>
                                                <td className="cost-cell">-{formatUSD(r.electricityCost)}</td>
                                                <td className={r.netProfit >= 0 ? 'profit-cell' : 'loss-cell'}>
                                                    {r.netProfit >= 0 ? '+' : ''}{formatUSD(r.netProfit)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="mining-cards-mobile">
                                {results.map((r) => (
                                    <article key={`${r.period}-mobile`} className="mining-period-card">
                                        <div className="mining-period-head">
                                            <span className="mining-period-name">{getUiString(lang, r.period)}</span>
                                            <span className={`mining-period-profit ${r.netProfit >= 0 ? 'profit' : 'loss'}`}>
                                                {r.netProfit >= 0 ? '+' : ''}{formatUSD(r.netProfit)}
                                            </span>
                                        </div>
                                        <div className="mining-period-grid">
                                            <div className="mining-period-item">
                                                <span className="mining-period-label">{getUiString(lang, 'Revenue')} (BTC)</span>
                                                <span className="mining-period-value">{r.revenueBtc.toLocaleString(loc(lang), { minimumFractionDigits: 8, maximumFractionDigits: 8 })}</span>
                                            </div>
                                            <div className="mining-period-item">
                                                <span className="mining-period-label">{getUiString(lang, 'Revenue')} (USD)</span>
                                                <span className="mining-period-value">{formatUSD(r.revenueUsd)}</span>
                                            </div>
                                            <div className="mining-period-item">
                                                <span className="mining-period-label">{getUiString(lang, 'Electricity')}</span>
                                                <span className="mining-period-value">-{formatUSD(r.electricityCost)}</span>
                                            </div>
                                            <div className="mining-period-item">
                                                <span className="mining-period-label">{getUiString(lang, 'Pool Fee')}</span>
                                                <span className="mining-period-value">-{formatUSD(r.poolFeeCost)}</span>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            {/* Break-even */}
                            {breakEvenDays !== null && (
                                <div className="break-even-card">
                                    <Calendar size={16} />
                                    {breakEvenDays > 0 ? (
                                        <span>
                                            {getUiString(lang, 'Break-even in')} <strong>{breakEvenDays.toLocaleString(loc(lang))} {getUiString(lang, 'days')}</strong> (~
                                            {(breakEvenDays / 30).toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })} {getUiString(lang, 'months')})
                                        </span>
                                    ) : (
                                        <span className="break-even-never">
                                            ⚠️ {getUiString(lang, 'Mining is not profitable at current rates — hardware cost will not be recovered')}
                                        </span>
                                    )}
                                </div>
                            )}

                            {/* Disclaimer */}
                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'Estimates based on current network conditions. Actual results vary with difficulty adjustments, BTC price changes, and hardware degradation.')}
                            </p>
                        </>
                    ) : (
                        <div className="mining-empty">
                            <Cpu size={40} strokeWidth={1} />
                            <h2>{getUiString(lang, 'Configure Your Mining Rig')}</h2>
                            <p>{getUiString(lang, 'Select an ASIC miner or enter your hashrate to see profitability estimates.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(MiningCalculator);
