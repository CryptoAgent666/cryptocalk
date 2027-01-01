import { getUiString } from '../i18n/ui-strings';
import { useMemo, useState } from 'react';
import { Cpu, Info, RotateCcw, Pickaxe } from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { UnitLabel } from './UnitLabel';
import { loc, fmtFixed, fmtPreset } from '../i18n/format';
import { GPU_CARDS } from '../data/gpu-cards';
import { NETWORK_SNAPSHOT_DATE } from '../data/gpu-network';
import { byNet, coinsOf, miningDay, pays } from '../utils/gpu-mining';
import { useMiningCoins, type MiningCoins } from '../utils/use-mining-coins';
import { formatSnapshotDate } from '../utils/whattomine';

// Since 2027-01-02 this tab has no figures of its own. Prices, rewards and network hash rates are src/data/gpu-network.ts
// (Kaspa's monthly reward step is changed THERE, once), cards are src/data/gpu-cards.ts, Bitcoin is the market snapshot, and
// the live feed replaces all of it. Before that the tab carried `dailyPerHash` constants derived by hand once a month and
// named a different best coin than the calculator next to it.
const gpu = (id: string, label: string) => {
  const rates = GPU_CARDS.find((c) => c[0] === label)!;
  return { id, label, rates: Object.fromEntries(coinsOf(rates).map((k) => [k, rates[2][k]])) as Rates };
};
type Coin = keyof MiningCoins;
type Rates = Partial<Record<Coin, readonly [hashrate: number, watts: number]>>;

/** ASICs by Bitmain's spec: S21 200 TH/s at 3,500 W, KS5 20 TH/s at 3,150 W. */
const HARDWARE: { id: string; label: string; rates: Rates }[] = [
  gpu('rtx-4090', 'RTX 4090'), gpu('rtx-4080', 'RTX 4080'), gpu('rtx-3090', 'RTX 3090'), gpu('rtx-3080', 'RTX 3080'),
  { id: 'antminer-s21', label: 'Antminer S21 (BTC)', rates: { BTC: [200, 3500] } },
  { id: 'antminer-ks5', label: 'Antminer KS5 (KAS)', rates: { KAS: [20_000, 3150] } },
];

function MiningCoinSwitcherCalculator({ lang = 'en' }: { lang?: string }) {
  const [hardware, setHardware] = useState('rtx-4090');
  const [electricityRate, setElectricityRate] = useState('0.10');
  const [poolFee, setPoolFee] = useState('1');
  const [efficiency, setEfficiency] = useState('100');

  const { coins, status } = useMiningCoins();

  const result = useMemo(() => {
    const hw = HARDWARE.find((x) => x.id === hardware);
    if (!hw) return null;

    const er = Number(electricityRate);
    const fee = Number(poolFee);
    const eff = Number(efficiency) / 100;

    if (![er, fee, eff].every(Number.isFinite)) return null;
    if (er < 0 || eff <= 0) return null;

    const coinResults = (Object.entries(hw.rates) as [Coin, readonly [number, number]][]).map(([key, [hashRate, watts]]) => {
      const day = miningDay(coins[key], hashRate * eff, watts, { price: er, feePct: fee });
      return {
        id: key, label: coins[key].name, algo: coins[key].algo, ...day, dailyNet: day.net,
        monthlyNet: day.net * 30.44, yearlyNet: day.net * 365,
        profitMargin: day.revenue > 0 ? (day.net / day.revenue) * 100 : 0,
      };
    }).sort(byNet);

    const best = coinResults[0];
    const second = coinResults[1];
    const dailyElectricity = best.electricity;
    const dailyKwh = (best.watts * 24) / 1000;
    const advantage = second ? best.dailyNet - second.dailyNet : 0;
    // A percentage is only meaningful against a positive baseline: when the #2 coin is itself
    // losing money, `advantage / second.dailyNet` flips sign and reads as nonsense. The old guard
    // returned 0, which printed a flat "(0.0%)" next to a real dollar advantage — worse than
    // printing nothing. Track whether the ratio is meaningful and omit it when it is not.
    const advantagePct = second && second.dailyNet > 0 ? (advantage / second.dailyNet) * 100 : 0;
    const advantagePctMeaningful = !!second && second.dailyNet > 0;

    let zone: 'profit' | 'neutral' | 'loss' = 'neutral';
    let rating = '';
    if (best && best.dailyNet > dailyElectricity * 2) { zone = 'profit'; rating = 'Highly profitable'; }
    else if (best && best.dailyNet > 0) { zone = 'profit'; rating = 'Profitable'; }
    else if (best && best.dailyNet > -dailyElectricity * 0.3) { zone = 'neutral'; rating = 'Marginal'; }
    else { zone = 'loss'; rating = 'Unprofitable at this rate'; }

    return {
      dailyKwh, dailyElectricity, coinResults, best, second, advantage, advantagePct,
      advantagePctMeaningful, zone, rating, hardwareLabel: hw.label, watts: best.watts,
    };
  }, [hardware, electricityRate, poolFee, efficiency, coins]);

  const reset = () => { setHardware('rtx-4090'); setElectricityRate('0.10'); setPoolFee('1'); setEfficiency('100'); };

  const formatUSD = (v: number) => {
    if (!Number.isFinite(v)) return '—';
    return new Intl.NumberFormat(lang === 'en' ? 'en-US' : lang, {
      style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
    }).format(v);
  };

  return (
    <div className="calc-wrapper">
      <div className="calc-grid">
        <div className="calc-input-panel">
          <div className="input-group">
            <label>{getUiString(lang, 'Mining Hardware')}</label>
            <div className="pills-row">
              {HARDWARE.map((h) => (
                <button key={h.id}
                  className={`pill-btn ${hardware === h.id ? 'active' : ''}`} aria-pressed={hardware === h.id}
                  onClick={() => setHardware(h.id)}>
                  {h.label}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="ms-power"><UnitLabel text={getUiString(lang, 'Power Draw')} unit={getUiString(lang, 'W')} /></label>
            <input type="number" inputMode="decimal" id="ms-power" value={result?.watts ?? ''}
              readOnly disabled />
          </div>

          <div className="input-group">
            <label htmlFor="ms-rate"><UnitLabel text={getUiString(lang, 'Electricity Rate')} unit={`$/${getUiString(lang, 'kWh')}`} /></label>
            <div className="pills-row">
              {['0.05', '0.10', '0.12', '0.15', '0.25', '0.40'].map((p) => (
                <button key={p}
                  className={`pill-btn ${electricityRate === p ? 'active' : ''}`} aria-pressed={electricityRate === p}
                  onClick={() => setElectricityRate(p)}>
                  ${fmtPreset(p, lang)}
                </button>
              ))}
            </div>
            <input type="number" inputMode="decimal" id="ms-rate" value={electricityRate}
              onChange={(e) => setElectricityRate(e.target.value)} min="0" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="ms-fee">{getUiString(lang, 'Pool Fee')} (%)</label>
            <input type="number" inputMode="decimal" id="ms-fee" value={poolFee}
              onChange={(e) => setPoolFee(e.target.value)} min="0" max="20" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <div className="input-group">
            <label htmlFor="ms-eff">{getUiString(lang, 'Hash Rate Efficiency')} (%)</label>
            <input type="number" inputMode="decimal" id="ms-eff" value={efficiency}
              onChange={(e) => setEfficiency(e.target.value)} min="50" max="120" step="any"
              onFocus={(e) => e.target.select()} />
          </div>

          <button className="reset-btn" onClick={reset}><RotateCcw size={14} /> {getUiString(lang, 'Reset')}</button>
          <span className="input-hint">
            {status === 'live'
              ? getUiString(lang, 'Live Network Data')
              : getUiString(lang, 'Showing network data from {date}').replace('{date}', formatSnapshotDate(NETWORK_SNAPSHOT_DATE, lang))}
          </span>
        </div>

        <div className="calc-results-panel">
          {result && result.best ? (
            <>
              <div className={`result-hero ${result.zone}`}>
                <span className="result-hero-label">{getUiString(lang, 'Best Coin to Mine Now')}</span>
                <span className="result-hero-value"><Pickaxe size={28} />
                  {result.best.label}
                </span>
                <span className={`result-hero-roi ${result.zone}`}>
                  {result.best.dailyNet >= 0 ? '+' : ''}{formatUSD(result.best.dailyNet)}/{getUiString(lang, 'day')} · {getUiString(lang, result.rating)}
                </span>
              </div>

              <div className="result-breakdown">
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Hardware')}</span>
                  <span className="result-value">{result.hardwareLabel}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Daily power use')}</span>
                  <span className="result-value">{fmtFixed(result.dailyKwh, 2, lang)} {getUiString(lang, 'kWh')}</span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Daily electricity cost')}</span>
                  <span className="result-value fee">−{formatUSD(result.dailyElectricity)}</span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Switching advantage vs #2')}</span>
                  <span className="result-value">
                    {result.second
                      ? `+${formatUSD(result.advantage)}/${getUiString(lang, 'day')}${result.advantagePctMeaningful
                          ? ` (${result.advantagePct.toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%)`
                          : ''}`
                      : '—'}
                  </span>
                </div>
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label" style={{ fontWeight: 600 }}>{getUiString(lang, 'Coin profitability ranking')}</span>
                  <span className="result-value"></span>
                </div>
                {result.coinResults.filter((c, i) => i === 0 || pays(c)).map((c, idx) => (
                  <div key={c.id} className="result-row">
                    <span className="result-label">
                      {idx + 1}. {c.label} ({c.algo})
                    </span>
                    <span className={`result-value ${c.dailyNet >= 0 ? 'profit' : 'loss'}`}>
                      {c.dailyNet >= 0 ? '+' : ''}{formatUSD(c.dailyNet)}/{getUiString(lang, 'day')}
                    </span>
                  </div>
                ))}
                <div className="result-divider" />
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Best coin: monthly net')}</span>
                  <span className={`result-value ${result.best.monthlyNet >= 0 ? 'profit' : 'loss'}`}>
                    {result.best.monthlyNet >= 0 ? '+' : ''}{formatUSD(result.best.monthlyNet)}
                  </span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Best coin: yearly net')}</span>
                  <span className={`result-value ${result.best.yearlyNet >= 0 ? 'profit' : 'loss'}`}>
                    {result.best.yearlyNet >= 0 ? '+' : ''}{formatUSD(result.best.yearlyNet)}
                  </span>
                </div>
                <div className="result-row">
                  <span className="result-label">{getUiString(lang, 'Best coin: profit margin')}</span>
                  <span className="result-value">{result.best.profitMargin.toLocaleString(loc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</span>
                </div>
              </div>

              <p className="calc-disclaimer"><Info size={14} />
                {getUiString(lang, 'Auto-switchers (NiceHash, Hive OS) handle this in real-time. Frequent switching adds DAG-load delay and pool re-share periods. Compare with stake-based passive options.')}
              </p>
            </>
          ) : (
            <div className="results-empty">
              <div className="results-empty-icon"><Cpu size={40} /></div>
              <h2>{getUiString(lang, 'Enter valid inputs')}</h2>
              <p>{getUiString(lang, 'Select hardware and ensure electricity rate and efficiency are valid.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default withErrorBoundary(MiningCoinSwitcherCalculator);
