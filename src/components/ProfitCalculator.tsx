import { getUiString } from '../i18n/ui-strings';
import { useState, useMemo } from 'react';
import {
    TrendingUp, TrendingDown, ArrowUpDown, DollarSign, Percent, Info, RotateCcw, ChevronDown,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtPercent, loc, fmtPctValue } from '../i18n/format';
import CoinSearch from './CoinSearch';
import type { Coin } from '../data/coins';
import { useCoinPrice } from '../utils/useCoinPrice';

interface Results {
    totalInvested: number;
    totalReturn: number;
    profitLoss: number;
    roi: number;
    entryFeeAmount: number;
    exitFeeAmount: number;
    totalFees: number;
    effectiveBuyPrice: number;
    effectiveSellPrice: number;
}

const BUY_PRICE_PILLS = ['1000', '30000', '50000', '100000'];
const SELL_PRICE_PILLS = ['1000', '30000', '50000', '100000'];
const INVESTMENT_PILLS = ['100', '500', '1000', '5000'];
const QUANTITY_PILLS = ['0.01', '0.1', '1', '5'];
const FEE_PILLS = ['0.05', '0.1', '0.2', '0.5'];
const PROFIT_SCENARIOS = [
    {
        label: 'BTC Long +20%',
        buyPrice: '50000',
        sellPrice: '60000',
        inputMode: 'investment' as const,
        investmentAmount: '1000',
        quantity: '',
        entryFee: '0.1',
        exitFee: '0.1',
        isShort: false,
    },
    {
        label: 'ETH Short',
        buyPrice: '1500',
        sellPrice: '1300',
        inputMode: 'investment' as const,
        investmentAmount: '5000',
        quantity: '',
        entryFee: '0.1',
        exitFee: '0.1',
        isShort: true,
    },
    {
        label: 'SOL Qty Trade',
        buyPrice: '60',
        sellPrice: '78',
        inputMode: 'quantity' as const,
        investmentAmount: '',
        quantity: '10',
        entryFee: '0.05',
        exitFee: '0.05',
        isShort: false,
    },
] as const;
/** The page opens with it, so that the answer is there before the first number is typed. Reset empties the fields. */
const EXAMPLE = PROFIT_SCENARIOS[0];

function ProfitCalculator({ lang = 'en' }: { lang?: string }) {
    // Inputs
    const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
    const [buyPrice, setBuyPrice] = useState<string>(EXAMPLE.buyPrice);
    const [sellPrice, setSellPrice] = useState<string>(EXAMPLE.sellPrice);
    const [quantity, setQuantity] = useState<string>(EXAMPLE.quantity);
    const [investmentAmount, setInvestmentAmount] = useState<string>(EXAMPLE.investmentAmount);
    const [inputMode, setInputMode] = useState<'quantity' | 'investment'>(EXAMPLE.inputMode);
    const [entryFee, setEntryFee] = useState<string>(EXAMPLE.entryFee);
    const [exitFee, setExitFee] = useState<string>(EXAMPLE.exitFee);
    const [isShort, setIsShort] = useState<boolean>(EXAMPLE.isShort);
    const [showFees, setShowFees] = useState(false);

    const quote = useCoinPrice(lang);
    const selectCoin = (coin: Coin) => {
        // The example's buy price belongs to another coin
        if (PROFIT_SCENARIOS.some(isScenarioActive)) setBuyPrice('');
        setSelectedCoin(coin);
        void quote.load(coin, setSellPrice);
    };

    const typeSellPrice = (value: string) => { quote.cancel(); setSellPrice(value); };
    const clearCoin = () => { setSelectedCoin(null); quote.cancel(); };
    const applyScenario = (scenario: (typeof PROFIT_SCENARIOS)[number]) => {
        clearCoin();
        setBuyPrice(scenario.buyPrice);
        setSellPrice(scenario.sellPrice);
        setInputMode(scenario.inputMode);
        setInvestmentAmount(scenario.investmentAmount);
        setQuantity(scenario.quantity);
        setEntryFee(scenario.entryFee);
        setExitFee(scenario.exitFee);
        setIsShort(scenario.isShort);
    };
    const isScenarioActive = (scenario: (typeof PROFIT_SCENARIOS)[number]) => (
        buyPrice === scenario.buyPrice
        && sellPrice === scenario.sellPrice
        && inputMode === scenario.inputMode
        && investmentAmount === scenario.investmentAmount
        && quantity === scenario.quantity
        && entryFee === scenario.entryFee
        && exitFee === scenario.exitFee
        && isShort === scenario.isShort
    );

    // Calculate results
    const results = useMemo<Results | null>(() => {
        const buy = parseFloat(buyPrice);
        const sell = parseFloat(sellPrice);
        const entryFeePercent = parseFloat(entryFee) || 0;
        const exitFeePercent = parseFloat(exitFee) || 0;

        if (isNaN(buy) || isNaN(sell) || buy <= 0) {
            return null;
        }

        let qty: number;
        let totalInvested: number;

        if (inputMode === 'investment') {
            const inv = parseFloat(investmentAmount);
            if (isNaN(inv) || inv <= 0) {
                return null;
            }
            totalInvested = inv;
            qty = inv / buy;
        } else {
            qty = parseFloat(quantity);
            if (isNaN(qty) || qty <= 0) {
                return null;
            }
            totalInvested = qty * buy;
        }

        const entryFeeAmount = totalInvested * (entryFeePercent / 100);
        const grossReturn = isShort
            ? qty * (buy - sell) + totalInvested
            : qty * sell;
        const exitFeeAmount = Math.abs(grossReturn) * (exitFeePercent / 100);
        const totalReturn = grossReturn - exitFeeAmount;
        const totalCost = totalInvested + entryFeeAmount;
        const profitLoss = totalReturn - totalCost;
        const roi = totalCost > 0 ? (profitLoss / totalCost) * 100 : 0;
        const totalFees = entryFeeAmount + exitFeeAmount;

        return {
            totalInvested: totalCost,
            totalReturn,
            profitLoss,
            roi,
            entryFeeAmount,
            exitFeeAmount,
            totalFees,
            effectiveBuyPrice: buy * (1 + entryFeePercent / 100),
            effectiveSellPrice: sell * (1 - exitFeePercent / 100),
        };
    }, [buyPrice, sellPrice, quantity, investmentAmount, inputMode, entryFee, exitFee, isShort]);

    const reset = () => {
        setBuyPrice('');
        setSellPrice('');
        setQuantity('');
        setInvestmentAmount('');
        setEntryFee('0.1');
        setExitFee('0.1');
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

    const formatPercent = (n: number) => fmtPercent(n, lang, { decimals: 2, signed: true });

    const isProfit = results ? results.profitLoss >= 0 : true;

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                {/* Left: Input Panel */}
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {PROFIT_SCENARIOS.map((scenario) => (
                                <button
                                    key={scenario.label}
                                    className={`pill-btn ${isScenarioActive(scenario) ? 'active' : ''}`}
                                    onClick={() => applyScenario(scenario)}
                                    aria-pressed={isScenarioActive(scenario)}
                                >
                                    {getUiString(lang, scenario.label)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Coin Search */}
                    <CoinSearch
                        lang={lang} id="coin-search" label={getUiString(lang, 'Cryptocurrency (optional)')}
                        coin={selectedCoin} onPick={selectCoin} onClear={clearCoin}
                        share="coin" onRestore={setSelectedCoin} note={quote.note}
                    />

                    {/* Position Type */}
                    <div className="input-group">
                        <label>{getUiString(lang, 'Position Type')}</label>
                        <div className="toggle-group">
                            <button
                                className={`toggle-btn ${!isShort ? 'active' : ''}`}
                                onClick={() => setIsShort(false)}
                                aria-pressed={!isShort}
                            >
                                <TrendingUp size={14} />
                                {getUiString(lang, 'Long')}
                            </button>
                            <button
                                className={`toggle-btn toggle-short ${isShort ? 'active' : ''}`}
                                onClick={() => setIsShort(true)}
                                aria-pressed={isShort}
                            >
                                <TrendingDown size={14} />
                                {getUiString(lang, 'Short')}
                            </button>
                        </div>
                    </div>

                    {/* Buy Price */}
                    <div className="input-group">
                        <label htmlFor="buy-price">
                            <DollarSign size={14} />
                            {isShort ? getUiString(lang, 'Entry Price (Sell)') : getUiString(lang, 'Buy Price')}
                        </label>
                        <div className="pills-row">
                            {BUY_PRICE_PILLS.map((price) => (
                                <button
                                    key={price}
                                    className={`pill-btn ${buyPrice === price ? 'active' : ''}`} aria-pressed={buyPrice === price}
                                    onClick={() => setBuyPrice(price)}
                                >
                                    ${Number(price).toLocaleString(loc(lang))}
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
                                id="buy-price"
                                step="any"
                                min="0"
                            />
                        </div>
                    </div>

                    {/* Sell Price */}
                    <div className="input-group">
                        <label htmlFor="sell-price">
                            <DollarSign size={14} />
                            {isShort ? getUiString(lang, 'Exit Price (Buy)') : getUiString(lang, 'Sell / Current Price')}
                            {quote.live && (
                                <span className="label-hint">{getUiString(lang, 'Auto-filled')}</span>
                            )}
                        </label>
                        <div className="pills-row">
                            {SELL_PRICE_PILLS.map((price) => (
                                <button
                                    key={price}
                                    className={`pill-btn ${sellPrice === price ? 'active' : ''}`} aria-pressed={sellPrice === price}
                                    onClick={() => typeSellPrice(price)}
                                >
                                    ${Number(price).toLocaleString(loc(lang))}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={sellPrice}
                                onChange={(e) => typeSellPrice(e.target.value)}
                                onFocus={(e) => e.target.select()}
                                placeholder=""
                                id="sell-price"
                                step="any"
                                min="0"
                            />
                        </div>
                    </div>

                    {/* Quantity / Investment Toggle */}
                    <div className="input-group">
                        <label htmlFor="amount-input">{getUiString(lang, 'Amount')}</label>
                        <div className="toggle-group">
                            <button
                                className={`toggle-btn ${inputMode === 'investment' ? 'active' : ''}`} aria-pressed={inputMode === 'investment'}
                                onClick={() => setInputMode('investment')}
                            >
                                <DollarSign size={14} />
                                {getUiString(lang, 'Investment ($)')}
                            </button>
                            <button
                                className={`toggle-btn ${inputMode === 'quantity' ? 'active' : ''}`} aria-pressed={inputMode === 'quantity'}
                                onClick={() => setInputMode('quantity')}
                            >
                                {getUiString(lang, 'Quantity')}
                            </button>
                        </div>
                        <div className="pills-row">
                            {(inputMode === 'investment' ? INVESTMENT_PILLS : QUANTITY_PILLS).map((value) => (
                                <button
                                    key={value}
                                    className={`pill-btn ${(inputMode === 'investment' ? investmentAmount : quantity) === value ? 'active' : ''}`} aria-pressed={(inputMode === 'investment' ? investmentAmount : quantity) === value}
                                    onClick={() =>
                                        inputMode === 'investment'
                                            ? setInvestmentAmount(value)
                                            : setQuantity(value)
                                    }
                                >
                                    {inputMode === 'investment'
                                        ? `$${Number(value).toLocaleString(loc(lang))}`
                                        : value}
                                </button>
                            ))}
                        </div>
                        <div className="input-with-prefix" style={{ marginTop: '8px' }}>
                            <input
                                type="number" inputMode="decimal"
                                value={inputMode === 'investment' ? investmentAmount : quantity}
                                onChange={(e) =>
                                    inputMode === 'investment'
                                        ? setInvestmentAmount(e.target.value)
                                        : setQuantity(e.target.value)
                                }
                                onFocus={(e) => e.target.select()}
                                placeholder=""
                                id="amount-input"
                                step="any"
                                min="0"
                            />
                        </div>
                    </div>

                    {/* Fees Toggle */}
                    <button
                        className="fees-toggle"
                        onClick={() => setShowFees(!showFees)}
                    >
                        <Percent size={14} />
                        {getUiString(lang, 'Trading Fees')}
                        <ChevronDown
                            size={14}
                            style={{ transform: showFees ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                        />
                    </button>

                    {showFees && (
                        <div className="fees-panel">
                            <div className="fees-row">
                                <div className="input-group compact">
                                    <label htmlFor="entry-fee">{getUiString(lang, 'Entry Fee (%)')}</label>
                                    <div className="pills-row">
                                        {FEE_PILLS.map((fee) => (
                                            <button
                                                key={`entry-${fee}`}
                                                className={`pill-btn ${entryFee === fee ? 'active' : ''}`} aria-pressed={entryFee === fee}
                                                onClick={() => setEntryFee(fee)}
                                            >
                                                {fmtPctValue(fee, lang)}%
                                            </button>
                                        ))}
                                    </div>
                                    <input
                                        type="number" inputMode="decimal"
                                        value={entryFee}
                                        onChange={(e) => setEntryFee(e.target.value)}
                                        onFocus={(e) => e.target.select()}
                                        placeholder=""
                                        id="entry-fee"
                                        step="0.01"
                                        min="0"
                                    />
                                </div>
                                <div className="input-group compact">
                                    <label htmlFor="exit-fee">{getUiString(lang, 'Exit Fee (%)')}</label>
                                    <div className="pills-row">
                                        {FEE_PILLS.map((fee) => (
                                            <button
                                                key={`exit-${fee}`}
                                                className={`pill-btn ${exitFee === fee ? 'active' : ''}`} aria-pressed={exitFee === fee}
                                                onClick={() => setExitFee(fee)}
                                            >
                                                {fmtPctValue(fee, lang)}%
                                            </button>
                                        ))}
                                    </div>
                                    <input
                                        type="number" inputMode="decimal"
                                        value={exitFee}
                                        onChange={(e) => setExitFee(e.target.value)}
                                        onFocus={(e) => e.target.select()}
                                        placeholder=""
                                        id="exit-fee"
                                        step="0.01"
                                        min="0"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {results && (
                        <div className={`live-summary ${isProfit ? 'profit' : 'loss'}`}>
                            <span>{getUiString(lang, 'Live estimate')}</span>
                            <strong>
                                {isProfit ? '+' : '-'}
                                {formatUSD(Math.abs(results.profitLoss))} ({formatPercent(results.roi)})
                            </strong>
                        </div>
                    )}

                    {/* Reset Button */}
                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} />
                        {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Choose amount mode first, then use presets for faster setup.')}
                    </span>
                </div>

                {/* Right: Results Panel */}
                <div className="calc-results-panel">
                    {results ? (
                        <>
                            {/* Main Result */}
                            <div className={`result-hero ${isProfit ? 'profit' : 'loss'}`}>
                                <span className="result-hero-label">
                                    {isProfit ? getUiString(lang, 'Profit') : getUiString(lang, 'Loss')}
                                </span>
                                <span className="result-hero-value">
                                    {isProfit ? <TrendingUp size={28} /> : <TrendingDown size={28} />}
                                    {formatUSD(Math.abs(results.profitLoss))}
                                </span>
                                <span className={`result-hero-roi ${isProfit ? 'profit' : 'loss'}`}>
                                    {formatPercent(results.roi)} {getUiString(lang, 'ROI')}
                                </span>
                            </div>

                            {/* Breakdown */}
                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Total Invested')}</span>
                                    <span className="result-value">{formatUSD(results.totalInvested)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Total Return')}</span>
                                    <span className="result-value">{formatUSD(results.totalReturn)}</span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Entry Fee')}</span>
                                    <span className="result-value fee">{formatUSD(results.entryFeeAmount)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Exit Fee')}</span>
                                    <span className="result-value fee">{formatUSD(results.exitFeeAmount)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">
                                        <strong>{getUiString(lang, 'Total Fees')}</strong>
                                    </span>
                                    <span className="result-value fee">
                                        <strong>{formatUSD(results.totalFees)}</strong>
                                    </span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Effective Buy Price')}</span>
                                    <span className="result-value">{formatUSD(results.effectiveBuyPrice)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Effective Sell Price')}</span>
                                    <span className="result-value">{formatUSD(results.effectiveSellPrice)}</span>
                                </div>
                            </div>

                            {/* Disclaimer */}
                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'For informational purposes only. Not financial advice. Actual results may vary due to market conditions and additional fees.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon">
                                <ArrowUpDown size={40} />
                            </div>
                            <h2>{getUiString(lang, 'Enter Your Trade Details')}</h2>
                            <p>{getUiString(lang, 'Fill in the buy price, sell price, and amount to see your profit or loss.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(ProfitCalculator);
