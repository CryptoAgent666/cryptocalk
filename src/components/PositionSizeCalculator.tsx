import { getUiString } from '../i18n/ui-strings';
import { useState, useMemo } from 'react';
import {
    TrendingUp,
    TrendingDown,
    Shield,
    DollarSign,
    Percent,
    Info,
    RotateCcw,
    AlertTriangle,
    Target,
    Crosshair,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { countNoun, fmtPercent, loc, fmtPctValue, fmtFixed } from '../i18n/format';
import { btcx } from '../data/market-snapshot';
import CoinSearch from './CoinSearch';
import type { Coin } from '../data/coins';
import { useCoinPrice } from '../utils/useCoinPrice';

interface Results {
    positionSize: number;
    numberOfCoins: number;
    riskAmount: number;
    riskPercent: number;
    slDistance: number;
    slDistancePercent: number;
    leveragedPosition: number;
    requiredMargin: number;
    liquidationPrice: number;
    totalFees: number;
    effectiveRisk: number;
}

const RISK_PRESETS = [0.5, 1, 2, 3, 5];
const LEVERAGE_PRESETS = [1, 2, 5, 10, 25, 50, 100];
const ACCOUNT_BALANCE_PILLS = ['1000', '5000', '10000', '25000'];
const ENTRY_PRICE_PILLS = ['1000', '30000', '50000', '100000'];
const EXCHANGE_FEE_PILLS = ['0.02', '0.05', '0.1', '0.2'];
const POSITION_SIZE_SCENARIOS = [
    {
        label: 'BTC Swing Long',
        accountBalance: '10000',
        riskPercent: '2',
        entryPrice: btcx(1),
        stopLoss: btcx(0.96),
        takeProfit: btcx(1.1),
        leverage: '1',
        exchangeFee: '0.1',
        isShort: false,
    },
    {
        label: 'BTC Short Setup',
        accountBalance: '5000',
        riskPercent: '1',
        entryPrice: btcx(1),
        stopLoss: btcx(1.04),
        takeProfit: btcx(0.94),
        leverage: '3',
        exchangeFee: '0.05',
        isShort: true,
    },
    {
        label: 'Leveraged Long 10x',
        accountBalance: '25000',
        riskPercent: '1',
        entryPrice: btcx(1),
        stopLoss: btcx(0.98),
        takeProfit: btcx(1.06),
        leverage: '10',
        exchangeFee: '0.1',
        isShort: false,
    },
] as const;
/** The page opens with it, so that the answer is there before the first number is typed. Reset empties the fields. */
const EXAMPLE = POSITION_SIZE_SCENARIOS[0];

function PositionSizeCalculator({ lang = 'en' }: { lang?: string }) {
    // Inputs
    const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
    const [accountBalance, setAccountBalance] = useState<string>(EXAMPLE.accountBalance);
    const [riskPercent, setRiskPercent] = useState<string>(EXAMPLE.riskPercent);
    const [entryPrice, setEntryPrice] = useState<string>(EXAMPLE.entryPrice);
    const [stopLoss, setStopLoss] = useState<string>(EXAMPLE.stopLoss);
    const [takeProfit, setTakeProfit] = useState<string>(EXAMPLE.takeProfit);
    const [leverage, setLeverage] = useState<string>(EXAMPLE.leverage);
    const [exchangeFee, setExchangeFee] = useState<string>(EXAMPLE.exchangeFee);
    const [isShort, setIsShort] = useState<boolean>(EXAMPLE.isShort);

    const quote = useCoinPrice(lang);
    const selectCoin = (coin: Coin) => {
        // The example's stop and target belong to another coin
        if (POSITION_SIZE_SCENARIOS.some(isScenarioActive)) { setStopLoss(''); setTakeProfit(''); }
        setSelectedCoin(coin);
        void quote.load(coin, setEntryPrice);
    };

    const typeEntryPrice = (value: string) => { quote.cancel(); setEntryPrice(value); };
    const clearCoin = () => { setSelectedCoin(null); quote.cancel(); };
    const applyScenario = (scenario: (typeof POSITION_SIZE_SCENARIOS)[number]) => {
        clearCoin();
        setAccountBalance(scenario.accountBalance);
        setRiskPercent(scenario.riskPercent);
        setEntryPrice(scenario.entryPrice);
        setStopLoss(scenario.stopLoss);
        setTakeProfit(scenario.takeProfit);
        setLeverage(scenario.leverage);
        setExchangeFee(scenario.exchangeFee);
        setIsShort(scenario.isShort);
    };
    const isScenarioActive = (scenario: (typeof POSITION_SIZE_SCENARIOS)[number]) => (
        accountBalance === scenario.accountBalance
        && riskPercent === scenario.riskPercent
        && entryPrice === scenario.entryPrice
        && stopLoss === scenario.stopLoss
        && takeProfit === scenario.takeProfit
        && leverage === scenario.leverage
        && exchangeFee === scenario.exchangeFee
        && isShort === scenario.isShort
    );

    // Calculate results
    const { results, validationHint } = useMemo<{ results: Results | null; validationHint: string }>(() => {
        const balance = parseFloat(accountBalance);
        const risk = parseFloat(riskPercent);
        const entry = parseFloat(entryPrice);
        const sl = parseFloat(stopLoss);
        const lev = parseFloat(leverage) || 1;
        const fee = parseFloat(exchangeFee) || 0;

        if (isNaN(balance) || isNaN(risk) || isNaN(entry) || isNaN(sl) || balance <= 0 || entry <= 0 || sl <= 0) {
            return { results: null, validationHint: (accountBalance || entryPrice || stopLoss) ? getUiString(lang, 'Please enter valid account balance, entry price, and stop-loss.') : '' };
        }

        // Validate SL direction
        if (!isShort && sl >= entry) {
            return { results: null, validationHint: getUiString(lang, 'Stop-loss must be below entry price for Long positions.') };
        }
        if (isShort && sl <= entry) {
            return { results: null, validationHint: getUiString(lang, 'Stop-loss must be above entry price for Short positions.') };
        }

        // Risk amount in dollars
        const riskAmount = balance * (risk / 100);

        // SL distance
        const slDistance = Math.abs(entry - sl);
        const slDistancePercent = (slDistance / entry) * 100;

        // Position size = Risk amount / SL distance %
        const positionSize = riskAmount / (slDistancePercent / 100);
        const numberOfCoins = positionSize / entry;

        // With leverage, the actual notional position is larger
        // positionSize is the margin-based position (risk / SL%)
        // requiredMargin = positionSize / leverage
        const requiredMargin = positionSize / lev;
        const leveragedPosition = positionSize;

        // Fees calculated on the full (leveraged) notional position
        const totalFees = positionSize * (fee / 100) * 2;

        // Effective risk (risk + fees)
        const effectiveRisk = riskAmount + totalFees;

        // Liquidation price estimate (simplified)
        let liquidationPrice: number;
        if (isShort) {
            liquidationPrice = entry * (1 + 1 / lev);
        } else {
            liquidationPrice = entry * (1 - 1 / lev);
        }

        return { validationHint: '', results: {
            positionSize,
            numberOfCoins,
            riskAmount,
            riskPercent: risk,
            slDistance,
            slDistancePercent,
            leveragedPosition,
            requiredMargin,
            liquidationPrice,
            totalFees,
            effectiveRisk,
        } };
    }, [accountBalance, riskPercent, entryPrice, stopLoss, leverage, exchangeFee, isShort, lang]);

    // Risk:Reward ratio
    const getRiskReward = () => {
        const entry = parseFloat(entryPrice);
        const sl = parseFloat(stopLoss);
        const tp = parseFloat(takeProfit);
        if (isNaN(entry) || isNaN(sl) || isNaN(tp) || entry <= 0) return null;
        const riskDist = Math.abs(entry - sl);
        const rewardDist = Math.abs(tp - entry);
        if (riskDist === 0) return null;
        return rewardDist / riskDist;
    };

    const reset = () => {
        setAccountBalance('');
        setRiskPercent('2');
        setEntryPrice('');
        setStopLoss('');
        setTakeProfit('');
        setLeverage('1');
        setExchangeFee('0.1');
        setIsShort(false);
        clearCoin();
    };

    const formatUSD = (n: number) =>
        new Intl.NumberFormat((typeof lang !== 'undefined' && lang) ? (lang === 'en' ? 'en-US' : lang) : 'en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(n);

    // Coin amounts were the one number on the page still printed with a dot decimal while
    // every currency figure around them used the locale separator (es/pt/ru show "5000,00 US$"
    // next to "0.100000 monedas"). Same digit rules, locale-aware separator.
    const formatCoins = (n: number) => {
        const digits = n >= 1 ? 4 : n >= 0.001 ? 6 : 8;
        return new Intl.NumberFormat(loc(lang), {
            minimumFractionDigits: digits,
            maximumFractionDigits: digits,
        }).format(n);
    };

    const formatPercent = (n: number) => fmtPercent(n, lang, { decimals: 2 });

    const rr = getRiskReward();
    const lev = parseFloat(leverage) || 1;
    const highLeverage = lev > 20;

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Left: Input Panel */}
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {POSITION_SIZE_SCENARIOS.map((scenario) => (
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
                    <CoinSearch
                        lang={lang} id="position-coin-search" label={getUiString(lang, 'Cryptocurrency (optional)')}
                        coin={selectedCoin} onPick={selectCoin} onClear={clearCoin}
                        share="coin" onRestore={setSelectedCoin} note={quote.note}
                    />

                    {/* Position Type */}
                    <div className="input-group">
                        <label>{getUiString(lang, 'Position Type')}</label>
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

                    {/* Account Balance */}
                    <div className="input-group">
                        <label htmlFor="account-balance">
                            <DollarSign size={14} />
                            {getUiString(lang, 'Account Balance')}
                        </label>
                        <div className="pills-row">
                            {ACCOUNT_BALANCE_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${accountBalance === preset ? 'active' : ''}`} aria-pressed={accountBalance === preset}
                                    onClick={() => setAccountBalance(preset)}
                                >
                                    ${Number(preset).toLocaleString(loc(lang))}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input
                                type="number" inputMode="decimal"
                                value={accountBalance}
                                onChange={(e) => setAccountBalance(e.target.value)}
                                placeholder=""
                                id="account-balance"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Risk Per Trade */}
                    <div className="input-group">
                        <label htmlFor="risk-percent">
                            <Shield size={14} />
                            {getUiString(lang, 'Risk Per Trade')}
                        </label>
                        <div className="pills-row">
                            {RISK_PRESETS.map((r) => (
                                <button
                                    key={r}
                                    className={`pill-btn ${riskPercent === String(r) ? 'active' : ''}`} aria-pressed={riskPercent === String(r)}
                                    onClick={() => setRiskPercent(String(r))}
                                >
                                    {fmtPctValue(r, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={riskPercent}
                                onChange={(e) => setRiskPercent(e.target.value)}
                                placeholder=""
                                id="risk-percent"
                                step="0.1"
                                min="0.1"
                                max="100"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Entry Price */}
                    <div className="input-group">
                        <label htmlFor="entry-price">
                            <Crosshair size={14} />
                            {getUiString(lang, 'Entry Price')}
                            {quote.live && (
                                <span className="label-hint">{getUiString(lang, 'Auto-filled')}</span>
                            )}
                        </label>
                        <div className="pills-row">
                            {ENTRY_PRICE_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${entryPrice === preset ? 'active' : ''}`} aria-pressed={entryPrice === preset}
                                    onClick={() => typeEntryPrice(preset)}
                                >
                                    ${Number(preset).toLocaleString(loc(lang))}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix">
                            <input
                                type="number" inputMode="decimal"
                                value={entryPrice}
                                onChange={(e) => typeEntryPrice(e.target.value)}
                                placeholder=""
                                id="entry-price"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Stop-Loss Price */}
                    <div className="input-group">
                        <label htmlFor="stop-loss-price">
                            <Target size={14} />
                            {getUiString(lang, 'Stop-Loss Price')}
                        </label>
                        <div className="input-with-prefix">
                            <input
                                type="number" inputMode="decimal"
                                value={stopLoss}
                                onChange={(e) => setStopLoss(e.target.value)}
                                placeholder=""
                                id="stop-loss-price"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Take-Profit Price (Optional) */}
                    <div className="input-group">
                        <label htmlFor="take-profit-price">
                            <TrendingUp size={14} />
                            {getUiString(lang, 'Take-Profit Price (optional)')}
                        </label>
                        <div className="input-with-prefix">
                            <input
                                type="number" inputMode="decimal"
                                value={takeProfit}
                                onChange={(e) => setTakeProfit(e.target.value)}
                                placeholder=""
                                id="take-profit-price"
                                step="any"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Leverage */}
                    <div className="input-group">
                        <label htmlFor="leverage-input">
                            <Percent size={14} />
                            {getUiString(lang, 'Leverage')}
                        </label>
                        <div className="pills-row">
                            {LEVERAGE_PRESETS.map((l) => (
                                <button
                                    key={l}
                                    className={`pill-btn ${leverage === String(l) ? 'active' : ''} ${l > 20 ? 'pill-danger' : ''}`} aria-pressed={leverage === String(l)}
                                    onClick={() => setLeverage(String(l))}
                                >
                                    {l}x
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={leverage}
                                onChange={(e) => setLeverage(e.target.value)}
                                placeholder=""
                                id="leverage-input"
                                step="1"
                                min="1"
                                max="125"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Exchange Fee */}
                    <div className="input-group">
                        <label htmlFor="exchange-fee">{getUiString(lang, 'Exchange Fee (per side)')}</label>
                        <div className="pills-row">
                            {EXCHANGE_FEE_PILLS.map((preset) => (
                                <button
                                    key={preset}
                                    className={`pill-btn ${exchangeFee === preset ? 'active' : ''}`} aria-pressed={exchangeFee === preset}
                                    onClick={() => setExchangeFee(preset)}
                                >
                                    {fmtPctValue(preset, lang)}%
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={exchangeFee}
                                onChange={(e) => setExchangeFee(e.target.value)}
                                placeholder=""
                                id="exchange-fee"
                                step="0.01"
                                min="0"
                                onFocus={(e) => e.target.select()} />
                        </div>
                    </div>

                    {/* Reset Button */}
                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} />
                        {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">{getUiString(lang, 'Use balance, entry, and fee presets for faster setup. Auto-calculates as you type.')}</span>
                </div>

                {/* Right: Results Panel */}
                <div className="calc-results-panel">
                    {results ? (
                        <>
                            {/* High Leverage Warning */}
                            {highLeverage && (
                                <div className="leverage-warning">
                                    <AlertTriangle size={16} />
                                    <span>{getUiString(lang, 'High leverage')} ({lev}x) {getUiString(lang, 'significantly increases liquidation risk. Consider reducing leverage.')}</span>
                                </div>
                            )}

                            {/* Main Result */}
                            <div className="result-hero profit">
                                <span className="result-hero-label">
                                    {getUiString(lang, 'Recommended Position Size')}
                                </span>
                                <span className="result-hero-value">
                                    <Shield size={28} />
                                    {formatUSD(results.positionSize)}
                                </span>
                                <span className="result-hero-roi profit">
                                    {formatCoins(results.numberOfCoins)} {selectedCoin ? selectedCoin.symbol.toUpperCase() : countNoun(formatCoins(results.numberOfCoins), 'coin', lang)}
                                </span>
                            </div>

                            {/* Risk Breakdown */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Risk Amount')}</span>
                                    <span className="result-value">{formatUSD(results.riskAmount)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Risk of Balance')}</span>
                                    <span className="result-value">{formatPercent(results.riskPercent)}</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'SL Distance')}</span>
                                    <span className="result-value">{formatUSD(results.slDistance)} ({formatPercent(results.slDistancePercent)})</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Max Loss at SL')}</span>
                                    <span className="result-value fee">{formatUSD(results.riskAmount)}</span>
                                </div>

                                {lev > 1 && (
                                    <>
                                        <div className="result-divider" />
                                        <div className="result-row">
                                            <span className="result-label">{getUiString(lang, 'Leveraged Position')}</span>
                                            <span className="result-value">{formatUSD(results.leveragedPosition)}</span>
                                        </div>
                                        <div className="result-row">
                                            <span className="result-label">{getUiString(lang, 'Required Margin')}</span>
                                            <span className="result-value">{formatUSD(results.requiredMargin)}</span>
                                        </div>
                                        <div className="result-row">
                                            <span className="result-label">
                                                {getUiString(lang, 'Est. Liquidation Price')}
                                            </span>
                                            <span className="result-value fee">
                                                {formatUSD(results.liquidationPrice)}
                                            </span>
                                        </div>
                                    </>
                                )}

                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Est. Trading Fees')}</span>
                                    <span className="result-value fee">{formatUSD(results.totalFees)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">
                                        <strong>{getUiString(lang, 'Effective Risk (incl. fees)')}</strong>
                                    </span>
                                    <span className="result-value fee">
                                        <strong>{formatUSD(results.effectiveRisk)}</strong>
                                    </span>
                                </div>

                                {rr !== null && (
                                    <>
                                        <div className="result-divider" />
                                        <div className="result-row">
                                            <span className="result-label">
                                                <strong>{getUiString(lang, 'Risk : Reward')}</strong>
                                            </span>
                                            <span className={`result-value ${rr >= 2 ? 'profit' : rr >= 1 ? '' : 'fee'}`}>
                                                <strong>1 : {fmtFixed(rr, 2, lang)}</strong>
                                            </span>
                                        </div>
                                        <div className="rr-bar">
                                            <div
                                                className="rr-bar-risk"
                                                style={{ flex: 1 }}
                                            />
                                            <div
                                                className="rr-bar-reward"
                                                style={{ flex: Math.min(rr, 10) }}
                                            />
                                        </div>
                                        <div className="rr-labels">
                                            <span className="rr-label-risk">{getUiString(lang, 'Risk')}</span>
                                            <span className="rr-label-reward">{getUiString(lang, 'Reward')} ({fmtFixed(rr, 1, lang)}x)</span>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Disclaimer */}
                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'For informational purposes only. Not financial advice. Always use proper risk management and never risk more than you can afford to lose.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon">
                                <Shield size={40} />
                            </div>
                            <h2>{getUiString(lang, 'Calculate Your Position Size')}</h2>
                            <p>{getUiString(lang, 'Enter your account balance, risk %, entry price, and stop-loss to see the optimal position size.')}</p>
                            {validationHint && <p style={{ color: 'var(--color-accent-orange)', fontSize: '0.85rem', marginTop: '8px' }}>{validationHint}</p>}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(PositionSizeCalculator);
