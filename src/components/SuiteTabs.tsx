import { lazy, Suspense, useEffect, useRef, useState, type ComponentType } from 'react';

/**
 * Tab bar for a calculator page that absorbed sibling tools (src/data/calculator-suites.ts).
 *
 * Placed IMMEDIATELY BEFORE the page's own calculator island. The page's calculator stays a normal, server-rendered
 * island; this component only hides it (its own island root's next sibling) while another tab is active, and
 * lazy-loads the other tools, so each extra tool costs nothing until someone opens it. The active tab is mirrored in
 * the URL hash, which is also where the 301s from the retired pages point (/sharpe-calculator/#sortino-calculator).
 */
type Calc = ComponentType<{ lang?: string }>;
const LOADERS: Record<string, () => Promise<{ default: Calc }>> = {
  'unit-converter': () => import('./CryptoUnitConverter'),
  'gas-optimization-calculator': () => import('./GasOptimizationCalculator'),
  'cross-chain-bridge-calculator': () => import('./CrossChainBridgeCalculator'),
  'mining-roi-calculator': () => import('./MiningRoiCalculator'),
  'mining-coin-switcher-calculator': () => import('./MiningCoinSwitcherCalculator'),
  'reverse-roi': () => import('./ReverseRoiCalculator'),
  'risk-reward-calculator': () => import('./RiskRewardCalculator'),
  'trailing-stop-loss-calculator': () => import('./TrailingStopLossCalculator'),
  'perpetual-funding-arbitrage-calculator': () => import('./PerpetualFundingArbitrageCalculator'),
  'futures-basis-calculator': () => import('./FuturesBasisCalculator'),
  'covered-call-calculator': () => import('./CoveredCallCalculator'),
  'iron-condor-calculator': () => import('./IronCondorCalculator'),
  'sortino-calculator': () => import('./SortinoCalculator'),
  'calmar-calculator': () => import('./CalmarCalculator'),
  'treynor-calculator': () => import('./TreynorCalculator'),
  'information-ratio-calculator': () => import('./InformationRatioCalculator'),
  'drawdown-calculator': () => import('./DrawdownCalculator'),
  'profit-factor-calculator': () => import('./ProfitFactorCalculator'),
  'kelly-calculator': () => import('./KellyCalculator'),
  'risk-of-ruin-calculator': () => import('./RiskOfRuinCalculator'),
  'dva-calculator': () => import('./DvaCalculator'),
  'market-cap-comparator': () => import('./MarketCapComparator'),
  'mayer-multiple-calculator': () => import('./MayerMultipleCalculator'),
  'rainbow-chart-calculator': () => import('./RainbowChartCalculator'),
  'liquid-staking-calculator': () => import('./LiquidStakingCalculator'),
  'restaking-calculator': () => import('./RestakingCalculator'),
  'lp-value-calculator': () => import('./LpValueCalculator'),
  'concentrated-liquidity-calculator': () => import('./ConcentratedLiquidityCalculator'),
  'lending-calculator': () => import('./LendingCalculator'),
  'crypto-inheritance-calculator': () => import('./CryptoInheritanceCalculator'),
};
const LAZY: Record<string, Calc> = {};
function lazyFor(id: string): Calc | null {
  if (!LOADERS[id]) return null;
  return (LAZY[id] ??= lazy(LOADERS[id]));
}

const ARIA: Record<string, string> = {
  en: 'Calculator mode', es: 'Modo de cálculo', pt: 'Modo de cálculo', tr: 'Hesaplama modu', hi: 'कैलकुलेटर मोड', ru: 'Режим расчёта',
};
const LOADING: Record<string, string> = {
  en: 'Loading…', es: 'Cargando…', pt: 'Carregando…', tr: 'Yükleniyor…', hi: 'लोड हो रहा है…', ru: 'Загрузка…',
};

interface Props {
  lang?: string;
  tabs: { id: string; label: string }[];
}

export default function SuiteTabs({ lang = 'en', tabs }: Props) {
  const primary = tabs[0]?.id;
  const [active, setActive] = useState<string>(primary);
  const rootRef = useRef<HTMLDivElement>(null);

  // Open the tab named in the hash (the 301 target of a retired page) and follow later hash changes.
  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent(window.location.hash.replace(/^#/, ''));
      if (h && tabs.some((t) => t.id === h)) setActive(h);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [tabs]);

  // Show the page's own calculator only on its own tab. It is the island right after ours.
  useEffect(() => {
    const island = rootRef.current?.closest('astro-island') ?? rootRef.current?.parentElement;
    const own = island?.nextElementSibling as HTMLElement | null;
    if (own) own.style.display = active === primary ? '' : 'none';
  }, [active, primary]);

  const select = (id: string) => {
    setActive(id);
    const url = id === primary ? window.location.pathname + window.location.search : `#${id}`;
    history.replaceState(null, '', url);
  };

  const Other = active !== primary ? lazyFor(active) : null;

  return (
    <div ref={rootRef} className="suite-tabs">
      <div className="pills-row suite-tabs__bar" role="tablist" aria-label={ARIA[lang] ?? ARIA.en}>
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active === t.id}
            className={`pill-btn ${active === t.id ? 'active' : ''}`}
            onClick={() => select(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {Other && (
        <div role="tabpanel" className="suite-tabs__panel">
          <Suspense fallback={<p className="suite-tabs__loading">{LOADING[lang] ?? LOADING.en}</p>}>
            <Other lang={lang} />
          </Suspense>
        </div>
      )}
      <style>{`
        .suite-tabs__bar { margin-bottom: 1rem; flex-wrap: wrap; }
        .suite-tabs__panel { margin-bottom: 1rem; }
        .suite-tabs__loading { padding: 2rem 0; color: var(--color-text-muted); }
      `}</style>
    </div>
  );
}
