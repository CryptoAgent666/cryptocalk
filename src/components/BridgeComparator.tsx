import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import { ArrowRightLeft, Info, RotateCcw } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtDay, fmtPercent, fmtUsdFixed } from '../i18n/format';
import { BRIDGES, NETWORKS, QUOTES_AS_OF, bridgeCosts } from '../data/bridges';
import { capInput } from '../utils/input-limits';

const AMOUNTS = ['100', '1000', '5000', '10000'];
/** Quotes were taken for $1,000 and $10,000; far above that a bridge may ask more. */
const FAR_ABOVE_QUOTES = 100_000;

function BridgeComparator({ lang = 'en' }: { lang?: string }) {
  const [fromChain, setFromChain] = useState('Ethereum');
  const [toChain, setToChain] = useState('Arbitrum');
  const [amount, setAmount] = useState('1000');

  const amountNum = Number(amount);
  const results = useMemo(() => bridgeCosts(fromChain, toChain, amountNum), [fromChain, toChain, amountNum]);

  const t = (text: string) => getUiString(lang, text);
  const usd = (value: number) => (value > 0 && value < 0.005 ? `<${fmtUsdFixed(0.01, 2, lang)}` : fmtUsdFixed(value, 2, lang));
  const time = (seconds: number | null) => {
    if (seconds === null) return t('15–19 min');
    if (seconds <= 10) return t('a few seconds');
    if (seconds <= 90) return t('under a minute');
    return `~${Math.round(seconds / 60)} ${t('min')}`;
  };

  const cheapest = results[0];
  const quick = results.find((row) => row.seconds !== null && row.seconds <= 60);

  const swap = () => {
    setFromChain(toChain);
    setToChain(fromChain);
  };
  const reset = () => {
    setFromChain('Ethereum');
    setToChain('Arbitrum');
    setAmount('1000');
  };

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        <div className="calc-input-panel">
          <div className="input-group">
            <label htmlFor="bridge-from"><ArrowRightLeft size={14} /> {t('Source Chain')}</label>
            <div className="select-wrap">
              <select className="input-select" value={fromChain} onChange={(e) => setFromChain(e.target.value)} id="bridge-from">
                {NETWORKS.map((chain) => <option key={chain} value={chain}>{chain}</option>)}
              </select>
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="bridge-to"><ArrowRightLeft size={14} /> {t('Destination Chain')}</label>
            <div className="select-wrap">
              <select className="input-select" value={toChain} onChange={(e) => setToChain(e.target.value)} id="bridge-to">
                {NETWORKS.map((chain) => <option key={chain} value={chain}>{chain}</option>)}
              </select>
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="bridge-amount">{t('Amount of USDC')}</label>
            <div className="pills-row">
              {AMOUNTS.map((preset) => (
                <button key={preset} type="button" className={`pill-btn ${amount === preset ? 'active' : ''}`}
                  aria-pressed={amount === preset} onClick={() => setAmount(preset)}>
                  {fmtUsdFixed(Number(preset), 0, lang)}
                </button>
              ))}
            </div>
            <div className="input-with-prefix">
              <input
                type="number" inputMode="decimal"
                min="1"
                step="any"
                value={amount}
                onChange={(e) => setAmount(capInput(e.target.value, 1e9))}
                id="bridge-amount"
                onFocus={(e) => e.target.select()} />
              <span className="input-unit">USD</span>
            </div>
            <span className="input-hint">
              {t('Quotes for USDC taken on {date}. For amounts other than $1,000 and $10,000 the fee is worked out from these two.')
                .replace('{date}', fmtDay(QUOTES_AS_OF, lang))}
            </span>
          </div>

          <button className="reset-btn" onClick={swap}>
            <ArrowRightLeft size={14} /> {t('Swap direction')}
          </button>
          <button className="reset-btn" onClick={reset}>
            <RotateCcw size={14} /> {t('Reset')}
          </button>
        </div>

        <div className="calc-results-panel">
          {cheapest ? (
            <>
              <div className="result-hero profit">
                <span className="result-hero-label">{t('Cheapest')}</span>
                <span className="result-hero-value">{cheapest.name}</span>
                <span className="result-hero-roi profit">
                  {t('Total Cost')} {usd(cheapest.total)} ({fmtPercent((cheapest.total / amountNum) * 100, lang, { decimals: 2 })}), {time(cheapest.seconds)}
                </span>
              </div>

              {quick && quick !== cheapest && (
                <p className="input-hint">
                  {t('Cheapest that arrives within a minute: {bridge}, {cost}.')
                    .replace('{bridge}', quick.name).replace('{cost}', usd(quick.total))}
                </p>
              )}

              <div style={{ overflowX: 'auto', marginTop: '16px' }}>
                <table className="bridge-table">
                  <thead>
                    <tr>
                      <th>{t('Bridge')}</th>
                      <th>{t('Total Cost')}</th>
                      <th>{t('Time')}</th>
                      <th>{t('Fee')}</th>
                      <th>{t('Gas and messages')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((row, i) => (
                      <tr key={row.id} className={i === 0 ? 'best' : undefined}>
                        <th scope="row">{row.name}</th>
                        <td>{usd(row.total)}</td>
                        <td>{time(row.seconds)}</td>
                        <td>{usd(row.fee)}</td>
                        <td>{usd(row.network)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="input-hint">
                {t('The fee is taken out of the amount. Gas and messages are paid separately in the coin of the source network.')}
                {amountNum > FAR_ABOVE_QUOTES && ` ${t('This amount is far above the measured ones: a bridge may ask more or split the transfer.')}`}
              </p>

              <h2 className="bridge-about-title">{t('How they work and what went wrong')}</h2>
              <ul className="bridge-about">
                {results.map(({ id, name }) => (
                  <li key={id}>
                    <strong>{name}.</strong> {t(BRIDGES[id].how)}{' '}
                    {BRIDGES[id].losses
                      ? <span className="bridge-losses">{t(BRIDGES[id].losses)}</span>
                      : t('No losses on record.')}
                  </li>
                ))}
              </ul>

              <p className="calc-disclaimer">
                <Info size={14} />
                {t('Prices change by the minute, and a gas spike on Ethereum can add dollars. Look at the quote on the bridge itself before you send.')}
              </p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><ArrowRightLeft size={40} /></div>
              {!(amountNum > 0) ? (
                <h2>{t('Enter an amount to compare the bridges')}</h2>
              ) : fromChain === toChain ? (
                <>
                  <h2>{t('Select two different networks')}</h2>
                  <p>{t('Choose source and destination chains to compare bridge routes.')}</p>
                </>
              ) : (
                <>
                  <h2>{t('No quotes for this direction')}</h2>
                  <p>{t('We have no measured prices for it yet. Pick another direction or look at the bridges themselves.')}</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(BridgeComparator);
