import { useState, useCallback, useEffect, useRef } from 'react';
import { getUiString } from '../i18n/ui-strings';
import {
    TrendingUp,
    TrendingDown,
    ArrowUpDown,
    Loader2,
    RefreshCw,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtDay, loc } from '../i18n/format';
import CoinSearch from './CoinSearch';
import SharedCoin from './SharedCoin';
import { coinById, type Coin } from '../data/coins';
import { getLatestPrice } from '../utils/cryptoPriceService';
import { getFiatRates, rateSource, STORED_RATES } from '../utils/fiat-rates';
import { staleNote } from '../utils/useCoinPrice';

const FIAT_CURRENCIES = [
    { id: 'usd', name: 'US Dollar', symbol: 'USD' },
    { id: 'eur', name: 'Euro', symbol: 'EUR' },
    { id: 'gbp', name: 'British Pound', symbol: 'GBP' },
    { id: 'jpy', name: 'Japanese Yen', symbol: 'JPY' },
    { id: 'aud', name: 'Australian Dollar', symbol: 'AUD' },
    { id: 'cad', name: 'Canadian Dollar', symbol: 'CAD' },
    { id: 'chf', name: 'Swiss Franc', symbol: 'CHF' },
    { id: 'cny', name: 'Chinese Yuan', symbol: 'CNY' },
    { id: 'krw', name: 'South Korean Won', symbol: 'KRW' },
    { id: 'brl', name: 'Brazilian Real', symbol: 'BRL' },
    { id: 'try', name: 'Turkish Lira', symbol: 'TRY' },
    { id: 'inr', name: 'Indian Rupee', symbol: 'INR' },
    { id: 'pln', name: 'Polish Zloty', symbol: 'PLN' },
    { id: 'rub', name: 'Russian Ruble', symbol: 'RUB' },
    { id: 'uah', name: 'Ukrainian Hryvnia', symbol: 'UAH' },
    { id: 'kzt', name: 'Kazakhstani Tenge', symbol: 'KZT' },
];

const QUICK_PAIRS = [
    { from: 'bitcoin', to: 'usd', label: 'BTC → USD' },
    { from: 'ethereum', to: 'usd', label: 'ETH → USD' },
    { from: 'solana', to: 'usd', label: 'SOL → USD' },
    { from: 'bitcoin', to: 'eur', label: 'BTC → EUR' },
    { from: 'ripple', to: 'usd', label: 'XRP → USD' },
    { from: 'dogecoin', to: 'usd', label: 'DOGE → USD' },
];

/** Not in the "Share" link as buttons: their places there belong to the pairs above. The coin and the currency are. */
const MORE_PAIRS: Record<string, typeof QUICK_PAIRS> = {
    ru: [
        { from: 'bitcoin', to: 'rub', label: 'BTC → RUB' },
        { from: 'tether', to: 'rub', label: 'USDT → RUB' },
        { from: 'tether', to: 'kzt', label: 'USDT → KZT' },
    ],
    en: [
        { from: 'bitcoin', to: 'gbp', label: 'BTC → GBP' },
        { from: 'ethereum', to: 'eur', label: 'ETH → EUR' },
        { from: 'tether', to: 'eur', label: 'USDT → EUR' },
    ],
};

/** The direction travels in the link the way a chosen coin does: a restored amount must not be converted once more. */
const REVERSED: Coin = { id: 'reverse', symbol: '', name: 'reverse' };

function CryptoConverter({ lang = 'en' }: { lang?: string }) {
    const [amount, setAmount] = useState('1');
    const [fromCoin, setFromCoin] = useState<Coin>(coinById('bitcoin')!);
    const [toCurrency, setToCurrency] = useState(FIAT_CURRENCIES[0]);
    // The amount is in the currency and the answer in coins
    const [reverse, setReverse] = useState(false);

    // The price in USD of the coin it was asked for. `stale`: the day it is from, if it is not today's.
    const [quote, setQuote] = useState<{ id: string; price: number; change: number | null; stale: number | null; at: Date } | null>(null);
    const [rates, setRates] = useState(STORED_RATES);
    const [loading, setLoading] = useState(true);
    const turn = useRef(0);

    const fetchRate = useCallback(async () => {
        const mine = ++turn.current;
        setLoading(true);
        const [price, fiat] = await Promise.all([getLatestPrice(fromCoin.id, fromCoin.symbol).catch(() => null), getFiatRates()]);
        if (mine !== turn.current) return;
        setRates(fiat);
        setQuote(price && { id: fromCoin.id, ...price, at: new Date() });
        setLoading(false);
    }, [fromCoin.id, fromCoin.symbol]);

    useEffect(() => { void fetchRate(); }, [fetchRate]);

    const selectQuickPair = (pair: typeof QUICK_PAIRS[0]) => {
        setFromCoin(coinById(pair.from)!);
        setToCurrency(FIAT_CURRENCIES.find((f) => f.id === pair.to)!);
        setReverse(false);
    };

    const isPair = (pair: typeof QUICK_PAIRS[0]) => !reverse && fromCoin.id === pair.from && toCurrency.id === pair.to;

    const [perDollar, rateDay] = rates[toCurrency.symbol] ?? [1, ''];
    const current = quote?.id === fromCoin.id ? quote : null;
    const conversionRate = current && current.price * perDollar;
    const change24h = current?.change ?? null;
    const bank = rateSource(toCurrency.symbol);

    // Calculated result
    const parsedAmount = parseFloat(amount);
    const convertedAmount = conversionRate === null || isNaN(parsedAmount) ? null
        : reverse ? parsedAmount / conversionRate : parsedAmount * conversionRate;

    const coinCode = fromCoin.symbol.toUpperCase();
    const formatCoins = (n: number) => `${n.toLocaleString(loc(lang), n >= 1 ? { maximumFractionDigits: 6 } : { maximumSignificantDigits: 6 })} ${coinCode}`;
    const formatFiat = (n: number) => n.toLocaleString(loc(lang), {
        style: 'currency', currency: toCurrency.symbol, ...(n !== 0 && n < 1 && { minimumFractionDigits: 2, maximumFractionDigits: 8 }),
    });

    // The same exchange read from the other side: 1 BTC = $49,000 becomes $49,000 = 1 BTC
    const swap = () => {
        if (convertedAmount) setAmount(String(Number(convertedAmount.toFixed(reverse || convertedAmount < 1 ? 8 : 2))));
        setReverse(!reverse);
    };

    const coinField = (
        <CoinSearch
            key="coin" lang={lang} id="convert-from" label={getUiString(lang, reverse ? 'To' : 'From')} placeholder={getUiString(lang, 'Search cryptocurrency...')}
            coin={fromCoin} onPick={setFromCoin}
            share="from" onRestore={(coin) => { if (coin) setFromCoin(coin); }}
        />
    );
    const currencyField = (
        <div key="currency" className="input-group">
            <SharedCoin name="to" coin={toCurrency} onRestore={(coin) => setToCurrency(FIAT_CURRENCIES.find((f) => f.id === coin?.id) ?? FIAT_CURRENCIES[0])} />
            <label htmlFor="convert-to">{getUiString(lang, reverse ? 'From' : 'To')}</label>
            <div className="select-wrap">
                <select
                    id="convert-to" className="input-select" data-share-skip value={toCurrency.id}
                    onChange={(e) => setToCurrency(FIAT_CURRENCIES.find((f) => f.id === e.target.value)!)}
                >
                    {FIAT_CURRENCIES.map((fiat) => (
                        <option key={fiat.id} value={fiat.id}>{getUiString(lang, fiat.name)} ({fiat.symbol})</option>
                    ))}
                </select>
            </div>
        </div>
    );

    return (
        <div className="converter-wrapper">
            {/* Quick Pairs */}
            <div className="quick-pairs">
                {[...QUICK_PAIRS, ...(MORE_PAIRS[lang] ?? [])].map((pair, i) => (
                    <button
                        key={`${pair.from}-${pair.to}`} data-share-skip={i >= QUICK_PAIRS.length || undefined}
                        className={`quick-pair-btn ${isPair(pair) ? 'active' : ''}`} aria-pressed={isPair(pair)}
                        onClick={() => selectQuickPair(pair)}
                    >
                        {pair.label}
                    </button>
                ))}
            </div>

            {/* Main Converter Card */}
            <div className="converter-card">
                {/* Amount Input */}
                <div className="input-group">
                    <label htmlFor="convert-amount">{getUiString(lang, 'Amount')}</label>
                    <div className="converter-amount-input">
                        <input
                            type="number" inputMode="decimal"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder=""
                            id="convert-amount"
                            step="any"
                            min="0"
                            onFocus={(e) => e.target.select()} />
                    </div>
                </div>

                {reverse ? currencyField : coinField}

                <div className="swap-row">
                    <SharedCoin name="reverse" coin={reverse ? REVERSED : null} onRestore={(way) => setReverse(way !== null)} />
                    <div className="swap-line" />
                    <button type="button" className="swap-btn" aria-pressed={reverse} onClick={swap}>
                        <ArrowUpDown size={14} /> {getUiString(lang, 'Swap direction')}
                    </button>
                    <div className="swap-line" />
                </div>

                {reverse ? coinField : currencyField}

                {/* Result */}
                <div className="converter-result">
                    {loading && !current ? (
                        <div className="converter-loading">
                            <Loader2 size={20} className="spin-icon" />
                            <span>{getUiString(lang, 'Fetching rate...')}</span>
                        </div>
                    ) : convertedAmount !== null ? (
                        <>
                            <div className="result-main">
                                <span className="result-from">{reverse ? formatFiat(parsedAmount) : formatCoins(parsedAmount)} =</span>
                                <span className="result-to">{reverse ? formatCoins(convertedAmount) : formatFiat(convertedAmount)}</span>
                            </div>
                            <div className="result-meta">
                                <span className="result-rate">
                                    1 {coinCode} = {formatFiat(conversionRate!)}
                                </span>
                                {change24h !== null && (
                                    <span className={`result-change ${change24h >= 0 ? 'up' : 'down'}`}>
                                        {change24h >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                        {change24h >= 0 ? '+' : ''}{change24h.toLocaleString(loc(lang), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% ({getUiString(lang, '24h')}{bank ? ', USD' : ''})
                                    </span>
                                )}
                            </div>
                            <div className="result-actions">
                                <button className="refresh-btn" onClick={() => void fetchRate()} disabled={loading} aria-label={getUiString(lang, 'Refresh rate')}>
                                    <RefreshCw size={14} className={loading ? 'spin-icon' : undefined} />
                                    {getUiString(lang, 'Refresh')}
                                </button>
                                {current!.stale === null && (
                                    <span className="last-updated">
                                        {getUiString(lang, 'Updated')} {current!.at.toLocaleTimeString(loc(lang))}
                                    </span>
                                )}
                            </div>
                            {current!.stale !== null && <p className="converter-note">{staleNote(lang, current!.stale)}</p>}
                            {bank && <p className="converter-note">{getUiString(lang, 'Currency rate')}: {getUiString(lang, bank)}, {fmtDay(rateDay, lang)}</p>}
                        </>
                    ) : (
                        <div className="converter-loading">
                            <span>{getUiString(lang, current ? 'Enter an amount to convert' : 'Failed to fetch price data. Please try again.')}</span>
                            {!current && (
                                <button className="refresh-btn" onClick={() => void fetchRate()}>
                                    <RefreshCw size={14} />
                                    {getUiString(lang, 'Refresh')}
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Info Cards */}
            <div className="converter-info-grid">
                <div className="info-card">
                    <h2>{getUiString(lang, 'Real-Time Prices')}</h2>
                    <p>{getUiString(lang, 'Coin prices come from CoinGecko, or from Binance if CoinGecko does not answer. Press Refresh for the latest price.')}</p>
                </div>
                <div className="info-card">
                    <h2>{getUiString(lang, '500+ Cryptocurrencies')}</h2>
                    <p>{getUiString(lang, 'Search and convert any cryptocurrency — from Bitcoin to the latest altcoins and meme tokens.')}</p>
                </div>
                <div className="info-card">
                    <h2>{getUiString(lang, '16 Currencies')}</h2>
                    <p>{getUiString(lang, 'Dollars, euros, pounds, yen, roubles, tenge and ten more, at the daily rates of the European Central Bank and the Bank of Russia.')}</p>
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(CryptoConverter);
