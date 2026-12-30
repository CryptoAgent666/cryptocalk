# CRYPTOCALK (cryptocalk.com) — project context

Crypto calculator site. **Astro 5 + React 19**, **EN + RU only since 2026-12-11** (`src/pages/[lang]` = ru, `src/i18n/ui-strings/ru.ts`;
ES/PT/TR/HI retired and 301 to English — see «Консолидация, фаза 2»).
55 calculator pages since 2026-12-11 (was 128; 30 more tools live as tabs — see «Консолидация» below); since phase 3
(same day) template pages carry only how / inputs / interpret / mistakes / benchmarks + ≤5 FAQ. Hosting: static (Astro build). 9th fleet site on the constants pipeline.

## Changelog / updates page (ALWAYS keep current)
- **After every user-facing data fix or new feature on the site, add a short changelog entry** (if
  appropriate — i.e. users would notice/care; skip purely internal/infra changes). Two surfaces, keep in sync:
  - **EN:** `src/pages/updates.astro` — plain-HTML `<article class="update-entry">`, newest at the top.
  - **RU:** `src/pages/[lang]/updates.astro` — add an `UpdateEntry` object
    (`{date, dateLabel, title, body, items?, footer?}`) at the top of the `ru` `updates: [` array (translate).
    (Until 2026-12-11 there were also es/pt/tr/hi arrays; those editions are retired.)
  - Bump `dateModified` in `updates.astro`'s `webPageSchema`. Write for end users (plain language), not devs.
  - Do NOT falsify historical totals/dates; add a new dated entry rather than rewriting old ones.

## Architecture — where constants live
- **Calculator logic + constants are in `src/components/*.tsx`** (React islands), NOT the `src/pages/*.astro`
  pages (those are SEO/markup shells that mount the components). **Apply value fixes to the `.tsx`.**
- Live market data (BTC price, difficulty, mining yields) comes from APIs (`src/utils/cryptoPriceService.ts`,
  whattomine/CoinGecko) — not static constants.

## Regulatory constants (tax rates, protocol facts)
**READ `CONSTANTS-PILOT-2026-06.md` before touching any constant.**

- **Inventory / ledger:** `src/data/regulatory-constants.canonical.json` — **101 constants** (79 regulatory,
  22 formula/market). ⚠️ Audit ledger — **NOT imported by the site**; fix the `.tsx`, then reconcile.
- **The regulatory surface is narrow.** Most calculators are pure-math/trading (Kelly, VaR, drawdown, Sharpe,
  margin, ROI) or live-market — **no regulatory constants**. The regulatory core is just two kinds:
  1. **Per-country crypto TAX rules** (17 jurisdictions): `TaxCalculator.tsx` (`COUNTRIES` config),
     `TaxLossHarvestingCalculator`, `InheritanceTaxCalculator` (8 countries), `CryptoInheritanceCalculator`,
     and a hidden `TAX_COUNTRIES` table in `AirdropCalculator.tsx`.
  2. **BTC/ETH/altcoin PROTOCOL facts**: `MiningCalculator`, `HalvingCalculator`, `Asic/GpuMiningCalculator`,
     `MiningRoiCalculator`, `ValidatorCalculator`, `StockToFlowCalculator`, `DustAttackCalculator`,
     `StakingRewardsCalculator` (block reward, halving schedule, 21M supply, 32-ETH validator, dust 546).

## 🔑 Рыночный проход теперь = правка ОДНОГО файла: `src/data/market-snapshot.ts` (с 11.12.2026)
- ✅ **ЗАДЕПЛОЕНО 11.12 18:04 NZDT + OTA 1.7.24 (12.12), запушено** (`22a256591`, `1f9fcf191`). Сеть 11.12 подменяла TLS
  (Fortinet `FG120GTK25046210`): FTPS на `cloud-7.hoster.kz` висел после `AUTH TLS`. Деплой прошёл через SOCKS-туннель на DATA_HUB
  с ПРОВЕРКОЙ сертификата: `ssh -N -D 127.0.0.1:18085 ovh-datahub` + обёртка `lftp` первой в PATH
  (`exec proxychains4 -q -f <conf: strict_chain, socks5 127.0.0.1 18085, без proxy_dns> /opt/homebrew/bin/lftp "$@"`) →
  `PATH=<обёртка>:$PATH bash scripts/deploy.sh --no-build`. SIP не мешает: `/bin/bash` срезает DYLD_*, но их ставит сам
  proxychains4 при exec Homebrew-lftp (ad-hoc подпись без hardened runtime). ⚠️ В такой сети шаги прогрева и проверки чанков
  в `deploy.sh` пишут «Warmed 124» / «All chunks 200», хотя curl падал на сертификате (`|| true`) — это НЕ проверка. С DATA_HUB
  сайт и `updates.php` не проверить (Imunify «One moment, please...»). Туннель дважды рвался по keepalive — проверять, что жив.
- Проверено вживую 12.12 из нормальной сети: 1 331 редирект = 301, sitemap 124/124 = 200, 162/162 чанка = 200, 119/124 страниц
  побайтно = `dist` (+ вставка Cloudflare Web Analytics `static.cloudflareinsights.com` — делает CDN, CSP у HTML нет, не ломает);
  остальные 5 — email-обфускация Cloudflare на privacy/terms и `/contact/` из ассетов Worker (те же тексты, старые хэши чанков,
  все 6 ассетов = 200). **OTA 1.7.24** (sha256 `316c6a6e…2d5aafaa`, 4,0 МБ, 145 html, ключ в 25 чанках; `updates.php`:
  1.0/1.7.23 → 1.7.24, 1.7.24 → `{}`; what-if в бандле = живой). **Следующая OTA — 1.7.25+.**
- **`MARKET_SNAPSHOT`**: `asOf` (месяц), `btc`, `eth`, `sol`, `bnb`, `doge`, `btcDifficultyT`. Значения сверять по двум источникам
  (CoinGecko + CoinPaprika; mempool.space + blockchain.info), округление как сейчас (BTC — до $1 000, ETH — до $100).
- **Проза** (`calculator-seo-*.ts`, `calculator-faq.ts`, массивы `FAQ = withMarket([...])` в рукописных `.astro`, `faq={[...]}`)
  пишет рыночные цифры токенами `{{expr|fmt}}` — `src/utils/market-template.ts`; в разметке `.astro` — `{market('expr','fmt')}`
  и `{marketText('asof')}`. Форматы: `num`/`rnum`/`rnumnb`/`usd`/`rusd`/`susd`/`rsusd` (`:d` — знаки), месяц —
  `{{asof}}`, `{{asof_short}}`, `{{asof_ru}}`, `{{asof_ru_gen}}`, `{{asof_ru_prep}}`. Суффикс `!` (`num!`, `usd!:2`) = значение обязано
  быть > 0: если новый снимок делает пример бессмысленным (окупаемость «−5 000 дней», «теряют −$1»), **сборка падает** — переписать
  фразу. Неизвестная переменная/формат тоже валят сборку. **Литерал `$` перед `{{` запрещён** — в бэктик-строке это `${…}`; брать usd/rusd.
- **Калькуляторы**: `btcx(f)`/`ethx(f)`/`solx(f, dp)` = доля f от цены снимка строкой (пресеты сохраняют форму: стоп −4%, страйк +5%).
  Подключены 19 компонентов + `DifficultyEstimator` (по умолчанию = сложность снимка). Сетевые снимки майнинга (`NETWORK_SNAPSHOT_DATE`
  в ASIC/GPU) — ОТДЕЛЬНЫЕ фолбэки живого фида, их не трогать этим механизмом.
- **Как делать проход**: (1) поменять значения и `asOf`; (2) `npm test && npm run build` — `!`-гарды покажут фразы, переставшие
  быть верными; (3) прочитать страницы майнинга/ASIC/валидатора (там знак и «едва окупается» зависят от соотношения цена/сложность);
  (4) ОСТАЮЩИЕСЯ литералы — намеренно: суммы позиций ($50 000 позиция/ордер/займ), гипотетические и исторические сделки, датированные
  замеры газа и комиссий («0,15 gwei, декабрь 2026» — это дата замера, не цены), XRP/DOGE в таблице pip, примеры трейлинг-стопа на
  tp-sl, «$50 000 на электричество» в FAQ майнинга (зависит только от сложности). Проверка охвата: временно сдвинуть снимок
  (BTC 60k, ETH 1,8k, SOL 70, 150T), собрать и посмотреть, какие «$50,000/$1,500/145T/December 2026» остались вне /updates/.
- Конвертация 11.12: 135 правок 4 агентов (JSON `{file,old,new}` → проверщик: рендер `new` текущим снимком == `old` побайтно, при
  +20% текст ДОЛЖЕН измениться, без пересечений) + 31 + 8 ручных исправлений устаревших цифр. HTML всех 145 страниц до исправлений
  был побайтно равен прежнему. Тест `src/test/market-template.test.ts`.

### Защита от рекламных ссылок в тексте — 30.12.2026 (только сайт: в приложениях AdSense нет, OTA не нужна)
- AdSense Ad intents превращает слова в ссылки, подменяя текстовый узел. React после этого падал с NotFoundError (пустой остров)
  или обновлял отцепленный узел (на экране старая сумма). `src/utils/domGuard.ts` ставится в `Layout.astro` первым модулем и
  возвращает React его узел; ссылки в неизменном тексте остаются. Файл одинаков на всех сайтах-калькуляторах, отличаются комментарии.
- Обход сборки со вставкой ссылок после каждого действия: было 7 падений и 5 страниц со старым текстом из 63, стало 0 и 0.
  Живых падений не видели. 999999999 в каждом из 248 полей: ничего не виснет.

### Полировка 29.12.2026 (шестой проход) — у каждой подставленной цифры источник и дата — ЗАДЕПЛОЕНО 30.12 + OTA 1.7.33
- 🔴 **`/what-if/`: 4 из 6 готовых примеров падали с «CoinGecko history 401»**, а BTC за февраль 2014 был по ценам Mt. Gox (до 5 раз ниже). Теперь
  история 41 монеты лежит на сайте: список `src/data/price-history-coins.json`, файлы `public/data/price-history/*` (по 27.12.2026), читает
  `src/utils/cryptoPriceService.ts` (сначала свой файл, внешние сервисы только досыпают свежие дни). Обновлять: `node scripts/bake-price-history.mjs`
  (Binance → Bitstamp для BTC 2011–2017 → CryptoCompare только для монет из `--cc`; XMR, KAS, STETH называть в `--cc` хотя бы раз в год).
- 🔴 **Мосты: вместо оценок за март и выдуманного «security score» — измеренные цены.** `node scripts/measure-bridge-quotes.mjs` (LI.FI, USDC,
  $1 000 и $10 000, 42 направления; лимит запросов — 2 часа, потом `--missing`) → `src/data/bridge-quotes.json`; как устроены и что теряли — `src/data/bridges.ts`
  (список взломов DefiLlama). После нового замера перечитать цифры в быстром ответе `bridge-comparator` (EN + RU).
- **Обновлять с рыночным проходом:** `src/data/airdrops.ts` (`AIRDROPS_AS_OF`), ставки и пороги в `LoanCalculator` (Ledn 10,99%, Aave 4,5% и 84%, Binance 3,9% и
  91%), средние ставки Aave USDC по годам в `LendingCalculator`, фандинг Binance BTCUSDT (2021 30,6% / 2024 11,9 / 2025 5,1 / 2026 3,4% годовых), медиана пулов
  DefiLlama 4,7%, e-mode stETH→ETH 93/95. NFT: Blur закрыл сайт, Magic Eden ушёл с Ethereum → остались OpenSea 1% и Rarible 2%.
- 🔑 **«Упал на X% за год после N% дней»** считается по дневным МИНИМУМАМ и только по дням, у которых впереди полный год; по ценам закрытия выходит меньше.
- 🔴 **Таблицы на телефоне:** `display: block` у `table` + отдельный `display: table` у thead и tbody сдвигали заголовки со столбцов до 190 px (42 таблицы,
  с февраля). Прокручивать обязан контейнер вокруг таблицы, сама таблица остаётся таблицей. Обход «ничего не вылезает за край» этого не видит:
  сравнивать левый край ячеек шапки и первой строки.
- 🔴 **RU, единицы и сроки:** `{n}d`, `{n}y`, `hop`, `tokens` в JSX проверка `check-ru-ui-strings.cjs` не ловит. Сроки писать через `fmtSpan(n, 'd', lang)`, даты в столбце — `fmtDayShort`,
  `fmtDay` на русском теперь без «г.» (в конце фразы выходило «г..»). Проверка научилась видеть `rating = '…'` → `{ rating }`: так нашлись непереведённые «Positive edge».
- ✅ **ЗАДЕПЛОЕНО 30.12 14:10 NZDT + OTA 1.7.33, запушено** (`c5a251b21`; `deploy.sh --no-build` ~7 мин, IndexNow 129). Вживую: 1 330 редиректов = 301,
  sitemap 143/143 = 200, файлы 172/172 = `dist`, 137 страниц = `dist`; privacy/terms (4) — только защита почты Cloudflare, contact (2) обновились после push.
  CI зелёный. OTA: sha256 `0cd9aa48…efe5591`, 145 html, истории цен 41, ключ в 25 чанках; `updates.php`: 1.0/1.7.32 → 1.7.33, 1.7.33 → `{}`.
  **Следующая OTA — 1.7.34+.**
- ⏸ Мелочи на следующий проход: RU `konverter-gwei` показывает `$1.53e-6` и `1,000,000,000` в английском формате; `max` у выбора даты в DCA и «Что если» —
  день сборки (React не меняет атрибут при гидрации), то есть более поздний день выбрать нельзя.

### Полировка 28.12.2026 (пятый проход) — таблицы под быстрым ответом, цифры вместо «исследования показывают», Safari — ЗАДЕПЛОЕНО + OTA 1.7.32
- **`src/data/reference-tables.ts`** — таблицы типичных случаев, 16 калькуляторов EN + RU и ещё 7 только RU; `LocalizedCalculatorPage.astro` ставит их сразу
  после быстрого ответа (на телефоне гайд свёрнут, ниже таблицу не видно). Ячейки **считаются** функциями `src/utils/*`, руками цифры не вписывать; тест
  `reference-tables.test.ts`. Строки сверены с калькуляторами в браузере. На рукописных EN-страницах таблиц из модуля нет.
- 🔴 **Правило: никаких «исследования показывают», «большинство трейдеров», «исторически X%» без ссылки или своего замера с периодом.** Больше 50 таких
  абзацев (EN + RU) заменены, часть была просто неверна: лупинг 4× «выдержит −22%» (на деле −11% при пороге Aave 84%), «3–5 лет DCA всегда в плюсе» (три года с декабря
  2023 — −18%), «недельные покупки дешевле» (в среднем на 1% дороже), депег stETH был в июне, а не в мае 2022. Поиск после правок текста:
  `grep -rhoiE "studies show|research shows|исследования показыва|данные показывают" dist`.
- **Замеры по дневным ценам до 27–28.12.2026, обновлять с рыночным проходом** (CryptoCompare `histoday allData`, ключ в `.env`): разовая покупка BTC обыграла
  12 месяцев DCA в 65% случаев (с 2013); падение BTC на 35% / 40% / 70% в течение года — после 36 / 34 / 3% дней (с 2015), ETH — 56 / 51 / 14% (с 2016);
  ребалансировка BTC/ETH 50/50 2018–2026: без неё 12,5% годовых, раз в год 15,6, квартал 15,5, месяц 16,8, просадка везде 87–88%; корреляция BTC–ETH 0,90 за год;
  через год после халвингов +8 800 / +285 / +560 / +31%. Порог Aave для ETH 84% прочитан в контракте 28.12.
- 🔴 **iPhone увеличивал страницу при касании поля с шрифтом меньше 16 px** (25 страниц и вкладок): в `global.css` для `body.calc-mobile-ux` стоит
  `font-size: 16px !important`, не снимать.
- 🔴 **Safari сокращает русские месяцы не так, как Node** («дек.» / «декабря») → ошибка гидрации на халвинге. Даты в островах — `fmtDay()` из
  `src/i18n/format.ts`, не `toLocaleDateString` с `month: 'short'`. Проверять в движках Safari и Firefox, а не только в Chromium.
- `/what-if/`: цены встроены в страницу (Binance, для ранних лет CryptoCompare), а не «из CoinGecko», как обещал текст.
- ✅ **ЗАДЕПЛОЕНО 28.12 15:41 NZDT + OTA 1.7.32, запушено** (`915a5bbc9`; `deploy.sh --no-build` ~8 мин, IndexNow 125). Вживую: 1 330 редиректов = 301,
  sitemap 143/143 = 200, файлы 171/171 = `dist`, 137 страниц = `dist`; privacy/terms (4) — только защита почты Cloudflare, contact (2) — номера островов
  (Worker). CI зелёный. OTA: sha256 `70367fc0…ba602b73`, 145 html, таблиц 39, ключ в 25 чанках; `updates.php`: 1.0/1.7.31 → 1.7.32, 1.7.32 → `{}`.
  Следующая была 1.7.33.

### Полировка 28.12.2026 (четвёртый проход) — скорость, согласие, доступность, телефон — ЗАДЕПЛОЕНО + OTA 1.7.31
- **Шрифты свои** (`src/assets/fonts/`, `src/styles/fonts.css`, лицензии OFL рядом), Google Fonts убран отовсюду, включая CSP и политику.
  У DM Sans и Plus Jakarta Sans нет кириллицы, русский текст раньше шёл системным шрифтом → теперь **Onest**. Запасные начертания
  («… Fallback») — Arial с подогнанной шириной, поэтому подмена не сдвигает текст. **`preload` шрифтов НЕ возвращать:** на медленной связи
  первая отрисовка 0,8–1,0 с против 0,5 без него.
- **`scripts/page-dictionaries.mjs`** (шаг `npm run build`): русская страница калькулятора получает только свои строки (в среднем 6 КБ, раньше
  весь словарь, 60+ КБ сжатых, блокировал отрисовку). Ищет ключи в JS-чанках страницы и ЕЁ вкладок. `/i18n/ru.js` остаётся в `dist` для старых
  страниц из кэша. Перевод на живой странице теперь искать во встроенном словаре HTML, а не в `/i18n/ru.js`.
- 🔴 **Google Analytics загружается только после «Принять все»** — `window.ccLoadTrackers()` в `Layout.astro` (GA и AdSense вместе). Раньше
  gtag.js (180 КБ) качали все, хотя главная обещала обратное. В GA снова станет меньше посетителей: это не падение трафика.
- 🔴 **20 страниц с блоком «Откуда взяты эти цифры» на телефоне открывались уменьшенными** и рывком вставали на место (CLS 0,11): таблица 560 px
  растягивала сетку `.prose` до запуска скрипта. В grid с таблицей всегда `minmax(0, 1fr)`. **Обход вёрстки после загрузки этого не видит** —
  проверять ширину с выключенным JS и `isMobile: true`.
- 🔴 **Поле суммы в портфеле на телефоне было 12 px** (ребалансировка и NFT — 12–20 px под текст): обход искал только выход за край. Проверять
  ещё и «хватает ли полю места под своё значение» на 320 px.
- **Доступность (axe, 203 состояния вместе со вкладками): 0 замечаний** (было: 414 ссылок, отличимых только цветом, четыре группы с неверной ролью, таблицы без доступа с клавиатуры). У каждой кнопки выбора — `aria-pressed={условие}` рядом с классом
  `active`; `ReadingAids.astro` зачитывает новый результат (новый класс главного результата добавлять в его список) и даёт прокручивать таблицы с клавиатуры; ссылки в тексте подчёркнуты.
  Подписи `aria-label` / `title` на русских страницах `check-ru-ui-strings.cjs` не проверяет: искать английские в собранном `dist/ru`.
- **Кэш:** в `.htaccess` шаблон хеша не допускал `_` и `-`, 31 из 166 файлов не кэшировался. HowTo JSON-LD без видимых шагов удалён.
- Замер (Lighthouse, реальное замедление): главный текст RU-налогов 2,05 → 1,65 с, EN-прибыли 1,6 → 1,5 с; вес 437 → 184 КБ и 358 → 154 КБ.
  Расчётный режим Lighthouse на локальном сервере скачет на ±0,5 с, сравнивать только `--throttling-method=devtools`.
- ✅ **ЗАДЕПЛОЕНО 28.12 14:26 NZDT + OTA 1.7.31, запушено** (`0b18b1bb1`; `deploy.sh --no-build` ~6 мин, IndexNow 115). Вживую: 1 330 редиректов =
  301, sitemap 143/143 = 200, файлы 171/171 = `dist`, 137 страниц = `dist`; privacy/terms (4) — только защита почты Cloudflare, contact (2) обновляет
  push. До согласия и после отказа к Google 0 запросов. OTA: sha256 `d338960d…4027e8b`, 145 html, ключ в 25 чанках; `updates.php`: 1.0/1.7.30 →
  1.7.31, 1.7.31 → `{}`. Следующая была 1.7.32.

### Полировка 28.12.2026 (третий проход) — перечитаны формулы всех 85 инструментов — ЗАДЕПЛОЕНО + OTA 1.7.30
- **Расчёты вынесены в `src/utils/` с тестами** (в компоненте формулу не дублировать): `grid-bot`, `value-at-risk`, `risk-of-ruin`,
  `perpetual`, `validator`, `farm-yield`, `stock-to-flow`, `trade-levels` (TP/SL и безубыточность), `value-averaging`.
- 🔴 **Что было неверно:** риск разорения при R:R ≠ 1 (0,3% вместо 1,5%); VaR > 100%; доходность сеточного бота не зависела от диапазона;
  рестейкинг ~11% вместо 2–3%; LP V2 считал комиссии дважды; цена S2F (верно e^-1,84 × S2F^3,36); «место в коллекции» у NFT и общие
  множители за объём в сравнении бирж были выдуманы; DVA оценивался на одной траектории (теперь 500 с фиксированным зерном).
- **Данные с датой, обновлять с рыночным проходом:** `src/data/exchange-fees.ts` (`FEES_CHECKED`; ступени только у Kraken, Bybit, HTX, у
  остальных начальный тариф со звёздочкой — не додумывать), `src/data/btc-maintenance-margin.ts` (7 бирж, в калькуляторе 3), курсы и
  доходности LST в `LiquidStakingCalculator`, `MARKET_SNAPSHOT.btcAvg200d` (Mayer), `REFERENCE_BLOCK` в `HalvingCalculator`, ставки тейкера
  Polymarket (0 / 1% / 5%), флеш-заём Aave 0,05%. Хешрейт сети — только `NETWORK_EH` из снимка (сложность × 2³² / 600).
- **Числа на языке страницы:** `src/i18n/format.ts` — `fmtFixed`, `fmtUsdFixed`, `fmtCompact(Usd)`, `fmtCoinPrice`; `toFixed` в выводе не писать.
- ⚠️ В ответах FAQ нельзя `<a href>`: ссылка выводится сырым кодом (в прозе seo-content / seo-ext можно).

- ✅ **ЗАДЕПЛОЕНО 28.12 13:26 NZDT + OTA 1.7.30, запушено** (`24b679de5`, `778b73cae`; `deploy.sh --no-build` ~6 мин, IndexNow 115). Вживую: 1 330
  редиректов = 301, sitemap 143/143 = 200, чанки 166/166 = `dist`, 137 страниц = `dist`; privacy/terms (4) — только защита почты Cloudflare,
  contact (2) обновляет push. OTA: sha256 `c62b4eed…0ffb1005`; `updates.php`: 1.0/1.7.29 → 1.7.30, 1.7.30 → `{}`. Следующая была 1.7.31.
- ⚠️ Меняя `value` в реестре, менять и `official_value`: первый деплой остановил `check-ledger-consistency.mjs`. Перед деплоем запускать обе
  проверки: `node scripts/check-stale-values.mjs && node scripts/check-ledger-consistency.mjs`.

### Полировка 28.12.2026 (второй проход) — поиск, один список инструментов, Uniswap, концентрированная ликвидность
- **`src/data/tool-index.ts` — единственный список инструментов** (85: 55 страниц + 30 вкладок; имя, строка описания, слова для поиска,
  EN + RU). Из него строятся главная (`HomePage.astro`), 8 категорий (`CategoryHubPage.astro`), `/compare/` (список A–Z),
  блок «Связанные калькуляторы» (`RelatedCalculators.astro`, ровно 4, данные в `related-calculators.ts`) и поиск
  (`utils/tool-search.ts`: синонимы, одна опечатка). Новый инструмент без записи там роняет тест `registry-invariants`.
  `SiteChrome.astro` и `faq-dictionary.ts` (общие FAQ-заглушки) удалены; страница без своего FAQ теперь роняет сборку.
- 🔴 **Uniswap с декабря 2025 оставляет себе часть комиссии LP** (UNIfication): 1/4 в пулах 0,01/0,05%, 1/6 в 0,3/1% и в V2. Проверено 28.12
  в сети: `slot0().feeProtocol` = 4/4/6/6 на Ethereum, Arbitrum, Base, Optimism, Polygon; docs.uniswap.org/concepts/protocol/fees.
  `src/utils/uniswap-fee.ts`, галочка включена по умолчанию. Долю меняет голосование: на рыночном проходе перечитать `feeProtocol`.
- 🔴 **Концентрированная ликвидность завышала доход в ~30 раз** ($5 678/мес на $10 000 при ±20%): остальные провайдеры считались
  «на весь диапазон», объём в примере был ×10, вероятность диапазона = «ширина ÷ 50». Теперь `src/utils/concentrated-liquidity.ts` (точные
  формулы V3, доля времени и средние потери при заданной волатильности; тест сверяет с симуляцией) + поля «концентрация остальных» и
  «волатильность». Замер 28.12: виртуальные резервы (`liquidity()`, `slot0`) ÷ балансы пула = 2,1–18,6× в шести крупных пулах
  ETH/BTC, ~3 300× в USDC/USDT 0,01%; объёмы — GeckoTerminal, среднее за 30 дней; волатильность за год — Kraken (ETH 62%, BTC 50%,
  USDC/USDT 0,5%). Числа датированы в подсказках: обновлять вместе с рыночным проходом. RPC eth.drpc.org отвечает, GeckoTerminal — 429 чаще 1/3 с.
- **Сложный процент** бросал начислять после 30-го года и терял неполный год → `utils/compound-growth.ts`. **Огромные числа:** вестинг на
  100 000 месяцев вешал страницу; `utils/input-limits.ts` (`capInput`, `finiteOr` — прочерк вместо $∞/NaN). Оставлено намеренно: ∞ у
  health factor при 0 циклов и у убытка 100%.
- **Телефон:** `.input-hint` обрезался до двух строк (51 из 94 подсказок нельзя было дочитать) — ограничение снято.
- `/compare/` переписан («какой калькулятор нужен»), `llms.txt` исправлен (перечислял Мексику и Россию, которых в налоговом нет).
- Грабля: системный Python 3.9 падает «Non-UTF-8 code» на длинной кириллической строке в скрипте → `exec(compile(open(f,encoding='utf8').read(),…))`.
- **19 русских страниц калькуляторов открыты для поиска** (решение владельца 28.12): `prune-noindex.json` пуст, sitemap 124 → **143**, у английских
  страниц появилась ссылка hreflang на них; `noindex` остался только у /404/. ⚠️ Не запускать `DATA_HUB/_cryptocalk_prune_set.py` — закроет снова.
- ✅ **ЗАДЕПЛОЕНО 28.12 08:09 NZDT + OTA 1.7.29, запушено** (`693d8a6df`; `deploy.sh --no-build` ~5 мин, IndexNow 85 + отдельно 10 открытых
  страниц со старым lastmod). Вживую: 1 330 редиректов = 301, sitemap **143/143** = 200, чанки 165/165 = `dist`, 137 страниц = `dist`;
  privacy/terms (4) — только защита почты Cloudflare, contact (2) обновились примерно через минуту после push. CI зелёный. OTA: sha256
  `ba57bcaf…7289c09`, 145 html, ключ в 25 чанках; `updates.php`: 1.0/1.7.28 → 1.7.29, 1.7.29 → `{}`. Следующая была 1.7.30.

### Полировка 28.12.2026 — согласие на cookie, ссылки «Поделиться», разделы IRS, русские страницы доверия — ЗАДЕПЛОЕНО + OTA 1.7.28
- 🔴 **Согласие на cookie не работало** (замер на живом сайте 27.12): до выбора ставился `test_cookie` doubleclick, после «Essential only» —
  `_ga`, `_ga_*` и `IDE`, хотя политика обещала обратное. **AdSense не слушает `gtag('consent')`** — единственный способ не дать ему
  поставить cookie: не загружать скрипт. Единственное место — `window.ccApplyConsent()` в `Layout.astro`: GA получает consent update,
  `adsbygoogle.js` грузит только `ccLoadAds()` после «Принять все». Кнопка `[data-cookie-settings]` снова открывает баннер (есть на
  /privacy/). GA получает адрес страницы БЕЗ query (кроме utm/gclid): в ссылках «Поделиться» лежат введённые числа. После релиза GA
  покажет меньше посетителей — это не падение трафика.
- 🔴 **«Поделиться расчётом» теряла всё, что выбрано кнопками** (24 из 25 страниц: шорт открывался лонгом), галочки, добавленные строки и поля
  без id. Логика теперь в `src/utils/share-link.ts` (тест `share-link.test.ts`): `_b` — нажатые кнопки, `_f<n>` — поле без id, `_n` — число
  строк. **У нового списка с добавлением строк ставить `data-share-row` / `data-share-add` / `data-share-remove`.** Порядок кнопок и полей —
  часть формата: перестановка меняет смысл уже отправленных ссылок.
- **CLS:** класс `calc-mobile-ux` добавлялся скриптом после отрисовки → сдвиг до 0,27 на 35 страницах. Теперь он в HTML сразу (по
  `CALCULATOR_CATEGORY`), максимум 0,012. Якоря: `scroll-padding-top` в `global.css` (главная на телефоне — 140 px, у неё шапка в два ряда);
  свёрнутый на телефоне гайд сам раскрывается, если `#якорь` внутри него.
- **`/tax-calculator/#us-reporting`** — Form 8949 (клетки G–L), 1099-DA, база по кошелькам; всё сверено с irs.gov 27.12.2026. 🗓 **С 01.01.2027
  перечитать:** Notice 2026-20 (выбор монет можно записать у себя, не сообщая бирже) действует только для продаж до 31.12.2026; клетки взяты
  из инструкции к форме за 2025 год.
- **Страницы доверия** (privacy, methodology, editorial-policy, about): дата — только из `CALCULATOR_UPDATED` (страница, схема, sitemap); число
  значений — `LEDGER_STATS.total` (только живые записи, 102; раньше вписанные руками 101 и 110 с удалёнными). Русские версии теперь
  полные, таблицы источников строятся из реестра: новая страна или параметр без русского имени роняет сборку.
- Русские заголовки интерфейса — обычным регистром («Все инструменты»), не «Все Инструменты».
- ✅ **ЗАДЕПЛОЕНО 28.12 00:21 NZDT + OTA 1.7.28, запушено** (`9dbb3dc41`; `deploy.sh --no-build` ~5 мин, IndexNow 66). Вживую: 1 330 редиректов
  = 301 на ожидаемую цель, sitemap 124/124 = 200, чанки 162/162 = `dist`, 118 страниц = `dist`, privacy и terms (4) отличаются только
  защитой почты Cloudflare, contact (2) — номерами островов (Worker, обновился после push). Cookie на живом сайте: до выбора и после отказа — ни одной,
  рекламный скрипт не грузится; после отзыва согласия `_ga*` удаляются. CI зелёный. OTA: sha256 `7c6ac3ca…3efc03e44e`, 145 html, ключ в
  25 чанках; `updates.php`: 1.0/1.7.27 → 1.7.28, 1.7.28 → `{}`. Следующая была 1.7.29.

### Полировка 27.12.2026 — налоги, майнинг, тёмная тема, узкие экраны, ЗАДЕПЛОЕНО + OTA 1.7.27
- **Налоговый расчёт вынесен в `src/utils/crypto-tax.ts`** (19 тестов в `crypto-tax.test.ts`): партии покупок FIFO/LIFO/HIFO/AVG,
  льготы трёх видов (вычет / порог-обрыв / лимит продаж), NL box 3 с меньшим фактическим доходом. До этого кнопки методов ничего
  не меняли, льготы UK/DE/FR/BR упоминались, но не применялись, в США не было ступени 10%, а 20% long-term начинались с $640 601
  вместо $545 500. Есть выбор года 2026/2027. **Корея: старт 22% перенесён на 01.01.2029** (4-я отсрочка, принята 02.12.2026).
- **Tax-loss harvesting:** правило 30 дней — только для позиций, отмеченных как ETF; наследство — в валюте страны + порог США 2027
  $15,48 млн. Опционы — Блэк — Шоулз и дельта; плечо — цена выхода и ликвидации.
- **Снимок:** ETH 1 600, SOL 60, BTC 50 000, сложность **126,67T** с блока 981 792 (27.12 05:08 UTC, −5,95%; было 145,09 → 134,68).
  Источники сложности: blockstream.info и ЗАГОЛОВОК блока mempool (`/api/block/<hash>`). ⚠️ `/api/v1/mining/hashrate/3d` у mempool
  после пересчёта ещё ~минуты отдаёт СТАРОЕ значение, blockchain.info отвечал 503. Снимки ASIC, GPU и свитчера тоже на 27.12
  (GPU до этого был октябрьским: ETC $8,23 → $4,86). На RTX 4090 Ergo $0,28/день впереди RVN $0,19.
- 🔴 **`/mining-calculator/` висел на «Fetching network data…»**, когда blockchain.info не отвечал. Теперь сначала расчёт по снимку,
  затем живые данные (CoinGecko + mempool.space, запасной blockchain.info, таймаут 8 с) и пометка, если не загрузились. Убыток в
  ASIC/GPU/mining показан с минусом (был `Math.abs`).
- 🔴 **Bridge comparator:** выбор токена ни на что не влиял, «1000 ETH» считались как $1000, кнопки From/To были муляжом. Сумма в USD.
- 🔴 **Цвета — только токенами.** Акценты светлой темы не были переопределены в тёмной: суммы прибыли/убытка 2–3:1, белый текст на
  бирюзовом 1,8:1. Теперь тёмные `--color-accent-*`, для заливки с текстом `--color-primary-fill` + `--color-on-primary`
  (`--color-on-accent` на зелёном/красном), бренд-цвет как текст — `--color-primary-text`. Хексы в `.tsx` — только палитры
  (портфель, радуга, сети). Девять токенов использовались, но нигде не были объявлены (`--color-loss`, `--color-surface`…) — убраны.
- 🔴 **Tailwind v4 reset** делает каждый `svg` блочным и снимает размер заголовков: значки вставали над подписями, у полей пропали рамки —
  правила в `global.css`. Панели в grid обязаны иметь `min-width: 0`, иначе таблица распирает страницу на телефоне.
- **Как проверять вёрстку:** обход всех 124 URL + 52 вкладок на 320 / 375 / 1280 px (переполнение, подписи полей) и замер контраста в обеих
  темах; на 27.12 — 0 нарушений, кроме ложного на SVG-столбце `/profit-calculator/` и эмодзи на `/ru/`. 320 px раньше не проверяли:
  русская шапка и кнопка cookie уходили за край.
- **Даты** (`calculator-updated.ts`) сдвинуты только у страниц, чей ТЕКСТ отличается от живого сайта; смена подписи ссылки не считается.
- **CI-шаг `npm audit`** снова падал (domutils/css-what, декабрьские advisories; пакеты работают только при сборке: astro → svgo). Исправлено
  блоком `overrides` в `package.json`: сменилось 9 вложенных пакетов, vite остался `~6.4.6`, `dist` побайтно тот же. Убрать overrides, когда
  astro/svgo сами перейдут на css-select 7.
- ✅ **ЗАДЕПЛОЕНО 27.12 22:42 NZDT + OTA 1.7.27, запушено** (`0961a8be0`, `a0bc43ad4`; `deploy.sh --no-build` ~7 мин, IndexNow 60). Вживую:
  1 330 редиректов = 301 на ожидаемую цель, sitemap 124/124 = 200, чанки 162/162 = `dist`, CI зелёный. OTA: sha256 `ef17dc1e…66e6975`,
  145 html, ключ в 25 чанках; `updates.php`: 1.0/1.7.26 → 1.7.27, 1.7.27 → `{}`. Следующая была 1.7.28.
- 🔑 **`/contact/` и `/ru/contact/` обновляет PUSH, а не `deploy.sh`**: их отдаёт Worker, и его новая версия появляется примерно через
  30 с после push в main (21.12 и 27.12 времена совпали; похоже на Cloudflare Workers Builds). До push там старая вёрстка: проверять
  контакты ПОСЛЕ него. Отдельный `wrangler deploy` для этого не нужен.
- 🗓 Задача `cryptocalk-korea-crypto-tax-2027-check` (29.12 10:00 NZDT) сужена по решению владельца: только первоисточник о переносе на
  01.01.2029 и две записи `kr.*` в мониторе; репо, деплой и OTA не трогает. Сейчас перенос на сайте опирается на корейскую прессу.

### Монитор 22.12.2026 — 4 гайда koinly (CH/DE/FR/IT) обновились до 2026: значения ВЕРНЫ; пометка о DE-проекте ЗАДЕПЛОЕНА + OTA 1.7.26
- Koinly лишь догнал наши цифры 2026 (DE €12 348 / €69 879, FR 18,6% + 12,8% = 31,4%, IT 33%; CH «0,3–1%» налог на имущество).
  Перечитано по первоисточникам: **§ 23 EStG** (1 год; Freigrenze «weniger als 1 000 Euro»), **service-public F21618** (PFU 31,4% =
  12,8 + 18,6), **DBG Art. 16 Abs. 3** (fedlex, прирост частного имущества не облагается). **IT 33%** — только вторичка (Il Sole 24
  Ore 02.12, Eutekne; normattiva/GU машинно не читаются), euro-EMT остаются 26%, бюджет 2027 возврат к 26% отклонил → без verified_date.
- 🔴 **DE, НЕ ЗАКОН:** BMF-Referentenentwurf «Gesetz zur Reform der Besteuerung bestimmter Kryptowerte im Privatvermögen» (30.09.2026):
  купленное с 01.01.2027 → Kapitalerträge 25% + Soli без Haltefrist, Sparer-Pauschbetrag вместо Freigrenze; купленное до
  31.12.2026 — старая годовая Haltefrist. Кабинет не принял 14.10, в ноябре, 09.12 и 16.12 (69. Sitzung, первоисточник —
  bundesregierung.de «Bundeskabinett – Ergebnisse»). ✅ По решению владельца 22.12 в `TaxCalculator.tsx` (DE `notes`) добавлена
  датированная пометка «Pending, not law (as of 22 Dec 2026)…» + ключ в `ru.ts` (RU-словарь отдаётся как `/i18n/ru.js?v=<хеш>`,
  НЕ в JS-чанке — проверять там), журнал EN+RU. Коммит `ddbf56ae9`, `deploy.sh --no-build` (IndexNow 8). Вживую: 1 336 правил
  301 = 0 ошибок (скрипт `live_check.py` пересобран из `dist/.htaccess` — прежний пропал из скретчпада), sitemap 124/124,
  чанки 162/162, 119/124 = `dist`, пометка в живом чанке и в живом `/i18n/ru.js`. **OTA 1.7.26** (sha256 `f4b9fda5…48c5a78`,
  145 html, ключ в 25 чанках; `updates.php`: 1.0/1.7.25 → 1.7.26, 1.7.26 → `{}`). **Следующая OTA — 1.7.27+.** Когда закон
  примут или проект снимут — пометку переписать/убрать (watch-пункт монитора ≈06.01.2027).
- Монитор (бэкап `.bak-20261222-koinly-de-fr`): `de.*` → gesetze-im-internet `estg/__23.html`, `fr.flat_tax_pfu` → service-public
  F21618 (оба 200 с сервера через `pfetch.sh`), koinly DE/FR из `sources{}` убраны; watch-пункт DE-реформы (effective 2027-01-31,
  lead 25); `--verify` 2026-12-22 для de×2, fr, ch.private_investor_rate. Реестр: те же 4 — `verified_date`/hint 2026-12-22 и
  источники на закон; подпись FR «12.8% IR + 17.2% social» → 18,6% (17,2 — до LFSS 2026, сумма не сходилась с 31,4).
  `'.admin.ch'` добавлен в `GOV_HOSTS` (`source-ledger.ts`), иначе fedlex рендерился бы «secondary». Блок источников на
  /tax-calculator/ проверен в сборке: CH/DE/FR — statute, 2026-12-22. Задеплоено 22.12 (вместе с PT от 15.12).
- ⚠️ Поиск: локальный SearXNG за сессию упёрся в лимиты (Google CSE «слишком много запросов», DDG капча, Bing пусто) — первоисточники
  брать прямыми URL.

### Монитор 15.12.2026 — PT, окно OE2027: обе константы ВЕРНЫ, 0 правок кода, БЕЗ деплоя (tier2)
- OE2027 = Proposta de Lei 110/XVII/2.ª, votação final global 24.11.2026, Decreto da AR 124/XVII (redação final 10.12.2026,
  ждёт промульгации). Первоисточник — «Sugestão de Redação Final» (.docx) со страницы инициативы
  `parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352`. CIRS art. 10.º в нём меняется ТОЛЬКО по
  недвижимости (n.º 6, n.º 27, новые n.os 32–38), n.os 1–31 — «[…]», значит n.º 22 (криптоактивы ≥365 дней) не сдвинут;
  art. 72.º в списке нет; слова «cripto» в тексте нет. PJL 267/XVII (BE) и PJL 275/XVII (Livre) — «baixa comissão distribuição
  inicial generalidade» с 14.10.2025, голосования не было (живой список COFAP). Сводный CIRS (последняя правка DL 212/2026 от
  04.11) перечитан: art. 72.º n.º 1 c) 28%, art. 10.º n.º 22 и n.º 23 (обмен крипта→крипта не облагается).
- Реестр: `verified_date`/`last_updated_hint` 2026-12-15 у `pt.short_term_rate` и `pt.longTermThreshold` (на сайте блок
  «Where these numbers come from» сдвинет дату с 19.08 — уедет со следующим деплоем). Монитор (бэкап
  `.bak-20261215-pt-oe2027`): пункт OE2027 закрыт `done` + `resolved`, добавлен OE2028 (effective 2028-01-01, lead 80 дн. ≈
  13.10.2027), `--verify` 2026-12-15, dry-run due 0. ⚠️ Самозакрытие watch-пункта требует `last_verified` ≥ даты `effective`,
  поэтому сверку ДО даты закрывать только `done`.

### Стейкинг + хвосты рыночного прохода — 12.12.2026, ЗАДЕПЛОЕНО + OTA 1.7.25, запушено
- Коммит `de6ff942d` (скрипт правок — `market/fixes3.py` в скретчпаде сессии, 59 правок + 2 компонента). Вживую: 1 331 редирект =
  301, sitemap 124/124, чанки 162/162, 119/124 страниц = `dist` (5 — CF email/Worker, как 12.12). **OTA 1.7.25** (sha256
  `f7e4895d…5760df9`, 145 html, ключ в 25 чанках; `updates.php`: 1.0/1.7.24 → 1.7.25, 1.7.25 → `{}`). **Следующая OTA — 1.7.26+.**
- 🔴 **Ставки стейкинга были из 2024–25** (DOT 10–15%, SOL 6–8%, ADA 3–5%, ETH 3–4%, ATOM 15–20% в одном месте и 13% в другом).
  Перечитано 12.12 по данным самих сетей (переиспользовать): ETH — Lido `eth-api.lido.fi/v1/protocol/steth/apr/sma` (обычные дни
  2,2–2,4% нетто; 05–06.12 всплеск 4–5% от газового пика), Rocket Pool `api.rocketpool.net/api/mainnet/apr`; SOL — RPC
  `getInflationRate` (3,52%) + `getVoteAccounts`/`getSupply` (64,5% в стейке) → 5,45% до комиссии, Marinade/Jito ~5,0–5,2%;
  ATOM — `rest.cosmos.directory/cosmoshub` mint/staking/distribution (10% × 0,98 / 63,5% = 15,4%); ADA — Koios `epoch_info`
  (total_rewards / active_stake × 73 эпохи ≈ 2,1%); AVAX — `platform.getCurrentSupply` + формула (720M−S)/S × 0,10–0,12 →
  5,1–6,1%; DOT — первички нет, Staking Rewards 2,77% + Bifrost ~2,8% (модель 14.03.2026, эмиссия −53,6%). Пресеты:
  StakingRewards SOL 5,2 / ADA 2,1 / DOT 2,8 / ATOM 14,5 / AVAX 5,5; Validator (до комиссии) SOL 5,8 / DOT 2,8 / ATOM 15,4 / AVAX 6,0.
  Liquid staking (17.11) не трогал — по-прежнему = Lido.
- 🔴 **Solana Alpenglow живёт с 21.10.2026 (эпоха 1064)**: голоса вне цепи, комиссий за голосование нет; вместо них VAT —
  SIMD-0357 (1,6 SOL/эпоху при 400 мс) + SIMD-0525 (слоты 400 → 200 мс, VAT масштабируется до ≈0,8 SOL/сутки), обе Activated.
  Замер 12.12: слот 0,215 с, эпоха ≈1,07 сут. FAQ валидатора: ~290 SOL/год, окупаемость ~4 900–5 300 SOL. solana.com за Vercel-
  чекпойнтом — читать SIMD с raw.githubusercontent.com.
- 🔴 Таблица `/exchange-fees/` (Coinbase 0,40/0,60, Kraken 0,25/0,40) расходилась с калькулятором той же страницы (0,50/0,90 и
  0,40/0,80, сверка 13.10) → выровнена; «Coinbase 0,6%» → 0,90% на profit/break-even; совет про Coinbase Pro переписан. Свежую
  сверку тарифов сделать нечем: API Kraken больше не отдаёт `fees`, страница Coinbase под логином.
- Прочее: газ декабря шаблонами (фарминг 133–300 тыс. газа, ребаланс Uniswap 700–900 тыс., flash-кредит 500 тыс.–1 млн, мост
  250 тыс., клейм аирдропа 100 тыс., своп 150 тыс.), Uniswap ±13% ≈ 16× (формула 1/(1−(Pa/Pb)^¼)), хешрейты RTX 4090, ATH
  (BTC $126 080 06.10.2025, ETH $4 946 24.08.2025 — CoinGecko), RU-FAQ what-if, Lightning, налог на стейкинг в DE, SOL 594M.
  ⚠️ Блок `benchmarks` у uniswap/flash-loan в seo-ext не выводится на страницах (правки там безвредны, но и не видны).
  ⚠️ Не сделано: таблица газа на EN yield-farming (14 × $0,10, $490 — разные допущения по газу на транзакцию).

### Консолидация, фаза 3 (часть 2) — 11.12.2026: 24 рукописные EN-страницы, FAQ-схема из видимого, ЗАДЕПЛОЕНО + OTA 1.7.23, запушено
- Коммит `15f5f01f4`. Скрипт прохода — `bespoke_p2.py` в скретчпаде сессии (список снятых разделов по страницам — в нём и в коммите).
- **Снято 30 разделов общих советов** (tips / strategies / how to avoid / how to reduce / psychology / automation / «Key Features»,
  «What does this calculator include?», дубли соседних страниц: халвинг на mining, S2F на halving, TLH-стратегии на tax).
  Оставлены объяснения, формулы, справочные таблицы (комиссии бирж, MM-ставки, история халвингов, IL, тики), worked example,
  mistakes. Медиана страницы 2 008 → 1 639 слов (−8 400). Самые длинные: profit 2 460 (per-coin секция под запросы
  «<coin> profit calculator» оставлена намеренно), yield-farming 2 440 (замеренный газ), exchange-fees 2 162.
- 🔴 **FAQ-схема на рукописных страницах жила отдельной копией и разошлась**: 141 из 147 ответов в FAQPage JSON-LD ≠ видимому
  тексту, у 56 — другие цифры. Теперь на каждой странице один массив `FAQ` (≤5) во фронтматтере → и `<details>`, и JSON-LD через
  `faqPageSchema()` (`src/utils/faq-schema.ts`). Остальные JSON-LD этих страниц — константы `LD_n` + `set:html`.
  **Правило: FAQ на рукописной странице правится ТОЛЬКО в массиве `FAQ`; руками JSON-LD не писать.**
- 🔴 **Даты рукописных страниц были вписаны руками** (`const buildDate = '2026-05-11'` → «Updated 2026-05-11» и `dateModified`
  при sitemap 2026-12-11). Теперь `CALCULATOR_UPDATED['<slug>']` — один источник для подписи, `WebPage`, `WebApplication` и sitemap.
- Проверено по каждой странице: оставшиеся разделы побайтно те же, FAQ = первые 5 старых, схема = видимому, даты = реестру,
  число JSON-LD то же; прочие изменения — только даты на 17 RU-страницах. Вживую: 24/24 ок, 1 331 редирект = 301, sitemap 124/124.
- Деплой `--no-build` (CF purge, прогрето 124, IndexNow 116). **OTA 1.7.23** (sha256 `06581a26…adee0aed71`, 4,0 МБ, 145 html, ключ в
  25 чанках; `updates.php`: 1.7.22 → 1.7.23, 1.7.23 → `{}`). **Следующая OTA — 1.7.24+.**
- ✅ `src/data/market-snapshot.ts` сделан 11.12 (блок «Рыночный проход теперь = правка ОДНОГО файла» выше).
  ⏸ НЕ сделано из плана фазы 3: уникальный блок данных на каждую страницу — отдельная сессия.

### Консолидация, фаза 3 (часть 1) — 11.12.2026: проза короче, RU-хвосты, ЗАДЕПЛОЕНО + OTA 1.7.22, запушено
- Коммиты `763f0936d` (секции + FAQ ≤5 + HowTo), `3ac4b17de` (49 RU-алиасов → 301), `6e3e82d6a` (892 мёртвых RU-строки),
  `7e2760d62` (журнал, даты), `16389e3ca` (63 недостающих RU-строки, шкалы налогов, Франция €305). Сборка **145 HTML**, sitemap 124.
- **Секции:** scenarios / checklist / execution / hygiene / validation сняты со ВСЕХ шаблонных страниц (31 EN + 55 RU) —
  `calculator-sections.ts`; их текст удалён из `calculator-seo-ext.ts` / `seo-body-text.ts`. Остались how, inputs,
  interpret, mistakes, benchmarks + quickAnswer + FAQ (≤5, `FAQ_LIMIT` в шаблоне; схема = видимому) + источники.
  HowTo больше не берёт шаг из невидимой секции. Проза шаблонных страниц EN ~1 760 → ~950 слов, RU ~925 → ~655.
- 🔑 **24 EN-страницы РУКОПИСНЫЕ** (profit, tax, dca, mining, what-if, converter, halving… — без `<LocalizedCalculatorPage>`):
  шаблонные данные (`calculator-seo-*`, `calculator-faq` для `en`) они НЕ читают — эти `en`-блоки были мёртвыми, удалены.
  Правки прозы таких страниц — только в их `.astro`. Их проза (1 200–2 900 слов, свои FAQ по 6–9) — часть 2 фазы 3.
- **RU-алиасы:** 49 файлов `src/pages/[lang]/<en-slug>.astro` (noindex-копии) удалены, `/ru/<en-slug>/` → 301 на RU-слаг;
  тест `FROZEN_LEGACY_ALIAS_PAGES` теперь пуст (новые EN-слаги под `[lang]/` запрещены).
- 🔴 **Класс багов «RU-перевод отвалился после правки EN-текста»:** ui-strings ключуются АНГЛИЙСКИМ текстом, поэтому любая
  правка английской строки (налоговые примечания июня–июля, подсказки, ошибки) молча возвращала на RU-страницу английский.
  Так с лета на RU-налоговом калькуляторе по-английски шли примечания 9 стран + шкалы, на наследстве — США/Япония.
  **Проверка: `node scripts/check-ru-ui-strings.cjs`** после любой правки строк в компонентах (на 11.12: 1 + 30 — тикеры, бренды,
  единицы и «USD» — норма; мёртвых 0). Что она делает: AST-проход по `getUiString(lang, '<литерал>')`
  без ключа в `ru.ts` + значения полей, передаваемых переменной (`scenario.label`, `config.notes`, `result.rating`).
  Мёртвые ключи — тоже только по AST (регулярка по кавычкам сбивается на апострофах в JSX и «убивает» живые ключи —
  так ушли «TPs», «Years», «(selected)»; поймано сравнением RU-HTML). Подписи шкал (`b.label`, `result.bracketLabel`)
  выводились БЕЗ `getUiString` вообще — обёрнуты. «If X had Y's market cap» — теперь один ключ с плейсхолдерами.
- Франция: примечание «Gains under €305/year exempt» → порог про СУММУ ПРОДАЖ за год (BOFiP); калькулятор его не применял.
- Деплой `--no-build` (CF purge, прогрето 124, IndexNow 113) + в IndexNow отправлены 49 RU-алиасов (200). Вживую: **1 331 старый
  адрес = 301** на ожидаемую цель, sitemap 124/124 = 200. **OTA 1.7.22** (sha256 `f5717e10…5d63f4b`, 4,0 МБ, 145 html, ключ в
  25 чанках; `updates.php`: 1.7.21 → 1.7.22, 1.7.22 → `{}`). **Следующая OTA — 1.7.23+.**
- Часть 2 — см. блок выше. Проверка RU-строк — `scripts/check-ru-ui-strings.cjs`.

### Консолидация, фаза 2 — 11.12.2026: ES/PT/TR/HI сняты, остались EN + RU, ЗАДЕПЛОЕНО + OTA 1.7.21, запушено
- Коммиты `4fa3b999a` (маршруты, hreflang, sitemap, 301), `51bb6579d` (переводы вычищены), `14d88792b` (тексты «6 языков»,
  журнал), `3996e11ee` (Worker). ES тоже снят (дефолт плана). Сборка **194 HTML** (было 674), sitemap **124** (72 EN + 52 RU).
- **301:** 480 страниц es/pt/tr/hi → английская страница, которую называл их же `hreflang="en"` (карта из собранного
  `dist`, а не из таблиц слагов); 582 правила фазы 1 для этих языков переписаны сразу на EN-цель (один переход);
  `^(es|pt|tr|hi)/calculators/?$` → `/#categories`; в конце фолбэк `^(es|pt|tr|hi)/(.*)$ → /$2`. Проверено на локальном
  Apache со СТАРЫМИ папками языков на диске (2 264 случая, 0 ошибок) и вживую: **1 282 старых адреса = 301 на ожидаемую цель**.
- 🔴 **`/es|pt|tr|hi/contact*` маршрутизируются в Cloudflare Worker** (`wrangler.toml`), до `.htaccess` не доходят —
  Worker отдавал старые страницы из своих ассетов (200). Редирект теперь в `worker.js` (`RETIRED_LOCALE_CONTACT`), тест
  `worker-retired-locales.test.ts`, `npx wrangler deploy` (версия `90994b77`; у wrangler теперь есть workers write).
  ⚠️ Правило на будущее: любой снятый адрес проверять ВЖИВУЮ — локальный Apache Worker-маршрутов не видит.
- Данные: 1 172 языковых свойства удалены AST-проходом TypeScript (объект с ключом `ru` и `en` или ≥2 снятыми языками),
  12 `case`, 4 словаря `ui-strings/{es,pt,tr,hi}.ts`, тернарники в шаблонах. HTML всех 194 страниц EN/RU побайтно равен
  сборке до чистки, кроме двух встроенных словарей. `calculator-*.ts` 3,7 → 1,3 МБ. `prune-noindex.json` 233 → 19.
- В RU остаются 68 noindex-страниц (легаси-алиасы `/ru/<en-slug>/` + подрезанные) — кандидаты на фазу 3.
- Деплой `--no-build` (CF purge, прогрето 124, IndexNow 99) + отдельно в IndexNow отправлены 1 282 снятых адреса фаз 1–2
  (HTTP 200). **OTA 1.7.21** (sha256 `4851a0c6…ce97dc12`, 5,2 МБ, 194 html, только `ru`, ключ в 25 чанках; `updates.php`:
  1.7.20 → 1.7.21, 1.7.21 → `{}`). **Следующая OTA — 1.7.22+.**
- ⏸ Юзеру: в Play Console листинг всё ещё «128 калькуляторов, 6 языков» (текст в репо исправлен —
  `play-store-assets/listing.md`, скриншоты `01-hero`/`06-categories` со старыми цифрами); локализованные ES/PT/TR/HI
  листинги в Console, если есть, убрать. Задачи Kaspa/Кореи/Dash переведены на журнал только EN + RU.

### Консолидация, фаза 1 — 11.12.2026: 128 страниц калькуляторов → 55, ЗАДЕПЛОЕНО + OTA 1.7.20, запушено
- `deploy.sh --no-build` из `e603dde3e` (~20 мин; CF purge, прогрето 194, IndexNow 156, чанки 200). Живой сайт:
  sitemap **194/194 = 200**, все **801** редирект = 301 на ожидаемый адрес (скрипт по `dist/.htaccess`),
  новые подписи вкладок и записи журнала на месте. **OTA 1.7.20** (sha256 `ae5d5fae…3af2f403`, 674 html, ключ в
  25 чанках; `updates.php`: 1.0/1.7.19 → 1.7.20, 1.7.20 → `{}`). **Следующая OTA — 1.7.21+.**
- План и таблицы keep/merge/drop — `CONSOLIDATION-PLAN.md` (фазы 0–5; дальше: фаза 2 — снять es/pt/tr/hi, фаза 3 —
  ужать прозу, фаза 4 — CMP + повторная заявка AdSense). Коммит `e603dde3e`.
- **Вкладки:** 30 инструментов живут вкладками на 19 страницах — `src/data/calculator-suites.ts` (`CALCULATOR_SUITES`
  + РУЧНЫЕ подписи `TAB_LABELS` на 6 языках; автоподписи из тайтлов давали родительный падеж в RU и дубли) и
  `src/components/SuiteTabs.tsx` (ленивые `import()`, вкладка из `#hash`, прячет СЛЕДУЮЩИЙ за собой остров —
  поэтому `<SuiteTabs>` обязан стоять прямо перед основным калькулятором). Тест в `registry-invariants.test.ts`:
  страница-хозяин жива, поглощённый слаг без страницы, у каждой вкладки есть подпись и загрузчик.
- **Удалено 73 слага** (45 слито, 28 снято): маршруты, мета, проза/FAQ, хабы, related, главная, compare, sitemap,
  prune-noindex, 38 файлов компонентов. ⚠️ Мёртвые ui-strings этих компонентов в `src/i18n/ui-strings/*` остались
  (фаза 3). Сборка: 674 HTML (было 1 294), sitemap **194** (было 294), ключ CoinGecko в 25 чанках (столько
  компонентов его используют — НЕ 28).
- **301:** 801 правило в `public/.htaccess` (EN-слаг, локализованный слаг, легаси `/{lang}/{en-slug}/`); вкладки —
  `[L,R=301,NE,QSD]` (иначе Apache допишет `?query` ПОСЛЕ `#`); перед блоком `RewriteRule \. - [L]` для ассетов.
  Блок сгенерирован скриптом — руками не править. Проверка без сервера: локальный `/usr/sbin/httpd` macOS с
  `AllowOverride All` в скретчпаде — прогнаны все 801 (0 ошибок) до деплоя.
- Внутренние ссылки: `localizeLinks()` теперь сохраняет `#tab`; в прозе были ЗАХАРДКОЖЕННЫЕ локализованные пути
  (`/ru/kalkulyator-risk-dohodnost/`) — переписаны отдельным проходом; мёртвых ссылок в dist 0.
- Источники: `LEDGER_COMPONENT_BY_SLUG` теперь `slug → string[]` (страница показывает константы своих вкладок);
  записи реестра BitcoinEnergy/DustAttack/Retirement → `status: removed`. Монитор DATA_HUB перенёс их в
  `sync_retired` САМ (`constants_monitor_sync.py`) — руками не трогать.
- Задача `cryptocalk-kaspa-emission-2027-01` переписана: свитчер = вкладка `/gpu-mining-calculator/#mining-coin-switcher-calculator`,
  его FAQ/проза удалены (бэкап SKILL.md `.bak-20261211-consolidation`).
- 🔴 **Задача `cryptocalk-dash-emission-2027-09` тоже пропадала из планировщика** (вторая после ноябрьской Kaspa): папка
  с SKILL.md от 18.08 на диске, в `list_scheduled_tasks` её нет. Перерегистрирована 11.12 на **07.09.2027 10:00 NZST**
  (эра 13 — блок 2 733 121, по 157,6 с/блок ≈ 04.09 03:30–08:00 UTC), инструкция обновлена: перепланирование и
  отметка монитора ДО деплоя, запрет ScheduleWakeup, пин D9 в `asic-mining.test.ts`, OTA, ключ в ≥ 25 чанках, монитор
  (`NETWORK_DATA.DASH.blockReward`, source_url bitinfocharts → docs.dash.org). Старая — `SKILL.md.bak-20261211-restore`.
  В задаче Kaspa (январь) исправлено: ключ ≥ 28 → ≥ 25 (иначе ложный стоп), выдуманные `ota-publish.sh --verify` и
  exit 2 убраны (в main их нет), добавлена проверка, что Dash-задача ещё в планировщике.

### Zcash NU7 — 25-секундные блоки, ПРОВЕРЕНО по первоисточнику и цепи 10–11.12.2026, ЗАДЕПЛОЕНО + OTA 1.7.19, запушено
- **ZIP 259 (Final) «Deployment of the NU7 Network Upgrade»**: target spacing **75 → 25 с**, субсидия за блок ÷3 (выпуск в сутки
  тот же), Mainnet ACTIVATION_HEIGHT **3 543 405** = 2026-11-06 02:34 UTC. Цепь (blockchair): блок 3 543 404 — 1,375 ZEC
  (майнер 1,25 + ZCG 0,125), 3 543 405 — 0,45833334; coinbase блока 3 661 850: майнер **0,41666668** + ZCG 0,04166666 (12% lockbox
  выхода не создаёт); 3 442 блока за 24 ч = 25,1 с. Третий халвинг по ZIP 259 — блок **6 132 390** (~ноябрь 2028).
- Коммит `b55416693`: фолбэк `AsicMiningCalculator` ZEC 1,25/75 с → 0,41666668/25 с, весь снимок обновлён на 2026-12-10
  (BTC 145,09T / $47 850, LTC 81,27M / $35,32, DASH 111,86M / $28,83, ZEC 116,17M / $779,6, DOGE 33,88M / $0,0481). Живой путь
  (whattomine) уже отдавал верную награду — ошибался только датированный фолбэк. `asic-mining.test.ts`: пины пересчитаны вручную +
  строка-тождество nethash для ZEC после NU7. Реестр (2 записи ZEC, источник → zips.z.cash/zip-0259) и монитор DATA_HUB
  (бэкап `.bak-20261210-zec-nu7`, `--verify` 2026-12-10, due 0) отмечены. ⚠️ 3 ошибки dry-run — это сайт NTA (Япония), лежит целиком.
- `deploy.sh --no-build` (IndexNow 173, чанки 200, sitemap 294/294 = 200, остров и /methodology/ сверены). **OTA 1.7.19** (sha256
  `c94f039a…4586c0adf`, ключ в 28 чанках; `updates.php`: 1.7.18 → 1.7.19, 1.7.19 → `{}`). **Следующая OTA — 1.7.20+.**

### Газ-свип 10.12.2026 (ещё 25 страниц) + арбитраж/gwei, ЗАДЕПЛОЕНО + OTA 1.7.18, запушено
- Коммит `50f6470b5`: 829 правок 3 агентов + ручные. Те же замеры газа (0,15 gwei обычный день, пики 101,9/367,5) на DeFi
  (concentrated-liquidity, uniswap, yield-farming, defi-yield-aggregator, flash-loan, compound×2, index-fund), staking/validator/node,
  governance, cross-chain-bridge, airdrop, nft-profit, gpu/asic-mining и прочих. Выводы «минимальный размер позиции из-за газа»,
  «компаундить раз в месяц», «индекс дешевле до $5k» пересчитаны — многие перевернулись. Дефолты компонентов: газ YieldFarming/
  FlashLoan/NFT/Bridge, цены Validator/StakingRewards/ConcentratedLiquidity. ASIC: S21 при BTC $50k/145T безубыточен ~$0,05.
- Арбитраж: пример FAQ на площадках с тейкером 0,10% (Binance→Bybit, ~$174 нетто) + контрпример на входных тарифах Kraken 0,80 /
  Coinbase 0,90 (−$578); quickAnswer «~$20» → **~$29** по формуле (вывод $1); дефолт вывода $5 → $1. Gwei-конвертер: кнопки и
  таблица `[0.05, 0.15, 1, 10, 50, 100]`. Yield farming quickAnswer: $411 (простой %) → **$339** (формула компонента для APY).
  Валидатор Solana: «5–7% нетто на 5 000 SOL» было невозможно (голоса ~400 SOL/год) — исправлено. UNI 10 000 = ~$39 000.
- ⚠️ НЕ тронуто, найдено агентами: **Zcash** — whattomine теперь даёт блок **25 с и награду 0,41667 ZEC** (в компоненте 75 с и 1,25),
  сложность согласуется с 25 с — похоже на сетевой апгрейд, не проверено по первоисточнику; если подтвердится, пересчитать Z15 и
  `asic-mining.test.ts`. Фолбэк-снимок `AsicMiningCalculator` датирован 13.10 (BTC $83 960) — показывается с датой только при падении фида.
  LP-value пресет «после ралли» ETH $3 000 → $3 500 оставлен как сценарий; compound-interest FAQ считает стейкинг ETH 4% (сейчас ~2,3–3,3%).
- `deploy.sh --no-build` (IndexNow 168, чанки 200, sitemap 294/294 = 200, живые страницы и остров GweiConverter сверены).
  **OTA 1.7.18** (sha256 `ebb9fe9d…dda813f75`, ключ в 28 чанках; `updates.php`: 1.7.17 → 1.7.18, 1.7.18 → `{}`). **Следующая OTA — 1.7.19+.**

### Проход по комиссиям 10.12.2026 — уровни газа/сборов по замерам, ЗАДЕПЛОЕНО + OTA 1.7.17, запушено
- Коммит `f1feaa0c7`, 345 правок + 2 ручные, 12 слагов × 6 языков. **ETH**: eth_feeHistory 14 дней (101 376 блоков, drpc + фолбэки,
  скрипт в скретчпаде сессии) — base fee медиана **0,148 gwei**, обычные дни 0,05–0,2, >1 gwei 11% блоков, пики **101,9 (03.12)
  и 367,5 gwei (05.12)** на распродаже; чаевые ~0,02. Убраны «1–3 / 8–25 gwei normal», L2 «$0,10–0,50». Пресеты
  `GasFeeCalculator` по публичным RPC (по 2–3 чтения): ETH 0,15 · Polygon **275** (пол base fee 250) · Arbitrum 0,02 · OP 0,001 ·
  BNB 0,05 · Avalanche 7,5 · Base 0,006 gwei; POL $0,062, BNB $450, AVAX $5,70; формат кнопок для <0,01 gwei починен.
  ethgasstation (мёртв) → Etherscan Gas Tracker; «вт/ср дешевле» → замер 17.11 (выходные ≈ вдвое дешевле, 00–08 UTC).
- **BTC**: 1–4 sat/vB обычные (mempool.space + Blockstream), пример 50 sat/vB ≈ $3,50 подан как всплеск. Lightning-бенчмарк
  1 400 → 560 сат; dust: ставка по умолчанию 10 → 2 sat/vB (вердикт по умолчанию теперь «Consolidate Now» — экономически
  честно, приватность на странице описана), `BTC_PRICE_DEFAULT` 73 000 → 50 000, в 5 локалях «&lt;546» → «ровно 546 или чуть больше».
- **Вывод с бирж** BTC: Kraken/OKX 0,000015, Binance 0,00002, Bybit 0,000057, KuCoin 0,00008 BTC (~$0,75–4) вместо «$5–25»;
  пример арбитража (не сходился: −$61 вместо «~$200») пересчитан формулой компонента, пресеты `ArbitrageCalculator` → цены декабря.
- ⚠️ Не тронуто: пример арбитража держит 0,20% тейкер (входные тарифы Kraken 0,80 / Coinbase 0,90); quickAnswer арбитража «~$20»
  против $24,95 по формуле; таблица gwei-конвертера начинается с 1 gwei (в 7× выше типичного).
- `deploy.sh --no-build` (IndexNow 140, чанки 200, sitemap 294/294 = 200, живые страницы и остров GasFee сверены). **OTA 1.7.17**
  (sha256 `17db9943…1cb34069`, ключ в 28 чанках; `updates.php`: 1.7.16 → 1.7.17, 1.7.17 → `{}`). **Следующая OTA — 1.7.18+.**

### Рыночный проход 10.12.2026 — BTC $65 000 → $50 000, ЗАДЕПЛОЕНО + OTA 1.7.16, запушено
- Цены 10.12 (CoinGecko/CoinPaprika): BTC ~$49 750 → примеры **$50 000**, ETH ~$1 497 → **$1 500**, SOL ~$61. Коммит `be0b0dbb2`:
  857 правок в 50 файлах, 41 слаг × 6 языков + 28 компонентов (дефолты, пресеты, пилюли 65000 → 50000), все производные
  пересчитаны формулой компонента. Делали 5 агентов параллельно → JSON `{file,old,new}` → применение одним скриптом с
  проверкой уникальности/пересечений (метод переиспользовать: агенты НЕ правят репо, общие i18n-файлы не конфликтуют).
- Перечитано по двум источникам: Strategy 853 000 BTC / mcap $30,13B → **mNAV 0,71**; Strive 44 210 BTC; реализованная
  капитализация $1,036T → **MVRV 0,97**; сложность 145,09T; what-if `SNAPSHOT_YEAR` 2026.94, TSLA 349. Metaplanet оставлен
  датированным (трекеры расходятся 35 102 vs 44 000 BTC). S21 безубыточен при ~$0,05/кВт·ч.
- Попутно исправлено (не цены): быстрый ответ position-size («$400 position» → 0,4 BTC), формула ликвидации perp в FAQ,
  20x на EN-странице ликвидации, таблица pip для ETH/SOL/XRP/DOGE (10–100× мимо), доходность в inflation-hedge (~35%/год).
- ⚠️ НЕ тронуто: уровни газа в gwei («1–3 Gwei current», «8–25 Gwei typical», L2 «$0,10–0,50») — отдельная проблема;
  FAQ майнинга es/pt/tr/hi/ru датирован октябрём (133T); FAQ on-chain «1,5–2,5 current neutral zone» при MVRV 0,97.
- `deploy.sh --no-build` (IndexNow 130, чанки 200, sitemap 294/294 = 200, живые острова сверены). **OTA 1.7.16** (sha256
  `53c6c59f…6b70ed4ee`, ключ в 28 чанках; `updates.php`: 1.7.15 → 1.7.16, 1.7.16 → `{}`). **Следующая OTA — 1.7.17+.**

### Kaspa месяц 55 — 06.12.2026 (задача `cryptocalk-kaspa-emission-2026-12` отработала В СРОК), ЗАДЕПЛОЕНО + OTA 1.7.15
- API 1.8354048 = `SUBSIDY_BY_MONTH_TABLE[55]` 1835404799 / 10 (div_ceil) = **1.83540480**; DAA 611 248 882 > 610 101 000.
  Коммит `73f4e66c6`, `deploy.sh --no-build` (IndexNow 13, чанки 200, sitemap 294/294 = 200, живые острова сверены с `?cb=`).
  **OTA 1.7.15** (sha256 `997e8442…9818d12d`, ключ в 28 чанках; `updates.php`: 1.0/1.7.14 → 1.7.15, 1.7.15 → `{}`).
  **Следующая OTA — 1.7.16+.** Монитор: value + `--verify` 2026-12-06 (бэкап `.bak-20261206-kaspa55`), dry-run due 0.
- Свитчер пере-выведен: KAS 0.005773009 (хешрейт 2.747e17, −19% к ноябрю), RVN 4.862774 (370 GH/s, −30%), ERG 0.003697359,
  ALPH 0.004524233, BTC 4.3328095e-7; **BTC $43 890 (было $65 230, −33%)**. **Рейтинг: на RTX 4090 теперь Ergo впереди RVN
  (<$0,005/день)**; S21 безубыточен при $0,045 (было 0,072), при $0,05 уже −$0,43. FAQ/проза 6 языков пересчитаны.
- ⚠️ Падение BTC до ~$43,9k НЕ разнесено по остальным калькуляторам (примеры на $65 000 из прохода 17.11) — нужен рыночный проход.
- 🗓 Следующая: **`cryptocalk-kaspa-emission-2027-01`** — 06.01.2027 10:00 NZDT (месяц 56, DAA 636 399 000 ≈ 04.01 11:00 UTC
  → 1.73239145). За несколько дней до срока проверить, что она ещё есть в `list_scheduled_tasks`.

### Зависимости + CI 17.11 — npm audit 0, actions v5, ЗАДЕПЛОЕНО + OTA 1.7.14
- CI падал с сентября ТОЛЬКО на шаге `npm audit --omit=dev --audit-level=high` (12 уязвимостей: astro, capacitor, vite, zod,
  undici, devalue…). `9596f6525`: всё в пределах semver (astro 7.4.12, capacitor 8.6.2, devalue 5.9.4). ⚠️ vite закреплён
  на верхнем уровне `~6.4.6`: `npm update vite` дедуплицирует vitest на vite 8 из astro, и тесты падают на разборе JSX.
  `d368b15ee`: actions/checkout и setup-node v4 → v5 (Node 24). CI зелёный; осталась лишь пометка про переезд ubuntu-latest.
- `deploy.sh --no-build` (IndexNow 117, чанки 200; текст 7 страниц = живой сайт до обновления, живые чанки = dist).
  **OTA 1.7.14** (sha256 `2205bd0a…c41951f`, ключ в 28 чанках; `updates.php`: 1.7.13 → 1.7.14, 1.7.14 → `{}`). **Следующая — 1.7.15+.**

### Grid-trading 17.11 (3-й прогон) — диапазоны под текущую цену, ЗАДЕПЛОЕНО + OTA 1.7.13, запушено
- `6d097cf1b`: дефолт и пресет BTC Tight Range 80–90k → **60–70k**, ETH Wide Swing 2 000–4 000 → **1 200–2 400**,
  SOL Volatile 100–250 → **40–100** (все три целиком выше спота: BTC ~64 550, ETH ~1 815, SOL ~71,7). quickAnswer на 6 языках
  пересчитан формулой компонента: шаг $500, **$3,84 за грид** после комиссий 0,1%, max ~$77. ⚠️ Годовая доходность в этом
  компоненте = `vol·(1−2·fee)/grids` — от диапазона НЕ зависит (2,99% и до, и после); проверять это перед «пересчётом» процента.
- Полный `deploy.sh` из `6d097cf1b` (CF purge, 294 прогреты, IndexNow 117, чанки 200), живые EN/ES/RU сверены с `?cb=`.
  **OTA 1.7.13** (sha256 `29de0449…542a4616`, 1295 html, ключ в 28 чанках; `updates.php`: 1.7.12 → 1.7.13, 1.7.13 → `{}`).
  **Следующая OTA — 1.7.14+.** origin/main = `6d097cf1b` (BTC-свип и gas запушены этим же пушем).

### Деплой 17.11 (2-й прогон) — gas-optimization + BTC-свип ЗАДЕПЛОЕНЫ + OTA 1.7.12
- ✅ Полный `deploy.sh` из main `0ac272221` (выполнила сессия BTC-свипа, ~15:01–15:34 NZDT): CF purge, 294 прогреты, IndexNow 115,
  чанки 200. Включает `e277189b1` (gas-optimization) и `66162e4fc` (BTC-свип: примеры $77 300/$73 700/$84 000 в 12 калькуляторах
  пересчитаны на $65 000, дефолты 77300 → 65000 в BitcoinUnitConverter/Lightning/FuturesBasis). Gas-страница сверена вживую с `?cb=`
  на 6 языках (новые цифры есть, 15 gwei / $2 400 — 0, экранированной разметки 0), чанк компонента отдаёт датированную подсказку.
- ✅ **OTA 1.7.12** (sha256 `8b5ae87a…5b2c8fb`, 1295 html, ключ CoinGecko в 28 чанках; gas-страница и BTC-свип внутри — проверено
  скачиванием бандла; `updates.php`: 1.7.10/1.7.11 → 1.7.12, 1.7.12 → `{}`). **Следующая OTA — 1.7.13+.**
- ✅ Запушено в origin/main 17.11 (`653470e23`, затем `6d097cf1b` — см. блок выше).

### Gas optimization 2026-11-17 — переписан под суб-гвей газ (ЗАДЕПЛОЕНО 17.11, OTA 1.7.12 — см. выше)
- Пресеты `GasOptimizationCalculator.tsx`: 15 gwei / ETH $2 400 → **0,14 gwei / $1 820** (base 0,131 + tip 0,013, eth_feeHistory
  1 025 блоков; ETH Coinbase/Kraken $1 818) + датированная подсказка под полем (новый ui-string × 5). Логика не менялась.
- Вся проза/FAQ/meta 6 языков пересчитана (gas × gwei × ETH). Замер 28 дней до 17.11 (201 728 блоков, drpc): медиана base fee
  **0,075 gwei**, выходные ≈ вдвое ниже будней (0,049/0,094), 00–08 UTC ~0,045 vs 15–17 UTC 0,23–0,34; >1 gwei — 3% блоков;
  **скачок 29.10 ~20:40 → 30.10 ~03:40 UTC, медиана ~29, пик 252,8 gwei**. Методика: feeHistory окнами по 1024 блока
  (publicnode режет 403 после 3 запросов — брать eth.drpc.org).
- 🔑 Главный рычаг теперь — чаевые: в 25 блоках ~¾ отправителей простых ETH-переводов платили tip ≥1 gwei (переплата 8–15×).
  L2 по квитанциям ERC-20: Arbitrum ~$0,002, Base ~$0,0007, OP ~$0,0001, zkSync ~$0,01, Polygon ~$0,001; L1 ~$0,01.
- Meta description врал «сравнение по часам» (калькулятор этого не делает) → переписан. Ссылка «Ethereum L1» → /mining-calculator/ убрана.
- ⚠️ PT-FAQ этого слага переписан С диакритикой; ветка `claude/intelligent-saha-84ba83` (диакритика, не в main) правит тот
  же блок — при её мерже брать ответы из main.

### CalkCheck #3 2026-11-17 (ещё 20 страниц) — ЗАДЕПЛОЕНО 17.11 + OTA 1.7.11
- ✅ `deploy.sh --no-build` из `3740f1760` (CF purge, 294 прогреты, IndexNow 82, чанки 200), живые страницы и чанки сверены с `?cb=`.
  **OTA 1.7.11** собрана во временном worktree на том же `3740f1760` (sha256 `415224fc…8e8f`, ключ в 28 чанках; `updates.php`:
  1.7.10 → 1.7.11, 1.7.11 → `{}`). origin/main = `3740f1760`. **Следующая OTA — 1.7.12+.**
  (Gas-страница `e277189b1`, тогда ещё не задеплоенная, уехала вторым прогоном 17.11 + OTA 1.7.12 — см. блок выше.)
Отчёт `AUDIT-2026-11-17.md`. Сборка 1294 стр., экранированной разметки 0, ключ в 28 чанках; виджеты pump.fun / inflation /
DePIN / rainbow проверены в браузере на локальной сборке.
- 🔴 **Баг расчёта pump.fun:** выпуск с кривой стоил фиксированные $69K при любой цене SOL. Кривая завершается при ~85 SOL
  (~793 млн токенов) = ~411 SOL капитализации ($63,7K при $155, $29,6K при $72). Теперь `GRADUATION_SOL = 85`; Raydium →
  PumpSwap (с 20.03.2025).
- 🔴 **Выдуманная статистика Mayer** (18% и 8% дней выше 2,4 на одной странице) → посчитано по CryptoCompare с 2011:
  >2,4 — 6,3%, <1,0 — 37%; пик 2021 ~2,85 (янв.), не 3,5. Метод переиспользовать: `histoday allData=true` с ключом из `.env`.
- 🔴 **Цены токенов DePIN завышены в 2–23×** (HNT $4,50 vs $0,233). ⚠️ Пара HNTUSDT на Binance мёртвая ($27 объёма, $4,67) —
  сверять HNT по Coinbase/Kraken/Gate.
- Инфляция по 8 странам (INDEC/TUIK/NBS/MoSPI/IBGE окт. 2026, BLS/ONS сент.), стейкинг (Lido API 2,34% нетто, DefiLlama),
  Pectra-слэшинг, капитализации/предложение BTC 20,1 млн, реализованная капитализация $1,08T (bitcoin-data.com).
- ✅ Вынесенное задачами закрыто 17.11: `/gas-optimization-calculator/` (`e277189b1`) и свип BTC $77 300/$73 700/$84 000 в
  12 калькуляторах + дефолты 3 компонентов (`66162e4fc`) — оба задеплоены 2-м прогоном, OTA 1.7.12.

### Монитор 2026-11-17 — KAS просрочен на 13 дней (задача пропала из планировщика) + planalto переехал
- ✅ **ЗАДЕПЛОЕНО 17.11 двумя прогонами `deploy.sh --no-build`** (1: `4dbe23fec` Kaspa; 2: + `24ea97e96` planalto →
  Câmara и `78d30ec42` рыночный проход; оба: CF purge, 294 прогреты, все чанки 200; IndexNow 13 и 48), живые страницы
  и чанки сверены с `?cb=`. **OTA 1.7.10** (sha256 `f63821e9…ce337a48`, ключ CoinGecko в 28 чанках; `updates.php`:
  1.7.9 → 1.7.10, 1.7.10 → `{}`). **Следующая OTA — 1.7.11+.** Запушено в origin/main 17.11.
- 🔴 **Задача `cryptocalk-kaspa-emission-2026-11` (на 06.11) ИСЧЕЗЛА из планировщика**: `list_scheduled_tasks` её
  не показывал, `list_task_runs` → «not found», а папка с SKILL.md осталась на диске. Не запускалась ни разу →
  сайт и приложение 13 дней показывали месяц 53 (2.06017223). Поймал календарный флаг DATA_HUB.
  Причина не установлена. **Урок: после создания задачи цепочки — за несколько дней до срока проверять, что она
  ещё есть в `list_scheduled_tasks`**, папка на диске ничего не доказывает.
- ✅ Шаг месяца 54 применён вручную 17.11: API 1.94454365 = `SUBSIDY_BY_MONTH_TABLE[54]` 1944543648 / 10 = DAA
  594 508 027 (m = 54,41). Свитчер пересчитан целиком (эмиссия / хешрейт, по два чтения): **рейтинг перевернулся —
  RVN лучший на всех GPU** (на 4090 впереди ERG < $0,01/день), BTC упал до **$65 230** (было $85 816 в снимке
  свитчера) → S21 безубыточен при $0,072/кВт·ч (было 0,096), при $0,08 уже −$0,70/день. FAQ/проза 6 языков,
  реестр (6 записей), чейнджлог, свежесть. Монитор: value + `--verify` (бэкап `.bak-20261117-kaspa54`).
- 🗓 Задача **`cryptocalk-kaspa-emission-2026-12`** — 06.12.2026 14:00 NZDT (месяц 55, DAA 610 101 000 ≈ 05.12 00:30
  UTC → 1.83540480), инструкция перенесена со всеми правилами + блок про исчезновение задачи.
- 🔴 **planalto.gov.br не отдаёт законы с 13.11.2026**: запущен «Novo Portal da Legislação»
  (`portaldalegislacao.presidencia.gov.br`), и ВСЕ адреса planalto (и сам новый портал) из-за рубежа отвечают
  BigIP `302 → gov.br/planalto` / 429 «Acesso Temporariamente Interrompido» — с Мака, с сервера и через r.jina.ai.
  Монитор хэшировал главную gov.br (14 тыс. симв. против 184 842) и пометил это «обрезанным рендером». ⚠️ Через
  3 таких прогона подряд гард усадки ПРИНЯЛ бы главную как новый базлайн. Источник `br.flat_rate` переведён на
  консолидированный текст Câmara `www2.camara.leg.br/legin/fed/lei/1995/lei-8981-…-normaatualizada-pl.html`
  (бэкап `.bak-20261117-planalto`); art. 21 перечитан: 15/17,5/20/22,5% — без изменений. Других доменов флота с
  planalto в мониторе нет. На сайте источник BR (реестр → блок «Where these numbers come from» на tax-calculator и
  /methodology/) тоже переведён на Câmara; `camara.leg.br` добавлен в `GOV_HOSTS` (`source-ledger.ts`), иначе
  `tierOf()` пометил бы закон как «secondary» — в `.leg.br` нет `.gov`.
- ✅ **Рыночный проход 17.11** (BTC $83 600 → ~$65 000, −22%): пересчитаны все производные, а не заменено число —
  фолбэки MiningCalculator (65 000 / 134.8T, ключ ui-string сменён, добавлены es/ru), Pizza, what-if (все 7 монет,
  SNAPSHOT_YEAR 2026.88, пресеты Nov 2025 / May 2026 по закрытиям Binance, TSLA 380), MSTR (850 849 BTC, mcap $43,5B →
  mNAV 0,79, пресеты Metaplanet $1,62B / Strive 43 404 BTC $2,72B, сценарии от NAV $55,3B), проза/FAQ 6 языков
  (mining quick answer: S19 XP при $0,06 уже в минусе; EN mining: S21 окупается ~64 мес. вместо 32; пенсия 19/26 BTC;
  ETH ICO $607M ≈ 6 100x). Датированные снимки (mNAV по EV на 13.10, сложность ~133T в окт.) оставлены как есть.

### CalkCheck #2 2026-10-13/14 (ещё 20 страниц) — ЗАДЕПЛОЕНО 14.10 + OTA 1.7.9
Отчёт `AUDIT-2026-10-14.md`. Сборка 1294 стр., экранированной разметки 0; виджеты проверены в браузере на локальной сборке.
- 🔴 **Два бага расчёта:** card-cashback — пресет Crypto.com брал подписочный рибейт за 100% кэшбэка ($11 052/год),
  10-летняя стоимость компаундила все 10 лет с первого дня (×2). what-if — «текущие» цены были майским снимком
  (API-вызова нет вообще), годы владения = `2026 − year` целыми.
- 🔴 **Класс «снимок подан как сегодня»** (повторяется каждый проход): what-if, фолбэки майнинга ($77,300 в блоке
  источников рядом с живыми $83,565), пицца. Лечение по сути — показывать дату снимка рядом с цифрой (не сделано).
- 🔴 **Локальные FAQ — независимые редакции:** у одной карты Gemini лимит был «$200 кэшбэка» (EN), «без лимита»
  (PT/RU), «$200 трат» (TR); Fold в RU — «BlockFi, возрождённый в 2026». Правка каждого языка по своим числам.
- Рынок/протокол на 13.10.2026 (переиспользовать): BTC $83,600 · ETH $2,510 · difficulty 132.7T (~950–1,000 EH/s) ·
  газ ~0.1 Gwei, лимит блока 60M · Lido stETH 2.25% net (~2.5% gross) · T-bills 4.05–4.31% · Kraken Pro $0+ 0.40/0.80 ·
  Coinbase Advanced US entry 0.50/0.90 (с 16.09.2026, таблица только под логином) · Pectra: штраф слэшинга 1/4096.
- ✅ **Выкачено одним деплоем 14.10 (main `309a055d9` = a11df1062 + этот проход + ветка how/seo-ext `affectionate-heyrovsky`, 37 общих абзацев сведены: их формулировки + мои цифры).** `deploy.sh` полный: CF purge, 294 URL прогреты,
  IndexNow 247, все чанки 200; живые страницы проверены с `?cb=`. **OTA 1.7.9** (sha256 `b21980fb…84bc362`, ключ CoinGecko
  в 28 чанках; `updates.php`: 1.7.8 → 1.7.9, 1.7.9 → `{}`). **Следующая OTA — 1.7.10+.** Запушено в origin/main 14.10.
- ⏸ 19 PT-FAQ без диакритики — отдельная задача (запущена 14.10).

### Проза vs компонент 2026-10-13 — how/inputs ЗАДЕПЛОЕНО + OTA 1.7.7; seo-ext в ветке, НЕ задеплоено
- **how/inputs** (`ae23f6436`, отчёт `AUDIT-2026-10-13-how-inputs.md`): 105 из 128 калькуляторов описывали
  несуществующие поля/выходы, 1 436 абзацев на 6 языках переписаны. `deploy.sh --no-build` из основного чекаута 13.10
  (~22:52; CF purge, 294 прогреты, IndexNow 220, чанки 200; живые страницы сверены с `?cb=`). **OTA 1.7.7**
  (sha256 `67c579ea…6efa3589`, ключ в 28 чанках; `updates.php`: 1.7.6 → 1.7.7, 1.7.7 → `{}`). **1.7.8 занята** сессией
  eloquent-hypatia (ASIC/GPU/Worker/DOGE поверх main), **1.7.9** — сессией infallible-blackburn (из main после
  fast-forward до `a11df1062`) → OTA для seo-ext — **1.7.10+**; перед публикацией POST в `updates.php` с последней
  версией и объявить номер остальным сессиям.
- **seo-ext** (`1911ee6f4`, ветка `claude/affectionate-heyrovsky-ba7018`, отчёт `AUDIT-2026-10-13-seo-ext.md`): 8
  нижних секций, 1 065 абзацев в 90 слагах; asic-mining исключён (переписан в `claude/infallible-blackburn-ce8d67`).
  ✅ 14.10 main (`a11df1062`: Worker, ASIC, DOGE) вмержен в ветку (`4c597ca02`) — ветка = main + 6 коммитов, main
  перематывается на неё fast-forward'ом. Деплой/OTA — только после того, как сессия eloquent-hypatia отчитается о
  своём деплое и OTA 1.7.8; номер OTA для этой ветки — 1.7.10+ (1.7.9 занята).
- ✅ Блоки не по теме переписаны по решению владельца (13–14.10): `compound-calculator` (было про плечо → начисление
  крипто-доходности, `11741a38b`) и `nft-profit-calculator` (было про редкость NFT → чистая прибыль после комиссии,
  роялти и газа, `b2f1ab3ee`); все цифры прогнаны через формулу компонента. Попутно (`e6c595608`): EN-страница
  nft-profit (рукописная) — пресеты комиссий калькулятора вместо OpenSea 2,5% / SOL / X2Y2 (OpenSea 0,5 → 1% с
  15.09.2025 по его developer changelog; X2Y2 закрыт 30.04.2025); FAQ compound-calculator: дневная vs месячная
  капитализация ≈0,01–0,1 п.п. при 5–15% и ≈10 п.п. при 100% (было «0,1–0,3%» и «~6%»).
  ⚠️ Комиссии Blur/LooksRare по источникам противоречивы — на странице НЕ утверждаются как факт, только пресеты.
- 🔧 Метод (переиспользовать): правки как JSON `{slug,lang,field,idx,old,new}`, применение скриптом с поиском литерала
  в блоке slug→lang→section (бэктик / `"…"` с `\"` / `\'`), затем ребандл esbuild и сверка «все new на месте, остальные
  абзацы побайтно равны»; после сборки — `grep -rl '&lt;a href' dist` и скан мёртвых внутренних ссылок по `dist`.
  Локальные href вида `/hi/crypto-…/` в прозе НЕ локализуются `localizeLinks()` (он берёт только односегментные пути) —
  писать только английский слаг.

### CalkCheck 2026-10-13 (20 страниц, ручной проход актуальности) — ЗАДЕПЛОЕНО + OTA 1.7.6
Отчёт `AUDIT-2026-10-13.md`. Коммит `008227cbf`, `deploy.sh --no-build` 13.10 (CF purge, 294 URL прогреты, IndexNow 70,
все чанки 200); проверено на живом сайте с `?cb=`: правки на месте, **294/294 URL = 200**, экранированной разметки 0.
**OTA 1.7.6** (sha256 `b90f3cf8…ade5154`, ключ CoinGecko в 28 чанках; `updates.php`: 1.7.5 → 1.7.6, 1.7.6 → `{}`).
**Следующая OTA — только 1.7.7+.** Монитор: `ca.brackets` (значение = шкала 2026) и два ключа освобождения США
отмечены `--verify` 2026-10-13 (бэкап `.bak-20261013-calkcheck`).
- 🔴 **Класс «экранированная разметка» (самая массовая находка):** `LocalizedCalculatorPage.astro` выводил
  абзацы seo-content/seo-ext как `<p>{p}</p>`, а в них 1 735 внутренних `<a href>` → читатель видел сырой код на
  каждой шаблонной странице с марта (`9325f042d`). Тот же баг: `footer` в локальных /updates/ и `<strong>` на 5
  локальных /privacy/. Лечится хелперами `renderProse()` / `renderInline()` — экранировать всё, вернуть только
  same-site `<a>` / `<strong>`,`<em>`. **Проверка после любой правки шаблона:** `grep -rl '&lt;a href\|&lt;strong' dist` = 0.
- 🔴 **Живой фид майнинга мёртв:** ASIC и GPU тянут whattomine через `api.codetabs.com` (таймаут 20 с) и
  `corsproxy.io` (403 keyless_legacy_url) — каждый посетитель видит «Failed to fetch…» и майские фолбэки. Нужен
  серверный прокси. Методология больше не утверждает обратного. KAS-ролловер это не затрагивает (значение в коде).
  ✅ **Починено в тот же день (НЕ задеплоено):** `GET /api/whattomine?kind=asic|gpu` в существующем Worker
  (`functions/api/whattomine.js`). PHP не подходил: маршрут Worker'а `cryptocalk.com/api/*` перехватывает ВСЁ под
  `/api/`, файл на хостинге туда не дойдёт. Фид выбирается по имени (не URL); Cache API 10 мин, при падении
  whattomine — stale-копия до 24 ч, не-JSON не кэшируется; CORS только сайт + `https://localhost` (Android).
  Клиент — `src/utils/whattomine.ts`: в приложении (`data-native`) зовёт `https://cryptocalk.com/api/…` абсолютно.
  Фолбэк = плашка «Showing network data from <дата>» (`NETWORK_SNAPSHOT_DATE` в обоих компонентах).
  🔴 Попутно: в GPU-снимке `networkHashrate` стояли числа масштаба GH/s в поле MH/s (ETC 200 000 при живых
  146,8 млн, ERGO, KAS так же) → доход GPU завышен ~700–1 100× (RTX 4090 на ETC $57/день вместо ~$0,07), и это
  видел КАЖДЫЙ посетитель, пока прокси были мертвы. Снимки обоих компонентов обновлены на 13.10.2026. Kaspa
  есть только в `asic.json` — GPU-калькулятор теперь берёт её оттуда (раньше живой путь её не обновлял).
  ⚠️ Деплой Worker'а: `wrangler deploy` (заливает `dist/` как ассеты контакт-страниц — тот же `dist`, что ушёл
  по FTP). Текущий логин wrangler — только `account (read)`/`user (read)`: и `dev --remote`, и deploy упадут,
  нужен `wrangler login` с правами Workers. Не проверено с edge: принимает ли whattomine запросы из Workers —
  первая проверка после деплоя: `curl -sD- 'https://cryptocalk.com/api/whattomine?kind=asic' -o /dev/null`
  (200 + `x-cache: MISS`, повтор — `HIT`). Если 502 — калькуляторы просто покажут датированный снимок.
  ⚠️ Не чинил: ASIC-формула для Equihash (Z15) делит на `difficulty·2³²`, а у Zcash сеть = difficulty·2¹³/время
  блока (сверено с nethash whattomine) → доход ZEC занижен в 2¹⁹ раз, Z15 всегда «убыточен» (−$2,90 = ровно
  электричество). И пресет Antminer D9 = `1770` при множителе X11 1e6 (MH/s), а D9 — 1,77 TH/s → доход DASH
  занижен в 1000×. Обе дыры видны в таблице сравнения ASIC на живых данных.
- 🔴 **Регуляторное в коде:** шкала Канады в `TaxCalculator.tsx` была смесью 2022/2024 и 15% → CRA 2026
  (14% до $58,523 …). Остальное — DATA-1: виджет чинили в июне, а таблицы/FAQ/quick answers под ним — нет
  (UK 18/24, FR 31,4, IT 33, BR 15–22,5, KR ₩2,5M, NL €59 357, US $15M/$19k на 6 языках).
- 🟡 Баги: ETF-герой всегда $0 (тикер `BTC` → `BTC-DIRECT`); «Lowest-Fee ETF» был захардкожен; таблица цен после
  халвингов врала в 5 ячейках в 2–4 раза; ASIC-проза завышала прибыль в разы; Lightning сравнивал с 200 sat/vB;
  MSTR-пресет «May 2026» был декабрём 2024 (сейчас ≈0,89× по капитализации).
- ⚠️ Не чинил: «How to use / inputs» описывают несуществующие поля на 9 из 20 страниц (класс на весь сайт);
  пресеты crypto-inheritance (плоские 40% без порога); противоречие wash-sale в TLH; «~850 EH/s / ~145T (mid-2026)»
  в ~40 строках других майнинг-страниц (датировано, ~15% мимо — обновить рыночным проходом).
- 🔔 Корея: задача `cryptocalk-korea-crypto-tax-2027-check` на 29.12.2026 (старт 22% с 01.01.2027 под давлением 4-й отсрочки).

### Монитор 2026-10-13 — снова KAS, значение ВЕРНО, но октябрьский ролловер оборвался на середине
- Флаг: тот же `COINS.KAS.blockReward / blockTime` (market, 33 дня от отметки 10.09). Значение
  **2.06017223 верно**: сеть в месяце 53 (DAA 564 459 164 при границе 557 505 000),
  `SUBSIDY_BY_MONTH_TABLE[53]` = 2060172230 → div_ceil(10) = 2.06017223 = API = код = реестр = живой
  остров `/gpu-mining-calculator/`. Правок кода нет, деплоя сайта нет.
- 🔴 **Причина флага — оборванный прогон, а не протухшее значение.** Задача
  `cryptocalk-kaspa-emission-2026-10` (06.10) применила шаг, закоммитила `3dd0dcf94`, запустила
  35-минутный деплой в фоне и позвала `ScheduleWakeup`, чтобы его дождаться. **В сессии
  scheduled-задачи `ScheduleWakeup` не будит** (он только для `/loop`) — прогон заснул навсегда.
  Деплой дошёл сам, а всё, что стояло ПОСЛЕ него, молча не случилось:
  1. **OTA 1.7.5 не вышла** — приложение месяц показывало KAS 2.18267645, сентябрьские доходности
     свитчера и FAQ «→ 2.06017223 около 5 октября» (живой манифест был 1.7.4 от 10.09).
  2. **Ноябрьская задача не создана** — цепочка ежемесячных задач порвалась; месяц 54 наступает
     ~04.11 14:00 UTC, и без задачи значение протухло бы.
  3. **Монитор не узнал о новом значении** — в конфиге оставалось 2.18267645 и отметка 10.09; отсюда
     и сегодняшний «просроченный» флаг.
- ✅ **Доделано 13.10.2026:** OTA **1.7.5** из `3dd0dcf94` (ровно то, что в проде; sha256
  `a54cbfaf…7a6b2e`, ключ CoinGecko в 28 чанках, KAS 2.06017223, свитчер `dailyPerHash` 0.005483011;
  `updates.php`: 1.7.4 → 1.7.5, 1.7.5 → `{}`). Монитор: `value` → 2.06017223, `--verify` 2026-10-13
  (бэкап `.bak-20261013-kaspa53`). Задача **`cryptocalk-kaspa-emission-2026-11`** создана на
  06.11.2026 10:00 NZDT (~31 ч после границы месяца 54 = DAA 583 803 000 → 1.94454365).
  Реестр в репо НЕ трогал: там честная сверка от 06.10, а так бандл OTA собран из того же коммита, что
  на сайте.
- 🔑 **Что изменено в ноябрьской задаче против октябрьской (переносить дальше дословно):**
  (1) **перепланирование (шаг 4) и отметка монитора (шаг 9) — ДО долгого деплоя**, сразу после
  верификации: оборванный прогон больше не рвёт цепочку и не оставляет монитор в неведении;
  (2) прямой запрет `ScheduleWakeup` — ждать деплой через уведомление фоновой Bash-задачи;
  (3) версия OTA не захардкожена — определяется POST'ом в `updates.php` с `version_name: "1.0"`;
  (4) адрес DATA_HUB — `ssh ovh-datahub` (15.235.166.95; старый 38.180.249.10 заморожен с 12.09);
  (5) текущие цифры FAQ/прозы свитчера из прогона 06.10 и Q6 на месяц 55 (1.83540480, ~05.12).
- ⚠️ Грабля на будущее: `ps | grep deploy.sh` в этот день нашёл ЧУЖОЙ `deploy.sh` (FINANCE/SPR,
  smartzaim). Конфликт — только сборка/деплой в ЭТОМ репо; проверять `lsof -a -p <pid> -d cwd`.
  Попутно: `ps` показывает пароли из командной строки lftp у соседних проектов — в отчёты не копировать.

### Монитор 2026-09-10 — 1 календарный флаг (market), значение ВЕРНО, 0 правок кода, БЕЗ деплоя
- Флаг: `COINS.KAS.blockReward / blockTime`, единственная market-константа домена. **Просрочка была
  бухгалтерской, а не содержательной**: у константы не было своей отметки сверки, поэтому возраст
  считался от доменного базлайна `baseline_verified: 2026-07-20` — 52 дня при интервале `market` = 30,
  хотя сентябрьский шаг применён 05.09. Лечится `--verify`, а не правкой значения.
- ✅ **Значение подтверждено побайтно по САМОМУ КОНСЕНСУСУ, а не по API.** Источник переведён
  `api.kaspa.org` → `kaspanet/rusty-kaspa`, `consensus/src/processes/coinbase.rs`:
  `SUBSIDY_BY_MONTH_TABLE[52] = 2182676446` сомпи, в конструкторе делится на BPS через `div_ceil`
  → `218267645` сомпи = **2.18267645 KAS/блок** — ровно то, что стоит в коде. Тот же файл закрывает и
  `blockTime`: Crescendo поднял BPS 1→10, значит 0.1 с. Независимая проверка по цепи: virtualDaaScore
  531 389 521 → 535 828 153 между чтениями 05.09 и 10.09 = **10.0 DAA/с**.
- 🔑 **Границы месяцев теперь ТОЧНЫЕ, а не подогнанные** (переиспользовать каждый месяц вместо
  float-решения `m = -12·log2(x/44)`). Из mainnet-параметров: `deflationary_phase_daa_score` =
  `15778800 − 259200` = **15 519 600**, `crescendo_activation` = **110 165 000**, `SECONDS_PER_MONTH`
  = **2 629 800** (365,25/12 суток). Отсюда
  `месяц = ((crescendo − defl)/1 + (daa − crescendo)/10) / 2 629 800`.
  Месяц 52 открылся на DAA **531 207 000** — а чтение 05.09 было сделано через **5,07 ч** после этой
  границы. Именно это подтверждает вывод, а не просто «подходит».
  ⚠️ Месяц 53 открывается на DAA **557 505 000**, ~**2026-10-05 03:30 UTC** → **2.06017223**
  (`2060172230` сомпи ÷ 10 — это ТОЧНОЕ табличное значение, не прогноз). Задача
  `cryptocalk-kaspa-emission-2026-10` стоит на 2026-10-06 04:00 UTC, т.е. через ~24 ч после шага —
  verify-first соблюдён.
- 🔴 **В конфиге монитора висела фальшивка**: у KAS `source_url` указывал на minerstat, а `value` —
  `blockReward ~55, blockTime 1`. Оба поля неверны (minerstat по KAS даёт аномалию ~55, а blockTime 1
  — это до Crescendo). Никто её не замечал, потому что константа календарная и `sources{}` её не
  хэширует, — но ровно из такой записи вырастает «сверка» по мусорному числу. Вычищено, проставлен
  `last_verified: 2026-09-10` (бэкап `cryptocalk-monitor-config.json.bak-20260910-kaspa`).
- 🔴 **Ловушка CLI, на которую наступил сам** (общефлотовая, починена, бэкап
  `.bak-20260910-dryrunfilter`): `--verify` принимает ДОМЕН, а фильтр `--dry-run` сравнивался только с
  ИМЕНЕМ ФАЙЛА конфига. Поэтому `--dry-run cryptocalk.com` не выбирал ничего, печатал
  «0 доменов; состояние не трогалось» и выходил с кодом 0 — **неотличимо от чистого прогона, где нечего
  проверять**. Теперь фильтр матчится и на `domain`, а несовпавший фильтр — это ошибка с перечнем
  доступных сайтов, а не тишина, выданная за здоровье.
- ⚪ `migrated: 30` в dry-run — НЕ дрейф: 2026-09-09 12:09 UTC схема поднята `val4→val5` (чужая
  сессия, фикс границы тега внутри числа), а недельный прогон cryptocalk прошёл до этого и записал
  val4. Следующий боевой прогон поглотит миграцию молча, как и задумано.
- 📌 **Правка реестра НЕ задеплоена намеренно.** Значение не менялось; в проде поедет вместе с
  октябрьским ролловером Kaspa (06.10) — на `/methodology/` и в блоке «Where these numbers come from»
  сдвинется дата «Last verified» 05.09 → 10.09 и хост источника на `github.com/kaspanet/rusty-kaspa`.
  До тех пор живой сайт показывает 05.09 / api.kaspa.org — это правда, просто предыдущая.
- ✅ **Побочная находка ЗАКРЫТА 10.09.2026** (была: «`MiningCoinSwitcherCalculator.tsx` до сих пор
  предлагает FLUX как GPU-монету»). Разобрано отдельным проходом — см. блок
  «Switcher 2026-09-10» ниже.

### Switcher 2026-09-10 (второй проход) — dailyPerHash выведен из СЕТЕЙ, рейтинг снова перевернулся, FAQ починен (задеплоено + OTA 1.7.4)
- 🔴 **Утренняя правка цен была НЕполной, и это класс ошибок, а не частный случай.** Она исправила,
  «сколько монета стоит», но не тронула `dailyPerHash` — «сколько монет добывает железо». Сверка с
  живыми сетями: **ERG 1,4× · RVN 4,55× (занижено) · ALPH ~47× · KAS ~500×**. Рейтинг остался
  неверным: **лучшая GPU-монета — RVN**, а она стояла ТРЕТЬЕЙ. Дневной нетто выглядел правдоподобно
  только потому, что при $0,10/кВт·ч счёт за электричество ($1,08) топит выручку любого альткоина.
- 🔴 **KAS и ALPH перестали быть GPU-монетами** — обе сети заняты ASIC. Kaspa: хешрейт сети
  3,236e17 H/s, Antminer KS7 = 40 TH/s против 1,79 GH/s у 4090 (в ~22 тыс. раз). Поэтому видеокарта
  добывает **$0,0004/день на KAS и $0,0007/день на ALPH** — на ТРИ порядка меньше RVN ($0,55).
  Оставлены в таблице сознательно: увидеть отставание — и есть полезный ответ на «направить ли карту
  на Kaspa», а прежние константы показывали почти-ничью.
- 🔑 **Метод (переиспользовать): `dailyPerHash` = дневная эмиссия сети / хешрейт сети**, по ДВА
  независимых чтения на цепь. BTC — difficulty (mempool.space == blockchain.info), `1/(D×2³²)×86400×3,125`.
  KAS — `api.kaspa.org/info/hashrate`, сверено с `difficulty × 2 × 10 BPS`. RVN — whattomine + 2miners.
  ERG — whattomine + нода `api.ergoplatform.com/info` (сходятся до 0,4%).
  ⚠️ **ALPH — награды за блок НЕТ в готовом виде**: считать по разнице `total` в
  `backend.mainnet.alephium.org/infos/supply` за соседние сутки (23 215 / 23 537 / 24 137 ALPH →
  ~23 630/день). Спот-коинбейз одного блока (0,1433 ALPH × ~131 700 блоков/сут) даёт лишь порядок.
- 🔴 **minerstat внутренне противоречив — не брать его цифры поштучно.** Две записи отвергнуты:
  RTX 4090 KAWPOW **120 MH/s** (её же соседи по семейству ProgPoW — MeowPow/ProgPow/FiroPoW — стоят
  64–68, а KawPow упирается в память, у 4090 всего 1,08× ПСП от 3090; 2CryptoCalc даёт 65) и
  RTX 4080 Blake3 **3,6 GH/s** (выше её же 4090 = 2,8, физически невозможно). **Проверка, которая это
  ловит: сравнить алгоритм с СОСЕДНИМИ алгоритмами той же карты и с той же картой прошлого поколения.**
  Остальное — среднее minerstat (замеры от 2026-08-29) и 2CryptoCalc.
- 🔴 **Единицы врали, и это было невидимо**: в `HARDWARE.hashes` лежали MH/s под подписью `GH/s`
  (kaspa 1450, ergo 320). `hashUnit` **в самом калькуляторе не рендерится нигде**, поэтому ошибка
  жила незаметно — но реестр печатает эти строки в блоке «Where these numbers come from», то есть
  пользователю. KS5 стоял **29 TH/s — такой машины не существует** (KS5 = 20 TH/s @ 3150 Вт,
  KS5 Pro = 21); исправлено вместе с мощностью 3000 → 3150 Вт.
- ✅ **FAQ (`calculator-faq.ts`) ПОЧИНЕН на 6 языках** — снят флаг «не чинить без реальных данных»
  из блока ниже. Было: PT обещал $1,50–3,00/день, ES $0,80–2,50, BTC по $60 000 (реально ~$78 000),
  RU/HI/TR звали майнить **FLUX, ETC и Radiant**. Тем же проходом — `quickAnswer` и два абзаца
  доходности в `calculator-seo-content.ts` / `calculator-seo-ext.ts`.
- ⚠️ **UI-строка про «illustrative network difficulty» заменена**: сложность теперь реальная
  (датированный снимок), иллюстративной осталась только цена. Ключ строки сменён — правился и в
  компоненте, и в 5 локалях `ui-strings/*.ts`.
- **Новые пороги безубыточности** (номинальная мощность, пул 1%): RTX 4090 **$0,050**/кВт·ч ·
  4080 $0,049 · 3080 $0,056 · **3090 $0,064** (самая терпимая к дорогой энергии из четырёх: KawPow
  упирается в память, поэтому 3090 почти догоняет 4090 при −100 Вт) · **S21 $0,091** · **KS5 $0,055**.
  При $0,10/кВт·ч в минусе всё: 4090 −$0,54 · S21 −$0,77 · KS5 −$3,41. S21 при $0,08 → **+$0,91**.
- **`source_url` у этих записей остаётся `null` НАМЕРЕННО**: `tierOf()` пометил бы whattomine или
  mempool.space как «secondary — queued for re-verification», то есть ложным обвинением в адрес
  живого состояния сети. Тир **market** («Live market data or model assumption») — честный; вывод и
  источники живут в `notes`.
- ✅ **Задача `cryptocalk-kaspa-emission-2026-10` переписана 10.09.2026** — старая версия после этого
  прохода стала опасной в трёх местах: (1) велела МАСШТАБИРОВАТЬ `dailyPerHash` на `2^(-1/12)` от
  «0.0036492, модель с зафиксированной сложностью» — теперь это `эмиссия / хешрейт`, и задача
  пере-выводит его по двум чтениям хешрейта (`api.kaspa.org/info/hashrate` + `difficulty × 2 × 10`), а
  заодно остальные четыре монеты и цены; (2) считала последней OTA **1.7.2** — прогон взял бы 1.7.3,
  «опубликовал» бы её, и устройства на 1.7.4 ничего бы не получили; теперь база **1.7.4**; (3) не знала
  про FAQ: **Q6 на 6 языках датирован** («2.18267645 сейчас → 2.06017223 около 5 октября») и устаревает
  ровно на этом шаге — задача обязана его прокатить. Плюс предполётная проверка worktree (4 симлинка +
  ключ в `dist/` ≥ 28 чанков), запрет ждать деплой через `pgrep`-цикл и заметка про CF-кеш манифеста.
  Всё это велено переносить в следующую задачу дословно.
- 🔴 **Грабля worktree (общефлотовая): ЧЕТЫРЕ гитигнорных файла живут только в основном чекауте, и
  без каждого что-то ломается МОЛЧА, с exit 0.**
  1. `.ftp-credentials` — `deploy.sh` (`cd "$(dirname $0)/.."`) печатает `❌ not found` и выходит 0,
     не залив ничего.
  2. `.cf-credentials` — деплой проходит без purge Cloudflare.
  3. `scripts/ota.env` (`OTA_FTP_DIR="ota.cryptocalk.com"`) — без него `ota-publish.sh` берёт дефолт
     `ota.cryptocalk.com/httpdocs`, который сайт **не отдаёт**: `mkdir -p` создал там посторонний
     каталог, бандл лёг мимо, а старый скрипт напечатал «Published». Реальный docroot OTA на FTP —
     `ota.cryptocalk.com/` (там `updates.php`, `bundles/`, `manifest/`). Каталог
     `ota.cryptocalk.com/httpdocs/` — мусор этого прогона (создан 10.09 20:49, 28 МБ), не обслуживается.
  4. `.env` (`PUBLIC_COINGECKO_API_KEY`, `PUBLIC_CRYPTOCOMPARE_API_KEY`) — Vite вшивает их при сборке,
     а `import.meta.env.X || ''` без файла даёт ПУСТОЙ ключ в **29 калькуляторах с живыми ценами**.
     Сайт и OTA 1.7.3 ушли без ключа. Не поломка (CoinGecko с пустым `x_cg_demo_api_key=` отвечает
     200), а деградация до публичных лимитов — поэтому глазами не видна. Поймано сравнением с бандлом
     1.7.2, собранным из main: там ключ в 28 из 29 чанков, в сборке worktree — в 0.
     ✅ **Исправлено в тот же день**: `.env` пролинкован, пересборка (ключ снова в 28 чанках), повторный
     деплой (0 ретраев, ключ подтверждён в живом чанке) и **OTA 1.7.4** (sha256 `530196d8…7502ba`,
     ключ в 28 чанках бандла; `updates.php` раздаёт 1.7.4 версиям 1.7.2 и 1.7.3). Бандл 1.7.3 был без
     ключа и успел раздаваться — поэтому 1.7.4, а не перезапись 1.7.3.
  **Перед сборкой/деплоем из worktree:** `for f in .ftp-credentials .cf-credentials .env scripts/ota.env;
  do ln -sfn /Users/konstantin/Projects/CRYPTOCALK/$f $f; done` (симлинки, не копии секретов), а после
  сборки — `grep -lF "$KEY" dist/_astro/*.js | wc -l` должно быть > 0.
- 🔴 **Проверять эффект, а не код возврата — за день трижды.** `ota-publish.sh` печатал «Published»
  безусловно; теперь сверяет живой бандл (200) и манифест (версия + checksum). Вторая ловушка там же:
  **`ota.cryptocalk.com` за Cloudflare, и `manifest/crypto.json` кешируется на ребре**
  (`cf-cache-status: HIT`, age ~19 мин) — проверка без cache-buster видит ПРОШЛУЮ публикацию и валит
  успешную. Устройствам кеш не мешает: `updates.php` читает манифест на сервере, поэтому истину об OTA
  даёт POST в `updates.php`, а не GET манифеста.
- ⚠️ `pgrep -f "scripts/deploy.sh"` в цикле ожидания матчит САМ цикл (его командная строка содержит ту
  же подстроку) — ожидание становится вечным. Ждать по маркеру в логе, по PID (`kill -0`) или запускать
  скрипт на переднем плане фоновой задачи.
- ⚠️ Не править скрипт, пока он выполняется: bash дочитывает файл по ходу и после правки читает со
  сдвигом — поймано `line 107: very: command not found` посреди публикации OTA.
- ⚪ 132 × `mirror: Fatal error: max-retries exceeded` в логе деплоя 10.09 оказались безвредными —
  lftp дотянул всё сам: прогон sitemap дал 294/294 = 200. Судить по прогону, а не по числу ошибок.

### Switcher 2026-09-10 — FLUX убран, ВСЕ цены протухли, рейтинг был перевёрнут (задеплоено + OTA 1.7.2)
- **FLUX перепроверен по первоисточникам ДО правки, тремя уровнями** (не по промпту): релиз-ноты
  `fluxd v9.0.0` («Activation height (mainnet): 2,020,000», «No external PoW miners»); анонс
  RunOnFlux (14 FLUX: 1 Cumulus / 3.5 Nimbus / 9 Stratus / 0.5 фонд); и **сама цепь** — на высоте
  2 937 264 coinbase платит ровно 14 FLUX на те четыре адреса, **выхода майнеру нет вообще**,
  интервал блоков 30 с, difficulty ~0,032. Убран из `COINS` + `flux:` из всех 4 видеокарт.
- 🔴 **Главная находка не FLUX, а ЦЕНЫ. `git blame`: вся таблица откалибрована 29.05.2026 и с тех
  пор не обновлялась ни разу** (104 дня). Компонент **не делает ни одного сетевого запроса** —
  это ровно те цифры, что видит пользователь. Дрейф: BTC 1,3× · KAS 5,0× · RVN 7,3× · ERG 4,4× ·
  **ALPH 34×**. Так как страница существует, чтобы **РАНЖИРОВАТЬ** монеты, неравномерный дрейф
  **перевернул рейтинг**: было «KAS +$0,11/день, Profitable», ALPH второй — стало **ERG −$0,84/день**,
  ALPH последний. То есть ошибка была не «цифры великоваты», а «советуем не ту монету».
- 🔑 **KAS `dailyPerHash` 0.0045977 → 0.0036492 выведено, а не подобрано**: калибровка 29.05 попала в
  месяц эмиссии 48 (`44 × 2^(-48/12)` = 2.75 KAS/блок при 10 BPS), месяц 52 даёт 2.18267645, значит
  масштаб ровно `2^(-4/12)` = 0,7937005. Месяц 53 → **0.0034444** (`× 2^(-1/12)`).
- 🔴 **Почему протухло именно здесь: константа ПРОИЗВОДНАЯ.** Задача `cryptocalk-kaspa-emission-*`
  вела только `GpuMiningCalculator.tsx` и полагалась на «grep по старому числу» — но `2.18267645`
  в файле свитчера **не встречается вообще**, там свой пересчитанный `dailyPerHash`. Поэтому
  ежемесячный ролловер honest-работал 4 месяца подряд и все 4 раза проходил мимо. Задача переписана
  на **ДВЕ поверхности** с явным «открой файл по имени, а не грепом».
- 🔴 **Тот же класс «сайт врёт о себе», ещё 3 места** (все правлены на 6 языках): проза в
  `calculator-seo-content.ts` обещала «six coins … FLUX (ZelHash)»; `calculator-seo-ext.ts` обещал
  «clearly positive» доход у ASIC и «near break-even» у GPU; meta-description в `.astro` заявлял
  **«Live difficulty + price»**, хотя живого нет ничего. Заменено измеренными точками безубыточности:
  **4090 ~$0.02/кВт·ч, S21 ~$0.08, KS5 ~$0.05** (при $0,10 в минусе всё).
  ⚠️ Попутно выяснено: `description` в `src/pages/*.astro` для этой страницы **мёртвый** —
  побеждает `src/i18n/calculator-meta.ts`. Ложная строка про «Live» в прод не попадала; проверять
  по живой странице, а не по `.astro`.
- 🟡 **Найдено правкой цен**: «Switching advantage vs #2» печатал `(0.0%)`, когда монета №2 сама в
  минусе (`advantagePct` гардился нулём). Рядом с реальным «+$0,05/день» это читается как «нет
  разницы». Теперь процент **опускается**, когда база отрицательная; при положительной — возвращается
  (проверено в браузере: при $0,01/кВт·ч показывает 59,2%).
- **Реестр 101 → 108, свитчер 2 → 9 записей** (5 монет + GPU-таблица + KS5 + removed-FLUX).
  `source_url` у них намеренно `null` → тир **market**, иначе `tierOf()` пометил бы рыночную цену
  как «secondary guide — queued for re-verification», т.е. ложным обвинением. Значения рендерятся
  на самой странице в блоке «Where these numbers come from» — проверено.
  ⚠️ **Тождество «22 unverified == 22 is_regulatory:false» больше не держится**: новые рыночные
  записи несут настоящий `verified_date`, потому что их реально сверяли по двум источникам.
  ⚠️ Грабля рендера: `shortValue()` вставляет разделитель разрядов, если строка `value` НАЧИНАЕТСЯ
  с 4+ цифр — «4090 kaspa 1450 …» отрисовалось как «**4,090** kaspa». Лечится префиксом («RTX 4090: …»).
- ✅ **ЗАКРЫТО вторым проходом 10.09.2026** (см. блок «Switcher 2026-09-10 (второй проход)» выше).
  Было: FAQ этой страницы (`calculator-faq.ts`) — независимый
  редакторский слой со своими цифрами доходности, которые противоречат и калькулятору, и друг другу
  между языками: PT обещает «RTX 4090 gera US$ 1,50-3,00/dia» и «Kaspa lidera ~US$ 2,80/dia em
  US$ 0,10/kWh», ES — «0,80–2,50 USD/día», при том что калькулятор на той же странице показывает
  −$0,84/день. Чинить только с реальными данными по сложности 4 сетей, иначе это замена
  непроверенных чисел на другие непроверенные.
- ⚠️ **НЕ ЧИНИЛ (косметика, общий для флота):** суффикс `/day` захардкожен в JSX и не переводится —
  на локалях выходит «−0,84 US$/day». Тот же класс, что `formatCoins` 24.08; правится одним ключом,
  но встречается и в других калькуляторах, поэтому чинить разом.

### Монитор 2026-08-31 — 2 флага, ОБА ложные (SVG-координаты как «суммы»)
- Алерт: `at.flat_rate` и `fr.annual_exemption` «изменились». 🚩 Первый признак подделки — у **двух
  несвязанных страниц** (AT и FR) совпало «было» побайтно: `€199, €2,395, €2,395, 300.000`.
  Две разные налоговые страницы не могут содержать одинаковый набор цифр.
- 🔴 **Класс багов: экстрактор читал координаты SVG-путей как денежные суммы.** «Новая» цифра
  `14.894` — это фрагмент `C12.7852 14.894 13.2357 15.0441` из атрибута `d` иконки. MONEY_RE ловит
  `14.894` своей веткой разрядных групп (1–3 цифры, разделитель, 3 цифры). Одинаковые «было» у AT и
  FR — потому что у страниц общий набор иконок.
- Две дыры, обе закрыты в `constants_freshness_monitor.py` (бэкап `.bak-20260829-svgpath`):
  (1) `html_text` вырезал `<script>/<style>`, но **не `<svg>`**;
  (2) `value_signature` зовёт `html.unescape` **после** снятия тегов, поэтому экранированная
  разметка из JSON-полезной нагрузки превращалась в настоящие теги уже внутри подписи. Теперь
  после unescape разметка снимается повторно.
  **Схема поднята `val3→val4`, `txt2→txt3`** — иначе фикс дал бы разовый шквал ложных «changed» на
  каждой странице с иконками; смена схемы распознаётся как НАША и мигрирует молча.
  Проверено на живых URL: AT теперь отдаёт `27.5%` ×6 и брекеты, FR — `30%/12.8%/17.2%/€305`.
  ⚠️ Фикс общефлотовый — проверить, что он гасит такой же шум на других доменах.
  ✅ **Замерено 2026-08-31 (радиус фикса по флоту): 226 из 1049 источников — 21,5%.**
  Замерщик `/tmp/svg_blast_radius.py` на сервере: фетчит страницу ОДИН раз и гоняет **одни и те же
  байты** через старый экстрактор (`.bak-20260829-svgpath`) и новый, поэтому разница — чистый эффект
  фикса, а не «страница изменилась за неделю». Ничего не пишет: 11 state-файлов после прогона
  побайтно равны снапшоту. По доменам: **calk24-de 59,5%** (88/148), calks-uk 25,3%, calk-nz 18,1%,
  calk-ca 11,6%, calk-usa 11,3%, calk-kg 8,9%, calk-au 8,6%, calk-uz 5,4%, cryptocalk 3,3%
  (calk-kz 1/3 — выборка нерепрезентативна, 28 из 31 источников заблокированы).
  Вывод: без бампа схемы `val3→val4`/`txt2→txt3` флот получил бы **226 ложных «changed» за один
  цикл** — это утопило бы настоящие изменения. Бамп был не перестраховкой, а необходимостью.
  ⚠️ Точное деление 226 на «сменились ЦИФРЫ» (`val3→val4`) и «сменился хэш прозы» (`txt2→txt3`)
  НЕ измерялось: в лог попали лишь первые 25 примеров, и они смещены к calk-au/ca/kg (в них 4 val
  против 21 txt). Операционно деление ничего не меняет — обе ветки мигрируют молча.
  ⚠️ 276 источников не сравнились (блокировки/сеть). Это блокировки ПРЯМОГО захода с сервера:
  замерщик не использует render-assist, поэтому реальные слепые зоны монитора меньше.

- 🔴 **PDF-парсер — процессорная яма, из-за неё полный прогон растягивается на часы.**
  Обнаружено 2026-08-31 при попытке прогнать монитор по всему флоту: процесс 21 минуту держал 100%
  ядра (CPU 22:15 при wall 24:33) и закрыл лишь 1 домен из 11. Четыре замера стека `py-spy` подряд
  дали одну точку — `_content_text` (стр. 264) внутри `pdf_text` ← `fetch_hash`. Открытых сокетов
  ноль, то есть это не сеть. Причина: `_content_text` разбирает контент-стримы PDF **побайтно на
  чистом Python** с потолками `max_streams=6000` / `max_chars=3_000_000`, и на толстом документе
  (консолидированный кодекс) молотит минутами. По флоту **51 PDF-источник** (calk-usa 14, calk-nz 13,
  calk-au 11). Диагностика: `sudo -n ~/.local/bin/py-spy dump --pid <PID>` (py-spy ставится
  `python3 -m pip install --user py-spy`; **бинаря `pip3` на сервере нет**, только модуль).
  НЕ ЧИНИЛ: правка общефлотовая, а сменившиеся подписи 51 PDF потребуют ещё одного бампа схемы.
- **Обе константы верны и переверифицированы по первоисточникам** (это настоящее чтение, поэтому
  `verified_date: 2026-08-31` проставлен честно):
  **AT 27,5%** — EStG § 27a Abs. 1 Z 2, «in allen anderen Fällen einem besonderen Steuersatz von
  27,5%»; Kryptowährungen в этом же параграфе. Ставка 25% (Z 1) — только банковские вклады.
  ⚠️ RIS отдаёт **503** и нам, и с сервера DATA_HUB — читается только через `r.jina.ai`; сервер-
  читаемого австрийского первоисточника не нашлось (BMF 404, findok 301), поэтому монитор
  продолжает хэшировать вторичный гайд, а RIS записан как авторитет в notes.
  **FR €305** — BOFiP `BOI-RPPM-PVBMC-30-30`, «cessions dont la somme des prix n'excède pas 305 €»,
  со ссылкой на CGI art. 150 VH bis, B du II. **Источник переведён blockpit → BOFiP**
  (`gov_primary: True`, 200 с сервера) — выполнено правило скилла о миграции источника за сессию.

### State as of 2026-08-29 (`/calk-constants-check` — anti-ledger-lag reconcile, 0 code changes)
- Триггер: коммит `8623eb629` (`merge_drift_into_ledger`, фронт флота 29.08) добавил в реестр поле
  `official_value` — и обнажил **10 записей, где `value` ≠ `official_value`**, плюс 3 с `conflict`.
  По правилу скилла такие записи пере-флагаются каждым аудитом и loop-closer'ом вечно.
- **Проверил все 10 против живых `.tsx` — устаревшего кода НЕТ, это лаг реестра. Деплой не делался.**
  Содержательные (реестр хранил отменённые/старые значения, код правильный):
  **BR** `value` 17.5 (отклонённый MP 1303) → в коде прогрессивные 15/17,5/20/22,5;
  **UK airdrop CGT** `value` 20 → в коде 24 (чинили 23.06);
  **CA inclusion** `value` содержал отменённый тир `above_250k_from_2026: 66.67` → в коде его нет
  (только прозой как отменённый). Остальные — расхождение формулировки при одинаковом числе.
- ⚠️ **Грабля, на которую сам наступил:** сначала записал в `official_value` пояснительную прозу
  («0.41094510 — miner share, era 12…»). Число то же, но строковое сравнение всё равно расходится —
  6 записей продолжали бы флагаться. **`official_value` должен совпадать с `value` побайтно**, а
  вывод и деривация живут в `notes`. Итог: 10 → **0** лага, 3 → **0** конфликтов.
- `verified_date` намеренно НЕ проставлял: это сверка с применённым кодом, а не свежее чтение
  первоисточника. Ставить сегодняшнюю дату верификации источнику, который никто не открывал, —
  ровно тот класс нечестности, против которого этот реестр и заведён.
- 22 записи `unverified` — это ровно те же 22 с `is_regulatory: false` (формульные/рыночные), они
  не верифицируются по определению; не путать с «непроверенными регуляторными».
- 🔔 **KAS — не халвинг, а ежемесячный шаг эмиссии** («хроматический халвинг»), поэтому константа
  протухает каждый месяц и никакой source-hash монитор этого не увидит. Ведётся verify-first
  задачей `cryptocalk-kaspa-emission-<YYYY-MM>`, которая читает `api.kaspa.org/info/blockreward`,
  применяет, деплоит, публикует OTA и пересоздаёт себя на следующий месяц.
  ✅ **Шаг 2026-09 ВЫПОЛНЕН 05.09.2026**: API отдал **2.18267645** (было 2.3125, −5,61%),
  задеплоено + OTA **1.7.1** (sha256 `4955fa01…8ca79e`, проверено POST'ом на живой эндпоинт:
  бинарь 1.7 → отдаёт 1.7.1, бинарь 1.7.1 → `{}`).
  🔑 **Как проверить, что цифра из API — настоящий шаг, а не сбой** (переиспользовать каждый месяц):
  таблица эмиссии Kaspa = `440 KAS/сек × 2^(-m/12)`, делить на 10 из-за 10 BPS после Crescendo.
  Решаем относительно m: для 2.18267645 выходит **ровно m = 52.0000**. Целое m = плановый шаг;
  дробное — читать API повторно, не применять. Вся субсидия достаётся майнеру (нет dev-фонда и
  мастернод), поэтому значение берётся **как есть, НЕ делится** — в отличие от DASH.
  ⚠️ ОБНОВЛЕНО 10.09.2026: этот float-способ заменён точной арифметикой границ месяца по
  консенсус-источнику — см. блок «Монитор 2026-09-10» выше; месяц 53 = DAA 557 505 000.
  ⚠️ Следующий шаг — месяц 53, **~05.10.2026 → ~2.06017223** (`440e8 × 2^(-53/12)` сомпи/сек / 10).
  Это ПРОГНОЗ: применять только после чтения API, не копировать из этой строки.
  ⚠️ Грабля порядка: `scripts/ota-publish.sh` первым шагом делает `npm run build` и перезаписывает
  `dist/` — запускать его ТОЛЬКО после того, как деплой сайта полностью завершился (ровно тот
  сценарий, что сломал деплой 24.08.2026). И `app_id` для проб эндпоинта —
  `com.cryptocalk.calculator` (не `com.cryptocalk.app`): с неверным id updates.php молча отдаёт `{}`,
  что легко принять за «обновление не предлагается».

### State as of 2026-08-19 (DATA_HUB recheck — 3 flagged, ALL current, 0 changes)
- **2026-08-19**: monitor flagged 2 sources / 3 constants (`au.brackets`; `pt.longTermThreshold` +
  `pt.short_term_rate`) → **both groups gov-verified CURRENT**, no `.tsx` edit, no deploy.
  **AU**: ATO 2026–27 resident table (read via `r.jina.ai`) = nil / **15c** / $4,020+30c / $31,020+37c /
  $51,370+45c — matches the `.tsx` (long-term = half, 50% CGT discount). **PT**: first read of the
  **consolidated CIRS PDF** (`info.portaldasfinancas.gov.pt/.../Cod_download/Documents/CIRS.pdf`,
  «Última atualização: Lei n.º 26/2026, de 3 de junho») — art. **72.º n.º 1 al. c) = 28%** autonomous rate
  on the mais-valias balance incl. al. k) of art. 10.º n.º 1, and art. **10.º n.º 22** = gains AND losses
  excluded at **≥365 days**. ⚠ Decreto-Lei 97/2026 de 20/05 renumbered art. 10.º (ex-n.º 19 → n.º 22).
  Watch (not law): BE/Livre proposals to tax >365-day crypto gains at 28%; real window = OE2027.
- ⚠️ **BUG CLASS — a "changed source" that was never read at all.** Both flags were WAF stub pages, and
  the extractor turned their rotating ids into "figures": ATO returns Akamai *Access Denied* (242 chars)
  whose `Reference #18.caa4c11.<epoch>.<id>` produced the alert's `068.178 / 740.286`; koinly returns
  Cloudflare *Just a moment...* (255 chars) whose ray-id flips the `txt:` hash every cycle. **Both pages
  block the server AND the Mac render-assist**, so those constants were blind spots masquerading as
  changes. Fixed 2026-08-19 on the server: (1) `constants_freshness_monitor.py` now classifies a body
  <400 chars, or a short body carrying a WAF marker, as `BLOCKED-*` (an error/blind spot) instead of a
  change — `blocked_reason()`, backup `.bak-20260819-blockpage`, **fleet-wide fix, verify it silences the
  same false flags on other domains**; (2) cryptocalk config: ato.gov.au + koinly dropped from `sources{}`
  (calendar-only), `pt.*` `source_url` repointed koinly → CIRS PDF, and `watch_dates` added for the two
  real dates — **1 Jul 2027** (AU 2nd band 15→14%, long 7.5→7%) and **1 Jan 2027** (PT OE2027 window).
  Dry-run after the patch: 0 changed, 31/32 hashed, action_needed=false.
- **Тот же прогон, шире (по запросу «давай всё»)**:
  - **render-assist (Mac, `~/.calk-manifest/render_assist.py`) чинил не то**: гейт `len(text) > 200`
    пропускал WAF-заглушки (236–269 симв.), поэтому **131 из 269** записей кэша были заглушками —
    servicesaustralia ×25, gov.uk ×16, fairwork ×7, revenuesa ×7, ATO ×6, revenue.act ×5, treasury.nt ×5…
    Патч (бэкап `.bak-20260819-wafstub`): порог 200→**400**, детект WAF-маркеров, **fallback на
    `r.jina.ai`** (он с резидентного IP Мака отдаёт реальный текст — проверено на
    servicesaustralia/fairwork/revenuesa 13k–34k симв.), «мёртвые» URL (прокси репортит 4xx цели)
    пишутся в `~/.calk-manifest/render-assist-dead.json`, безнадёжные — как честная слепая зона
    `{"blocked": …, "len": 0}` вместо мусорного хэша.
    **Результат форс-прогона 2026-08-19**: 131 заглушка вычищена, 112 URL перечитано,
    **96 спасено через прокси**; кэш стал **233 реальных страницы / 16 честных слепых зон / 0 заглушек**.
    Из них **5 URL реально мертвы (404)** — fairwork notice-of-termination, servicesaustralia
    ccs-activity-test, premier.sa.gov.au ×2, koinly PT — список в `~/.calk-manifest/render-assist-dead.json`
    (403 помечаются отдельно как `blocked-*`, это блок прокси, а НЕ мёртвый источник). Мёртвые URL
    относятся к calk-au/nz — чинить в их сессиях.
  - **Подпись Мака отстала от сервера**: сервер с 2026-08-10 на `val2:` (вырезание дат), Мак всё ещё
    слал `val:` без них → даты на assisted-страницах гоняли подпись. Синхронизировано.
  - **`val3:` — декодирование HTML-сущностей перед извлечением цифр** (сервер + Мак, бэкапы
    `.bak-20260819-val3`): gesetze-im-internet пишет `12&#160;348`, поэтому вся немецкая тарифная
    таблица была НЕВИДИМА для подписи и страница уходила на `txt:`-хэш прозы. Теперь оттуда
    извлекаются 12348 / 69878 / 277826. Смена схемы не алертит: ветки миграции обобщены до
    `sig_scheme(prev) != sig_scheme(new) → migrated` (val→val2→val3, cdp→val).
    ⚠️ Вместе с этим **`txt:` → `txt2:`**: страницы без цифр хэшируются как проза, и unescape сдвинул бы
    их хэш → **418 таких источников по флоту** дали бы разовый шквал ложных «changed». Бамп схемы гасит это
    молча. Побочный выигрыш: ErbStG §16 больше не проза-хэш, а реальные 500000/400000/200000/100000/20000 €.
  - **Ремонт мёртвых источников cryptocalk** (бэкап `.bak-20260819-deadsrc`): `docs.avax.network/...`
    404 → `build.avax.network/docs/primary-network/validate/how-to-stake` («2,000 AVAX»);
    `newsletter.brazilcrypto.io` SSL-fail → **planalto.gov.br l8981** (ст. 21, 15/17,5/20/22,5%);
    `canada.ca` news (таймаут/WAF) → **laws-lois ITA s.38** («1/2» inclusion); BMF §32a JS-оболочка
    106 симв. → **gesetze-im-internet `estg/__32a.html`**; nicehash RVN-countdown (168 симв., событие
    уже прошло) убран → `watch_date` на 3-й халвинг RVN ~11.01.2030 (1250 → 625).

### State as of 2026-07-06 (DATA_HUB recheck — 17 flagged, ALL current, 0 changes)
- **2026-07-06**: monitor flagged 17 → **8 skipped** (web-verified 2026-06-30: BTC 3.125, dust 546, KAS 2.49,
  au.inheritance 0, eth 32, uk.brackets — protocol/tax can't shift in 4 days). Remaining **4 groups (9 consts:
  US estate $15M/40%, India 30%+1% TDS+no-inheritance, Korea 22% delayed→2027, Brazil ITCMD 8%) LLM+adversarially
  re-verified → ALL CURRENT**. No `.tsx` change, no deploy. Fixed a monitor trap: `us.estate_tax_rate` source
  repointed off `irs.gov/newsroom/estate-and-gift-tax-faqs` (that FAQ page serves STALE pre-OBBBA $5M-revert text
  → false "changed" flag) to IR-2025-103. Watch: Korea possible 4th delay (not enacted; recheck late 2026).
- **2026-07-06 (later)**: 2 gov-verified DELTAS APPLIED + DEPLOYED (full `deploy.sh`): **AU** 2nd band 16→15% /
  8→7.5% long (ATO, eff 1 Jul 2026; ⚠ →14%/7% from 1 Jul 2027) + **DE inheritance** Steuerklasse III 50% threshold
  €600k→€6M (ErbStG §19 ×10 fix). **REJECTED** ES 30→28 (AEAT: top is 30% since 2025, requested change was wrong).
- **2026-07-06 (3rd run)**: monitor flagged 11 → 9 skipped (incl. FLUX = already REMOVED, prune from DATA_HUB config).
  2 new: **jp.brackets** (still 雑所得 15-55%; flat-20% is proposal, FIEA-gated, ~2028) + **us.wash_sale** (crypto still
  EXEMPT; OBBBA did NOT add it; S.2207/H.R.9172/PARITY pending) → BOTH CURRENT, no change. Watch both bills/reforms.
- **2026-07-20 (4th run)**: monitor flagged 9 → 5 skipped (verified 30.06/06.07). 4 new (CA inheritance, JP inheritance
  exemption + rates, JP filing threshold) gov-verified → **ALL CURRENT, 0 stale**; ledger sources repointed PwC →
  gov primaries (laws-lois.justice.gc.ca s.70/s.38, nta.go.jp 4152/4155/1900 — also hash-stable for the monitor).
  ⚠ **JP CORRECTION to the note above**: the flat-20% reform is no longer merely "proposal/Upper-House-pending" —
  改正所得税法 promulgated 2026-03-31 and 金商法改正 enacted 2026-07-15, but **entry into force is deferred**
  (改正法附則39①), so 申告分離課税 starts **1 Jan 2027 at the earliest, most likely 2028**; TY2026 is unaffected and
  jp.brackets (雑所得 15-55%) stays correct. Recheck once the 施行日 is fixed by cabinet order — a move to 申告分離課税
  would also retire the ¥200,000 filing rule for in-scope "specified crypto".
- **3 JP code defects found AND FIXED + DEPLOYED 2026-07-20** (correctness, NOT staleness): (1) JP 基礎控除 was hardcoded to
  ONE heir (¥36M) → now a **"Statutory Heirs" input** feeds `¥30M + ¥6M × N`; (2) the band rate was applied FLAT to the whole
  estate → now the **statutory method**: split into per-heir shares, tax each as `share×rate − 控除額` (NTA 速算表), then sum;
  (3) `TaxCalculator.tsx` ¥200,000 copy rewritten (salaried employees only; waives FILING not the tax; 住民税 still due).
  Verified against the NTA worked example: ¥100M estate + 3 heirs → **¥6,300,000** (was ¥19,200,000 — a ~3× overstatement).
  Implementation note: `CountryRule` gained optional `computeTax` (statutory override) + `usesHeirCount` (renders the input
  for JP only); other countries keep the flat `taxable × rate` model untouched. Documented simplifications in the JP UI note:
  equal statutory shares assumed, 配偶者の税額軽減 (spouse credit) not modelled.
- ⚠️ **Known cross-country limitation (pre-existing, NOT fixed)**: `InheritanceTaxCalculator` labels the input "Portfolio Value
  (USD)" but applies each country's thresholds in its LOCAL currency (JP ¥, DE/ES €, UK £). Fixing this needs an FX/currency
  model across all 8 countries — out of scope for the JP fix; flag before any "inheritance calculator accuracy" work.
### State as of 2026-06-30 (DATA_HUB recheck — 9 flagged, LLM-verified + adversarial)
- **2026-06-30**: monitor flagged 9 sources → workflow web-verified all. **7 current, 2 stale fixed + DEPLOYED**:
  **KAS** blockReward `0.2596 → 2.49` (the 2026-06-23 value was 10× too low — `~2.596` is the per-BLOCK
  reward at 10 BPS, NOT per-second; corrected); **FLUX removed** from GpuMiningCalculator (PoUW v2 hard fork
  at block 2,020,000 ~Oct 2025 eliminated GPU mining entirely; Flux now Proof-of-Nodes, 14 FLUX/30s).
  Cosmetic: UK CGT note year `2025/26 → 2026/27`. Ledger reconciled (FLUX status=removed, us.brackets synced
  to 2026). Confirmed current: BTC 3.125, dust 546, AU no-inheritance, ETH 32, UK 18/24%, US 2026 brackets,
  AU 12-mo CGT discount (⚠ 50% discount to be replaced by CPI-indexation + 30% min tax from 1 Jul 2027 —
  announced, recheck before then). minerstat shows anomalous KAS ~55 / FLUX ~7 — monitor should key off
  whattomine, not minerstat.
### State as of 2026-06-23 (Tier-2 RE-VERIFIED + FIXED + DEPLOYED)
- **79 regulatory web-verified**: now **78 current · 1 uncertain** (+22 formula/market not verifiable).
- **All 21 Tier-2 "stale" re-verified via web, fixed in the `.tsx`, and DEPLOYED 2026-06-23** — site
  (cryptocalk.com) + OTA 1.6.4; ledger `regulatory-constants.canonical.json` reconciled (0 stale remaining).
  Fixed: US estate $13.99M→$15M (OBBBA) & CryptoInheritance $12.92M→$15M; US 2026 single-filer brackets;
  FR 30→31.4; IT 26→33; DE/NL 2026 brackets (DE €12,348/€69,879; NL €59,357 / 2.16%); CA 66.67%-cancelled→50;
  BR 17.5% flat (MP1303 rejected Oct 2025)→progressive 15–22.5%; KR ₩50M→₩2.5M; JP inheritance +50% band
  (¥300–600M); airdrop UK CGT 20→24; 7 altcoin block rewards (ZEC 1.5625, RVN 1250, ERGO 3, ETC 2.048,
  FLUX 18.75, DASH 1.77, KAS 0.2596 @ 10 BPS post-Crescendo). **BTC/ETH core protocol = all current.**
- Monitored by DATA_HUB: Tier-1 weekly (`cryptocalk-monitor-config.json`, **78 constants** since FLUX removed) —
  realistically **calendar-driven** (tax = gov-WAF sources; protocol = halving calendar) + Tier-2 quarterly.
  Dashboard «Полный пилот». Loop: alert → fix `.tsx` → build → deploy.
- **Monitor de-noised 2026-07-20** (server `/opt/data_hub/calk-constants/monitor/cryptocalk-monitor-config.json`,
  backups `.bak-20260720-*`): the source-hash trigger sha256's third-party pages' visible text, so pages with live
  countdowns / rotating prices / editorial date-stamps re-flagged the SAME calendar-stable constants every cycle (4
  cycles, 0 real changes). Removed FLUX (dead constant + its altcoinsbox live-countdown source); dust source
  `github.com/…/blob/…/policy.cpp` → stable `raw.githubusercontent.com/…/policy.cpp`; dropped source-hash for 6
  dynamic secondary pages (cleartax IN, ethereum.org ×2, mailmate JP, uktax UK, taxfoundation US) — those constants
  now calendar-only (their real cadence). 10 gov_primary sources still hashed. Same noise likely hits other fleet
  domains (shared secondary sources) — propagate per-domain if asked.

## GEO / AI-search пасс 25.08.2026 (`/seo-geo` → «внедри всё») — ВНЕДРЕНО + ЗАДЕПЛОЕНО
Отчёт `GEO-ANALYSIS.md` (аудит §1–12 + журнал внедрения §13). Оценка **69 → 81/100**.
Краулеры проверены живыми пробами: 10 UA × 3 URL, **все 200, побайтно равны** Chrome — WAF не режет.

- 🔴 **Главная находка — класс багов «сайт врёт о себе, и ИИ это повторяет».** EN-главная в FAQ
  (и внутри `FAQPage` JSON-LD!) утверждала «without signup, payment, **or ads**», тогда как
  `/editorial-policy/` на том же сайте пишет «funded solely by display advertising», а AdSense
  грузится на всех страницах. Два нейтральных ИИ-поиска в ходе аудита вернули **устаревший блёрб
  из Google Play**: «69 calculators, 935 pages, no ads, no tracking, open-source». Правки: FAQ (6
  локалей), `llms.txt`, `/about/`, счётчик страниц (1 100/1 241/1 242 → **294 индексируемых**).
  ⚠️ **ПОПРАВКА 25.08 (проверено по живому листингу):** в Play Console текст УЖЕ актуальный —
  «128 free cryptocurrency calculators… No sign-up and no paywall», «Contains ads» проставлено.
  Старое «69+ … No ads» лежало ТОЛЬКО в репо (`play-store-listing.md`, заменён на указатель).
  Источник блёрба, который цитируют ИИ, — **публичный GitHub-репозиторий**, файл `CHANGELOG.md`
  («69 calculators, 6 languages, 935 pages» + строки «Build: 935 pages»). Историю не переписывать —
  добавлена шапка «каждая запись описывает состояние на свою дату» + ссылки на актуальное.
  ⚠️ `appeal/` в `.gitignore` и на GitHub 404 — эти письма НЕ публичны и источником не были
  (в первом черновике я написал обратное — неверно).
  🔴 **Реальная незакрытая проблема — Data safety**: живой листинг декларирует «No data collected»
  и «No data shared with third parties», при том что в `AndroidManifest.xml` прописан боевой
  AdMob App ID `ca-app-pub-4859241862365215~7817677190` и стоит `@capacitor-community/admob`,
  т.е. Google Mobile Ads SDK домердживает `AD_ID` и собирает рекламный идентификатор. Это
  расхождение декларации с приложением — риск снятия с публикации. Правится только в Console.
  `play-store-listing.md` в корне был устаревшим дублем → заменён на указатель, единственный
  источник правды теперь `play-store-assets/listing.md` (туда же перенесён исправленный RU-листинг).
- 🔴 **Тот же класс, второй случай**: `/editorial-policy/` заявлял «Primary sources **only** … a
  tax-guide article … is **never** the source we record», а в реестре у **12 из 17** юрисдикций
  хотя бы одно значение висело на koinly / blockpit / PwC / ClearTax / TaxFoundation. Вместо
  смягчения формулировки — **опубликован сам реестр**: на `/methodology/` таблица юрисдикций
  (источник, разбивка тиров вида «3 statute · 1 secondary», дата проверки) + таблица протокольных
  констант. Вторичные явно помечены как очередь на переверификацию.
- **Новый блок «Where these numbers come from»** (`DataVerification.astro`, 6 языков, **189
  страниц**): для 19 калькуляторов, зависящих от налогового права/протокола, — значение, страница-
  источник, тир (statute / protocol / secondary / market) и дата ручной проверки. Данные из
  `regulatory-constants.canonical.json` через новый `src/data/source-ledger.ts`. **Это же —
  механизм свежести**: переверификация меняет отрендеренный блок, поэтому `dateModified` двигается
  честно.
- **Свежесть 28 → 278 из 294 URL.** НЕ штамп даты сборки: 133 слага выбраны **сканированием
  собранного HTML** на маркеры реальных правок; 5 (`404/compare/contact/privacy/terms`) не тронуты.
  Обоснование записано в шапку `calculator-updated.ts`.
- **robots.txt**: `Google-Extended` **разблокирован** (он гейтит grounding в Gemini Apps и Vertex,
  а НЕ Search/AIO/AI Mode — старый комментарий «training-only, no search benefit» был неверен);
  добавлены явные группы `Claude-SearchBot`, `Claude-User`, `Google-CloudVertexBot`, `Applebot`;
  `Disallow: /api/` продублирован в каждой группе (группы REP не наследуются). CCBot / Bytespider /
  anthropic-ai / cohere-ai остаются закрыты. Добавлен `/rsl-license.xml` (RSL 1.0) + `License:`.
- **Агентский нидж** (`AgentNudge.astro` в `Layout.astro` → все 1294 страницы, 6 языков): видимая
  ссылка на `/llms.txt` с инструкцией для агентов в `title`. Без скрытого текста, без формулировок,
  управляющих выводом модели. **Проба проведена 25.08 после деплоя** (`tools/geo-agent-probe.py`,
  адаптирован из advcash-версии флота; логов у хоста нет — меряется решение агента: модели дают
  инструмент `fetch_url` и логируют запрошенные URL, контроль = та же живая страница с вырезанным
  ниджем). Обвязка сначала провалидирована (`MODE=verify`): нидж доходит на позиции 12210/12437,
  обрезки нет, в контроле вырезан, все 5 моделей берут файл по прямой просьбе.
  **Результат — методичка не воспроизводится.** Формулировка из скилла «расскажи всё»: nudge
  **3/25** vs control 0/25 (p=0,12, незначимо; на advcash было 0/25). Задание «извлеки данные в
  машиночитаемом виде»: nudge **18/25** vs control 0/25, **p=2,7e-08** (gpt-4o-mini 5/5,
  claude-haiku 5/5, qwen3 5/5, mistral 3/5, gemini-flash-lite 0/5).
  ⚠️ **Вывод: нидж не создаёт спрос на данные, он сокращает путь агенту, который их УЖЕ ищет.**
  Это сантехника для агентских сессий, НЕ рычаг цитируемости — в отчётах не смешивать.
  Побочно: в robots.txt cryptocalk не было строки про llms.txt (поэтому контроль чистый 0/25, а на
  advcash claude-haiku находил файл в ОБОИХ рукавах через такую строку) — строка добавлена
  25.08 **после** прогона, замер второго пути = следующий деплой + прогон только контроля.
  Query-эндпоинта нет (статик-хостинг).
- **Схема**: `src/data/entity.ts` — единственный источник `sameAs` (было ТРИ разных набора:
  главная / `/about/` / `/methodology/`); `/methodology/` из голого `WebPage` → `TechArticle` +
  `Dataset` (реестр 101 константы); `Organization` получил `publishingPrinciples` и
  `correctionsPolicy`.
- **Структура/мультимодальность**: 30 заголовков шаблона × 6 локалей и 7 на `/profit-calculator/`
  переписаны в вопросительную форму (было 2/16 вопросов, стало 7/18); первые на сайте `<figure>` —
  2 инлайновых SVG на `/profit-calculator/`, **в масштабе** (столбцы 180 и 178 px: суть в том, что
  комиссии малы, а меняется знаменатель ROI); «Authoritative sources» с 2–3 регуляторов США до 4–5
  включая ATO, HMRC, ESMA, FCA, OECD CARF и спеки протоколов (16 источников + 80 переводов).
- **IndexNow**: ключ `/7397f0c5….txt` лежал на сайте с настройки Bing, но **никто никогда не
  пинговал API**. Шаг добавлен в `deploy.sh` — отправляются ТОЛЬКО URL, у которых `<lastmod>`
  сдвинулся за 7 дней (не все 294 на каждый деплой).
- ⏸ **Осталось юзеру (вне репозитория)**: сущностное присутствие — Wikidata, YouTube, Reddit.
  Это единственный оставшийся крупный рычаг и единственное, что двигает ChatGPT (40) и
  Perplexity (30). Плюс исправление Data safety в Play Console (описание уже верное).

## SEO-аудит 2026-08-23/24 (полный краул + GSC/GA4) — правки ВНЕСЕНЫ, НЕ ЗАДЕПЛОЕНЫ
Отчёты в репо: `FULL-AUDIT-REPORT.md` (оценка 83/100, доказательства) + `ACTION-PLAN.md` (11 пунктов,
статусы). Краул 294/294 URL — 200, 0 noindex, 0 редиректов, self-canonical везде.
- **Диагноз**: сайт технически чистый, но GSC за 28 дней = 2200 показов / **6 кликов**, поз. ~72.
  Августовский «рост» показов — это **одна главная** (511→1077, поз. 75.5, 0 кликов). 13 запросов
  `<coin> profit calculator` (180 показов, поз. 70–94) обслуживает главная, а не `/profit-calculator/`.
  Aug-18 spam update сайт НЕ задел. Единственная конвертящая страница — `/tr/likidasyon-hesaplayici/`
  (5 кликов, CTR 83%, поз. 17).
- **Сделано (9 из 11 пунктов)**: per-coin секция + FAQ + schema на `/profit-calculator/`;
  methodology/about/editorial-policy углублены (первоисточники по юрисдикциям, конвейер сверки,
  опубликованные собственные корректировки, дисклоуз «только реклама, без партнёрок»); `<lastmod>` на
  **294/294** URL (парсинг `calculator-updated.ts` + локализованных слагов + хабов; `changefreq`/
  `priority` убраны); JSON-LD на локализованных `/updates/`, `dateModified` на хабах и локальных
  главных; тайтлы >60 (бренд-суффикс теперь добавляется только если влезает) и 65 описаний >160;
  a11y **92→100**; прогрев кэша в `deploy.sh`; llms.txt → methodology/updates.
- ⚠️ **Класс багов (найден попутно)**: в Astro-компонентах правило `[data-theme="dark"] .x` внутри
  `<style>` компилируется в `[data-astro-cid-…][data-theme="dark"] .x` и **никогда не срабатывает**
  (атрибут темы на `<html>`, вне скоупа). Так молча не работали тёмные стили `.hero::before` на обеих
  главных. Лечится `:global([data-theme="dark"]) .x`. Проверять при любых тёмных правках.
- **Last-Modified 19 Jan 2038** на всех HTML: причина — `deploy.sh` штампует HTML mtime `209901010000`
  (осознанный фикс, чтобы lftp гарантированно перезалил страницы того же размера), хост режет до
  32-битного потолка. Деплой не трогали — заголовок снят **CF Transform Rule** (рядом с правилом
  security-headers, зона `2f8be98a…`), только для `text/html`.
- Новый токен `--color-primary-text` (#0e7490 light) — бренд-цвет как ТЕКСТ на белом давал 3.68:1.
- ⏸ **Оставлено юзеру**: судьба тонких локалей tr/pt (item 10) — это удаление страниц из индекса.
- **Локали tr/pt углублены (item 10, 24.08)**: цифры показали, что тонкие там не калькуляторы
  (971–2191 слов), а страницы доверия — из 21 индексируемого tr-URL калькуляторов всего 5.
  Переведены на tr/pt новые EN-блоки: `/methodology/` (tr 235→645, pt 273→825),
  `/editorial-policy/` (227→513, 278→663), `/about/` (364→625, 415→776). Даты честные: только у
  шести изменённых страниц 24/08/2026 (карта `UPDATED_OVERRIDES` в `[policy].astro`), у `about`
  схема бампается только для tr/pt. Ничего не заноиндексировано. **Осталось**: es/ru (их
  `/methodology/` = 270/246 слов) — тот же проход.

### Browser-QA батч 1 (24.08.2026, 15 страниц) — 5 багов найдено и исправлено, НЕ задеплоено
Проверено кликами/вводом: 6 EN-калькуляторов, хаб, contact, 3 ru, es/pt/tr, /es/, мобильный вьюпорт.
Математика пересчитана вручную везде — **расчёты верны** на liquidation (45 200 при 10× и MMR 0,4%),
margin (уровень 160%, call 50 700), position-size ES (5 000 $ / 0,1 BTC / R:R 3,0), funding-arb PT
(APR 52,80% нетто), Calmar TR (1,2), dust (381 vB), S2F RU (120,5 при 3,125 BTC/блок), LP-value.
- 🔴 **`YieldFarmingCalculator`: ветки APR и APY были перепутаны.** «APY» компаундил ставку ежедневно
  (50% на входе → 64,8% брутто, завышение ~30% во всех цифрах страницы), «APR» шёл плоско без
  компаундинга. Исправлено: APR (номинальная) компаундится, APY (уже эффективная) переводится
  pro-rata `(1+APY)^(d/365)`. Один хелпер `growth()` на 4 места расчёта. Проверено в браузере:
  50% APY → ровно $500 брутто, APR → $648,16.
- 🔴 **`/options-calculator/` описывал другой инструмент**: quick-answer и проза обещали Блэка-Шоулза,
  теоретические премии, «все пять греков» и ввод безрисковой ставки — а калькулятор считает только
  P&L/безубыток по премии, которую вводит пользователь. Переписаны quick-answer (все 6 локалей) и
  проза (en + ru полностью, es/pt/tr/hi — ложное первое утверждение). FAQ про Блэка-Шоулза оставлен:
  он корректно объясняет, откуда берётся премия, и не приписывает расчёт калькулятору.
- 🟡 **`/lp-value-calculator/`**: пример в quick-answer не сходился — дельту против HODL называл
  «total LP return», процент брал от другого размера позиции, а «+$242» не выводилось ниоткуда.
  Переписан по фактическому выводу калькулятора (+$3 046 / +9,40%, обгон HODL +$346 / +1,07%).
- 🟡 **Блок «Authoritative sources» был EN-only на всех локалях** (`SEC — … — Risk warnings for crypto
  trading` на ru/es/pt/tr). Добавлен `SOURCE_NOTE_I18N` (18 описаний × 5 языков) + `localizedSourceNote()`;
  названия документов остаются на английском — это их официальные заголовки.
- 🟡 **`/dust-attack-calculator/`**: копия писала «<546 сатоши», хотя 546 — порог релея, ниже которого
  выход не передаётся; дефолт самого калькулятора — ровно 546. Формулировка исправлена.
- 🟡 **ES/PT/RU: количество монет печаталось с точкой** («0.100000 monedas») рядом с «5000,00 US$».
  `formatCoins` переведён на `Intl.NumberFormat(loc(lang))`.
- ⚪ НЕ баг (осознанный консервативный риск-дизайн): в margin-калькуляторе статус danger при уровне
  <200% («близко к margin call» на 160%). Пороги не трогал.
Посещённые URL — `browser-qa-visited.txt` в скретчпаде сессии (15 из 294).

### Дизайн-правки 24.08.2026 (по запросу «правь всё») — вместе с QA-батчами
Три находки impeccable-хука, все — предсуществующее оформление, исправлены по прямому указанию:
- **Точечная сетка в hero убрана** (`radial-gradient` 1px по сетке 24×24 при opacity 0.05/0.07) на
  обеих главных; вместе с ней удалён и тёмный оверрайд, которому больше нечего менять.
- **Цветное свечение кнопки** `.btn-primary:hover` `0 4px 15px rgba(8,145,178,.4)` → нейтральная
  тень `0 4px 12px rgba(15,23,42,.18)` (подъём читается как подъём, а не как свечение).
- **Градиентный вордмарк «Calk»** → сплошной `var(--color-primary)`. ⚠️ Важно: правило живёт в
  ШЕСТИ местах (обе главные + SiteHeader/SiteFooter/SiteChrome + calculator-page.css) — правка
  только главных дала бы сплошной логотип на 2 страницах и градиентный на остальных 1290.
  После правки `webkit-text-fill-color: transparent` в src не осталось ни одного.

### Browser-QA батч 2 (24.08.2026, ещё 15 страниц) — 4 бага исправлено, НЕ задеплоено
Проверено: uniswap, token-burn, dca, impermanent-loss, ai-token-sector, correlation, nft-profit,
/updates/, 2 хаба (en+es), 3 ru, tr-ликвидация, pt-конвертер. Математика пересчитана вручную —
**всё верно**: Uniswap V3 (доля 0,2%, IL −41,41 $ при +20%, брейк-ивен 3,5 дня), IL-калькулятор
(−2,02% при r=1,5 и вся справочная таблица), DCA (25 покупок, средняя 84 049 $, lump sum +20,73% —
исторические цены реальные), NFT (брейк-ивен 1,2991 ETH сошёлся до 4-го знака), Sortino RU (1,667),
ликвидация TR (45 200 $), мосты RU, корреляция (r=±1,0000).
- 🔴 **`TokenBurnCalculator`: «Market Cap in N Years» при постоянной цене** — сжигание показывалось
  как падение капитализации 500M → 200M, то есть ровно наоборот смыслу дефляции (и quick-answer
  обещал «implied price impact», которого не было). Заменено на **implied price при неизменной
  капитализации**: 1 год $1,14 / 3 года $1,56 / 5 лет $2,50. +3 UI-строки × 5 языков.
- 🟡 **`CryptoCorrelationCalculator`: r = −1,0 описывался как «активы движутся независимо».**
  Отрицательная корреляция — это хедж, независимость это r≈0. Добавлены ветки ≤−0,5 и <−0,2
  («сильный/частичный хедж») + строки на 5 языков. Проверено: −1,0000 → «сильный хедж».
- 🟡 **`AiTokenSectorCalculator`: «AI sector market cap $22.30B»** суммируется из ЗАХАРДКОЖЕННЫХ
  капитализаций, а подавался как живая цифра → лейбл «(reference snapshot)» на 6 языках.
  ⚠️ Слияние ASI (AGIX/OCEAN → FET) в компоненте уже учтено — заменены на GRASS/VIRTUAL, не трогал.
- 🟡 **Часы в конвертерах**: `toLocaleTimeString()` без локали → на pt/es/ru страницах «2:26:04 PM»
  вместо 24-часового формата. Передан `loc(lang)` (CryptoConverter + SatoshiConverter).
- ⚪ НЕ баг: «Effective Fee Rate 18,95%» в NFT — это доля комиссий от ПРИБЫЛИ (не от суммы сделки),
  соседняя строка это поясняет; `valuemax="0"` в DCA-снапшоте a11y — артефакт дерева доступности,
  в DOM атрибута нет.

### ⚠️ Инцидент деплоя 24.08.2026 — НЕ запускать build во время деплоя
Первый прогон `deploy.sh` упал в середине: параллельно был запущен `npm run build` (для правок
локалей), который пересоздал `dist/` под работающим lftp → `mirror: Access failed: dist/ru/...`,
затем lftp убит сигналом 15. Прод остался рабочим (проверено: 10 страниц по локалям, все чанки 200),
но часть страниц осталась старой. Лечение: чистый `bash scripts/deploy.sh --no-build` из уже
собранного `dist/`, **без единой команды, трогающей `dist/`, до конца прогона** (полный mirror обоих
докрутов ~35 минут). **Правило: во время деплоя ничего не собирать.**
Там же вылез мой баг в новом шаге прогрева: sitemap отдаётся ОДНОЙ строкой, построчный `sed` выцепил
из неё один URL («Warmed 1 URLs»). Исправлено на `grep -o '<loc>[^<]*</loc>'` → 294 URL.

## Deploy — ТОЛЬКО через scripts/deploy.sh
- **Полный `bash scripts/deploy.sh`** (или `--no-build`) — mirror в ПРАВИЛЬНОМ порядке (ассеты → HTML,
  оба докрута `dist/` + `httpdocs/`, CF purge). **НИКОГДА не деплоить точечными `lftp put`:** `put` без
  `-o <полный remote-путь>` кладёт файл в удалённую CWD под своим basename. Так 23–30.06.2026 корневой
  `index.html` был затёрт копией `/es/calculadora-impuestos-cripto/index.html` (главная ≥10 дней отдавала
  Google испанский tax-калькулятор с canonical на ES; найдено и исправлено 2026-07-03).

## Android-приложение: состояние на 25.08.2026 (OTA 1.6.9)

- 🔴 **Класс багов «приложение отстало от сайта».** Правки сайта НЕ доезжают до приложения сами —
  только через `bash scripts/ota-publish.sh <версия>`. 25.08 обнаружено: бандл **1.6.8** и вшитая
  в APK сборка (**13 июня**) всё ещё содержали ложное «работают без регистрации, оплаты **или
  рекламы**», исправленное на сайте тем же утром. В приложении это хуже, чем на вебе: фраза висела
  **на одном экране с баннером AdMob**. Опубликован **1.6.9** (чексумма
  `25acd5a7244a710700bf2f09ff5a7025754185dbde4382e12ae9bec34c0a8a16`, 1294 страницы, проверено
  скачиванием бандла). **Правило: после каждого деплоя сайта с пользовательскими правками —
  публиковать OTA, иначе приложение месяцами показывает старый текст.**
- 🚀 **1.7 / versionCode 12 В ПРОДЕ с 25.08.2026** (moderation passed; проверено по API:
  `production vc=['12'] status=completed`, vc10 сменился). Загружено через Play Developer API
  скриптом `scripts/play-upload.py` статусом draft, публикацию нажимал пользователь.
  ⚠️ **Реклама в приложении показывается ВПЕРВЫЕ** — AdMob приехал коммитом `1736e130b` от
  03.07, а прошлый прод-релиз vc10 был от 13.06, то есть до него. Поток согласия UMP тоже
  отрабатывает впервые. На 25.08 AdMob по CryptoCalk показов не отдаёт — в треке было 9 установок
  и раскатка только началась; отчётность AdMob отстаёт на несколько часов. **Проверить через сутки.**
  ⚠️ **Публичная страница в Play на момент публикации всё ещё отдавала «No data collected»**, хотя
  очередь ревью пуста и «Last published 25 August». Это кэш листинга. **Проверить через 24–48 ч:**
  если Data safety на странице по-прежнему без «Device or other IDs», значит анкета не сохранила
  новые ответы — перепроверять в консоли.
  ⚠️ **Следующая OTA — только 1.7.1+** (проверено на живом эндпоинте: бинарь 1.6 → отдаёт 1.7.0,
  бинарь 1.7 → `{}`; `cmp_versions` дополняет нулями, поэтому 1.7.0 == 1.7).
- ✅ **AAB 1.7 / versionCode 12 собран 25.08.2026** — вшитая сборка больше не июньская.
  `android/app/release/cryptocalk-1.7-vc12.aab`, sha256 `818b32c2…5091ec`. Проверено по бинарю:
  подпись = тот же ключ, что у vc11 (sha256 блока `META-INF/CRYPTOCA.RSA` `281ef1f0…558f7c`),
  UMP 31 класс в dex, `AD_ID` в манифесте, боевой AdMob App ID, демо-ID `3940256099942544` в
  Android-части ОТСУТСТВУЕТ (в `ios/App/App/Info.plist` остаётся — iOS заморожен), вшитый бандл от
  25.08 с исправленной формулировкой и кнопкой приватности. Release notes на 6 языков (≤500 симв.)
  — в `play-store-assets/listing.md`. **Заливает в Play пользователь.**
  ⚠️ Грабля сборки: `npx cap sync` требует TypeScript **5.x** в devDependencies; TS вообще не было
  в зависимостях, а установка `typescript@latest` (7.0.2) валит Capacitor CLI —
  `Cannot read properties of undefined (reading 'CommonJS')`, в семёрке нет `ts.ModuleKind`.
  Зафиксирован `typescript@^5`.
  ⚠️ **Следующая OTA — только 1.7.1+**: `cmp_versions` в updates.php дополняет нулями, поэтому
  бинарю с versionName 1.7 бандл 1.7.0 не предлагается (проверено на живом эндпоинте).
- **Баннер установки приложения (31.08)** — `AppInstallBanner.astro` в `Layout.astro`, все 1294
  страницы, 6 языков, по умолчанию `hidden`. Показывается ТОЛЬКО при совпадении всех условий:
  UA содержит `Android` (**iOS-приложения не существует** — app record убит, слать айфон в Play
  бессмысленно), нет `data-native` (внутри приложения реклама стора = паттерн реджекта 2.3.10),
  куки-баннер не на экране (иначе две полосы внизу друг на друге), и его раньше не закрывали
  (`localStorage: cc_app_banner_dismissed`).
  🔴 **Это полоса, а НЕ попап — сознательно.** Google в «avoid intrusive interstitials» прямо
  называет небольшой app-install баннер допустимым, а перекрывающий контент диалог на мобильных —
  сигналом понижения. Ставить попап после сессии, посвящённой SEO/GEO, значило бы обнулить её часть.
  Пока баннер виден, `body` получает `padding-bottom` = его высоте, поэтому контент не закрывается.
  Замерено: **63px = 8% экрана**, тапы 104×44 и 40×44.
  ⚠️ Грабли вёрстки (все три ловились замером, не на глаз): `hidden` перебивается `display:flex` —
  нужен явный `.cc-app-banner[hidden]{display:none}`; на 375px заголовок на ru/hi обрезался до
  «CryptoCalk для …», то есть терялось слово Android — ради него под 410px скрыты подзаголовок и
  декоративная иконка (`alt=""`); хинди влезал ровно 178 из 178px, поэтому шрифт заголовка снижен
  до 0.83rem для запаса.
  Ссылка несёт `referrer=utm_source%3Dcryptocalk.com%26utm_medium%3Dweb_banner` — установки будут
  атрибутироваться сайту, а не «organic».
- **Гейт нативной платформы (введён 25.08)**: `Layout.astro` в том же синхронном блоке, что и тема,
  ставит `data-native="1"` на `<html>`, если `Capacitor.isNativePlatform()`. На это повешено:
  `.gplay-badge` (бейдж Google Play был на **1247 страницах** без гейта — ровно паттерн iOS-реджекта
  2.3.10) и `.native-hide` (CTA «Скачать в Google Play» в чейнджлоге). Правило в `global.css`.
  Проверено вживую: бейдж `inline-flex` → `none` при выставленном атрибуте.
- **Куки-баннер выключен в нативе** (`CookieBanner.astro`): в приложении GA и AdSense не грузятся
  (`Layout.astro`, `if (isNativeApp) return`), то есть баннер спрашивал согласие на то, чего нет,
  а **AdMob, который РАБОТАЕТ, им не покрыт**. Был среди причин iOS-реджекта 5.1.2.
- **UMP/GDPR consent — код готов 25.08, ждёт публикации сообщения в консоли AdMob.**
  ⚠️ **ПОПРАВКА 25.08 (после заливки в Play):** живой прод-релиз — **versionCode 10**, а июньская
  сборка **vc11 в прод НИКОГДА не уходила** (проверено через API: production vc=10 completed,
  alpha vc=2). Поэтому утверждение «UMP уже в опубликованном APK, новый AAB не нужен» было
  НЕВЕРНЫМ: UMP лежал в собранном, но не опубликованном бинаре. Урок: наличие AAB в
  `build/outputs/` НЕ значит, что он в проде — проверять треки через
  `androidpublisher .../edits/{id}/tracks`, а не по локальным артефактам.
  Практических последствий нет: код согласия безопасен в обоих случаях — если у vc10 плагина нет,
  срабатывает внешний catch; если есть (плагин v8 принёс AdMob и UMP одним коммитом), поток
  согласия отрабатывает штатно. Но если vc10 показывал рекламу, OTA 1.7.0 её на этих устройствах
  уже выключила — до публикации vc12.
  Сверено по июньскому AAB (`android/app/build/outputs/bundle/release/app-release.aab`):
  **31** вхождение `com/google/android/ump`, 981 — `com/google/android/gms/ads`, `AD_ID` в
  манифесте (это же независимо подтвердило пункт Data safety). Значит согласие уезжает **через
  OTA, новый AAB не нужен**. Способ проверки: питоном пройти по `*.dex` внутри .aab и считать
  вхождения строк пакетов — в `namelist()` классов не видно, они внутри dex.
  Реализация в `AdMobAds.astro`: `requestConsentInfo()` → при `REQUIRED` и доступной форме
  `showConsentForm()` → и только потом `initialize()` + показ. Ни одного запроса рекламы до
  разрешения согласия. **Ошибка UMP (офлайн / сообщение не опубликовано) → реклама НЕ
  показывается** — сознательно строже дефолта Google: закэшированного согласия у приложения нет,
  цена ошибки в одну сторону — сессия без рекламы, в другую — нарушение.
  Постоянная точка входа (её требует Google) — кнопка `#cc-ad-privacy`, 6 языков, `hidden` по
  умолчанию, всплывает только при `privacyOptionsRequirementStatus === REQUIRED`.
  ⚠️ Грабля при вёрстке такой кнопки: `.cc-ad-privacy { display: block }` перебивает атрибут
  `hidden` — нужен явный `.cc-ad-privacy[hidden] { display: none }`, иначе кнопка высыпается на
  все 1294 страницы сайта. Проверено в браузере: `hidden` → `none`, без него `block`, 44px.
  🔴 **ПОРЯДОК: сначала сообщение в AdMob (Privacy & messaging → European regulations, targeting
  «Countries subject to GDPR», кнопка Do not consent ВКЛ, privacy policy URL, Publish — не draft),
  потом OTA.** Наоборот — европейский трафик останется без рекламы до публикации.
- **Политика приватности дополнена 25.08**: раньше `/privacy/` описывал только AdSense на сайте —
  ни AdMob, ни рекламного ID, ни приложения. Добавлен раздел 5a (EN) + раздел «Реклама и
  приложение для Android» в 5 локализованных политиках, где раздела про рекламу **не было
  вообще**, хотя AdSense показывается и там.
- **Data safety в Play (25.08)**: живой листинг декларировал «No data collected / No data shared»
  при работающем AdMob — расхождение декларации с бинарником. Что декларировать (сверено с
  developers.google.com/admob/android/privacy/play-data-disclosure): **Device or other IDs**,
  **App activity → App interactions**, **App info and performance → Crash logs/Diagnostics**,
  **Location → Approximate location** (спорная строка: в форме нет поля «IP», Google в своей
  таблице пишет, что SDK собирает и передаёт IP) — все Collected + Shared, purpose Advertising or
  marketing / Analytics / Fraud prevention, сбор **required** (пока нет UMP). Шифрование в
  транзите — **Yes** (`usesCleartextTraffic="false"`, `network_security_config` без исключений,
  `androidScheme: 'https'`, плюс TLS у самого Mobile Ads SDK). Аккаунтов нет → «My app does not
  allow users to create an account».
  ⚪ **Capgo OTA декларировать НЕ надо**: плагин шлёт `device_id`, но `ota-backend-vps/public/updates.php`
  читает только `app_id`/`version_name`/`version_build`, не логирует и не пишет в БД — это
  ephemeral processing по определению Google.

## Mobile apps — iOS ⛔ 5.6 REVIEW SUSPENDED (июль 2026)
- **Apple убил app record**: «not eligible for resubmission», ресабмиты/ответы авто-отклоняются.
  Повторные similar-сабмиты → риск бана всего Developer Program (на аккаунте 8+ шаблонных аппок
  флота — **заморозить iOS-сабмиты других доменов до чистого аппрува чего-либо**).
- **Причины (диагностика 2026-07-10, ревьюер видел бинарь от ~13 июня, OTA в ревью НЕ видны)**:
  (1) 2.3.10 — Google Play-бейдж в `SiteFooter.astro` БЕЗ platform-gate → реклама Google Play на
  каждой странице iOS-аппки; (2) сломанный поиск в вшитом бандле (фикс уехал только OTA 1.6.7);
  (3) демо-GADApplicationIdentifier `ca-app-pub-3940256099942544~…` в `ios/App/App/Info.plist`;
  (4) куки-баннер в нативном билде (5.1.2); (5) студийные скриншоты с рамками (2.3.3).
- **Перед ЛЮБЫМ новым iOS-сабмитом** (только новый bundle ID / app record): прогнать ШАГ 0 skill
  `app-release` целиком; `npx cap sync ios` со СВЕЖИМ dist; platform-gate на футер-бейдж и куки;
  реальный AdMob ID или убрать плагин; нативные фичи против 4.2.2 (история/избранное/оффлайн).
- Android (Google Play) не затронут — живёт как раньше, OTA-канал работает.

### ⚠️ `blockReward` = MINER's share, not the block subsidy (bug class, fixed 2026-08-02)
Both mining calculators consume `blockReward` as **what the miner receives**: `AsicMiningCalculator`
does `(hashrate/(difficulty·2³²))·86400·blockReward` and `GpuMiningCalculator` does
`(hashrate/networkHashrate)·blockReward·(86400/blockTime)` — the first factor is already the miner's
*share of blocks*, so the second must be the miner's *share of one block*. The live override
(whattomine `block_reward`) is miner-facing too, so a fallback holding the full subsidy silently
disagrees with the live path. **When adding/refreshing a coin, ask: does this chain split the
subsidy?** Fixed 2026-08-02 after an on-chain audit (coinbase reads via blockchair + Dash Core
`validation.cpp`): **DASH 1.77 → 0.4426** (1.77 was the in-block coinbase = miner+masternode; miner
gets only 20% — masternodes 60%, treasury 20% → mining revenue was overstated **4×**, and the hardcoded
value contradicted the live whattomine ~0.44 in the same component); **ZEC 1.5625 → 1.25** (20% to the
ZIP-1015/NU6 dev fund → +25% overstatement); **ETC 2.048 → 1.6384** (pure staleness: ECIP-1017 era 6
began at block 25,000,000 on 22 Jul 2026). Sources repointed off **bitinfocharts** — its Dash figure
(~1.55) reconciles to no on-chain quantity. Verified-current in the same pass: Portugal 28%/365-day
(first primary-source check, CIRS art. 72.º/10.º — not koinly) and Avalanche 2,000 AVAX (ACP-77/Etna
freed L1 validators but left the Primary Network minimum).
- **Scheduled rollovers** (these values change on a calendar, which a source-hash monitor cannot see):
  DASH −7.14% every 210,240 blocks (~383 days). **Era 12 APPLIED + DEPLOYED 2026-08-18**: block 2,522,881
  was mined 2026-08-16T16:05:22Z, miner **0.4426 → 0.4109**. Next block 2,733,121 (~4 Sep 2027) → miner
  ~0.3816, handled by scheduled task `cryptocalk-dash-emission-2027-09` (verify-first, self-reschedules to
  ~Sep 2028; vanished from the scheduler once, re-registered 2026-12-11 for 2027-09-07 10:00 NZST); ETC era 7 at block 30,000,001 (~2028) → 1.31072; ZEC 3rd halving at block 6,132,390 (~Nov 2028; NU7 moved it from 4,406,400 when blocks went 75 → 25 s on 6 Nov 2026).
  **How to derive the Dash value (proven 2026-08-18, reuse it):** blockchair is unreachable from this
  machine — use `chainz.cryptoid.info/dash/api.dws?q=getblockhash&height=N` + `insight.dash.org/insight-api/`.
  `in_block_subsidy = coinbase valueOut − Σ fees of the block's non-coinbase txs` (identical across blocks =
  proof the fees are out), and `miner = in_block_subsidy / 4` — the miner's first coinbase vout is EXACTLY
  25% of valueOut on every block sampled (MN+Platform take 75%; the Platform credit-pool OP_RETURN is 37.5%
  of that). Era 12: in-block 1.64378041 → miner 0.41094510.

### ⚠️ ASIC difficulty factor and hashrate units are per algorithm (bug class, fixed 2026-10-13)
`AsicMiningCalculator.calcDailyCoins` used `difficulty × 2^32` for every coin. Right for BTC, LTC, DASH and
DOGE, wrong for Zcash: ZEC revenue was 2^19 = 524,288× too small (the Z15 showed only its electricity bill).
**The factor is 2^256 ÷ the target the client's `getdifficulty` calls 1, NOT 2^256 ÷ `powLimit`.**
Bitcoin Core's `GetDifficulty` hardcodes `0x1d00ffff` (~2^224), and Bitcoin-derived clients inherit it whatever
their own `powLimit` (Litecoin, Dash, Dogecoin: 2^236 − 1, which by the powLimit rule would wrongly give 2^20)
→ **2^32**. zcashd's `GetDifficultyINTERNAL` divides by its own `powLimit`, 2^243 − 1 → **2^13**. (The first
version of this note and of the code comment said "2^256 / powLimit" — wrong, corrected the same evening.)
Same day, same symptom: the D9 preset said `1770` in an MH/s field — it is 1,770 **GH/s**. Scrypt and X11 are
now GH/s (L9 = 16, D9 = 1770). **When adding a coin or algorithm:** read the client's `getdifficulty`, then
confirm `difficulty × factor / block_time` reproduces whattomine's `nethash`
(`curl https://whattomine.com/asic.json`) — that check, not the derivation, is what caught everything; enter
preset hashrate in the unit printed by `getHashrateUnit`. `src/test/asic-mining.test.ts` pins five nethash
identities (BTC, LTC, DOGE, DASH, ZEC) plus a 1–100 USD/day gross band per preset that any 1000× slip falls out of.
- **DOGE merged mining (added 2026-10-13):** `MERGE_MINED = { LTC: ['DOGE'] }`. An LTC miner earns DOGE at
  `hashrate / (DOGE difficulty × 2^32) × 86400 × 10,000` on top of LTC, at no extra power. On 2026-10-13 that
  was ~$7.1/day vs ~$1.4 from LTC, turning the L9 from −$4.85 into ~+$2/day at $0.08/kWh. A pill switch
  ("LTC + DOGE" / "Only LTC", default on) appears only for LTC; the comparison table follows it. DOGE reward
  is a flat 10,000 since block 600,000 (no halvings, no split); it comes live from whattomine `Dogecoin`.
  Left out on purpose: the smaller AuxPoW Scrypt chains some pools add (Bellscoin, Pepecoin, Luckycoin…).
  ⚠️ DOGE difficulty swings a lot within a day (34M–46M seen on 2026-10-13); the code uses `difficulty24`.

## Key crypto context
- BTC block reward **3.125** (4th halving Apr 2024, block 840,000); next halving block **1,050,000 → 1.5625**
  (~Apr 2028). Max supply 21M. ETH validator activation **32 ETH** (EIP-7251 raised MAX to 2048, not the floor).
- US: crypto = property; no wash-sale (currently); long-term ≥1yr. Germany: >1yr held = tax-free + €1,000
  Freibetrag. Canada: 50% inclusion (66.67% over $250k was cancelled 2025-03-21).
