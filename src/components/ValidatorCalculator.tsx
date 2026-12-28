import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import { ChevronDown, Info, RotateCcw, Server, TrendingUp } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtPctValue } from '../i18n/format';
import { MARKET_SNAPSHOT, ethx, solx } from '../data/market-snapshot';
import { singleSlashFraction, validatorEconomics } from '../utils/validator';

const num = (value: string): number => {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : 0;
};

interface NetworkConfig {
  name: string;
  ticker: string;
  defaultApy: number;
  defaultPrice: number;
  minStake: number;
  defaultHardware: number;
  /** Flat network charge, tokens a year. */
  networkFee: number;
}

const NETWORKS: Record<string, NetworkConfig> = {
  // Prices refreshed 2026-12-10 (CoinGecko/CoinPaprika): ETH ~1,497, SOL 61.1, DOT 0.54, ATOM 1.02, AVAX 5.74.
  // Gross APYs re-read 2026-12-12 (before commission): SOL 5.8 (3.52% inflation / 64.5% staked + fees/tips), DOT 2.8
  // (after the 14 Mar 2026 issuance cut), ATOM 15.4 (10% x 0.98 / 63.5% bonded), AVAX 6.0 (1-year stake, supply 477.2M).
  ethereum: { name: 'Ethereum', ticker: 'ETH', defaultApy: 2.8, defaultPrice: MARKET_SNAPSHOT.eth, minStake: 32, defaultHardware: 50, networkFee: 0 },
  // Solana networkFee: admission ticket ~0.8 SOL a day (SIMD-0357 + SIMD-0525, live since 21 Oct 2026).
  solana: { name: 'Solana', ticker: 'SOL', defaultApy: 5.8, defaultPrice: MARKET_SNAPSHOT.sol, minStake: 1, defaultHardware: 300, networkFee: 290 },
  polkadot: { name: 'Polkadot', ticker: 'DOT', defaultApy: 2.8, defaultPrice: 0.54, minStake: 250, defaultHardware: 30, networkFee: 0 },
  cosmos: { name: 'Cosmos', ticker: 'ATOM', defaultApy: 15.4, defaultPrice: 1.02, minStake: 1, defaultHardware: 20, networkFee: 0 },
  avalanche: { name: 'Avalanche', ticker: 'AVAX', defaultApy: 6.0, defaultPrice: 5.7, minStake: 2000, defaultHardware: 100, networkFee: 0 },
};

const SCENARIOS = [
  {
    label: 'ETH 32 Solo',
    network: 'ethereum',
    stakeAmount: '32',
    tokenPrice: ethx(1),
    apy: '2.8',
    hardwareCost: '50',
    commission: '0',
    uptime: '99.5',
    delegated: '0',
    networkFee: '0',
  },
  {
    label: 'SOL Validator',
    network: 'solana',
    stakeAmount: '1000',
    tokenPrice: solx(1),
    apy: '5.8',
    hardwareCost: '300',
    commission: '5',
    uptime: '99',
    delegated: '200000',
    networkFee: '290',
  },
  {
    label: 'AVAX Validator',
    network: 'avalanche',
    stakeAmount: '2000',
    tokenPrice: '5.7',
    apy: '6.0',
    hardwareCost: '100',
    commission: '2',
    uptime: '99',
    delegated: '0',
    networkFee: '0',
  },
] as const;

function ValidatorCalculator({ lang = 'en' }: { lang?: string }) {
  const fmtUSD = (value: number): string =>
    new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
      style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
    }).format(value);

  const fmtNum = (value: number, digits = 2): string =>
    new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
      minimumFractionDigits: digits, maximumFractionDigits: digits,
    }).format(value);

  const [network, setNetwork] = useState('ethereum');
  const [stakeAmount, setStakeAmount] = useState('32');
  const [tokenPrice, setTokenPrice] = useState(ethx(1));
  const [apy, setApy] = useState('2.8');
  const [hardwareCost, setHardwareCost] = useState('50');
  const [commission, setCommission] = useState('0');
  const [uptime, setUptime] = useState('99.5');
  const [delegated, setDelegated] = useState('0');
  const [networkFee, setNetworkFee] = useState('0');

  const config = NETWORKS[network];

  const applyScenario = (s: (typeof SCENARIOS)[number]) => {
    setNetwork(s.network); setStakeAmount(s.stakeAmount); setTokenPrice(s.tokenPrice);
    setApy(s.apy); setHardwareCost(s.hardwareCost); setCommission(s.commission); setUptime(s.uptime);
    setDelegated(s.delegated); setNetworkFee(s.networkFee);
  };

  const isActive = (s: (typeof SCENARIOS)[number]) =>
    network === s.network && stakeAmount === s.stakeAmount && tokenPrice === s.tokenPrice &&
    apy === s.apy && hardwareCost === s.hardwareCost && commission === s.commission && uptime === s.uptime &&
    delegated === s.delegated && networkFee === s.networkFee;

  const handleNetworkChange = (net: string) => {
    setNetwork(net);
    const c = NETWORKS[net];
    setTokenPrice(String(c.defaultPrice));
    setApy(String(c.defaultApy));
    setHardwareCost(String(c.defaultHardware));
    setStakeAmount(String(c.minStake));
    setNetworkFee(String(c.networkFee));
  };

  const result = useMemo(() => {
    const stake = num(stakeAmount);
    const price = num(tokenPrice);
    const rate = num(apy) / 100;
    if (stake <= 0 || price <= 0 || rate <= 0) return null;

    const economics = validatorEconomics({
      ownStake: stake,
      delegatedStake: Math.max(0, num(delegated)),
      price,
      rate,
      commission: Math.min(100, Math.max(0, num(commission))) / 100,
      uptime: Math.min(100, Math.max(0, num(uptime))) / 100,
      monthlyCost: Math.max(0, num(hardwareCost)),
      networkFee: Math.max(0, num(networkFee)),
    });
    const slashFraction = singleSlashFraction(network, rate);
    return {
      ...economics,
      delegateUsd: stake * rate * 0.9 * price,
      slashTokens: stake * slashFraction,
      slashPct: slashFraction * 100,
    };
  }, [stakeAmount, tokenPrice, apy, hardwareCost, commission, uptime, delegated, networkFee, network]);

  const reset = () => {
    setNetwork('ethereum'); setStakeAmount('32'); setTokenPrice(ethx(1));
    setApy('2.8'); setHardwareCost('50'); setCommission('0'); setUptime('99.5');
    setDelegated('0'); setNetworkFee('0');
  };

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        <div className="calc-input-panel">
          <div className="input-group">
            <label>{getUiString(lang, 'Quick Scenarios')}</label>
            <div className="pills-row">
              {SCENARIOS.map((s) => (
                <button key={s.label} className={`pill-btn ${isActive(s) ? 'active' : ''}`} aria-pressed={isActive(s)} onClick={() => applyScenario(s)}>
                  {getUiString(lang, s.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="val-network">{getUiString(lang, 'Network')}</label>
            <div className="select-wrap">
              <select id="val-network" value={network} onChange={(e) => handleNetworkChange(e.target.value)} className="select-input">
                {Object.entries(NETWORKS).map(([key, n]) => (
                  <option key={key} value={key}>{n.name}</option>
                ))}
              </select>
              <ChevronDown size={14} className="select-icon" />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="val-stake">{getUiString(lang, 'Your Own Stake')} ({config.ticker})</label>
            <input type="number" inputMode="decimal" id="val-stake" value={stakeAmount} onChange={(e) => setStakeAmount(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="val-price">{getUiString(lang, 'Token Price (USD)')}</label>
            <input type="number" inputMode="decimal" id="val-price" value={tokenPrice} onChange={(e) => setTokenPrice(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="val-apy">{getUiString(lang, 'Annual Reward Rate (%)')}</label>
            <input type="number" inputMode="decimal" id="val-apy" value={apy} onChange={(e) => setApy(e.target.value)} min="0" step="0.1" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="val-hardware">{getUiString(lang, 'Hardware Cost ($/month)')}</label>
            <input type="number" inputMode="decimal" id="val-hardware" value={hardwareCost} onChange={(e) => setHardwareCost(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="val-commission">{getUiString(lang, 'Commission You Charge Delegators (%)')}</label>
            <input type="number" inputMode="decimal" id="val-commission" value={commission} onChange={(e) => setCommission(e.target.value)} min="0" max="100" step="0.1" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="val-uptime">{getUiString(lang, 'Uptime (%)')}</label>
            <input type="number" inputMode="decimal" id="val-uptime" value={uptime} onChange={(e) => setUptime(e.target.value)} min="0" max="100" step="0.1" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="val-delegated">{getUiString(lang, 'Stake Delegated to You')} ({config.ticker})</label>
            <input type="number" inputMode="decimal" id="val-delegated" value={delegated} onChange={(e) => setDelegated(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="val-netfee">{getUiString(lang, 'Network Charge per Year')} ({config.ticker})</label>
            <input type="number" inputMode="decimal" id="val-netfee" value={networkFee} onChange={(e) => setNetworkFee(e.target.value)} min="0" step="any" onFocus={(e) => e.target.select()} />
            {network === 'solana' && <span className="input-hint">{getUiString(lang, 'Solana validators pay an admission ticket of about 0.8 SOL a day.')}</span>}
          </div>

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">{getUiString(lang, 'For solo staking leave the delegated stake and the commission at 0.')}</span>
        </div>

        <div className="calc-results-panel">
          {result ? (
            <>
              <div className={`result-hero ${result.profitUsd >= 0 ? 'profit' : 'loss'}`}>
                <span className="result-hero-label">{getUiString(lang, 'Annual Net Profit')}</span>
                <span className="result-hero-value"><Server size={28} />{fmtUSD(result.profitUsd)}</span>
                <span className={`result-hero-roi ${result.returnPct >= 0 ? 'profit' : 'loss'}`}>{result.returnPct >= 0 ? '+' : ''}{fmtPctValue(fmtNum(result.returnPct), lang)}% {getUiString(lang, 'a year on your own stake')}</span>
              </div>

              <div className="result-breakdown">
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Rewards on Your Own Stake')}</span><span className="result-value">{fmtNum(result.ownRewards, 4)} {config.ticker} ({fmtUSD(result.ownRewards * num(tokenPrice))})</span></div>
                {result.commissionIncome > 0 && (
                  <div className="result-row"><span className="result-label">{getUiString(lang, 'Commission from Delegators')}</span><span className="result-value">{fmtNum(result.commissionIncome, 4)} {config.ticker} ({fmtUSD(result.commissionIncome * num(tokenPrice))})</span></div>
                )}
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Costs per Year')}</span><span className="result-value fee">{fmtUSD(result.costsUsd)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Share of Income That Goes to Costs')}</span><span className="result-value">{Number.isFinite(result.costSharePct) ? `${fmtNum(result.costSharePct, 0)}%` : '—'}</span></div>
                <div className="result-divider" />
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Value of Your Own Stake')}</span><span className="result-value">{fmtUSD(result.stakeUsd)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Own Stake Needed to Break Even')}</span><span className="result-value">{Number.isFinite(result.breakEvenStake) ? `${fmtNum(result.breakEvenStake, 2)} ${config.ticker}` : '—'}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Loss from One Double Signature')}</span><span className="result-value">{result.slashTokens > 0
                  ? `${fmtNum(result.slashTokens, 4)} ${config.ticker} (${fmtNum(result.slashPct, result.slashPct < 0.1 ? 4 : 2)}%)`
                  : getUiString(lang, 'Stake is not taken, only rewards are lost')}</span></div>
              </div>

              <div className="result-breakdown" style={{ marginTop: '1rem' }}>
                <h2 style={{ margin: '0 0 0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>{getUiString(lang, 'Run a Validator or Delegate')}</h2>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Your Own Validator')}</span><span className={`result-value ${result.profitUsd >= 0 ? 'profit' : 'loss'}`}>{fmtUSD(result.profitUsd)}</span></div>
                <div className="result-row"><span className="result-label">{getUiString(lang, 'Delegate the Same Stake (10% fee)')}</span><span className="result-value">{fmtUSD(result.delegateUsd)}</span></div>
              </div>

              <p className="calc-disclaimer"><Info size={14} />{getUiString(lang, 'Validator economics depend on network conditions, token price, and uptime. Slashing can result in loss of staked tokens. This is an estimate, not a guarantee.')}</p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><TrendingUp size={40} /></div>
              <h2>{getUiString(lang, 'Configure Validator Setup')}</h2>
              <p>{getUiString(lang, 'Select a network, enter stake amount and costs to estimate validator profitability.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(ValidatorCalculator);
