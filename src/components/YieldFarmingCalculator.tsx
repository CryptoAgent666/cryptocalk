import { getUiString } from '../i18n/ui-strings';
import { capInput, finiteOr } from '../utils/input-limits';
import { useState } from 'react';
import {
    DollarSign,
    Percent,
    Info,
    RotateCcw,
    Fuel,
    AlertTriangle,
    Sprout,
    Calendar,
    Clock,
} from 'lucide-react';
import { bestInterval, daysToCoverGas, farmResult, nominalRate, type FarmInput } from '../utils/farm-yield';
import { withErrorBoundary } from './ErrorBoundary';
import { loc, fmtPctValue, fmtPeriod, fmtSpan, fmtPreset } from '../i18n/format';

const HARVEST_FREQUENCIES = [
    { id: 'daily', label: 'Daily', days: 1 },
    { id: 'weekly', label: 'Weekly', days: 7 },
    { id: 'biweekly', label: 'Bi-weekly', days: 14 },
    { id: 'monthly', label: 'Monthly', days: 30 },
];

const PERIOD_PRESETS = [
    { label: '30d', days: 30 },
    { label: '90d', days: 90 },
    { label: '180d', days: 180 },
    { label: '365d', days: 365 },
];

const DEPOSIT_PRESETS = [1000, 5000, 10000, 25000];
const RATE_PRESETS = [10, 20, 50, 100];
const GAS_PRESETS = [0.01, 0.1, 1, 10, 50];
const IL_PRESETS = [0, 1, 2, 5, 10];

const REFERENCE_DEPOSITS = [100, 500, 1000, 5000, 10000, 50000];
type YieldRateType = 'APY' | 'APR';
/**
 * Rates of pools that hold two different coins and at least $1 million, 30-day average, from yields.llama.fi on 29 December
 * 2026: half of them paid less than 4.8% on Ethereum and 8.3% on Arbitrum, Base, Optimism and Polygon; one in ten on Ethereum
 * paid more than 29%.
 */
const YIELD_FARMING_SCENARIOS = [
    {
        label: 'L2 Passive',
        deposit: '1000',
        poolRate: '8',
        rateType: 'APY',
        gasEntry: '0.01',
        gasExit: '0.01',
        gasHarvest: '0.01',
        harvestFreq: 'weekly',
        ilPercent: '1',
        farmingDays: '90',
    },
    {
        label: 'Mainnet',
        deposit: '5000',
        poolRate: '5',
        rateType: 'APY',
        gasEntry: '0.1',
        gasExit: '0.1',
        gasHarvest: '0.1',
        harvestFreq: 'weekly',
        ilPercent: '2',
        farmingDays: '365',
    },
    {
        label: 'High APY',
        deposit: '10000',
        poolRate: '30',
        rateType: 'APR',
        gasEntry: '0.1',
        gasExit: '0.1',
        gasHarvest: '0.1',
        harvestFreq: 'biweekly',
        ilPercent: '10',
        farmingDays: '180',
    },
] as const;

function YieldFarmingCalculator({ lang = 'en' }: { lang?: string }) {
    const [deposit, setDeposit] = useState('1000');
    const [poolRate, setPoolRate] = useState('5');
    const [rateType, setRateType] = useState<YieldRateType>('APY');
    const [gasEntry, setGasEntry] = useState('0.1');
    const [gasExit, setGasExit] = useState('0.1');
    const [gasHarvest, setGasHarvest] = useState('0.1');
    const [harvestFreq, setHarvestFreq] = useState('weekly');
    const [ilPercent, setIlPercent] = useState('2');
    const [farmingDays, setFarmingDays] = useState('365');
    const applyScenario = (scenario: (typeof YIELD_FARMING_SCENARIOS)[number]) => {
        setDeposit(scenario.deposit);
        setPoolRate(scenario.poolRate);
        setRateType(scenario.rateType);
        setGasEntry(scenario.gasEntry);
        setGasExit(scenario.gasExit);
        setGasHarvest(scenario.gasHarvest);
        setHarvestFreq(scenario.harvestFreq);
        setIlPercent(scenario.ilPercent);
        setFarmingDays(scenario.farmingDays);
    };
    const isScenarioActive = (scenario: (typeof YIELD_FARMING_SCENARIOS)[number]) => (
        deposit === scenario.deposit
        && poolRate === scenario.poolRate
        && rateType === scenario.rateType
        && gasEntry === scenario.gasEntry
        && gasExit === scenario.gasExit
        && gasHarvest === scenario.gasHarvest
        && harvestFreq === scenario.harvestFreq
        && ilPercent === scenario.ilPercent
        && farmingDays === scenario.farmingDays
    );

    const depositVal = parseFloat(deposit) || 0;
    const rate = (parseFloat(poolRate) || 0) / 100;
    const entryGas = parseFloat(gasEntry) || 0;
    const exitGas = parseFloat(gasExit) || 0;
    const harvestGas = parseFloat(gasHarvest) || 0;
    const currentFreq = HARVEST_FREQUENCIES.find(f => f.id === harvestFreq)!;
    const days = parseFloat(farmingDays) || 365;
    const ilPct = parseFloat(ilPercent) || 0;

    const hasInputs = depositVal > 0 && rate > 0;

    // The yield grows with every harvest that is re-deposited, so the harvest interval changes it (src/utils/farm-yield.ts).
    const farm: FarmInput = {
        deposit: depositVal,
        nominal: nominalRate(rate, rateType),
        days,
        gasEntry: entryGas,
        gasExit: exitGas,
        gasHarvest: harvestGas,
        il: ilPct / 100,
    };
    const { harvests: numHarvests, gross: grossYield, gas: totalGas, net: netYield } = farmResult(farm, currentFreq.days);
    const ilLoss = depositVal * (ilPct / 100);

    const bestDays = hasInputs ? bestInterval(farm, HARVEST_FREQUENCIES.map((f) => f.days)) : null;
    const optimalHarvest = HARVEST_FREQUENCIES.find((f) => f.days === bestDays) ?? null;
    const breakEvenDays = hasInputs ? daysToCoverGas(farm, currentFreq.days) : null;

    // Reference table: gas impact at different deposit sizes
    const referenceRows = REFERENCE_DEPOSITS.map((dep) => {
        const r = farmResult({ ...farm, deposit: dep }, currentFreq.days);
        return { deposit: dep, gross: r.gross, gas: r.gas, gasPct: r.gross > 0 ? (r.gas / r.gross) * 100 : 100, net: r.net };
    });

    const reset = () => {
        setDeposit('1000'); setPoolRate('5'); setRateType('APY');
        setGasEntry('0.1'); setGasExit('0.1'); setGasHarvest('0.1');
        setHarvestFreq('weekly'); setIlPercent('2'); setFarmingDays('365');
    };

    const formatUSD = (value: number) => finiteOr(value, (n) => new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
        style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
    }).format(n));

    const signed = (value: number, text: (n: number) => string) => finiteOr(value, (n) => `${n >= 0 ? '+' : ''}${text(n)}`);

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Inputs */}
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {YIELD_FARMING_SCENARIOS.map((scenario) => (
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

                    {/* Deposit Amount */}
                    <div className="input-group">
                        <label htmlFor="yf-deposit"><DollarSign size={14} /> {getUiString(lang, 'Deposit Amount')}</label>
                        <div className="pills-row">
                            {DEPOSIT_PRESETS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${deposit === String(preset) ? 'active' : ''}`} aria-pressed={deposit === String(preset)}
                                    onClick={() => setDeposit(String(preset))}
                                >
                                    ${preset / 1000}k
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input type="number" inputMode="decimal" value={deposit} onChange={(e) => setDeposit(e.target.value)}
                                placeholder="" id="yf-deposit" step="any" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Pool APY/APR */}
                    <div className="input-group">
                        <label htmlFor="yf-rate"><Percent size={14} /> {rateType === 'APY' ? getUiString(lang, 'Pool APY') : getUiString(lang, 'Pool APR')}</label>
                        <div className="toggle-group">
                            <button className={`toggle-btn ${rateType === 'APY' ? 'active' : ''}`} aria-pressed={rateType === 'APY'}
                                onClick={() => setRateType('APY')}>
                                {getUiString(lang, 'APY')}
                            </button>
                            <button className={`toggle-btn ${rateType === 'APR' ? 'active' : ''}`} aria-pressed={rateType === 'APR'}
                                onClick={() => setRateType('APR')}>
                                {getUiString(lang, 'APR')}
                            </button>
                        </div>
                        <div className="pills-row">
                            {RATE_PRESETS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${poolRate === String(preset) ? 'active' : ''}`} aria-pressed={poolRate === String(preset)}
                                    onClick={() => setPoolRate(String(preset))}
                                >
                                    {fmtPctValue(preset, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input type="number" inputMode="decimal" value={poolRate} onChange={(e) => setPoolRate(e.target.value)}
                                placeholder="" id="yf-rate" step="0.1" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Gas Costs */}
                    <div className="input-group">
                        <label htmlFor="yf-gas-entry"><Fuel size={14} /> {getUiString(lang, 'Gas Cost: Entry')}</label>
                        <div className="pills-row">
                            {GAS_PRESETS.map((preset) => (
                                <button
                                    key={`entry-${preset}`}
                                    className={`pill-btn ${gasEntry === String(preset) ? 'active' : ''}`} aria-pressed={gasEntry === String(preset)}
                                    onClick={() => setGasEntry(String(preset))}
                                >
                                    ${fmtPreset(preset, lang)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input type="number" inputMode="decimal" value={gasEntry} onChange={(e) => setGasEntry(e.target.value)}
                                placeholder="" id="yf-gas-entry" step="0.01" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="yf-gas-exit"><Fuel size={14} /> {getUiString(lang, 'Gas Cost: Exit')}</label>
                        <div className="pills-row">
                            {GAS_PRESETS.map((preset) => (
                                <button
                                    key={`exit-${preset}`}
                                    className={`pill-btn ${gasExit === String(preset) ? 'active' : ''}`} aria-pressed={gasExit === String(preset)}
                                    onClick={() => setGasExit(String(preset))}
                                >
                                    ${fmtPreset(preset, lang)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input type="number" inputMode="decimal" value={gasExit} onChange={(e) => setGasExit(e.target.value)}
                                placeholder="" id="yf-gas-exit" step="0.01" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="yf-gas-harvest"><Fuel size={14} /> {getUiString(lang, 'Gas Cost: Per Harvest')}</label>
                        <div className="pills-row">
                            {GAS_PRESETS.map((preset) => (
                                <button
                                    key={`harvest-${preset}`}
                                    className={`pill-btn ${gasHarvest === String(preset) ? 'active' : ''}`} aria-pressed={gasHarvest === String(preset)}
                                    onClick={() => setGasHarvest(String(preset))}
                                >
                                    ${fmtPreset(preset, lang)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input type="number" inputMode="decimal" value={gasHarvest} onChange={(e) => setGasHarvest(e.target.value)}
                                placeholder="" id="yf-gas-harvest" step="0.01" min="0" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Harvest Frequency */}
                    <div className="input-group">
                        <label><Clock size={14} /> {getUiString(lang, 'Harvest Frequency')}</label>
                        <div className="pills-row">
                            {HARVEST_FREQUENCIES.map((f) => (
                                <button key={f.id}
                                    className={`pill-btn ${harvestFreq === f.id ? 'active' : ''}`} aria-pressed={harvestFreq === f.id}
                                    onClick={() => setHarvestFreq(f.id)}>
                                    {getUiString(lang, f.label)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Impermanent Loss */}
                    <div className="input-group">
                        <label htmlFor="yf-il"><Percent size={14} /> {getUiString(lang, 'Expected Impermanent Loss')}</label>
                        <div className="pills-row">
                            {IL_PRESETS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${ilPercent === String(preset) ? 'active' : ''}`} aria-pressed={ilPercent === String(preset)}
                                    onClick={() => setIlPercent(String(preset))}
                                >
                                    {fmtPctValue(preset, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input type="number" inputMode="decimal" value={ilPercent} onChange={(e) => setIlPercent(e.target.value)}
                                placeholder="" id="yf-il" step="0.1" min="0" max="50" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Farming Period */}
                    <div className="input-group">
                        <label htmlFor="yf-days"><Calendar size={14} /> {getUiString(lang, 'Farming Period')}</label>
                        <div className="pills-row">
                            {PERIOD_PRESETS.map((p) => (
                                <button key={p.days}
                                    className={`pill-btn ${farmingDays === String(p.days) ? 'active' : ''}`} aria-pressed={farmingDays === String(p.days)}
                                    onClick={() => setFarmingDays(String(p.days))}>
                                    {fmtSpan(p.days, 'd', lang)}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input type="number" inputMode="decimal" value={farmingDays} onChange={(e) => setFarmingDays(capInput(e.target.value, 3650))}
                                placeholder="" id="yf-days" step="1" min="1" onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Always validate gas and IL assumptions first, then compare harvest frequencies.')}
                    </span>
                </div>

                {/* Results */}
                <div className="calc-results-panel">
                    {hasInputs ? (
                        <>
                            {/* Hero */}
                            <div className="result-hero" style={{ borderColor: netYield >= 0 ? 'var(--color-accent-green)' : 'var(--color-accent-red)' }}>
                                <span className="result-hero-label">{getUiString(lang, 'Net Yield')} — {fmtPeriod(days, 'd', lang)}</span>
                                <span className="result-hero-value" style={{ color: netYield >= 0 ? 'var(--color-accent-green)' : 'var(--color-accent-red)' }}>
                                    <Sprout size={28} />
                                    {signed(netYield, formatUSD)}
                                </span>
                                <span className="result-hero-roi" style={{ color: netYield >= 0 ? 'var(--color-accent-green)' : 'var(--color-accent-red)' }}>
                                    {signed((netYield / depositVal) * 100, (n) => `${n.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% ${getUiString(lang, 'net ROI')}`)}
                                </span>
                            </div>

                            {/* Breakdown */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Deposit')}</span>
                                    <span className="result-value">{formatUSD(depositVal)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{rateType === 'APY' ? getUiString(lang, 'Pool APY') : getUiString(lang, 'Pool APR')}</span>
                                    <span className="result-value">{fmtPctValue(poolRate, lang)}%</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Gross Yield')}</span>
                                    <span className="result-value profit">{signed(grossYield, formatUSD)}</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Gas: Entry')}</span>
                                    <span className="result-value fee">-{formatUSD(entryGas)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Gas: Exit')}</span>
                                    <span className="result-value fee">-{formatUSD(exitGas)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Gas: Harvests')} ({numHarvests}x @ {formatUSD(harvestGas)})</span>
                                    <span className="result-value fee">-{formatUSD(harvestGas * numHarvests)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Total Gas Costs')}</strong></span>
                                    <span className="result-value fee"><strong>-{formatUSD(totalGas)}</strong></span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Impermanent Loss')} ({fmtPctValue(ilPct, lang)}%)</span>
                                    <span className="result-value fee">-{formatUSD(ilLoss)}</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label"><strong>{getUiString(lang, 'Net Yield')}</strong></span>
                                    <span className={`result-value ${netYield >= 0 ? 'profit' : 'fee'}`}>
                                        <strong>{signed(netYield, formatUSD)}</strong>
                                    </span>
                                </div>
                            </div>

                            {/* Harvest Optimization */}
                            {optimalHarvest && (
                                <div style={{
                                    padding: '10px 14px',
                                    background: 'rgba(99,102,241,0.08)',
                                    border: '1px solid rgba(99,102,241,0.25)',
                                    borderRadius: '10px', fontSize: '0.85rem',
                                    color: 'var(--color-text)',
                                    display: 'flex', gap: '8px', alignItems: 'center', marginTop: '12px',
                                }}>
                                    <Clock size={16} style={{ flexShrink: 0, color: 'var(--color-primary-text)' }} />
                                    <span>
                                        <strong>{getUiString(lang, 'Optimal harvest')}: {getUiString(lang, optimalHarvest.label)}</strong> {getUiString(lang, '— harvesting more often costs more in gas than the compounding benefit.')}
                                    </span>
                                </div>
                            )}

                            {/* Break-even Info */}
                            <div style={{
                                padding: '10px 14px',
                                background: breakEvenDays !== null ? 'rgba(34,197,94,0.08)' : 'rgba(249,115,22,0.08)',
                                border: `1px solid ${breakEvenDays !== null ? 'rgba(34,197,94,0.25)' : 'rgba(249,115,22,0.25)'}`,
                                borderRadius: '10px', fontSize: '0.85rem',
                                color: 'var(--color-text)',
                                display: 'flex', gap: '8px', alignItems: 'center', marginTop: '8px',
                            }}>
                                <Info size={16} style={{ flexShrink: 0, color: breakEvenDays !== null ? 'var(--color-accent-green)' : 'var(--color-accent-orange)' }} />
                                <span>
                                    {breakEvenDays !== null
                                        ? `${getUiString(lang, 'Your gas costs are covered after')} ${fmtPeriod(breakEvenDays, 'd', lang)}.`
                                        : getUiString(lang, 'Gas costs may never be recovered at this rate and deposit size.')}
                                </span>
                            </div>

                            {/* Low Deposit Warning */}
                            {depositVal < 500 && (
                                <div style={{
                                    padding: '10px 14px',
                                    background: 'rgba(249,115,22,0.1)',
                                    border: '1px solid rgba(249,115,22,0.3)',
                                    borderRadius: '10px', fontSize: '0.85rem',
                                    color: 'var(--color-accent-orange)',
                                    display: 'flex', gap: '8px', alignItems: 'center', marginTop: '8px',
                                }}>
                                    <AlertTriangle size={16} style={{ flexShrink: 0 }} />
                                    <span>
                                        {getUiString(lang, 'At deposits under $500, gas fees on Ethereum L1 may significantly reduce or eliminate profits. Consider L2 chains.')}
                                    </span>
                                </div>
                            )}

                            {/* Reference Table: Gas Impact at Different Deposit Sizes */}
                            <div style={{ marginTop: '20px' }}>
                                <h2 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '10px', color: 'var(--color-text)' }}>
                                    {getUiString(lang, 'Gas Cost Impact at Different Deposit Sizes')}
                                </h2>
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                                        <thead>
                                            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                                                <th style={{ padding: '8px', textAlign: 'left', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Deposit')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Gross Yield')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Gas')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Gas %')}</th>
                                                <th style={{ padding: '8px', textAlign: 'right', color: 'var(--color-text-muted)', fontWeight: 500 }}>{getUiString(lang, 'Net')}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {referenceRows.map((row) => (
                                                <tr key={row.deposit} style={{
                                                    borderBottom: '1px solid var(--color-border)',
                                                    background: row.deposit === depositVal ? 'rgba(99,102,241,0.06)' : undefined,
                                                }}>
                                                    <td style={{ padding: '8px', fontWeight: row.deposit === depositVal ? 600 : 400 }}>
                                                        {formatUSD(row.deposit)}
                                                    </td>
                                                    <td style={{ padding: '8px', textAlign: 'right', color: 'var(--color-accent-green)' }}>
                                                        +{formatUSD(row.gross)}
                                                    </td>
                                                    <td style={{ padding: '8px', textAlign: 'right', color: 'var(--color-accent-red)' }}>
                                                        -{formatUSD(row.gas)}
                                                    </td>
                                                    <td style={{
                                                        padding: '8px', textAlign: 'right', fontWeight: 600,
                                                        color: row.gasPct > 50 ? 'var(--color-accent-red)' : row.gasPct > 20 ? 'var(--color-accent-orange)' : 'var(--color-accent-green)',
                                                    }}>
                                                        {row.gasPct.toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%
                                                    </td>
                                                    <td style={{
                                                        padding: '8px', textAlign: 'right', fontWeight: 600,
                                                        color: row.net >= 0 ? 'var(--color-accent-green)' : 'var(--color-accent-red)',
                                                    }}>
                                                        {row.net >= 0 ? '+' : ''}{formatUSD(row.net)}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'Yield farming returns vary based on pool TVL, token prices, and protocol emissions. Gas costs depend on network congestion. This calculator provides estimates only.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon"><Sprout size={40} /></div>
                            <h2>{getUiString(lang, 'Calculate Yield Farming Profitability')}</h2>
                            <p>{getUiString(lang, 'Enter your deposit amount and pool rate to see net yield after gas costs, impermanent loss, and harvest optimization.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(YieldFarmingCalculator);
