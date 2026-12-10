import type { Lang, SpecCalculatorSlug } from './utils';

export const CALCULATOR_META: Record<Lang, Record<SpecCalculatorSlug, { title: string; description: string }>> = {
  'en': {
    'converter': {
      title: 'Crypto Converter',
      description: 'Free Crypto Converter. Convert Bitcoin, Ethereum, and 500+ cryptocurrencies to USD, EUR, and 10+ fiat currencies with real-time CoinGecko prices.'
    },
    'profit-calculator': {
      title: 'Crypto Profit Calculator',
      description: 'Free Crypto Profit Calculator. Enter buy and sell prices to see ROI, total fees, and net profit for 500+ cryptocurrencies. No signup required.'
    },
    'mining-calculator': {
      title: 'Bitcoin Mining Calculator',
      description: 'Free Bitcoin Mining Calculator. Enter hashrate, power consumption, and electricity cost to estimate daily, monthly, and yearly BTC mining revenue.'
    },
    'dca-calculator': {
      title: 'DCA Calculator',
      description: 'Free DCA Calculator for Bitcoin, Ethereum, and 500+ cryptos. Simulate dollar-cost averaging with historical data and compare DCA vs lump sum.'
    },
    'tax-calculator': {
      title: 'Crypto Tax Calculator 2026 — US, UK, EU Capital Gains',
      description: 'Free 2026 crypto tax calculator for 17 countries. Estimate capital gains tax on Bitcoin, Ethereum, and altcoin trades.'
    },
    'what-if': {
      title: 'What If Calculator',
      description: 'Free What If Calculator. Backtest hypothetical crypto entries, evaluate opportunity cost, and compare alternative investment outcomes instantly.'
    },
    'position-size-calculator': {
      title: 'Position Size Calculator',
      description: 'Free Position Size Calculator for crypto traders. Determine optimal trade size based on balance, risk tolerance, and stop-loss. Up to 125x leverage.'
    },
    'liquidation-calculator': {
      title: 'Liquidation Calculator',
      description: 'Free Liquidation Price Calculator for crypto futures. Supports Binance, Bybit, OKX in Isolated and Cross margin. Know your liquidation price.'
    },
    'funding-rate-calculator': {
      title: 'Funding Rate Calculator — Perpetual Futures Cost',
      description: 'Free funding rate calculator for crypto perpetual futures (Binance, Bybit, OKX). Calculate the overnight, daily, weekly, monthly.'
    },
    'tp-sl-calculator': {
      title: 'TP / SL Calculator',
      description: 'Free TP/SL Calculator for crypto traders. Set optimal take-profit and stop-loss levels with R:R ratio, partial TPs, and visual price scale.'
    },
    'margin-calculator': {
      title: 'Margin Calculator',
      description: 'Free Margin Calculator for crypto futures. Calculate required collateral, available balance, and margin call price for Binance, Bybit, and OKX positions.'
    },
    'pip-calculator': {
      title: 'Pip / Tick Value Calculator',
      description: 'Free Pip and Tick Value Calculator for crypto traders. Calculate the dollar value of price movements for any position size across BTC, ETH, SOL, and 500+ coins.'
    },
    'break-even-calculator': {
      title: 'Break-Even Calculator',
      description: 'Free Break-Even Calculator. See how much gain you need to recover from a loss, or calculate the exit price that covers your trading fees.'
    },
    'staking-calculator': {
      title: 'Crypto Staking Calculator',
      description: 'Free Crypto Staking Calculator. Calculate daily, weekly, and annual staking rewards after validator commission and token-price assumptions.'
    },
    'impermanent-loss-calculator': {
      title: 'Impermanent Loss Calculator',
      description: 'Free Impermanent Loss Calculator for DeFi. Calculate IL for AMM liquidity pools, compare LP returns vs HODLing, and see if fee earnings overcome IL.'
    },
    'apy-apr-calculator': {
      title: 'APR to APY Calculator — Convert with Compounding',
      description: 'Free APR to APY converter and reverse APY to APR calculator. Compare daily, monthly, quarterly, and continuous compounding to find real DeFi yields.'
    },
    'yield-farming-calculator': {
      title: 'Yield Farming Calculator — Farm Profit & True APY',
      description: 'Free DeFi yield farming and farm profit calculator. Compute net APY after gas costs, impermanent loss, and harvest frequency for Uniswap, Curve, Aave.'
    },
    'gas-calculator': {
      title: 'Gas Fee Calculator — ETH, BSC, Polygon, Arbitrum',
      description: 'Free gas fee calculator for Ethereum, BSC, Polygon, Arbitrum, Base, and Optimism. Estimate swap, transfer, NFT mint.'
    },
    'uniswap-calculator': {
      title: 'Uniswap V3 Fee Calculator — LP Returns & IL',
      description: 'Free Uniswap V3 fee calculator. Estimate LP fee income, impermanent loss, break-even time, and net returns for concentrated liquidity ranges on any V3 pool.'
    },
    'bridge-comparator': {
      title: 'Bridge Cost Comparator',
      description: 'Free Bridge Cost Comparator. Compare crypto bridge routes by estimated total fee, speed, and security score across major L2 and multichain bridges.'
    },
    'gpu-mining-calculator': {
      title: 'GPU Mining Profitability Calculator — RVN, ERGO, ETC, KAS',
      description: 'GPU mining profitability calculator: turn hashrate and power draw into daily profit for Ravencoin, Ergo, Ethereum Classic, and Kaspa, with live network data.'
    },
    'asic-mining-calculator': {
      title: 'ASIC Miner Calculator — Profitability & Value',
      description: 'Free ASIC miner profitability calculator: daily profit, power cost and break-even. 11 presets ranked by profit, incl. Antminer S21, or enter any model.'
    },
    'difficulty-calculator': {
      title: 'Bitcoin Difficulty Estimator — Next Adjustment',
      description: 'Free Bitcoin mining difficulty estimator. Predict the next difficulty adjustment from current block intervals and see how it impacts mining revenue.'
    },
    'hashrate-converter': {
      title: 'Hashrate Converter',
      description: 'Free Hashrate Converter. Convert mining hashrate units from H/s up to EH/s and compare typical ranges for ASIC and GPU hardware.'
    },
    'market-cap-calculator': {
      title: 'Crypto Market Cap Calculator — Price from Supply',
      description: 'Free crypto market cap calculator. Find token price from market cap and circulating supply, or calculate market cap from current price.'
    },
    'rebalancing-calculator': {
      title: 'Crypto Portfolio Rebalancing Calculator — Lazy & Target',
      description: 'Free crypto portfolio rebalancing tool. Calculate exact buy/sell amounts to hit target allocations or use buy-only mode for lazy rebalancing.'
    },
    'compound-calculator': {
      title: 'Compound Interest Calculator (Crypto)',
      description: 'Free Compound Interest Calculator for crypto. Project compound growth for staking, yield farming, and savings with recurring contributions.'
    },
    'airdrop-calculator': {
      title: 'Airdrop Value Calculator',
      description: 'Free Airdrop Value Calculator. Calculate the value of received crypto airdrops, estimate tax liability, and track profit or loss after fees.'
    },
    'satoshi-converter': {
      title: 'Satoshi to USD Converter — Live BTC Sats Calculator',
      description: 'Free Satoshi to USD/EUR/BTC converter with live Bitcoin price. Convert 100, 1000, 50000, 100000 sats instantly. See sats per dollar and quick reference tables.'
    },
    'gwei-converter': {
      title: 'Gwei Converter',
      description: 'Free Gwei Converter. Convert Wei, Gwei, and Ether units instantly with live ETH price and practical gas cost examples for Ethereum transactions.'
    },
    'exchange-fees': {
      title: 'Exchange Trading Fee Calculator',
      description: 'Free Exchange Trading Fee Calculator. Calculate total trading fees for any order size with maker/taker rates across Binance, Bybit, OKX, and more.'
    },
    'crypto-loan-calculator': {
      title: 'Crypto Loan Calculator',
      description: 'Free Crypto Loan Calculator. Estimate crypto-backed loan amount, interest costs, margin call threshold, and liquidation risk for DeFi and CeFi loans.'
    },
    'vesting-calculator': {
      title: 'Token Vesting Calculator',
      description: 'Free Token Vesting Calculator. Visualize unlock schedules with cliff periods, TGE unlocks, and monthly or quarterly vesting to plan your exit strategy.'
    },
    'nft-profit-calculator': {
      title: 'NFT Profit Calculator',
      description: 'Free NFT Profit Calculator. Calculate true NFT trading profit after marketplace fees, creator royalties, and gas costs across OpenSea, Blur, and more.'
    },
    'halving-calculator': {
      title: 'Bitcoin Halving Calculator',
      description: 'Free Bitcoin Halving Calculator with live countdown timer. See how the next BTC halving affects mining revenue with historical halving data and price analysis.'
    },
    'leverage-calculator': {
      title: 'Crypto Leverage Calculator — Position Size & Liquidation',
      description: 'Free crypto leverage trading calculator. See how 5x, 10x, 25x, 50x leverage amplifies gains and losses, find your liquidation distance.'
    },
    'portfolio-calculator': {
      title: 'Portfolio Allocation Calculator',
      description: 'Free portfolio allocation calculator. Visualize asset weights, set target allocations, and get rebalancing suggestions for your crypto portfolio.'
    },
    'sharpe-calculator': {
      title: 'Sharpe Ratio Calculator',
      description: 'Evaluate risk-adjusted portfolio performance using expected return, volatility, and risk-free rate. Compare your Sharpe ratio to market benchmarks.'
    },
    'slippage-calculator': {
      title: 'DEX Slippage Calculator',
      description: 'Estimate swap slippage, minimum received amount, and total execution cost for DEX trades. Optimize your Uniswap and SushiSwap transactions.'
    },
    'trade-expectancy-calculator': {
      title: 'Trade Expectancy Calculator',
      description: 'Free trade expectancy calculator. Estimate strategy edge per trade and project monthly outcomes using win rate, R-multiples, and risk per trade.'
    },
    'var-calculator': {
      title: 'Value at Risk (VaR) Calculator',
      description: 'Estimate portfolio downside risk with parametric VaR and expected shortfall (CVaR) across confidence levels.'
    },
    'crypto-correlation-calculator': {
      title: 'Crypto Correlation Calculator',
      description: 'Free Crypto Correlation Calculator. Measure price correlation between any two cryptocurrencies and build a diversified portfolio with lower overall risk.'
    },
    'flash-loan-calculator': {
      title: 'Flash Loan Calculator',
      description: 'Free Flash Loan Calculator. Estimate flash loan profitability including protocol fees, gas costs, and arbitrage spread for Aave, dYdX, and Uniswap.'
    },
    'nft-rarity-calculator': {
      title: 'NFT Rarity Calculator',
      description: 'Free NFT Rarity Calculator. Score trait rarity for any NFT collection using statistical rarity, average trait, and information-content methods.'
    },
    'arbitrage-calculator': {
      title: 'Crypto Arbitrage Calculator',
      description: 'Free Crypto Arbitrage Calculator. Calculate arbitrage profit between exchanges after trading fees and withdrawal costs.'
    },
    'stock-to-flow-calculator': {
      title: 'Bitcoin Stock-to-Flow Calculator',
      description: 'Free Bitcoin Stock-to-Flow Calculator. Evaluate Bitcoin scarcity with the S2F model and compare the real price with the model prediction.'
    },
    'options-calculator': {
      title: 'Crypto Options Calculator',
      description: 'Free Crypto Options Calculator. Calculate options P&L, break-even price, and payoff table for crypto calls and puts.'
    },
    'tax-loss-harvesting-calculator': {
      title: 'Tax Loss Harvesting Calculator',
      description: 'Free Tax Loss Harvesting Calculator. Identify harvestable crypto losses to offset capital gains and estimate tax savings.'
    },
    'perpetual-futures-calculator': {
      title: 'Perpetual Futures Calculator',
      description: 'Free Perpetual Futures Calculator. Calculate perp futures P&L with leverage, funding rate costs, and liquidation price.'
    },
    'grid-trading-calculator': {
      title: 'Grid Trading Calculator',
      description: 'Free Grid Trading Calculator. Plan your grid trading bot strategy — calculate profit per grid and estimated annual return.'
    },
    'inheritance-tax-calculator': {
      title: 'Crypto Inheritance Tax Calculator',
      description: 'Free Crypto Inheritance Tax Calculator. Estimate inheritance tax on crypto assets in 8 countries with relationship-type exemptions.'
    },
    'validator-calculator': {
      title: 'Validator Economics Calculator',
      description: 'Free Validator Economics Calculator. Calculate PoS validator profitability — rewards, operating costs, ROI for Ethereum, Solana, and more.'
    },
    'lightning-network-fee-calculator': {
      title: 'Lightning Network Fee Calculator',
      description: 'Free Lightning Network fee calculator. Compute routing fees with base + ppm rate per hop. Compare to on-chain Bitcoin fees and find break-even payment size.'
    },
    'looping-yield-calculator': {
      title: 'Looping / Recursive Lending Calculator',
      description: 'Free DeFi looping calculator. Recursive borrow → re-deposit for amplified yield. Compute effective leverage, net APR, and liquidation distance.'
    },
    'polymarket-odds-calculator': {
      title: 'Polymarket Odds Calculator — Probability & Payout',
      description: 'Free Polymarket odds calculator. Convert market prices ($0.65) to implied probability (65%), calculate bet payout, hedge positions.'
    },
  },
  'es': {
    'converter': {
      title: 'Conversor de Criptomonedas',
      description: 'Conversor de Criptomonedas gratuito. Convierte Bitcoin, Ethereum y 500+ criptos a USD, EUR y 10+ monedas fiat con precios de CoinGecko en tiempo real.'
    },
    'profit-calculator': {
      title: 'Calculadora de Ganancias Cripto',
      description: 'Calculadora de Ganancias Cripto gratuita. Ingresa precios de compra y venta para ver ROI, comisiones totales y beneficio neto para 500+ criptomonedas.'
    },
    'mining-calculator': {
      title: 'Calculadora de Minería de Bitcoin',
      description: 'Calculadora de Minería de Bitcoin gratuita. Ingresa hashrate, consumo y coste eléctrico para estimar ingresos diarios, mensuales y anuales en BTC.'
    },
    'dca-calculator': {
      title: 'Calculadora DCA',
      description: 'Calculadora DCA gratuita para Bitcoin, Ethereum y 500+ criptos. Simula estrategias de inversión periódica con datos históricos y compara DCA vs inversión única.'
    },
    'tax-calculator': {
      title: 'Calculadora de Impuestos Cripto',
      description: 'Calculadora de Impuestos Cripto gratuita para 17 países. Estima impuestos sobre ganancias de capital y compara tasas a corto y largo plazo.'
    },
    'what-if': {
      title: 'Calculadora Y Si (What If)',
      description: 'Calculadora Y Si gratuita. Simula entradas hipotéticas en cripto, evalúa el coste de oportunidad y compara resultados de inversiones alternativas al instante.'
    },
    'position-size-calculator': {
      title: 'Calculadora de Tamaño de Posición',
      description: 'Calculadora de Tamaño de Posición gratuita para traders cripto. Determina el tamaño óptimo según balance, riesgo y stop-loss. Hasta 125x.'
    },
    'liquidation-calculator': {
      title: 'Calculadora de Liquidación',
      description: 'Calculadora de Precio de Liquidación gratuita para futuros cripto. Compatible con Binance, Bybit, OKX en modos Aislado y Cruzado.'
    },
    'funding-rate-calculator': {
      title: 'Calculadora de Tasa de Financiación',
      description: 'Calculadora de Funding Rate gratuita para futuros perpetuos. Calcula el coste diario, semanal, mensual y anual de mantener una posición apalancada.'
    },
    'tp-sl-calculator': {
      title: 'Calculadora TP / SL — Take Profit y Stop Loss',
      description: 'Calculadora TP/SL gratuita para traders de cripto. Establece niveles óptimos de take-profit y stop-loss con ratio R:R, TPs parciales y escala visual de precios.'
    },
    'margin-calculator': {
      title: 'Calculadora de Margen',
      description: 'Calculadora de Margen gratuita para futuros cripto. Calcula margen requerido, nivel de margen, margen libre y precio de margin call en Binance, Bybit y OKX.'
    },
    'pip-calculator': {
      title: 'Calculadora de Valor de Pip',
      description: 'Calculadora de Valor de Pip gratuita para traders cripto. Calcula el valor en dólares de movimientos de precio para cualquier posición en BTC, ETH y más.'
    },
    'break-even-calculator': {
      title: 'Calculadora de Punto de Equilibrio',
      description: 'Calculadora de Punto de Equilibrio gratuita. Descubre cuánta ganancia necesitas para recuperarte de una pérdida o el precio de salida que cubre comisiones.'
    },
    'staking-calculator': {
      title: 'Calculadora de Staking Cripto',
      description: 'Calculadora de Staking Cripto gratuita. Calcula recompensas diarias, semanales y anuales tras comisión del validador y proyecciones de precio.'
    },
    'impermanent-loss-calculator': {
      title: 'Calculadora de Pérdida Impermanente',
      description: 'Calculadora de Pérdida Impermanente gratuita para DeFi. Calcula IL para pools AMM, compara rendimientos LP vs HODL y evalúa si las comisiones compensan.'
    },
    'apy-apr-calculator': {
      title: 'Calculadora APY vs APR',
      description: 'Calculadora APY vs APR gratuita. Convierte entre APR y APY, compara frecuencias de capitalización y calcula ganancias reales en rendimientos DeFi y staking.'
    },
    'yield-farming-calculator': {
      title: 'Calculadora de Yield Farming',
      description: 'Calculadora de Yield Farming gratuita. Calcula beneficios netos de farming DeFi incluyendo gas, pérdida impermanente y frecuencia de cosecha.'
    },
    'gas-calculator': {
      title: 'Calculadora de Gas Cripto',
      description: 'Calculadora de Gas Cripto gratuita. Estima costes de gas en redes EVM principales para swaps, transferencias y acciones DeFi antes de confirmar transacciones.'
    },
    'uniswap-calculator': {
      title: 'Calculadora de Comisiones Uniswap',
      description: 'Calculadora de Comisiones Uniswap gratuita. Estima ingresos LP, impacto de pérdida impermanente, tiempo de recuperación y resultado neto del pool.'
    },
    'bridge-comparator': {
      title: 'Comparador de Costes de Bridge',
      description: 'Comparador de Costes de Bridge gratuito. Compara rutas de puentes cripto por comisión estimada, velocidad y seguridad entre bridges L2 y multichain.'
    },
    'gpu-mining-calculator': {
      title: 'Calculadora de Minería GPU',
      description: 'Calculadora de Minería GPU gratuita. Estima la rentabilidad de minería con GPU usando hashrate, consumo eléctrico, tarifas de electricidad y comisiones de pool.'
    },
    'asic-mining-calculator': {
      title: 'Calculadora de Minería ASIC',
      description: 'Calculadora de Minería ASIC gratuita. Calcula rentabilidad de minería ASIC, coste eléctrico y período de recuperación para los principales modelos de hardware.'
    },
    'difficulty-calculator': {
      title: 'Estimador de Dificultad de Minería',
      description: 'Estimador de Dificultad de Minería gratuito. Estima cómo el próximo ajuste de dificultad puede impactar tus ingresos y rentabilidad de minería proyectados.'
    },
    'hashrate-converter': {
      title: 'Conversor de Hashrate',
      description: 'Conversor de Hashrate gratuito. Convierte unidades de hashrate desde H/s hasta EH/s y compara rangos típicos para hardware ASIC y GPU.'
    },
    'market-cap-calculator': {
      title: 'Calculadora de Capitalización de Mercado',
      description: 'Calculadora de Capitalización de Mercado gratuita. Calcula precio del token desde market cap y suministro, o market cap desde el precio, con datos en vivo.'
    },
    'rebalancing-calculator': {
      title: 'Calculadora de Rebalanceo de Cartera',
      description: 'Calculadora de Rebalanceo de Cartera gratuita. Calcula acciones de compra/venta para rebalancear tu portafolio cripto hacia asignaciones objetivo.'
    },
    'compound-calculator': {
      title: 'Calculadora de Interés Compuesto (Cripto)',
      description: 'Calculadora de Interés Compuesto para cripto gratuita. Proyecta crecimiento compuesto para staking, yield farming y ahorros con aportaciones recurrentes.'
    },
    'airdrop-calculator': {
      title: 'Calculadora de Valor de Airdrop',
      description: 'Calculadora de Valor de Airdrop gratuita. Calcula el valor de airdrops cripto recibidos, estima la obligación fiscal y rastrea ganancia o pérdida.'
    },
    'satoshi-converter': {
      title: 'Conversor de Satoshis',
      description: 'Conversor de Satoshis gratuito. Convierte entre Bitcoin, Satoshis y USD/EUR al instante. Sats por dólar, tablas de referencia y precio BTC en vivo.'
    },
    'gwei-converter': {
      title: 'Conversor de Gwei',
      description: 'Conversor de Gwei gratuito. Convierte unidades Wei, Gwei y Ether al instante con precio ETH en vivo y ejemplos prácticos de coste de gas para Ethereum.'
    },
    'exchange-fees': {
      title: 'Comparador de Comisiones de Exchanges',
      description: 'Comparador de Comisiones de Exchanges gratuito. Compara comisiones en Binance, Bybit, OKX, Coinbase, Kraken y más con desglose maker/taker.'
    },
    'crypto-loan-calculator': {
      title: 'Calculadora de Préstamo Cripto',
      description: 'Calculadora de Préstamo Cripto gratuita. Estima monto del préstamo, costes de interés, umbral de margin call y riesgo de liquidación para préstamos DeFi y CeFi.'
    },
    'vesting-calculator': {
      title: 'Calculadora de Vesting de Tokens',
      description: 'Calculadora de Vesting de Tokens gratuita. Visualiza calendarios de desbloqueo con cliff, TGE y vesting mensual o trimestral para planificar tu salida.'
    },
    'nft-profit-calculator': {
      title: 'Calculadora de Ganancias NFT',
      description: 'Calculadora de Ganancias NFT gratuita. Calcula el beneficio real del trading de NFT tras comisiones del marketplace, regalías y costes de gas.'
    },
    'halving-calculator': {
      title: 'Calculadora de Halving de Bitcoin',
      description: 'Calculadora de Halving de Bitcoin gratuita con cuenta regresiva en vivo. Descubre cómo el próximo halving afecta la minería con datos históricos.'
    },
    'leverage-calculator': {
      title: 'Calculadora de Apalancamiento',
      description: 'Calculadora de apalancamiento gratuita para cripto. Mira cómo el apalancamiento amplifica ganancias y pérdidas con distancia de liquidación y tabla PnL.'
    },
    'portfolio-calculator': {
      title: 'Calculadora de Asignación de Cartera',
      description: 'Calculadora de asignación de cartera gratuita. Visualiza pesos de activos, establece asignaciones objetivo y obtén sugerencias de rebalanceo cripto.'
    },
    'sharpe-calculator': {
      title: 'Calculadora de Ratio de Sharpe',
      description: 'Evalúa el rendimiento ajustado al riesgo del portafolio usando retorno esperado, volatilidad y tasa libre de riesgo.'
    },
    'slippage-calculator': {
      title: 'Calculadora de Slippage DEX',
      description: 'Estima el slippage del swap, el monto mínimo recibido y el coste total de ejecución para operaciones en DEX.'
    },
    'trade-expectancy-calculator': {
      title: 'Calculadora de Expectativa de Trading',
      description: 'Estima la ventaja por operación y proyecta resultados mensuales usando win rate, múltiplos R y riesgo por operación.'
    },
    'var-calculator': {
      title: 'Calculadora de Valor en Riesgo (VaR)',
      description: 'Estima el riesgo a la baja del portafolio con VaR paramétrico y pérdida esperada (CVaR) en múltiples niveles de confianza.'
    },
    'crypto-correlation-calculator': {
      title: 'Calculadora de Correlación Cripto',
      description: 'Calculadora de Correlación Cripto gratuita. Mide la correlación de precios entre criptomonedas y construye un portafolio diversificado con menor riesgo.'
    },
    'flash-loan-calculator': {
      title: 'Calculadora de Préstamo Flash',
      description: 'Calculadora de Préstamo Flash gratuita. Estima la rentabilidad incluyendo comisiones del protocolo, gas y spread de arbitraje para Aave, dYdX y Uniswap.'
    },
    'nft-rarity-calculator': {
      title: 'Calculadora de Rareza NFT',
      description: 'Calculadora de Rareza NFT gratuita. Puntúa la rareza de atributos con métodos de rareza estadística, promedio de rasgos y contenido informacional.'
    },
    'arbitrage-calculator': {
      title: 'Calculadora de Arbitraje Cripto',
      description: 'Calcula el beneficio de arbitraje entre exchanges después de comisiones y costes de retiro.'
    },
    'stock-to-flow-calculator': {
      title: 'Calculadora Stock-to-Flow Bitcoin',
      description: 'Evalúa la escasez de Bitcoin con el modelo S2F y compara el precio real con la predicción del modelo.'
    },
    'options-calculator': {
      title: 'Calculadora de Opciones Cripto',
      description: 'Calcula P&L de opciones, precio de equilibrio y tabla de pagos para calls y puts cripto.'
    },
    'tax-loss-harvesting-calculator': {
      title: 'Calculadora de Cosecha de Pérdidas Fiscales',
      description: 'Identifica pérdidas fiscales cosechables en cripto para compensar ganancias de capital.'
    },
    'perpetual-futures-calculator': {
      title: 'Calculadora de Futuros Perpetuos',
      description: 'Calcula P&L de futuros perpetuos con apalancamiento, costes de funding y precio de liquidación.'
    },
    'grid-trading-calculator': {
      title: 'Calculadora de Grid Trading',
      description: 'Planifica tu estrategia de bot de grid trading — calcula beneficio por grid y rendimiento anual estimado.'
    },
    'inheritance-tax-calculator': {
      title: 'Calculadora de Impuesto de Herencia Cripto',
      description: 'Estima el impuesto de herencia sobre activos cripto en 8 países con exenciones por tipo de relación.'
    },
    'validator-calculator': {
      title: 'Calculadora de Economía del Validador',
      description: 'Calcula la rentabilidad del validador PoS — recompensas, costes operativos, ROI para Ethereum, Solana y más.'
    },
    'lightning-network-fee-calculator': {
      title: 'Calculadora de Comisiones Lightning Network',
      description: 'Calcula comisiones de enrutamiento Lightning Network: base + ppm por salto. Compara con comisiones on-chain de Bitcoin.'
    },
    'looping-yield-calculator': {
      title: 'Calculadora de Looping / Préstamo Recursivo',
      description: 'Calculadora de looping DeFi: borrow → re-deposit recursivo para amplificar rendimiento. Calcula apalancamiento efectivo, APR neto y distancia a liquidación.'
    },
    'polymarket-odds-calculator': {
      title: 'Calculadora de Cuotas Polymarket — Probabilidad y Pago',
      description: 'Calculadora gratis de cuotas Polymarket. Convierte precios de mercado ($0.65) a probabilidad implícita (65%), calcula payout de apuestas.'
    },
  },
  'pt': {
    'converter': {
      title: 'Conversor de Criptomoedas',
      description: 'Conversor de Criptomoedas gratuito. Converta Bitcoin, Ethereum e 500+ criptos para USD, EUR e 10+ moedas fiat com preços CoinGecko em tempo real.'
    },
    'profit-calculator': {
      title: 'Calculadora de Lucro Cripto',
      description: 'Calculadora de Lucro Cripto gratuita. Insira preços de compra e venda para ver ROI, taxas totais e lucro líquido para 500+ criptomoedas.'
    },
    'mining-calculator': {
      title: 'Calculadora de Mineração de Bitcoin',
      description: 'Calculadora de Mineração de Bitcoin gratuita. Insira hashrate, consumo de energia e custo de eletricidade para estimar receita diária, mensal e anual em BTC.'
    },
    'dca-calculator': {
      title: 'Calculadora DCA',
      description: 'Calculadora DCA gratuita para Bitcoin, Ethereum e 500+ criptos. Simule estratégias de investimento periódico com dados históricos e compare DCA.'
    },
    'tax-calculator': {
      title: 'Calculadora de Impostos Cripto',
      description: 'Calculadora de Impostos Cripto gratuita para 17 países. Estime impostos sobre ganhos de capital e compare taxas de curto e longo prazo.'
    },
    'what-if': {
      title: 'Calculadora E Se (What If)',
      description: 'Calculadora E Se gratuita. Simule entradas hipotéticas em cripto, avalie o custo de oportunidade e compare resultados de investimentos alternativos.'
    },
    'position-size-calculator': {
      title: 'Calculadora de Tamanho de Posição',
      description: 'Calculadora de Tamanho de Posição gratuita para traders cripto. Determine o tamanho ideal com base no saldo, risco e stop-loss. Até 125x.'
    },
    'liquidation-calculator': {
      title: 'Calculadora de Liquidação',
      description: 'Calculadora de Preço de Liquidação gratuita para futuros cripto. Compatível com Binance, Bybit, OKX nos modos Isolado e Cruzado.'
    },
    'funding-rate-calculator': {
      title: 'Calculadora de Taxa de Financiamento',
      description: 'Calculadora de Funding Rate gratuita para futuros perpétuos. Calcule o custo diário, semanal, mensal e anual de manter uma posição alavancada.'
    },
    'tp-sl-calculator': {
      title: 'Calculadora TP / SL — Take Profit e Stop Loss',
      description: 'Calculadora TP/SL gratuita para traders de cripto. Defina níveis ideais de take-profit e stop-loss com razão R:R, TPs parciais e escala visual de preços.'
    },
    'margin-calculator': {
      title: 'Calculadora de Margem',
      description: 'Calculadora de Margem gratuita para futuros cripto. Calcule margem requerida, nível de margem, margem livre e preço de margin call na Binance, Bybit e OKX.'
    },
    'pip-calculator': {
      title: 'Calculadora de Valor de Pip',
      description: 'Calculadora de Valor de Pip gratuita para traders cripto. Calcule o valor em dólares dos movimentos de preço para qualquer posição em BTC, ETH e mais.'
    },
    'break-even-calculator': {
      title: 'Calculadora de Ponto de Equilíbrio',
      description: 'Calculadora de Ponto de Equilíbrio gratuita. Descubra quanto ganho você precisa para se recuperar de uma perda ou calcule o preço de saída que cobre suas taxas.'
    },
    'staking-calculator': {
      title: 'Calculadora de Staking Cripto',
      description: 'Calculadora de Staking Cripto gratuita. Calcule recompensas diárias, semanais e anuais de staking após comissão do validador e projeções de preço do token.'
    },
    'impermanent-loss-calculator': {
      title: 'Calculadora de Perda Impermanente',
      description: 'Calculadora de Perda Impermanente gratuita para DeFi. Calcule IL para pools AMM, compare retornos LP vs HODL e avalie se as taxas compensam a perda.'
    },
    'apy-apr-calculator': {
      title: 'Calculadora APY vs APR',
      description: 'Calculadora APY vs APR gratuita. Converta entre APR e APY, compare frequências de capitalização e calcule ganhos reais em rendimentos DeFi e staking.'
    },
    'yield-farming-calculator': {
      title: 'Calculadora de Yield Farming',
      description: 'Calculadora de Yield Farming gratuita. Calcule lucros líquidos de farming DeFi incluindo gas, perda impermanente e frequência de colheita.'
    },
    'gas-calculator': {
      title: 'Calculadora de Gas Cripto',
      description: 'Calculadora de Gas Cripto gratuita. Estime custos de gas nas principais redes EVM para swaps, transferências e ações DeFi antes de confirmar transações.'
    },
    'uniswap-calculator': {
      title: 'Calculadora de Taxas Uniswap',
      description: 'Calculadora de Taxas Uniswap gratuita. Estime receita de taxas LP, impacto de perda impermanente, tempo de equilíbrio e resultado líquido do pool.'
    },
    'bridge-comparator': {
      title: 'Comparador de Custos de Bridge',
      description: 'Comparador de Custos de Bridge gratuito. Compare rotas de pontes cripto por taxa estimada, velocidade e segurança entre bridges L2 e multichain.'
    },
    'gpu-mining-calculator': {
      title: 'Calculadora de Mineração GPU',
      description: 'Calculadora de Mineração GPU gratuita. Estime a rentabilidade da mineração com GPU usando hashrate, consumo de energia, tarifas de eletricidade e taxas de pool.'
    },
    'asic-mining-calculator': {
      title: 'Calculadora de Mineração ASIC',
      description: 'Calculadora de Mineração ASIC gratuita. Calcule rentabilidade de mineração ASIC, custo de eletricidade e período de retorno para os principais modelos.'
    },
    'difficulty-calculator': {
      title: 'Avaliador de Dificuldade de Mineração',
      description: 'Avaliador de Dificuldade de Mineração gratuito. Estime como o próximo ajuste de dificuldade pode impactar sua receita e rentabilidade de mineração projetadas.'
    },
    'hashrate-converter': {
      title: 'Conversor de Hashrate',
      description: 'Conversor de Hashrate gratuito. Converta unidades de hashrate de H/s até EH/s e compare faixas típicas para hardware ASIC e GPU.'
    },
    'market-cap-calculator': {
      title: 'Calculadora de Capitalização de Mercado',
      description: 'Calculadora de Capitalização de Mercado gratuita. Calcule preço do token pelo market cap e oferta, ou market cap pelo preço, com dados em tempo real.'
    },
    'rebalancing-calculator': {
      title: 'Calculadora de Rebalanceamento de Carteira',
      description: 'Calculadora de Rebalanceamento de Carteira gratuita. Calcule ações de compra/venda para rebalancear seu portfólio cripto para alocações alvo.'
    },
    'compound-calculator': {
      title: 'Calculadora de Juros Compostos (Cripto)',
      description: 'Calculadora de Juros Compostos para cripto gratuita. Projete crescimento composto para staking, yield farming e poupança com contribuições recorrentes.'
    },
    'airdrop-calculator': {
      title: 'Calculadora de Valor de Airdrop',
      description: 'Calculadora de Valor de Airdrop gratuita. Calcule o valor de airdrops cripto recebidos, estime a obrigação fiscal e acompanhe lucro ou perda após taxas.'
    },
    'satoshi-converter': {
      title: 'Conversor de Satoshi',
      description: 'Conversor de Satoshi gratuito. Converta entre Bitcoin, Satoshis e USD/EUR instantaneamente. Sats por dólar, tabelas de referência e preço BTC ao vivo.'
    },
    'gwei-converter': {
      title: 'Conversor de Gwei',
      description: 'Conversor de Gwei gratuito. Converta unidades Wei, Gwei e Ether instantaneamente com preço ETH ao vivo e exemplos práticos de custo de gas para Ethereum.'
    },
    'exchange-fees': {
      title: 'Comparador de Taxas de Exchanges',
      description: 'Comparador de Taxas de Exchanges gratuito. Compare taxas de trading na Binance, Bybit, OKX, Coinbase, Kraken e mais com detalhamento de tarifas maker/taker.'
    },
    'crypto-loan-calculator': {
      title: 'Calculadora de Empréstimo Cripto',
      description: 'Calculadora de Empréstimo Cripto gratuita. Estime valor do empréstimo, custos de juros, limite de margin call e risco de liquidação em DeFi e CeFi.'
    },
    'vesting-calculator': {
      title: 'Calculadora de Vesting de Tokens',
      description: 'Calculadora de Vesting de Tokens gratuita. Visualize cronogramas de desbloqueio com cliff, TGE e vesting mensal ou trimestral para planejar sua saída.'
    },
    'nft-profit-calculator': {
      title: 'Calculadora de Lucro NFT',
      description: 'Calculadora de Lucro NFT gratuita. Calcule o lucro real do trading de NFT após taxas do marketplace, royalties do criador e custos de gas.'
    },
    'halving-calculator': {
      title: 'Calculadora de Halving do Bitcoin',
      description: 'Calculadora de Halving do Bitcoin gratuita com contagem regressiva ao vivo. Veja como o próximo halving afeta a mineração com dados históricos.'
    },
    'leverage-calculator': {
      title: 'Calculadora de Alavancagem',
      description: 'Calculadora de alavancagem gratuita para cripto. Veja como a alavancagem amplifica ganhos e perdas com comparação, distância de liquidação e tabela PnL.'
    },
    'portfolio-calculator': {
      title: 'Calculadora de Alocação de Carteira',
      description: 'Calculadora de alocação de carteira gratuita. Visualize pesos de ativos, defina alocações alvo e obtenha sugestões de rebalanceamento para seu portfólio cripto.'
    },
    'sharpe-calculator': {
      title: 'Calculadora de Ratio de Sharpe',
      description: 'Avalie o desempenho ajustado ao risco do portfólio usando retorno esperado, volatilidade e taxa livre de risco.'
    },
    'slippage-calculator': {
      title: 'Calculadora de Slippage DEX',
      description: 'Estime o slippage do swap, valor mínimo recebido e custo total de execução para operações em DEX.'
    },
    'trade-expectancy-calculator': {
      title: 'Calculadora de Expectativa de Trade',
      description: 'Estime a vantagem por operação e projete resultados mensais usando win rate, múltiplos R e risco por operação.'
    },
    'var-calculator': {
      title: 'Calculadora de Valor em Risco (VaR)',
      description: 'Estime o risco de queda do portfólio com VaR paramétrico e perda esperada (CVaR) em múltiplos níveis de confiança.'
    },
    'crypto-correlation-calculator': {
      title: 'Calculadora de Correlação Cripto',
      description: 'Calculadora de Correlação Cripto gratuita. Meça a correlação de preços entre criptomoedas e construa um portfólio diversificado com menor risco geral.'
    },
    'flash-loan-calculator': {
      title: 'Calculadora de Empréstimo Flash',
      description: 'Calculadora de Empréstimo Flash gratuita. Estime a rentabilidade incluindo taxas do protocolo, gas e spread de arbitragem para Aave, dYdX e Uniswap.'
    },
    'nft-rarity-calculator': {
      title: 'Calculadora de Raridade NFT',
      description: 'Calculadora de Raridade NFT gratuita. Pontue a raridade dos atributos com métodos de raridade estatística, média de traços e conteúdo informacional.'
    },
    'arbitrage-calculator': {
      title: 'Calculadora de Arbitragem Cripto',
      description: 'Calcule o lucro de arbitragem entre exchanges após taxas e custos de saque.'
    },
    'stock-to-flow-calculator': {
      title: 'Calculadora Stock-to-Flow Bitcoin',
      description: 'Avalie a escassez do Bitcoin com o modelo S2F e compare o preço real com a previsão do modelo.'
    },
    'options-calculator': {
      title: 'Calculadora de Opções Cripto',
      description: 'Calcule P&L de opções, preço de equilíbrio e tabela de payoff para calls e puts cripto.'
    },
    'tax-loss-harvesting-calculator': {
      title: 'Calculadora de Colheita de Prejuízos Fiscais',
      description: 'Identifique prejuízos fiscais colhíveis em cripto para compensar ganhos de capital.'
    },
    'perpetual-futures-calculator': {
      title: 'Calculadora de Futuros Perpétuos',
      description: 'Calcule P&L de futuros perpétuos com alavancagem, custos de funding e preço de liquidação.'
    },
    'grid-trading-calculator': {
      title: 'Calculadora de Grid Trading',
      description: 'Planeje sua estratégia de bot grid trading — calcule lucro por grid e retorno anual estimado.'
    },
    'inheritance-tax-calculator': {
      title: 'Calculadora de Imposto sobre Herança Cripto',
      description: 'Estime o imposto sobre herança em ativos cripto em 8 países com isenções por tipo de relação.'
    },
    'validator-calculator': {
      title: 'Calculadora de Economia do Validador',
      description: 'Calcule a rentabilidade do validador PoS — recompensas, custos operacionais, ROI para Ethereum, Solana e mais.'
    },
    'lightning-network-fee-calculator': {
      title: 'Calculadora de Taxas Lightning Network',
      description: 'Calcule taxas de roteamento Lightning Network: base + ppm por salto. Compare com taxas on-chain do Bitcoin.'
    },
    'looping-yield-calculator': {
      title: 'Calculadora de Looping / Empréstimo Recursivo',
      description: 'Calculadora de looping DeFi: borrow → re-deposit recursivo para amplificar rendimento. Calcule alavancagem efetiva, APR líquido e distância para liquidação.'
    },
    'polymarket-odds-calculator': {
      title: 'Calculadora de Odds Polymarket — Probabilidade e Payout',
      description: 'Calculadora gratuita de odds Polymarket. Converta preços de mercado ($0.65) em probabilidade implícita (65%), calcule payout de apostas.'
    },
  },
  'tr': {
    'converter': {
      title: 'Kripto Para Dönüştürücü',
      description: 'Ücretsiz Kripto Para Dönüştürücü. Bitcoin, Ethereum ve 500+ kripto parayı USD, EUR ve 10+ fiat para birimine gerçek zamanlı CoinGecko fiyatlarıyla dönüştürün.'
    },
    'profit-calculator': {
      title: 'Kripto Kar Hesaplayıcı',
      description: 'Ücretsiz Kripto Kar Hesaplayıcı. Alış ve satış fiyatlarını girerek 500+ kripto para için ROI, toplam komisyon ve net karı anında görün.'
    },
    'mining-calculator': {
      title: 'Bitcoin Madencilik Hesaplayıcı',
      description: 'Ücretsiz Bitcoin Madencilik Hesaplayıcı. Hashrate, güç tüketimi ve elektrik maliyetini girerek günlük, aylık ve yıllık BTC madencilik gelirini tahmin edin.'
    },
    'dca-calculator': {
      title: 'DCA Hesaplayıcı',
      description: 'Ücretsiz DCA Hesaplayıcı. Bitcoin, Ethereum ve 500+ kripto için düzenli yatırım stratejilerini geçmiş verilerle simüle edin ve karşılaştırın.'
    },
    'tax-calculator': {
      title: 'Kripto Vergi Hesaplayıcı',
      description: 'Ücretsiz Kripto Vergi Hesaplayıcı. 17 ülke için sermaye kazancı vergisini tahmin edin, kısa ve uzun vadeli oranları karşılaştırın.'
    },
    'what-if': {
      title: 'Ya Öyle Olsaydı Hesaplayıcı',
      description: 'Ücretsiz Ya Öyle Olsaydı Hesaplayıcı. Varsayımsal kripto girişlerini simüle edin, fırsat maliyetini değerlendirin ve alternatif sonuçları karşılaştırın.'
    },
    'position-size-calculator': {
      title: 'Pozisyon Boyutu Hesaplayıcı',
      description: 'Ücretsiz Pozisyon Boyutu Hesaplayıcı. Bakiye, risk toleransı ve stop-loss seviyesine göre optimal işlem boyutunu belirleyin. 125x kaldıraca kadar destek.'
    },
    'liquidation-calculator': {
      title: 'Likidasyon Hesaplayıcı',
      description: 'Ücretsiz Likidasyon Fiyatı Hesaplayıcı. Binance, Bybit, OKX ile İzole ve Çapraz marjin modlarında pozisyonunuzun ne zaman likide edileceğini öğrenin.'
    },
    'funding-rate-calculator': {
      title: 'Fonlama Oranı Hesaplayıcı',
      description: 'Ücretsiz Fonlama Oranı Hesaplayıcı. Kaldıraçlı pozisyon tutmanın günlük, haftalık, aylık ve yıllık maliyetini hesaplayın.'
    },
    'tp-sl-calculator': {
      title: 'TP / SL Hesaplayıcı',
      description: 'Ücretsiz TP/SL Hesaplayıcı. R:R oranı, kısmi TP seviyeleri ve görsel fiyat ölçeği ile optimal kar alma ve zarar durdurma seviyelerini belirleyin.'
    },
    'margin-calculator': {
      title: 'Marjin Hesaplayıcı',
      description: 'Ücretsiz Marjin Hesaplayıcı. Binance, Bybit ve OKX için gerekli marjin, marjin seviyesi, serbest marjin ve margin call fiyatını hesaplayın.'
    },
    'pip-calculator': {
      title: 'Pip / Tick Değeri Hesaplayıcı',
      description: 'Ücretsiz Pip/Tick Değeri Hesaplayıcı. BTC, ETH, SOL ve 500+ coin için herhangi bir pozisyon boyutundaki fiyat hareketinin dolar değerini hesaplayın.'
    },
    'break-even-calculator': {
      title: 'Başa Baş Hesaplayıcı',
      description: 'Ücretsiz Başa Baş Hesaplayıcı. Bir kayıptan kurtulmak için gereken kazancı öğrenin veya işlem komisyonlarınızı karşılayan çıkış fiyatını hesaplayın.'
    },
    'staking-calculator': {
      title: 'Kripto Staking Hesaplayıcı',
      description: 'Ücretsiz Kripto Staking Hesaplayıcı. Validatör komisyonu ve token fiyat projeksiyonları sonrası günlük, haftalık ve yıllık staking ödüllerini hesaplayın.'
    },
    'impermanent-loss-calculator': {
      title: 'Geçici Kayıp Hesaplayıcı',
      description: 'Ücretsiz Geçici Kayıp Hesaplayıcı. AMM likidite havuzları için IL hesaplayın, LP getirilerini HODL ile karşılaştırın ve komisyon gelirini değerlendirin.'
    },
    'apy-apr-calculator': {
      title: 'APY ve APR Hesaplayıcı',
      description: 'Ücretsiz APY ve APR Hesaplayıcı. APR ve APY arasında dönüştürme yapın, bileşik faiz sıklıklarını karşılaştırın ve DeFi ile staking kazançlarınızı hesaplayın.'
    },
    'yield-farming-calculator': {
      title: 'Getiri Çiftçiliği Hesaplayıcı',
      description: 'Ücretsiz Getiri Çiftçiliği Hesaplayıcı. Gas maliyetleri, geçici kayıp ve hasat sıklığını dahil ederek gerçek DeFi farming APY ve net karınızı hesaplayın.'
    },
    'gas-calculator': {
      title: 'Kripto Gas Hesaplayıcı',
      description: 'Ücretsiz Kripto Gas Hesaplayıcı. Swap, transfer ve DeFi işlemleri için ana EVM ağlarındaki gas maliyetlerini işlem onaylamadan önce tahmin edin.'
    },
    'uniswap-calculator': {
      title: 'Uniswap Ücret Hesaplayıcı',
      description: 'Ücretsiz Uniswap Ücret Hesaplayıcı. LP komisyon gelirini, geçici kayıp etkisini, başa baş süresini ve havuz net sonucunu tahmin edin.'
    },
    'bridge-comparator': {
      title: 'Köprü Maliyet Karşılaştırıcı',
      description: 'Ücretsiz Köprü Maliyet Karşılaştırıcı. Kripto köprü rotalarını tahmini ücret, hız ve güvenlik puanına göre L2 ve multichain köprülerde karşılaştırın.'
    },
    'gpu-mining-calculator': {
      title: 'GPU Madencilik Hesaplayıcı',
      description: 'Ücretsiz GPU Madencilik Hesaplayıcı. Hashrate, güç tüketimi, elektrik tarifeleri ve havuz komisyonlarıyla GPU madencilik karlılığını tahmin edin.'
    },
    'asic-mining-calculator': {
      title: 'ASIC Madencilik Hesaplayıcı',
      description: 'Ücretsiz ASIC Madencilik Hesaplayıcı. Önde gelen donanım modelleri için ASIC madencilik karlılığını, elektrik maliyetini ve geri ödeme süresini hesaplayın.'
    },
    'difficulty-calculator': {
      title: 'Madencilik Zorluk Tahmincisi',
      description: 'Ücretsiz Madencilik Zorluk Tahmincisi. Bir sonraki zorluk ayarlamasının öngörülen madencilik gelirinizi ve karlılığınızı nasıl etkileyebileceğini tahmin edin.'
    },
    'hashrate-converter': {
      title: 'Hashrate Dönüştürücü',
      description: 'Ücretsiz Hashrate Dönüştürücü. H/s ile EH/s arasında madencilik hashrate birimlerini dönüştürün ve ASIC ile GPU donanımları için tipik aralıkları karşılaştırın.'
    },
    'market-cap-calculator': {
      title: 'Piyasa Değeri Hesaplayıcı',
      description: 'Ücretsiz Piyasa Değeri Hesaplayıcı. Piyasa değeri ve arzdan token fiyatını veya token fiyatından piyasa değerini canlı kripto verileriyle hesaplayın.'
    },
    'rebalancing-calculator': {
      title: 'Portföy Yeniden Dengeleme Hesaplayıcı',
      description: 'Ücretsiz Portföy Yeniden Dengeleme Hesaplayıcı. Kripto portföyünüzü hedef dağılımlara göre yeniden dengelemek için alım/satım eylemlerini hesaplayın.'
    },
    'compound-calculator': {
      title: 'Bileşik Faiz Hesaplayıcı (Kripto)',
      description: 'Ücretsiz Bileşik Faiz Hesaplayıcı. Staking, getiri çiftçiliği ve tasarruflar için düzenli katkılarla bileşik büyümeyi öngörün.'
    },
    'airdrop-calculator': {
      title: 'Airdrop Değer Hesaplayıcı',
      description: 'Ücretsiz Airdrop Değer Hesaplayıcı. Alınan kripto airdroplarının değerini hesaplayın, vergi yükümlülüğünü tahmin edin ve kar/zararı takip edin.'
    },
    'satoshi-converter': {
      title: 'Satoshi Dönüştürücü',
      description: 'Ücretsiz Satoshi Dönüştürücü. Bitcoin, Satoshi ve USD/EUR arasında anında dönüştürme yapın. Dolar başına sats, hızlı referans tabloları ve canlı BTC fiyatı.'
    },
    'gwei-converter': {
      title: 'Gwei Dönüştürücü',
      description: 'Ücretsiz Gwei Dönüştürücü. Wei, Gwei ve Ether birimlerini canlı ETH fiyatı ve Ethereum işlemleri için pratik gas maliyeti örnekleriyle anında dönüştürün.'
    },
    'exchange-fees': {
      title: 'Borsa Ücret Karşılaştırıcı',
      description: 'Ücretsiz Borsa Ücret Karşılaştırıcı. Binance, Bybit, OKX, Coinbase, Kraken ve daha fazlasında maker/taker ücret dağılımıyla işlem komisyonlarını karşılaştırın.'
    },
    'crypto-loan-calculator': {
      title: 'Kripto Kredi Hesaplayıcı',
      description: 'Ücretsiz Kripto Kredi Hesaplayıcı. DeFi ve CeFi kredileri için kredi tutarını, faiz maliyetlerini, margin call eşiğini ve likidasyon riskini tahmin edin.'
    },
    'vesting-calculator': {
      title: 'Token Hak Ediş Hesaplayıcı',
      description: 'Ücretsiz Token Hak Ediş Hesaplayıcı. Cliff dönemleri, TGE kilidi açılışları ve aylık veya üç aylık vesting ile kilit açma takvimlerini görselleştirin.'
    },
    'nft-profit-calculator': {
      title: 'NFT Kar Hesaplayıcı',
      description: 'Ücretsiz NFT Kar Hesaplayıcı. Pazar yeri komisyonları, yaratıcı telif hakları ve gas maliyetleri sonrası gerçek NFT işlem karını hesaplayın.'
    },
    'halving-calculator': {
      title: 'Bitcoin Halving Hesaplayıcı',
      description: 'Ücretsiz Bitcoin Halving Hesaplayıcı. Canlı geri sayım ile sonraki BTC halving madencilik gelirini nasıl etkiler, geçmiş veriler ve fiyat analiziyle görün.'
    },
    'leverage-calculator': {
      title: 'Kaldıraç Hesaplayıcı',
      description: 'Kripto için ücretsiz kaldıraç hesaplayıcı. Kaldıracın kazanç ve kayıpları nasıl büyüttüğünü, likidasyon mesafesini ve PnL tablosunu görün.'
    },
    'portfolio-calculator': {
      title: 'Portföy Dağılım Hesaplayıcı',
      description: 'Ücretsiz portföy dağılım hesaplayıcı. Varlık ağırlıklarını görselleştirin, hedef dağılımları belirleyin ve kripto portföyünüz için dengeleme önerileri alın.'
    },
    'sharpe-calculator': {
      title: 'Sharpe Oranı Hesaplayıcı',
      description: 'Beklenen getiri, volatilite ve risksiz faiz oranı kullanarak riske göre düzeltilmiş portföy performansını değerlendirin.'
    },
    'slippage-calculator': {
      title: 'DEX Slippage Hesaplayıcı',
      description: 'DEX işlemleri için swap slippage, minimum alınan miktar ve toplam uygulama maliyetini tahmin edin.'
    },
    'trade-expectancy-calculator': {
      title: 'İşlem Beklentisi Hesaplayıcı',
      description: 'İşlem başına strateji avantajını tahmin edin ve kazanma oranı, R-katları ve işlem başına riskle aylık sonuçları yansıtın.'
    },
    'var-calculator': {
      title: 'Riske Maruz Değer (VaR) Hesaplayıcı',
      description: 'Parametrik VaR ve beklenen kayıp (CVaR) ile birden fazla güven düzeyinde portföy aşağı yönlü riskini tahmin edin.'
    },
    'crypto-correlation-calculator': {
      title: 'Kripto Korelasyon Hesaplayıcı',
      description: 'Ücretsiz Kripto Korelasyon Hesaplayıcı. İki kripto para arasındaki fiyat korelasyonunu ölçün ve daha düşük riskli çeşitlendirilmiş portföy oluşturun.'
    },
    'flash-loan-calculator': {
      title: 'Flash Kredi Hesaplayıcı',
      description: 'Ücretsiz Flash Kredi Hesaplayıcı. Aave, dYdX ve Uniswap için protokol ücreti, gas maliyeti ve arbitraj spread dahil kârlılığı hesaplayın.'
    },
    'nft-rarity-calculator': {
      title: 'NFT Nadirlik Hesaplayıcı',
      description: 'Ücretsiz NFT Nadirlik Hesaplayıcı. İstatistiksel nadirlik, ortalama özellik ve bilgi içeriği yöntemleriyle koleksiyon nadirliğini puanlayın.'
    },
    'arbitrage-calculator': {
      title: 'Kripto Arbitraj Hesaplayıcı',
      description: 'Borsalar arası arbitraj kârını komisyonlar ve çekim ücretleri sonrasında hesaplayın.'
    },
    'stock-to-flow-calculator': {
      title: 'Bitcoin Stock-to-Flow Hesaplayıcı',
      description: 'S2F modeli ile Bitcoin kıtlığını değerlendirin ve gerçek fiyatı model tahminiyle karşılaştırın.'
    },
    'options-calculator': {
      title: 'Kripto Opsiyon Hesaplayıcı',
      description: 'Kripto call ve put opsiyonları için K/Z, başabaş fiyatı ve ödeme tablosu hesaplayın.'
    },
    'tax-loss-harvesting-calculator': {
      title: 'Vergi Zarar Hasatlama Hesaplayıcı',
      description: 'Sermaye kazançlarını dengelemek için hasat edilebilir kripto zararlarını belirleyin.'
    },
    'perpetual-futures-calculator': {
      title: 'Sürekli Vadeli İşlem Hesaplayıcı',
      description: 'Kaldıraç, fonlama maliyetleri ve likidasyon fiyatıyla vadeli işlem K/Z hesaplayın.'
    },
    'grid-trading-calculator': {
      title: 'Grid Trading Hesaplayıcı',
      description: 'Grid trading bot stratejinizi planlayın — grid başına kâr ve tahmini yıllık getiriyi hesaplayın.'
    },
    'inheritance-tax-calculator': {
      title: 'Kripto Miras Vergisi Hesaplayıcı',
      description: '8 ülkede ilişki türüne göre muafiyetlerle kripto varlıklar üzerindeki miras vergisini hesaplayın.'
    },
    'validator-calculator': {
      title: 'Validatör Ekonomisi Hesaplayıcı',
      description: 'PoS validatör kârlılığını hesaplayın — ödüller, işletme maliyetleri, ROI — Ethereum, Solana ve daha fazlası.'
    },
    'lightning-network-fee-calculator': {
      title: 'Lightning Network Ücret Hesaplayıcı',
      description: 'Lightning Network yönlendirme ücretlerini hesaplar: hop başına temel + ppm. Bitcoin on-chain ücretleriyle karşılaştırma.'
    },
    'looping-yield-calculator': {
      title: 'Looping / Yinelemeli Borç Verme Hesaplayıcı',
      description: 'DeFi looping hesaplayıcı: yinelemeli borrow → re-deposit ile getiri amplifikasyonu. Etkin kaldıraç, net APR ve likidasyon mesafesi.'
    },
    'polymarket-odds-calculator': {
      title: 'Polymarket Oran Hesaplayıcı — Olasılık ve Ödeme',
      description: 'Ücretsiz Polymarket oran hesaplayıcı. Pazar fiyatlarını ($0.65) örtülü olasılığa (%65) dönüştürün, bahis ödemesi.'
    },
  },
  'hi': {
    'converter': {
      title: 'क्रिप्टो कनवर्टर',
      description: 'मुफ्त क्रिप्टो कनवर्टर। Bitcoin, Ethereum और 500+ क्रिप्टो को USD, EUR और 10+ फिएट मुद्राओं में रियल-टाइम CoinGecko कीमतों के साथ कन्वर्ट करें।'
    },
    'profit-calculator': {
      title: 'क्रिप्टो प्रॉफिट कैलकुलेटर',
      description: 'मुफ्त क्रिप्टो प्रॉफिट कैलकुलेटर। 500+ क्रिप्टोकरेंसी के लिए ROI, कुल शुल्क और शुद्ध लाभ देखने के लिए खरीद और बिक्री मूल्य दर्ज करें।'
    },
    'mining-calculator': {
      title: 'बिटकॉइन माइनिंग कैलकुलेटर',
      description: 'मुफ्त बिटकॉइन माइनिंग कैलकुलेटर। दैनिक, मासिक और वार्षिक BTC माइनिंग आय का अनुमान लगाने के लिए हैशरेट, बिजली खपत और लागत दर्ज करें।'
    },
    'dca-calculator': {
      title: 'DCA कैलकुलेटर',
      description: 'मुफ्त DCA कैलकुलेटर। Bitcoin, Ethereum और 500+ क्रिप्टो के लिए ऐतिहासिक डेटा के साथ नियमित निवेश रणनीतियों का अनुकरण करें, DCA बनाम एकमुश्त निवेश की तुलना करें।'
    },
    'tax-calculator': {
      title: 'क्रिप्टो टैक्स कैलकुलेटर',
      description: 'मुफ्त क्रिप्टो टैक्स कैलकुलेटर। 17 देशों के लिए पूंजीगत लाभ कर का अनुमान लगाएं, भारत, अमेरिका, जर्मनी और अन्य देशों की दरों की तुलना करें।'
    },
    'what-if': {
      title: 'व्हाट इफ कैलकुलेटर',
      description: 'मुफ्त व्हाट इफ कैलकुलेटर। काल्पनिक क्रिप्टो प्रवेशों का अनुकरण करें, अवसर लागत का मूल्यांकन करें और वैकल्पिक निवेश परिणामों की तुलना करें।'
    },
    'position-size-calculator': {
      title: 'पोज़िशन साइज़ कैलकुलेटर',
      description: 'मुफ्त पोज़िशन साइज़ कैलकुलेटर। खाता बैलेंस, जोखिम सहनशीलता और स्टॉप-लॉस के आधार पर इष्टतम ट्रेड आकार निर्धारित करें। 125x तक लीवरेज।'
    },
    'liquidation-calculator': {
      title: 'लिक्विडेशन कैलकुलेटर',
      description: 'मुफ्त लिक्विडेशन प्राइस कैलकुलेटर। Binance, Bybit, OKX पर Isolated और Cross मार्जिन मोड में जानें कि आपकी पोज़ीशन कब लिक्विडेट होगी।'
    },
    'funding-rate-calculator': {
      title: 'फंडिंग रेट कैलकुलेटर',
      description: 'मुफ्त फंडिंग रेट कैलकुलेटर। लीवरेज्ड पोज़ीशन रखने की दैनिक, साप्ताहिक, मासिक और वार्षिक लागत की गणना करें।'
    },
    'tp-sl-calculator': {
      title: 'टेक प्रॉफिट / स्टॉप लॉस कैलकुलेटर',
      description: 'मुफ्त TP/SL कैलकुलेटर। R:R अनुपात, आंशिक TP और विज़ुअल प्राइस स्केल के साथ इष्टतम टेक-प्रॉफिट और स्टॉप-लॉस स्तर सेट करें।'
    },
    'margin-calculator': {
      title: 'मार्जिन कैलकुलेटर',
      description: 'मुफ्त मार्जिन कैलकुलेटर। Binance, Bybit और OKX के लिए आवश्यक मार्जिन, मार्जिन स्तर, फ्री मार्जिन और मार्जिन कॉल प्राइस की गणना करें।'
    },
    'pip-calculator': {
      title: 'पिप वैल्यू कैलकुलेटर',
      description: 'मुफ्त पिप वैल्यू कैलकुलेटर। BTC, ETH, SOL और 500+ कॉइन्स में किसी भी पोज़ीशन साइज़ के लिए प्राइस मूवमेंट का डॉलर मूल्य कैलकुलेट करें।'
    },
    'break-even-calculator': {
      title: 'ब्रेक-ईवन कैलकुलेटर',
      description: 'मुफ्त ब्रेक-ईवन कैलकुलेटर। जानें कि नुकसान से उबरने के लिए कितना लाभ चाहिए, या ट्रेडिंग फीस को कवर करने वाली एग्ज़िट प्राइस कैलकुलेट करें।'
    },
    'staking-calculator': {
      title: 'क्रिप्टो स्टेकिंग कैलकुलेटर',
      description: 'मुफ्त क्रिप्टो स्टेकिंग कैलकुलेटर। वैलिडेटर कमीशन और टोकन प्राइस अनुमानों के बाद दैनिक, साप्ताहिक और वार्षिक स्टेकिंग रिवॉर्ड कैलकुलेट करें।'
    },
    'impermanent-loss-calculator': {
      title: 'इम्परमानेंट लॉस कैलकुलेटर',
      description: 'मुफ्त इम्परमानेंट लॉस कैलकुलेटर। AMM लिक्विडिटी पूल के लिए IL कैलकुलेट करें, LP रिटर्न बनाम HODL की तुलना करें और फीस कमाई का आकलन करें।'
    },
    'apy-apr-calculator': {
      title: 'APY vs APR कैलकुलेटर',
      description: 'मुफ्त APY vs APR कैलकुलेटर। APR और APY के बीच कन्वर्ट करें, कंपाउंडिंग फ्रीक्वेंसी की तुलना करें और DeFi यील्ड व स्टेकिंग की वास्तविक कमाई कैलकुलेट करें।'
    },
    'yield-farming-calculator': {
      title: 'यील्ड फार्मिंग कैलकुलेटर',
      description: 'मुफ्त यील्ड फार्मिंग कैलकुलेटर। गैस लागत, इम्परमानेंट लॉस और हार्वेस्ट फ्रीक्वेंसी सहित नेट DeFi फार्मिंग प्रॉफिट और वास्तविक APY कैलकुलेट करें।'
    },
    'gas-calculator': {
      title: 'क्रिप्टो गैस कैलकुलेटर',
      description: 'मुफ्त क्रिप्टो गैस कैलकुलेटर। ट्रांजैक्शन कन्फर्म करने से पहले स्वैप, ट्रांसफर और DeFi एक्शन के लिए प्रमुख EVM नेटवर्क पर गैस लागत का अनुमान लगाएं।'
    },
    'uniswap-calculator': {
      title: 'यूनिस्वैप फीस कैलकुलेटर',
      description: 'मुफ्त यूनिस्वैप फीस कैलकुलेटर। LP फीस इनकम, इम्परमानेंट लॉस प्रभाव, ब्रेक-ईवन टाइम और पूल के नेट आउटकम का अनुमान लगाएं।'
    },
    'bridge-comparator': {
      title: 'ब्रिज कॉस्ट तुलनित्र',
      description: 'मुफ्त ब्रिज कॉस्ट तुलनित्र। L2 और मल्टीचेन ब्रिज में अनुमानित कुल शुल्क, गति और सुरक्षा स्कोर के अनुसार क्रिप्टो ब्रिज रूट की तुलना करें।'
    },
    'gpu-mining-calculator': {
      title: 'GPU माइनिंग कैलकुलेटर',
      description: 'मुफ्त GPU माइनिंग कैलकुलेटर। हैशरेट, बिजली खपत, बिजली दर और पूल फीस के साथ GPU माइनिंग लाभप्रदता का अनुमान लगाएं।'
    },
    'asic-mining-calculator': {
      title: 'ASIC माइनिंग कैलकुलेटर',
      description: 'मुफ्त ASIC माइनिंग कैलकुलेटर। प्रमुख हार्डवेयर मॉडलों के लिए ASIC माइनिंग लाभप्रदता, बिजली लागत और ब्रेक-ईवन अवधि कैलकुलेट करें।'
    },
    'difficulty-calculator': {
      title: 'माइनिंग कठिनाई अनुमानक',
      description: 'मुफ्त माइनिंग कठिनाई अनुमानक। अगला डिफिकल्टी एडजस्टमेंट आपकी अनुमानित माइनिंग आय और लाभप्रदता को कैसे प्रभावित कर सकता है, इसका अनुमान लगाएं।'
    },
    'hashrate-converter': {
      title: 'हैशरेट कनवर्टर',
      description: 'मुफ्त हैशरेट कनवर्टर। H/s से EH/s तक माइनिंग हैशरेट यूनिट कन्वर्ट करें और ASIC व GPU हार्डवेयर के लिए सामान्य रेंज की तुलना करें।'
    },
    'market-cap-calculator': {
      title: 'मार्केट कैप कैलकुलेटर',
      description: 'मुफ्त मार्केट कैप कैलकुलेटर। मार्केट कैप और सप्लाई से टोकन प्राइस, या टोकन प्राइस से मार्केट कैप कैलकुलेट करें, लाइव क्रिप्टो डेटा के साथ।'
    },
    'rebalancing-calculator': {
      title: 'पोर्टफोलियो रीबैलेंसिंग कैलकुलेटर',
      description: 'मुफ्त पोर्टफोलियो रीबैलेंसिंग कैलकुलेटर। लक्ष्य आवंटन के अनुसार अपने क्रिप्टो पोर्टफोलियो को रीबैलेंस करने के लिए खरीद/बिक्री एक्शन कैलकुलेट करें।'
    },
    'compound-calculator': {
      title: 'चक्रवृद्धि ब्याज कैलकुलेटर (क्रिप्टो)',
      description: 'मुफ्त चक्रवृद्धि ब्याज कैलकुलेटर। स्टेकिंग, यील्ड फार्मिंग और सेविंग्स के लिए नियमित योगदान के साथ चक्रवृद्धि वृद्धि का अनुमान लगाएं।'
    },
    'airdrop-calculator': {
      title: 'एयरड्रॉप वैल्यू कैलकुलेटर',
      description: 'मुफ्त एयरड्रॉप वैल्यू कैलकुलेटर। प्राप्त क्रिप्टो एयरड्रॉप का मूल्य कैलकुलेट करें, कर दायित्व का अनुमान लगाएं और फीस के बाद लाभ या हानि ट्रैक करें।'
    },
    'satoshi-converter': {
      title: 'सातोशी कनवर्टर',
      description: 'मुफ्त सातोशी कनवर्टर। Bitcoin, Satoshi और USD/EUR के बीच तुरंत कन्वर्ट करें। प्रति डॉलर sats, क्विक रेफरेंस टेबल और लाइव BTC प्राइस देखें।'
    },
    'gwei-converter': {
      title: 'ग्वेई कनवर्टर',
      description: 'मुफ्त ग्वेई कनवर्टर। लाइव ETH प्राइस और Ethereum ट्रांजैक्शन के लिए व्यावहारिक गैस लागत उदाहरणों के साथ Wei, Gwei और Ether यूनिट तुरंत कन्वर्ट करें।'
    },
    'exchange-fees': {
      title: 'एक्सचेंज फीस तुलनित्र',
      description: 'मुफ्त एक्सचेंज फीस तुलनित्र। Binance, Bybit, OKX, Coinbase, Kraken और अन्य में maker/taker फीस ब्रेकडाउन के साथ ट्रेडिंग शुल्क की तुलना करें।'
    },
    'crypto-loan-calculator': {
      title: 'क्रिप्टो लोन कैलकुलेटर',
      description: 'मुफ्त क्रिप्टो लोन कैलकुलेटर। DeFi और CeFi लोन के लिए लोन राशि, ब्याज लागत, मार्जिन कॉल थ्रेशोल्ड और लिक्विडेशन रिस्क का अनुमान लगाएं।'
    },
    'vesting-calculator': {
      title: 'टोकन वेस्टिंग कैलकुलेटर',
      description: 'मुफ्त टोकन वेस्टिंग कैलकुलेटर। क्लिफ पीरियड, TGE अनलॉक और मासिक या तिमाही वेस्टिंग के साथ अनलॉक शेड्यूल विज़ुअलाइज़ करें।'
    },
    'nft-profit-calculator': {
      title: 'NFT प्रॉफिट कैलकुलेटर',
      description: 'मुफ्त NFT प्रॉफिट कैलकुलेटर। OpenSea, Blur और अन्य पर मार्केटप्लेस फीस, क्रिएटर रॉयल्टी और गैस लागत के बाद वास्तविक NFT ट्रेडिंग प्रॉफिट कैलकुलेट करें।'
    },
    'halving-calculator': {
      title: 'बिटकॉइन हाल्विंग कैलकुलेटर',
      description: 'मुफ्त बिटकॉइन हाल्विंग कैलकुलेटर। लाइव काउंटडाउन टाइमर के साथ देखें कि अगला BTC हाल्विंग ऐतिहासिक डेटा और प्राइस विश्लेषण से माइनिंग आय को कैसे प्रभावित करेगा।'
    },
    'leverage-calculator': {
      title: 'लीवरेज कैलकुलेटर',
      description: 'क्रिप्टो के लिए मुफ्त लीवरेज कैलकुलेटर। देखें कि लीवरेज लाभ और हानि को कैसे बढ़ाता है, लिक्विडेशन दूरी और PnL तालिका के साथ।'
    },
    'portfolio-calculator': {
      title: 'पोर्टफोलियो आवंटन कैलकुलेटर',
      description: 'मुफ्त पोर्टफोलियो आवंटन कैलकुलेटर। एसेट वेट देखें, लक्ष्य आवंटन सेट करें और अपने क्रिप्टो पोर्टफोलियो के लिए रीबैलेंसिंग सुझाव पाएं।'
    },
    'sharpe-calculator': {
      title: 'शार्प रेशियो कैलकुलेटर',
      description: 'अपेक्षित रिटर्न, अस्थिरता और जोखिम-मुक्त दर का उपयोग करके जोखिम-समायोजित पोर्टफोलियो प्रदर्शन का मूल्यांकन करें।'
    },
    'slippage-calculator': {
      title: 'DEX स्लिपेज कैलकुलेटर',
      description: 'DEX ट्रेड्स के लिए स्वैप स्लिपेज, न्यूनतम प्राप्त राशि और कुल निष्पादन लागत का अनुमान लगाएं।'
    },
    'trade-expectancy-calculator': {
      title: 'ट्रेड एक्सपेक्टेंसी कैलकुलेटर',
      description: 'विन रेट, R-मल्टीपल्स और प्रति ट्रेड जोखिम का उपयोग करके प्रति ट्रेड रणनीति का लाभ और मासिक परिणाम प्रक्षेपित करें।'
    },
    'var-calculator': {
      title: 'वैल्यू एट रिस्क (VaR) कैलकुलेटर',
      description: 'पैरामेट्रिक VaR और अपेक्षित शॉर्टफॉल (CVaR) के साथ विभिन्न विश्वास स्तरों पर पोर्टफोलियो डाउनसाइड जोखिम का अनुमान लगाएं।'
    },
    'crypto-correlation-calculator': {
      title: 'क्रिप्टो कोरिलेशन कैलकुलेटर',
      description: 'मुफ्त क्रिप्टो कोरिलेशन कैलकुलेटर। किन्हीं दो क्रिप्टोकरेंसी के बीच मूल्य सहसंबंध मापें और कम समग्र जोखिम वाला विविध पोर्टफोलियो बनाएं।'
    },
    'flash-loan-calculator': {
      title: 'फ्लैश लोन कैलकुलेटर',
      description: 'मुफ्त फ्लैश लोन कैलकुलेटर। Aave, dYdX और Uniswap के लिए प्रोटोकॉल शुल्क, गैस लागत और आर्बिट्राज स्प्रेड सहित लाभप्रदता का अनुमान लगाएं।'
    },
    'nft-rarity-calculator': {
      title: 'NFT रेयरिटी कैलकुलेटर',
      description: 'मुफ्त NFT रेयरिटी कैलकुलेटर। सांख्यिकीय दुर्लभता, औसत विशेषता और सूचना-सामग्री विधियों से किसी भी NFT संग्रह की विशेषता दुर्लभता स्कोर करें।'
    },
    'arbitrage-calculator': {
      title: 'क्रिप्टो आर्बिट्राज कैलकुलेटर',
      description: 'एक्सचेंजों के बीच फीस और निकासी लागत के बाद आर्बिट्राज लाभ की गणना करें।'
    },
    'stock-to-flow-calculator': {
      title: 'बिटकॉइन स्टॉक-टू-फ्लो कैलकुलेटर',
      description: 'S2F मॉडल से बिटकॉइन की कमी का मूल्यांकन करें और वास्तविक कीमत की मॉडल भविष्यवाणी से तुलना करें।'
    },
    'options-calculator': {
      title: 'क्रिप्टो ऑप्शन कैलकुलेटर',
      description: 'क्रिप्टो कॉल और पुट के लिए ऑप्शन P&L, ब्रेक-ईवन प्राइस और पेऑफ टेबल की गणना करें।'
    },
    'tax-loss-harvesting-calculator': {
      title: 'टैक्स लॉस हार्वेस्टिंग कैलकुलेटर',
      description: 'कैपिटल गेन्स ऑफसेट करने के लिए हार्वेस्ट योग्य क्रिप्टो हानियों की पहचान करें।'
    },
    'perpetual-futures-calculator': {
      title: 'परपेचुअल फ्यूचर्स कैलकुलेटर',
      description: 'लीवरेज, फंडिंग रेट लागत और लिक्विडेशन प्राइस के साथ परप फ्यूचर्स P&L गणना करें।'
    },
    'grid-trading-calculator': {
      title: 'ग्रिड ट्रेडिंग कैलकुलेटर',
      description: 'ग्रिड ट्रेडिंग बॉट रणनीति की योजना बनाएं — प्रति ग्रिड लाभ और अनुमानित वार्षिक रिटर्न गणना करें।'
    },
    'inheritance-tax-calculator': {
      title: 'क्रिप्टो विरासत कर कैलकुलेटर',
      description: '8 देशों में संबंध प्रकार के अनुसार छूट के साथ क्रिप्टो संपत्ति पर विरासत कर का अनुमान लगाएं।'
    },
    'validator-calculator': {
      title: 'वैलिडेटर इकोनॉमिक्स कैलकुलेटर',
      description: 'PoS वैलिडेटर लाभप्रदता की गणना करें — रिवॉर्ड, ऑपरेटिंग कॉस्ट, ROI — Ethereum, Solana और अधिक।'
    },
    'lightning-network-fee-calculator': {
      title: 'Lightning Network फीस कैलकुलेटर',
      description: 'Lightning Network रूटिंग फीस की गणना: प्रति हॉप बेस + ppm। Bitcoin ऑन-चेन फीस से तुलना।'
    },
    'looping-yield-calculator': {
      title: 'लूपिंग / रिकर्सिव लेंडिंग कैलकुलेटर',
      description: 'DeFi लूपिंग कैलकुलेटर: रिकर्सिव borrow → re-deposit एम्प्लीफाइड यील्ड के लिए। प्रभावी लीवरेज, नेट APR और लिक्विडेशन दूरी।'
    },
    'polymarket-odds-calculator': {
      title: 'Polymarket Odds कैलकुलेटर — संभावना और पेआउट',
      description: 'मुफ़्त Polymarket odds कैलकुलेटर। मार्केट प्राइस ($0.65) को निहित संभावना (65%) में बदलें, बेट पेआउट, हेज पोज़िशन और प्रिडिक्शन मार्केट्स में आर्बिट्राज.'
    },
  },
  'ru': {
    'converter': {
      title: 'Конвертер криптовалют',
      description: 'Бесплатный конвертер криптовалют. Конвертируйте Bitcoin, Ethereum и 500+ криптовалют в USD, EUR и 10+ фиатных валют с ценами CoinGecko в реальном времени.'
    },
    'profit-calculator': {
      title: 'Калькулятор прибыли криптовалют',
      description: 'Бесплатный калькулятор прибыли. Введите цены покупки и продажи, чтобы увидеть ROI, общие комиссии и чистую прибыль для 500+ криптовалют.'
    },
    'mining-calculator': {
      title: 'Калькулятор майнинга биткоина',
      description: 'Бесплатный калькулятор майнинга биткоина. Введите хешрейт, энергопотребление и стоимость электричества для оценки дневного, месячного и годового дохода в BTC.'
    },
    'dca-calculator': {
      title: 'Калькулятор DCA',
      description: 'Бесплатный DCA-калькулятор для Bitcoin, Ethereum и 500+ криптовалют. Симулируйте стратегии усреднения с историческими данными и сравните DCA.'
    },
    'tax-calculator': {
      title: 'Калькулятор налогов на криптовалюту',
      description: 'Бесплатный калькулятор криптоналогов для 17 стран. Оцените налог на прирост капитала, сравните краткосрочные и долгосрочные ставки для США, России и других.'
    },
    'what-if': {
      title: 'Калькулятор Если бы',
      description: 'Бесплатный калькулятор «Что если». Симулируйте гипотетические входы в крипто, оцените альтернативную стоимость и сравните результаты альтернативных инвестиций.'
    },
    'position-size-calculator': {
      title: 'Калькулятор размера позиции',
      description: 'Бесплатный калькулятор размера позиции. Определите оптимальный размер сделки на основе баланса, риска и стоп-лосса. Плечо до 125x.'
    },
    'liquidation-calculator': {
      title: 'Калькулятор ликвидации',
      description: 'Бесплатный калькулятор цены ликвидации для криптофьючерсов. Поддержка Binance, Bybit, OKX с режимами Isolated и Cross маржи.'
    },
    'funding-rate-calculator': {
      title: 'Калькулятор ставки фондирования',
      description: 'Бесплатный калькулятор ставки фондирования для бессрочных фьючерсов. Рассчитайте дневную, недельную, месячную и годовую стоимость удержания позиции с плечом.'
    },
    'tp-sl-calculator': {
      title: 'Калькулятор Тейк-Профит / Стоп-Лосс',
      description: 'Бесплатный TP/SL-калькулятор. Установите оптимальные уровни тейк-профит и стоп-лосс с соотношением R:R, частичными TP и визуальной шкалой цен.'
    },
    'margin-calculator': {
      title: 'Калькулятор маржи',
      description: 'Бесплатный калькулятор маржи для криптофьючерсов. Рассчитайте требуемую маржу, уровень маржи, свободную маржу и цену маржин-колла на Binance, Bybit и OKX.'
    },
    'pip-calculator': {
      title: 'Калькулятор стоимости пункта (Пип/Тик)',
      description: 'Бесплатный калькулятор стоимости пипа. Рассчитайте долларовую стоимость движения цены для любого размера позиции по BTC, ETH, SOL и 500+ монетам.'
    },
    'break-even-calculator': {
      title: 'Калькулятор безубыточности',
      description: 'Бесплатный калькулятор безубыточности. Узнайте, какой рост нужен для восстановления после убытка, или рассчитайте цену выхода, покрывающую торговые комиссии.'
    },
    'staking-calculator': {
      title: 'Калькулятор стейкинга',
      description: 'Бесплатный калькулятор стейкинга. Рассчитайте дневные, недельные и годовые награды стейкинга с учётом комиссии валидатора и прогнозов цены токена.'
    },
    'impermanent-loss-calculator': {
      title: 'Калькулятор непостоянных потерь',
      description: 'Бесплатный калькулятор непостоянных потерь для DeFi. Рассчитайте IL для AMM-пулов, сравните доход LP vs HODL и оцените, покрывают ли комиссии убыток.'
    },
    'apy-apr-calculator': {
      title: 'Калькулятор APY и APR',
      description: 'Бесплатный калькулятор APY vs APR. Конвертируйте между APR и APY, сравните частоту начисления и рассчитайте реальный доход от DeFi-yield и стейкинга.'
    },
    'yield-farming-calculator': {
      title: 'Калькулятор фарминга доходности',
      description: 'Бесплатный калькулятор фарминга. Рассчитайте чистую прибыль DeFi-фарминга с учётом газа, непостоянных потерь и частоты сбора для определения реального APY.'
    },
    'gas-calculator': {
      title: 'Калькулятор газа криптовалют',
      description: 'Бесплатный калькулятор газа. Оцените стоимость газа на основных EVM-сетях для свопов, переводов и DeFi-операций перед подтверждением транзакций.'
    },
    'uniswap-calculator': {
      title: 'Калькулятор комиссий Uniswap',
      description: 'Бесплатный калькулятор комиссий Uniswap. Оцените доход LP от комиссий, влияние непостоянных потерь, время окупаемости и чистый результат пула.'
    },
    'bridge-comparator': {
      title: 'Сравнение стоимости мостов (Bridge)',
      description: 'Бесплатное сравнение стоимости мостов. Сравните маршруты криптомостов по общей комиссии, скорости и оценке безопасности среди L2 и мультичейн-мостов.'
    },
    'gpu-mining-calculator': {
      title: 'Калькулятор майнинга на видеокартах (GPU)',
      description: 'Бесплатный калькулятор GPU-майнинга. Оцените рентабельность майнинга на видеокартах с учётом хешрейта, энергопотребления, тарифов и комиссий пула.'
    },
    'asic-mining-calculator': {
      title: 'Калькулятор ASIC-майнинга',
      description: 'Бесплатный калькулятор ASIC-майнинга. Рассчитайте рентабельность ASIC-майнинга, стоимость электричества и срок окупаемости для ведущих моделей оборудования.'
    },
    'difficulty-calculator': {
      title: 'Калькулятор сложности майнинга',
      description: 'Бесплатный калькулятор сложности. Оцените, как следующая корректировка сложности может повлиять на прогнозируемый доход и рентабельность вашего майнинга.'
    },
    'hashrate-converter': {
      title: 'Конвертер хешрейта',
      description: 'Бесплатный конвертер хешрейта. Конвертируйте единицы хешрейта от H/s до EH/s и сравните типичные диапазоны для ASIC и GPU оборудования.'
    },
    'market-cap-calculator': {
      title: 'Калькулятор рыночной капитализации',
      description: 'Бесплатный калькулятор рыночной капитализации. Рассчитайте цену токена по капитализации и объёму, или капитализацию по цене, с актуальными крипто-данными.'
    },
    'rebalancing-calculator': {
      title: 'Калькулятор ребалансировки портфеля',
      description: 'Бесплатный калькулятор ребалансировки портфеля. Рассчитайте действия покупки/продажи для ребалансировки вашего криптопортфеля к целевым распределениям.'
    },
    'compound-calculator': {
      title: 'Калькулятор сложного процента (Крипто)',
      description: 'Бесплатный калькулятор сложного процента. Спрогнозируйте рост капитала для стейкинга, фарминга и сбережений с регулярными взносами.'
    },
    'airdrop-calculator': {
      title: 'Калькулятор стоимости аирдропа',
      description: 'Бесплатный калькулятор стоимости аирдропа. Рассчитайте стоимость полученных криптоаирдропов, оцените налоговые обязательства и отслеживайте прибыль или убыток.'
    },
    'satoshi-converter': {
      title: 'Конвертер сатоши',
      description: 'Бесплатный конвертер сатоши. Мгновенно конвертируйте между Bitcoin, сатоши и USD/EUR. Сатоши за доллар, таблицы и курс BTC в реальном времени.'
    },
    'gwei-converter': {
      title: 'Конвертер Gwei',
      description: 'Бесплатный конвертер Gwei. Мгновенно конвертируйте единицы Wei, Gwei и Ether с актуальной ценой ETH и примерами стоимости газа для транзакций Ethereum.'
    },
    'exchange-fees': {
      title: 'Калькулятор торговых комиссий биржи',
      description: 'Бесплатный калькулятор торговых комиссий. Рассчитайте итоговую комиссию для любого объёма ордера с тарифами мейкер/тейкер на Binance, Bybit и OKX.'
    },
    'crypto-loan-calculator': {
      title: 'Калькулятор крипто-ссуд',
      description: 'Бесплатный калькулятор криптозаймов. Оцените сумму кредита, процентные расходы, порог маржин-колла и риск ликвидации для DeFi и CeFi кредитов.'
    },
    'vesting-calculator': {
      title: 'Калькулятор вестинга токенов',
      description: 'Бесплатный калькулятор вестинга. Визуализируйте графики разблокировки с периодами клиффа, TGE и ежемесячным или квартальным вестингом.'
    },
    'nft-profit-calculator': {
      title: 'Калькулятор прибыли NFT',
      description: 'Бесплатный калькулятор прибыли NFT. Рассчитайте реальную прибыль от торговли NFT после комиссий маркетплейса, роялти создателя и стоимости газа.'
    },
    'halving-calculator': {
      title: 'Калькулятор халвинга биткоина',
      description: 'Бесплатный калькулятор халвинга с живым обратным отсчётом. Узнайте, как следующий халвинг BTC повлияет на доход от майнинга, с историей и анализом цен.'
    },
    'leverage-calculator': {
      title: 'Калькулятор кредитного плеча',
      description: 'Бесплатный калькулятор плеча для крипто. Узнайте, как плечо усиливает прибыль и убытки, с расстоянием до ликвидации и таблицей PnL.'
    },
    'portfolio-calculator': {
      title: 'Калькулятор распределения портфеля',
      description: 'Бесплатный калькулятор распределения портфеля. Визуализируйте веса активов, задайте целевые доли и получите рекомендации по ребалансировке.'
    },
    'sharpe-calculator': {
      title: 'Калькулятор коэффициента Шарпа',
      description: 'Бесплатный калькулятор коэффициента Шарпа. Оцените доходность портфеля с поправкой на риск, используя ожидаемый доход, волатильность и безрисковую ставку.'
    },
    'slippage-calculator': {
      title: 'Калькулятор проскальзывания DEX',
      description: 'Калькулятор проскальзывания DEX: оцените слиппидж свопа, минимальную получаемую сумму и полную стоимость исполнения на Uniswap.'
    },
    'trade-expectancy-calculator': {
      title: 'Калькулятор ожидания сделки',
      description: 'Бесплатный калькулятор математического ожидания сделки. Оцените преимущество стратегии и спрогнозируйте месячные результаты по винрейту и R-мультипликаторам.'
    },
    'var-calculator': {
      title: 'Калькулятор стоимости под риском (VaR)',
      description: 'Бесплатный VaR-калькулятор. Оцените нисходящий риск портфеля с параметрическим VaR и ожидаемым дефицитом (CVaR) на разных уровнях доверия.'
    },
    'crypto-correlation-calculator': {
      title: 'Калькулятор корреляции криптовалют',
      description: 'Бесплатный калькулятор корреляции криптовалют. Измерьте ценовую корреляцию между любыми двумя криптовалютами и создайте диверсифицированный портфель.'
    },
    'flash-loan-calculator': {
      title: 'Калькулятор флеш-займа',
      description: 'Бесплатный калькулятор флеш-займа. Оцените прибыльность с учётом комиссий протокола, газа и арбитражного спреда для Aave, dYdX и Uniswap.'
    },
    'nft-rarity-calculator': {
      title: 'Калькулятор редкости NFT',
      description: 'Бесплатный калькулятор редкости NFT. Оцените редкость атрибутов методами статистической редкости, среднего признака и информационного содержания.'
    },
    'arbitrage-calculator': {
      title: 'Калькулятор арбитража криптовалют',
      description: 'Рассчитайте прибыль от арбитража между биржами с учётом комиссий и стоимости вывода.'
    },
    'stock-to-flow-calculator': {
      title: 'Калькулятор Stock-to-Flow Bitcoin',
      description: 'Оцените дефицитность биткоина по модели S2F и сравните реальную цену с прогнозом модели.'
    },
    'options-calculator': {
      title: 'Калькулятор крипто-опционов',
      description: 'Рассчитайте P&L опционов, цену безубыточности и таблицу выплат для крипто-колов и путов.'
    },
    'tax-loss-harvesting-calculator': {
      title: 'Калькулятор сбора налоговых убытков',
      description: 'Определите убытки от криптовалют для компенсации прироста капитала и оценки налоговой экономии.'
    },
    'perpetual-futures-calculator': {
      title: 'Калькулятор бессрочных фьючерсов',
      description: 'Рассчитайте P&L бессрочных фьючерсов с плечом, стоимостью фандинга и ценой ликвидации.'
    },
    'grid-trading-calculator': {
      title: 'Калькулятор грид-трейдинга',
      description: 'Спланируйте стратегию грид-бота — рассчитайте прибыль на сетку и ожидаемую годовую доходность.'
    },
    'inheritance-tax-calculator': {
      title: 'Калькулятор налога на наследство криптовалют',
      description: 'Оцените налог на наследство криптоактивов в 8 странах с учётом льгот по степени родства.'
    },
    'validator-calculator': {
      title: 'Калькулятор экономики валидатора',
      description: 'Рассчитайте прибыльность PoS-валидатора — вознаграждения, операционные расходы, ROI для Ethereum, Solana и др.'
    },
    'lightning-network-fee-calculator': {
      title: 'Калькулятор комиссий Lightning Network',
      description: 'Расчёт комиссий маршрутизации Lightning: base + ppm на хоп. Сравнение с on-chain Bitcoin комиссиями.'
    },
    'looping-yield-calculator': {
      title: 'Калькулятор Looping / рекурсивного кредитования',
      description: 'DeFi looping: рекурсивное borrow → re-deposit для усиления доходности. Эффективное плечо, чистый APR и расстояние до ликвидации.'
    },
    'polymarket-odds-calculator': {
      title: 'Калькулятор коэффициентов Polymarket — вероятность и выплата',
      description: 'Бесплатный калькулятор коэффициентов Polymarket. Конвертируйте цену рынка ($0,65) в вероятность (65%), рассчитайте выплату ставки.'
    },
  },
};
