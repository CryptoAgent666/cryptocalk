import { getUiString } from '../i18n/ui-strings';
import { useState, useMemo } from 'react';
import {
    RotateCcw,
    Info,
    Gem,
    Hash,
    Plus,
    Trash2,
} from 'lucide-react';
import { withErrorBoundary } from './ErrorBoundary';
import { fmtPctValue, fmtTiny } from '../i18n/format';
interface Trait {
    id: number;
    name: string;
    count: string; // items with this trait
}

interface Results {
    rarityScore: number;
    statisticalRarity: number;
    /** Sum of -log2(frequency): how surprising the whole set of traits is, in bits. */
    informationBits: number;
    /** Items expected to carry the same set if traits were handed out independently. */
    expectedMatches: number;
    rarityTier: string;
    traitBreakdown: { name: string; frequency: number; contribution: number }[];
}

let traitIdCounter = 5;

const SCENARIOS = [
    {
        label: 'Common (all 30%+ traits)',
        collectionSize: '10000',
        traits: [
            { id: 100, name: 'Background', count: '3500' },
            { id: 101, name: 'Body', count: '4000' },
            { id: 102, name: 'Eyes', count: '3200' },
            { id: 103, name: 'Mouth', count: '3800' },
            { id: 104, name: 'Hat', count: '3000' },
        ],
    },
    {
        label: 'Rare (one 1% trait)',
        collectionSize: '10000',
        traits: [
            { id: 200, name: 'Background', count: '2500' },
            { id: 201, name: 'Body', count: '2000' },
            { id: 202, name: 'Eyes', count: '100' },
            { id: 203, name: 'Mouth', count: '1500' },
            { id: 204, name: 'Hat', count: '2000' },
        ],
    },
    {
        label: 'Legendary (two <0.5% traits)',
        collectionSize: '10000',
        traits: [
            { id: 300, name: 'Background', count: '30' },
            { id: 301, name: 'Body', count: '1500' },
            { id: 302, name: 'Eyes', count: '40' },
            { id: 303, name: 'Mouth', count: '2000' },
            { id: 304, name: 'Hat', count: '1000' },
        ],
    },
] as const;

const START_TRAITS = [
    { id: 0, name: 'Background', count: '2500' },
    { id: 1, name: 'Body', count: '1500' },
    { id: 2, name: 'Eyes', count: '800' },
    { id: 3, name: 'Mouth', count: '2000' },
    { id: 4, name: 'Hat', count: '500' },
];

function getRarityTier(score: number, numTraits: number): string {
    // Normalize score by number of traits for tier calculation
    // Each trait contributes 1/frequency, so a perfectly common NFT with all 50% traits scores numTraits * 2
    const avgContribution = numTraits > 0 ? score / numTraits : 0;
    if (avgContribution >= 100) return 'Legendary';
    if (avgContribution >= 20) return 'Epic';
    if (avgContribution >= 10) return 'Rare';
    if (avgContribution >= 5) return 'Uncommon';
    return 'Common';
}

function NftRarityCalculator({ lang = 'en' }: { lang?: string }) {
    /** The trait names are the visitor's own text, so the examples are filled in the language of the page. */
    const named = (list: readonly Trait[]): Trait[] => list.map((t) => ({ ...t, name: getUiString(lang, t.name) }));
    const [collectionSize, setCollectionSize] = useState('10000');
    const [traits, setTraits] = useState<Trait[]>(() => named(START_TRAITS));

    const loc = lang === 'en' ? 'en-US' : lang;

    const applyScenario = (s: (typeof SCENARIOS)[number]) => {
        setCollectionSize(s.collectionSize);
        setTraits(named(s.traits));
    };

    const isScenarioActive = (s: (typeof SCENARIOS)[number]) =>
        collectionSize === s.collectionSize &&
        traits.length === s.traits.length &&
        traits.every((t, i) => t.name === getUiString(lang, s.traits[i]?.name ?? '') && t.count === String(s.traits[i]?.count));

    const updateTrait = (id: number, field: 'name' | 'count', value: string) => {
        setTraits((prev) =>
            prev.map((t) => (t.id === id ? { ...t, [field]: value } : t))
        );
    };

    const addTrait = () => {
        traitIdCounter += 1;
        setTraits((prev) => [...prev, { id: traitIdCounter, name: '', count: '' }]);
    };

    const removeTrait = (id: number) => {
        setTraits((prev) => prev.filter((t) => t.id !== id));
    };

    const results = useMemo<Results | null>(() => {
        const size = parseFloat(collectionSize) || 0;
        if (size <= 0 || traits.length === 0) return null;

        const validTraits = traits.filter((t) => {
            const count = parseFloat(t.count) || 0;
            return count > 0 && count <= size;
        });

        if (validTraits.length === 0) return null;

        let rarityScore = 0;
        let statisticalRarity = 1;
        const traitBreakdown: { name: string; frequency: number; contribution: number }[] = [];

        for (const t of validTraits) {
            const count = parseFloat(t.count) || 0;
            const frequency = count / size;
            const contribution = frequency > 0 ? 1 / frequency : 0;
            rarityScore += contribution;
            statisticalRarity *= frequency;
            traitBreakdown.push({
                name: t.name || getUiString(lang, 'Unnamed Trait'),
                frequency: frequency * 100,
                contribution,
            });
        }

        const rarityTier = getRarityTier(rarityScore, validTraits.length);

        return {
            rarityScore,
            statisticalRarity,
            informationBits: -Math.log2(statisticalRarity),
            expectedMatches: size * statisticalRarity,
            rarityTier,
            traitBreakdown,
        };
    }, [collectionSize, traits, lang]);

    const reset = () => {
        setCollectionSize('10000');
        setTraits(named(START_TRAITS));
    };

    const formatNumber = (n: number, decimals = 2) => {
        if (!Number.isFinite(n)) return '\u2014';
        return new Intl.NumberFormat(loc, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(n);
    };

    const formatScientific = (n: number) => {
        if (!Number.isFinite(n) || n === 0) return '\u2014';
        if (n < 0.0001) return `${fmtTiny(n * 100, lang)}%`;
        return `${(n * 100).toLocaleString(loc, { minimumFractionDigits: 6, maximumFractionDigits: 6 })}%`;
    };

    const tierColor = (tier: string) => {
        switch (tier) {
            case 'Legendary': return 'var(--color-accent-amber)';
            case 'Epic': return 'var(--color-accent-pink)';
            case 'Rare': return 'var(--color-accent-blue)';
            case 'Uncommon': return 'var(--color-accent-green)';
            default: return 'var(--color-text-secondary)';
        }
    };

    return (
        <div className="calc-wrapper">
            <div className="calc-grid">
                <div className="calc-input-panel">
                    <div className="input-group">
                        <label>{getUiString(lang, 'Quick Scenarios')}</label>
                        <div className="pills-row">
                            {SCENARIOS.map((s) => (
                                <button
                                    key={s.label}
                                    className={`pill-btn ${isScenarioActive(s) ? 'active' : ''}`} aria-pressed={isScenarioActive(s)}
                                    onClick={() => applyScenario(s)}
                                >
                                    {getUiString(lang, s.label)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="nft-collection-size">
                            <Hash size={14} /> {getUiString(lang, 'Collection Size')}
                        </label>
                        <input
                            type="number"
                            inputMode="numeric"
                            value={collectionSize}
                            onChange={(e) => setCollectionSize(e.target.value)}
                            id="nft-collection-size"
                            step="1"
                            min="1"
                            onFocus={(e) => e.target.select()}
                        />
                    </div>

                    <div className="input-group">
                        <label>
                            <Gem size={14} /> {getUiString(lang, 'Traits')}
                        </label>
                        {traits.map((t) => (
                            <div key={t.id} data-share-row style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
                                <input
                                    type="text"
                                    value={t.name}
                                    onChange={(e) => updateTrait(t.id, 'name', e.target.value)}
                                    placeholder={getUiString(lang, 'Trait Name')}
                                    aria-label={getUiString(lang, 'Trait Name')}
                                    style={{ flex: 1, minWidth: 0 }}
                                />
                                <input
                                    type="number"
                                    inputMode="numeric"
                                    value={t.count}
                                    onChange={(e) => updateTrait(t.id, 'count', e.target.value)}
                                    placeholder={getUiString(lang, 'Items with trait')}
                                    aria-label={getUiString(lang, 'Items with trait')}
                                    style={{ width: 'clamp(76px, 24vw, 120px)' }}
                                    min="0"
                                    onFocus={(e) => e.target.select()}
                                />
                                {traits.length > 1 && (
                                    <button
                                        data-share-remove
                                        className="pill-btn"
                                        onClick={() => removeTrait(t.id)}
                                        style={{ padding: '6px', minWidth: '36px' }}
                                        aria-label={getUiString(lang, 'Remove trait')}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                )}
                            </div>
                        ))}
                        <button data-share-add className="pill-btn" onClick={addTrait} style={{ marginTop: '4px' }}>
                            <Plus size={14} /> {getUiString(lang, 'Add Trait')}
                        </button>
                    </div>

                    <button className="reset-btn" onClick={reset}>
                        <RotateCcw size={14} /> {getUiString(lang, 'Reset')}
                    </button>
                    <span className="input-hint">
                        {getUiString(lang, 'Auto-calculates as you type. Enter trait counts to calculate NFT rarity score and ranking.')}
                    </span>
                </div>

                <div className="calc-results-panel">
                    {results ? (
                        <>
                            <div className="result-hero profit">
                                <span className="result-hero-label">
                                    {getUiString(lang, 'Rarity Score')}
                                </span>
                                <span className="result-hero-value">
                                    <Gem size={28} />
                                    {formatNumber(results.rarityScore)}
                                </span>
                                <span className="result-hero-roi" style={{ color: tierColor(results.rarityTier) }}>
                                    {getUiString(lang, results.rarityTier)}
                                </span>
                            </div>

                            <div className="result-breakdown">
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Information Content (bits)')}</span>
                                    <span className="result-value">{formatNumber(results.informationBits, 1)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Items Expected to Match All Traits')}</span>
                                    <span className="result-value">{results.expectedMatches >= 1 ? formatNumber(results.expectedMatches, 1) : `< 1 (${formatNumber(results.expectedMatches, 3)})`}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">{getUiString(lang, 'Statistical Rarity')}</span>
                                    <span className="result-value">{formatScientific(results.statisticalRarity)}</span>
                                </div>
                                <div className="result-row">
                                    <span className="result-label">
                                        <strong>{getUiString(lang, 'Rarity Tier')}</strong>
                                    </span>
                                    <span className="result-value" style={{ color: tierColor(results.rarityTier) }}>
                                        <strong>{getUiString(lang, results.rarityTier)}</strong>
                                    </span>
                                </div>
                                <div className="result-divider" />
                                <div className="result-row">
                                    <span className="result-label">
                                        <strong>{getUiString(lang, 'Trait Breakdown')}</strong>
                                    </span>
                                    <span className="result-value" />
                                </div>
                                {results.traitBreakdown.map((tb) => (
                                    <div className="result-row" key={tb.name} style={{ paddingLeft: '12px' }}>
                                        <span className="result-label">{tb.name} ({fmtPctValue(formatNumber(tb.frequency), lang)}%)</span>
                                        <span className="result-value">+{formatNumber(tb.contribution)}</span>
                                    </div>
                                ))}
                            </div>

                            <p className="calc-disclaimer">
                                <Info size={12} />
                                {getUiString(lang, 'The tier is the average score per trait: 5 or more is Uncommon, 10 Rare, 20 Epic, 100 Legendary. The exact rank depends on every other item in the collection, so look it up on the marketplace.')}
                            </p>
                        </>
                    ) : (
                        <div className="results-empty">
                            <div className="results-empty-icon"><Gem size={40} /></div>
                            <h2>{getUiString(lang, 'Calculate NFT Rarity')}</h2>
                            <p>{getUiString(lang, 'Enter collection size and trait data to calculate rarity score and rank estimate.')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default withErrorBoundary(NftRarityCalculator);
