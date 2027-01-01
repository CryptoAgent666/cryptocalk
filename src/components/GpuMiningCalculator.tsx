import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import {
    Cpu,
    Zap,
    DollarSign,
    TrendingUp,
    Calendar,
    ChevronDown,
    RotateCcw,
    Info,
    Hash,
    Monitor,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { UnitLabel } from './UnitLabel';
import { fmtFixed, fmtPctValue, fmtPayback, fmtPreset } from '../i18n/format';
import { formatSnapshotDate } from '../utils/whattomine';
import { useMiningCoins } from '../utils/use-mining-coins';
import { GPU_CARDS, GPU_SERIES } from '../data/gpu-cards';
import { COINS, COIN_KEYS, NETWORK_SNAPSHOT_DATE, type GpuCoin } from '../data/gpu-network';
import { breakEvenPrice, byNet, coinDay, coinsOf, fits, minCardGb, pays } from '../utils/gpu-mining';

// Cards: src/data/gpu-cards.ts. Coins, rewards (COINS.KAS.blockReward included) and the dated snapshot: src/data/gpu-network.ts.
// Until 2027-01-02 every coin was computed with the card's Ethash rate: an RTX 4090 "did" 120 MH/s on Ergo (260 in
// reality), on Ravencoin (67) and on Kaspa (2,000), and the coins that pay best on cards were missing altogether.

const DEFAULT_CARD = 'RTX 4090';
const GPU_COUNT_PILLS = [1, 2, 4, 6, 8, 12];
const ELECTRICITY_PILLS = ['0.05', '0.08', '0.10', '0.15', '0.20'];
const POOL_FEE_PILLS = [0.5, 1, 1.5, 2, 3];
const HARDWARE_COST_PILLS = [2000, 5000, 10000, 20000];
const GPU_SCENARIOS = [
    { label: '6 × RTX 3070', card: 'RTX 3070', numGpus: '6', electricityCost: '0.08', poolFee: '1' },
    { label: '4 × RTX 4080', card: 'RTX 4080', numGpus: '4', electricityCost: '0.10', poolFee: '1' },
    { label: '1 × GTX 1060', card: 'GTX 1060', numGpus: '1', electricityCost: '0.05', poolFee: '1' },
] as const;
const PERIODS = [['Daily', 1], ['Monthly', 30.44], ['Yearly', 365]] as const;

function GpuMiningCalculator({ lang = 'en' }: { lang?: string }) {
    const [cardName, setCardName] = useState(DEFAULT_CARD);
    const [coinChoice, setCoinChoice] = useState<GpuCoin | 'best'>('best');
    const [own, setOwn] = useState<{ hashrate?: string; power?: string }>({}); // typed by the visitor instead of the card's figures
    const [numGpus, setNumGpus] = useState('1');
    const [electricityCost, setElectricityCost] = useState('0.10');
    const [poolFee, setPoolFee] = useState('1');
    const [hardwareCost, setHardwareCost] = useState('');

    const { coins: coinData, status: liveDataStatus } = useMiningCoins();

    const card = GPU_CARDS.find((c) => c[0] === cardName) ?? GPU_CARDS[0];
    const available = coinsOf(card);
    const chosen = coinChoice !== 'best' && available.includes(coinChoice) ? coinChoice : 'best';

    const opts = useMemo(() => ({
        cards: Math.max(1, parseInt(numGpus) || 1),
        price: Math.max(0, parseFloat(electricityCost) || 0),
        feePct: Math.min(100, Math.max(0, parseFloat(poolFee) || 0)),
        data: coinData,
    }), [numGpus, electricityCost, poolFee, coinData]);

    const preset = (k: GpuCoin) => coinDay(k, ...card[2][k]!, opts);
    const coin = chosen === 'best' ? available.map(preset).sort(byNet)[0].coin : chosen;
    const { symbol, unit } = COINS[coin];
    const hashrate = own.hashrate ?? String(card[2][coin]![0]);
    const power = own.power ?? String(card[2][coin]![1]);

    const typedRate = parseFloat(hashrate);
    const result = typedRate > 0 ? coinDay(coin, typedRate, Math.max(0, parseFloat(power) || 0), opts) : null;
    const ranking = result ? available.map((k) => (k === coin ? result : preset(k))).sort(byNet) : [];
    const payPrice = result && result.watts > 0 ? breakEvenPrice(result, opts.cards) : null;
    const tooBig = COIN_KEYS.filter((k) => !fits(k, card[1]));
    const hwCost = parseFloat(hardwareCost);
    const breakEvenDays = result && hwCost > 0 ? (result.net > 0 ? Math.ceil(hwCost / result.net) : -1) : null;

    const selectCard = (name: string) => { setCardName(name); setOwn({}); };
    const selectCoin = (k: GpuCoin | 'best') => { setCoinChoice(k); setOwn({}); };
    // A typed figure belongs to the coin it was typed for, so "best coin" turns into that coin and does not jump away.
    const typeOwn = (patch: typeof own) => { setCoinChoice(coin); setOwn({ ...own, ...patch }); };

    const applyScenario = (s: (typeof GPU_SCENARIOS)[number]) => {
        selectCard(s.card);
        setCoinChoice('best');
        setNumGpus(s.numGpus);
        setElectricityCost(s.electricityCost);
        setPoolFee(s.poolFee);
    };
    const isScenarioActive = (s: (typeof GPU_SCENARIOS)[number]) =>
        cardName === s.card && numGpus === s.numGpus && Number(electricityCost) === Number(s.electricityCost)
        && poolFee === s.poolFee && chosen === 'best';

    const reset = () => {
        selectCard(DEFAULT_CARD);
        setCoinChoice('best');
        setNumGpus('1');
        setElectricityCost('0.10');
        setPoolFee('1');
        setHardwareCost('');
    };

    const formatUSD = (n: number) =>
        new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(n);
    const rate = (n: number, k: GpuCoin) => `${fmtPreset(n, lang)} ${COINS[k].unit}`;
    const isProfit = !!result && result.net >= 0;

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Left: Inputs */}
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {GPU_SCENARIOS.map((scenario) => (
                                <button
                                    key={scenario.label}
                                    className={`pill-btn ${isScenarioActive(scenario) ? 'active' : ''}`} aria-pressed={isScenarioActive(scenario)}
                                    onClick={() => applyScenario(scenario)}
                                >
                                    {scenario.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* GPU Model */}
                    <div className="input-group">
                        <label htmlFor="gpu-select">
                            <Monitor size={14} />
                            {getUiString(lang, 'GPU Model')}
                        </label>
                        <div className="select-wrap">
                            <select
                                value={cardName}
                                onChange={(e) => selectCard(e.target.value)}
                                className="input-select"
                                id="gpu-select"
                            >
                                {GPU_SERIES.map((s) => (
                                    <optgroup key={s.series} label={s.series}>
                                        {s.cards.map(([name, vram]) => (
                                            <option key={name} value={name}>
                                                {/ GB$/.test(name) ? name.replace('GB', getUiString(lang, 'GB')) : `${name} · ${vram} ${getUiString(lang, 'GB')}`}
                                            </option>
                                        ))}
                                    </optgroup>
                                ))}
                            </select>
                            <ChevronDown size={14} className="select-arrow" />
                        </div>
                    </div>

                    {/* Mining Coin */}
                    <div className="input-group">
                        <label htmlFor="coin-select">
                            <DollarSign size={14} />
                            {getUiString(lang, 'Mining Coin')}
                        </label>
                        <div className="select-wrap">
                            <select
                                value={chosen}
                                onChange={(e) => selectCoin(e.target.value as GpuCoin | 'best')}
                                className="input-select"
                                id="coin-select"
                            >
                                <option value="best">{getUiString(lang, 'Best for this card')}{chosen === 'best' ? ` (${symbol})` : ''}</option>
                                {available.map((key) => (
                                    <option key={key} value={key}>
                                        {COINS[key].symbol} — {COINS[key].name}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown size={14} className="select-arrow" />
                        </div>
                        {tooBig.length > 0 && (
                            <span className="input-hint">
                                {getUiString(lang, 'Not enough memory on this card for')} {tooBig.map((k) => `${COINS[k].name} (${minCardGb(k)} ${getUiString(lang, 'GB')})`).join(', ')}
                            </span>
                        )}
                    </div>

                    {/* Number of GPUs */}
                    <div className="input-group">
                        <label htmlFor="num-gpus-input">
                            <Cpu size={14} />
                            {getUiString(lang, 'Number of GPUs')}
                        </label>
                        <div className="pills-row">
                            {GPU_COUNT_PILLS.map((n) => (
                                <button
                                    key={n}
                                    className={`pill-btn ${numGpus === String(n) ? 'active' : ''}`} aria-pressed={numGpus === String(n)}
                                    onClick={() => setNumGpus(String(n))}
                                >
                                    {n}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={numGpus}
                                onChange={(e) => setNumGpus(e.target.value)}
                                placeholder=""
                                id="num-gpus-input"
                                step="1"
                                min="1"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Hashrate */}
                    <div className="input-group">
                        <label htmlFor="hashrate-input">
                            <Hash size={14} />
                            <UnitLabel text={getUiString(lang, 'Hashrate per GPU')} unit={unit} />
                            {own.hashrate === undefined && <span className="label-hint">{getUiString(lang, 'Auto-filled')}</span>}
                        </label>
                        <div className="input-with-prefix">
                            <input
                                type="number" inputMode="decimal"
                                value={hashrate}
                                onChange={(e) => typeOwn({ hashrate: e.target.value })}
                                placeholder=""
                                id="hashrate-input"
                                data-share-auto={own.hashrate === undefined ? '' : undefined}
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Power Consumption */}
                    <div className="input-group">
                        <label htmlFor="power-input">
                            <Zap size={14} />
                            <UnitLabel text={getUiString(lang, 'Power per GPU')} unit={getUiString(lang, 'W')} />
                            {own.power === undefined && <span className="label-hint">{getUiString(lang, 'Auto-filled')}</span>}
                        </label>
                        <div className="input-with-prefix">
                            <input
                                type="number" inputMode="decimal"
                                value={power}
                                onChange={(e) => typeOwn({ power: e.target.value })}
                                placeholder=""
                                id="power-input"
                                data-share-auto={own.power === undefined ? '' : undefined}
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Electricity Cost */}
                    <div className="input-group">
                        <label htmlFor="electricity-input">
                            <DollarSign size={14} />
                            <UnitLabel text={getUiString(lang, 'Electricity Cost')} unit={`$/${getUiString(lang, 'kWh')}`} />
                        </label>
                        <div className="pills-row">
                            {ELECTRICITY_PILLS.map((c) => (
                                <button
                                    key={c}
                                    className={`pill-btn ${Number(electricityCost) === Number(c) ? 'active' : ''}`} aria-pressed={Number(electricityCost) === Number(c)}
                                    onClick={() => setElectricityCost(c)}
                                >
                                    ${fmtPreset(c, lang)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={electricityCost}
                                onChange={(e) => setElectricityCost(e.target.value)}
                                placeholder=""
                                id="electricity-input"
                                step="0.01"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Pool Fee */}
                    <div className="input-group">
                        <label htmlFor="pool-fee-input">
                            <TrendingUp size={14} />
                            {getUiString(lang, 'Pool Fee (%)')}
                        </label>
                        <div className="pills-row">
                            {POOL_FEE_PILLS.map((fee) => (
                                <button
                                    key={fee}
                                    className={`pill-btn ${poolFee === String(fee) ? 'active' : ''}`} aria-pressed={poolFee === String(fee)}
                                    onClick={() => setPoolFee(String(fee))}
                                >
                                    {fmtPctValue(fee, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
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
                        </div>
                    </div>

                    {/* Hardware Cost (Optional) */}
                    <div className="input-group">
                        <label htmlFor="hardware-cost-input">
                            <Calendar size={14} />
                            {getUiString(lang, 'GPU Hardware Cost (Optional)')}
                        </label>
                        <div className="pills-row">
                            {HARDWARE_COST_PILLS.map((cost) => (
                                <button
                                    key={cost}
                                    className={`pill-btn ${hardwareCost === String(cost) ? 'active' : ''}`} aria-pressed={hardwareCost === String(cost)}
                                    onClick={() => setHardwareCost(String(cost))}
                                >
                                    ${cost >= 1000 ? `${Math.round(cost / 1000)}k` : cost}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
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
                        {getUiString(lang, 'Auto-calculates as you type. Use presets for a faster stress test on mobile.')}
                    </span>
                </div>

                {/* Right: Results */}
                <div className="calc-results-panel">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>{getUiString(lang, 'Estimated Profitability')}</h2>
                        {liveDataStatus === 'live' && (
                            <span style={{ color: 'var(--color-accent-green)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(52, 211, 153, 0.1)', padding: '2px 8px', borderRadius: '12px' }}>
                                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-accent-green)' }}></span>
                                {getUiString(lang, 'Live Network Data')}
                            </span>
                        )}
                        {liveDataStatus === 'fallback' && (
                            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--color-bg)', border: '1px solid var(--color-border)', padding: '2px 8px', borderRadius: '12px' }}>
                                {getUiString(lang, 'Showing network data from {date}').replace('{date}', formatSnapshotDate(NETWORK_SNAPSHOT_DATE, lang))}
                            </span>
                        )}
                    </div>
                    {result ? (
                        <>
                            {/* Hero */}
                            <div className={`result-hero ${isProfit ? 'profit' : 'loss'}`}>
                                <span className="result-hero-label">
                                    {getUiString(lang, 'Daily Profit')} · {COINS[coin].name}
                                </span>
                                <span className="result-hero-value">
                                    {isProfit ? <TrendingUp size={28} /> : <Zap size={28} />}
                                    {formatUSD(result.net)}
                                </span>
                                <span className={`result-hero-roi ${isProfit ? 'profit' : 'loss'}`}>
                                    {isProfit ? getUiString(lang, 'Profitable') : getUiString(lang, 'Unprofitable')} {getUiString(lang, 'at')} ${fmtPreset(electricityCost, lang)}/{getUiString(lang, 'kWh')}
                                </span>
                            </div>

                            <div className="result-breakdown" style={{ marginBottom: '20px' }}>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Mined per day')}</span>
                                    <span className="result-value">{fmtFixed(result.coins, result.coins >= 100 ? 0 : result.coins >= 1 ? 2 : 4, lang)} {symbol}</span>
                                </div>
                                {payPrice !== null && (
                                    <div className="result-row">
                                        <span className="result-label">{getUiString(lang, 'Covers its power if a kWh costs less than')}</span>
                                        <span className="result-value">${fmtFixed(payPrice, 3, lang)}</span>
                                    </div>
                                )}
                            </div>

                            {/* Periods */}
                            <div className="result-breakdown">
                                {PERIODS.map(([period, days], i) => (
                                    <div key={period}>
                                        {i > 0 && <div className="result-divider" />}
                                        <div className="result-row" style={{ marginTop: i > 0 ? '4px' : 0 }}>
                                            <strong>{getUiString(lang, period)}</strong>
                                        </div>
                                        <div className="result-row">
                                            <span className="result-label">{getUiString(lang, 'Revenue')}</span>
                                            <span className="result-value profit">{formatUSD(result.revenue * days)}</span>
                                        </div>
                                        <div className="result-row">
                                            <span className="result-label">{getUiString(lang, 'Electricity')}</span>
                                            <span className="result-value fee">-{formatUSD(result.electricity * days)}</span>
                                        </div>
                                        <div className="result-row">
                                            <span className="result-label">{getUiString(lang, 'Pool Fee')}</span>
                                            <span className="result-value fee">-{formatUSD(result.poolFee * days)}</span>
                                        </div>
                                        <div className="result-row">
                                            <span className="result-label"><strong>{getUiString(lang, 'Net Profit')}</strong></span>
                                            <span className={`result-value ${isProfit ? 'profit' : 'fee'}`}>
                                                <strong>{isProfit ? '+' : ''}{formatUSD(result.net * days)}</strong>
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Coins of this card */}
                            <div style={{ marginTop: '20px' }}>
                                <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '10px', color: 'var(--color-text)' }}>
                                    {getUiString(lang, 'What this card earns on each coin')}
                                </h3>
                                <div className="result-breakdown">
                                    {ranking.filter(pays).map((r, i) => (
                                        <div key={r.coin}>
                                            {i > 0 && <div className="result-divider" />}
                                            <div className="result-row">
                                                <span className="result-label">
                                                    {i + 1}. {r.coin === coin ? <strong>{COINS[r.coin].name}</strong> : COINS[r.coin].name}
                                                    <small style={{ display: 'block', color: 'var(--color-text-muted)' }}>
                                                        {rate(r.hashrate, r.coin)}, {fmtPreset(r.watts, lang)} {getUiString(lang, 'W')}
                                                    </small>
                                                </span>
                                                <span className={`result-value ${r.net >= 0 ? 'profit' : 'fee'}`}>
                                                    {r.net >= 0 ? '+' : ''}{formatUSD(r.net)}/{getUiString(lang, 'day')}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                    {!ranking.every(pays) && (
                                        <p style={{ margin: '12px 0 0', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                                            {getUiString(lang, 'Less than a cent a day:')} {ranking.filter((r) => !pays(r)).map((r) => COINS[r.coin].name).join(', ')}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Break-even */}
                            {breakEvenDays !== null && (
                                <div style={{
                                    marginTop: '16px',
                                    padding: '12px 14px',
                                    background: 'var(--color-bg-card)',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    fontSize: '0.85rem',
                                }}>
                                    <Calendar size={16} />
                                    {breakEvenDays > 0 ? (
                                        <span>
                                            {getUiString(lang, 'Break-even in')} <strong>{fmtPayback(breakEvenDays, lang)}</strong>
                                        </span>
                                    ) : (
                                        <span style={{ color: 'var(--color-accent-red)' }}>
                                            {getUiString(lang, 'Mining is')} <strong>{getUiString(lang, 'not profitable')}</strong> {getUiString(lang, 'at current rates — hardware cost will not be recovered')}
                                        </span>
                                    )}
                                </div>
                            )}

                            {/* Disclaimer */}
                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'Mining profitability fluctuates with price and difficulty changes.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon">
                                <Cpu size={40} />
                            </div>
                            <h2>{getUiString(lang, 'Configure Your GPU Mining Rig')}</h2>
                            <p>{getUiString(lang, 'Select a GPU model and mining coin to see profitability estimates across multiple time periods and coins.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(GpuMiningCalculator);
