# stylist-svelte-svg

## Согласование доменов — 2026-12-19

Первичные аудиты всех восьми доменов завершены. [Общий обзор design-system](../README.md) · [Backlog svg](../../../.docs/backlog/svg.md).

| Связь | Совместная проверка при исправлении |
| --- | --- |
| [theme](../theme/README.md): contracts, CSS и runtime unique | Helper placement согласовать по TH-009/SVG-013; не создавать forwarding aliases |
| [design-token](../design-token/README.md): size/tone/shape и controls | Canonical CSS names по SVG-014 согласовать с theme; optional overrides не становятся глобальными токенами автоматически |
| [typography](../typography/README.md): SlotTypography | Проверить фактическое применение props RecipeIcon: тип сам по себе не применяет стили |
| [html](../html/README.md): story/layer contracts и foreign root | HtmlSvg принимает Snippet; SvgNode и HtmlNode сохраняют отдельные контракты |
| [layout](../../layout/layout/README.md), [localization](../localization/README.md): Icon/Flag consumers | API композиции и доступные имена, включая selector/switcher |

Сначала исправляются resolver/markup/playback defects с регрессиями, затем helper addresses и CSS-контракты. Исторические 47 passed и XML-разбор assets от 2026-12-18 не подтверждают browser geometry/accessibility. При обновлении README tests/compiler/browser/build/generation не запускались.

Первичный аудит: **2026-12-18**. [Замечания и критерии исправления](../../../.docs/backlog/svg.md). Существующие примеры и сведения о происхождении ресурсов сохранены; инвентаризация, зависимости и чек-лист находятся ниже.

## SvgTimeline и SvgShorts

`component/molecule/svg-timeline` воспроизводит конечную SVG-сцену с общим временем для
всех дорожек. `component/molecule/svg-shorts` добавляет подпись, паузу, повтор,
перемотку и необязательные шаги. Геометрия исходного SVG остаётся готовым постером
при SSR, без JavaScript, при отсутствии Web Animations API и при уменьшении движения.

```svelte
<script lang="ts">
	import SvgShorts from '$stylist/svg/component/molecule/svg-shorts/index.svelte';
	import { svgShortDemo } from '$stylist/svg/const/object/svg-short-demo';
</script>

<SvgShorts {...svgShortDemo} caption="Сборка дома" />
<SvgShorts {...svgShortDemo} stops={[600, 1200, 1800]} actionLabel="Следующая деталь" />
```

- `svg` — **доверенная** разметка приложения, как у существующего `Svg`. Компонент
  не очищает произвольные пользовательские SVG. Используйте уникальные ID или
  `data-*` атрибуты для нескольких экземпляров на странице.
- `tracks` — массив `{ selector, keyframes, at?, duration, easing?, transformOrigin?,
transformBox? }`. Селекторы ограничены этим SVG, `keyframes` соответствуют WAAPI,
  времена заданы в миллисекундах. Сумма `at + duration` должна укладываться в длительность
  сцены. Дорожки с `fill: both` удерживают первый и последний кадр; для одного CSS-свойства
  одного элемента используйте одну дорожку. Геометрия и цвета статического SVG должны
  соответствовать конечному кадру. Перенос и поворот задавайте CSS `transform`.
- `duration` — полная длительность. `SvgTimeline` по умолчанию не запускается сам,
  `SvgShorts` запускается один раз при появлении. `loop` включает повтор явно.
- `stops` — контрольные точки интерактивного сценария. По умолчанию такой сценарий
  ждёт нажатия и проигрывает один участок за раз. «Заново» возвращает к начальному кадру.
- `controls={false}` убирает транспорт. `playOnHover` показывает готовую фигуру до
  взаимодействия и непрерывно повторяет всю сцену при наведении на изображение или
  фокусе с клавиатуры; при уходе мыши или потере фокуса возвращает последний кадр.
  На сенсорном экране нажатие запускает повтор, потеря фокуса его останавливает.
  Уменьшение движения сохраняет статический вариант. При необходимости передайте
  `caption={undefined}` и покажите подпись рядом с заголовком карточки.
- `hint` — стилизованная подсказка превью при наведении и фокусе. Она связана с
  изображением через `aria-describedby`, закрывается по Escape и остаётся видимой
  при наведении на саму подсказку. Это отдельный текст от `caption` и доступного `label`.
- `onready` передаёт контроллер с `play`, `pause`, `seek(ms)`, `playTo(ms)`, `replay`,
  `snapshot`, `setVisible` и `destroy`; при размонтировании передаёт `null`.
  `onupdate` получает время, длительность, фактическое воспроизведение, завершённость,
  настройку движения и доступность анимации. `onerror` сообщает о некорректной дорожке;
  при ошибке все эффекты снимаются и остаётся статический SVG.
- По умолчанию вне видимой области и в скрытой вкладке время останавливается;
  возврат продолжает с того же места. `startWhenVisible={false}` отключает только
  наблюдение за областью экрана. Уменьшение движения показывает последний кадр и
  отключает транспорт; изменение системной настройки применяется сразу.
- `label` описывает изображение для скринридера. `caption`, `actionLabel` и `labels`
  задают текст интерфейса; кнопки и ползунок доступны с клавиатуры.

Это проигрыватель SVG в браузере. Он не экспортирует MP4/WebM и не подключает
видеокодеки. Истории обеих молекул показывают сборку из трёх частей, включая
пошаговый режим. После добавления компонентов Дмитрий запускает `yarn stylist:manifest`
из корня workspace для обновления экспортов и каталога; агенты не пересобирают `dist`.

## Связи и стрелки

- `component/molecule/svg-connection` — связь между двумя точками (`x1`, `y1`, `x2`, `y2`): путь, пунктир,
  стрелка, область наведения. На ней собраны связи доменов erd, idef, graph и workspace; подписи и смысл добавляют они.
- Цвет и толщину задают `color` и `strokeWidth` либо CSS-переменные `--svg-connection-color` и
  `--svg-connection-width`. Для состояний (наведение, активность) используйте переменные: props важнее них.
- `component/atom/svg-arrow-marker` — стрелка. Она берёт `currentColor` из своей группы, поэтому держите её в одной
  группе с линией; `id` должен быть уникален в документе.
- `function/serialize/*-path` — пути `straight`, `bezier`, `step`, `arc`; `function/resolve/segment-midpoint` — середина для подписи.

## Как добавить иконку

1. Положите файл `data/icon/<name>/index.svg`. `<name>` пишется в kebab-case, например `arrow-left`. Нужны `viewBox="0 0 24 24"` и `stroke="currentColor"`, без `width`/`height`, как у соседних иконок.
2. Из `stylist-svelte` выполните `node scripts/write-icon-names.mjs`. Скрипт перегенерирует union `TokenIconName` в `type/alias/icon-name`. Тест `test/unit/icon-name` падает, пока тип и файлы расходятся, и перечисляет недостающие имена.
3. Используйте иконку с числовым размером: `<Icon name="arrow-left" size={20} />`.

Для каждого домена из `visualization.domains` и `school.domains` в `modules.json` нужна одноимённая иконка. Тест `test/render/icon` проверяет весь список в размере панели 16 px. Значки самих модулей загружаются отдельно из `sandbox/domain/data/icon/module`.

## Icon API

- `size`: `TokenIconSize` — число пикселей или токен из `TOKEN_ICON_SIZE` (`xs` 12, `sm` 16, `md` 20, `lg` 24, `xl` 32, `2xl` 40). Без значения берётся `md`. Svg всегда получает `width`/`height`, поэтому в flex-строке он не схлопнется в 0.
- `name`: `TokenIconName`. Если имя приходит из данных (БД, конфиг, пресет), сначала сузьте его через `isIconName` (`function/check/icon-name`). Неизвестное имя рендерит `box`, а в dev-режиме ещё и выдаёт `console.warn`.
- Направление задаётся только именем иконки: `chevron-left/right/up/down`, `arrow-up/down/right`. Для chevron-иконок `isOpen` переключает up/down.
- Цвет: глиф рисуется `currentColor`. `variant` (тон из `TOKEN_COLOR_TONE`) окрашивает его через `--color-<тон>-600`, а явный `color` важнее тона. `default` использует основной цвет выбранной палитры (`--color-icon-primary`).
- Контейнеры `wrapper` и `circle` берут размеры по шкале `--space-*` (`containerSize` xs … 2xl = `--space-5` … `--space-14`). `shape` (`circle`, `rounded`, `square`, `none`) меняет углы контейнера, без него у wrapper углы скруглены, а circle остаётся кругом. `class` ставится на обёртку глифа, `containerClass` — на контейнер.

## Стили

Svg-примитивы (`SvgRect`, `SvgPath` …) не стилизуются: их внешний вид задают атрибуты. `Icon`, `Flag` и `Svg` начинают стили с `HTML_LAYER_ORDER` и держат правила в `@layer svg` с селекторами `:where()`, только на токенах. Это проверяет `test/unit/style-layer`.

## Third-party

Иконки joints и технологий ниже адаптированы из [Tabler Icons](https://github.com/tabler/tabler-icons) (MIT, Copyright (c) 2020-2026 Paweł Kuna). Сохранены контуры; размер приведён к общему формату без `width`/`height`, толщина линии — `1.7`, цвет — `currentColor`. Полный текст лицензии включён в каждый адаптированный SVG.

| Имя в реестре | Исходная иконка Tabler |
| ------------- | ---------------------- |
| `capture`     | `camera`               |
| `clone`       | `copy`                 |
| `composite`   | `hierarchy-2`          |
| `compute`     | `calculator`           |
| `create`      | `square-plus`          |
| `flag`        | `flag`                 |
| `json`        | `braces`               |
| `render`      | `device-desktop-code`  |
| `resolve`     | `route`                |
| `serialize`   | `list-numbers`         |
| `unit`        | `test-pipe`            |
| `rest`        | `api`                  |
| `graphql`     | `brand-graphql`        |
| `svelte`      | `brand-svelte`         |
| `css`         | `brand-css3`           |
| `html`        | `brand-html5`          |

`component` использует существующий знак из четырёх блоков.

Часть глифов в `data/icon` основана на контурах [Lucide](https://lucide.dev) (например, `chevron-*`, `eye`, `eye-off`, `external-link`, `file-text`, `package`, `rotate-ccw`, `volume-2`, `accessibility`, `keyboard`, `zap`). Lucide распространяется по лицензии ISC:

```
ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT).
All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

## Icon palette

The default Icon color follows `--color-icon-primary`, emitted by the theme resolver for the selected scheme and mode. Secondary and tertiary details use `--color-icon-secondary` and `--color-icon-tertiary`; SVG masks keep their original black/white luminance. Minimal uses neutral shades. Dark mode uses lighter shades of the same scheme even when schemes share dark surfaces. Explicit `color` and `variant` override the main glyph color. Filled containers keep their inverse foreground. Flags retain their national colors.

## Граница репозитория и состав

`modules/design-system/svg` — отдельный подмодуль [stylist-svelte-svg](https://github.com/Godmy/stylist-svelte-svg), зарегистрированный как `svg` в `modules/design-system/.gitmodules`. Родитель — [stylist-svelte-design-system](https://github.com/Godmy/stylist-svelte-design-system), umbrella — [stylist-svelte](https://github.com/Godmy/stylist-svelte). Логический адрес: `$stylist/svg/<cluster>/<joint>/<family>`. HEAD при аудите: **07e819e28a68**; публикация этого коммита не проверялась.

На момент анализа — **1000 файлов**: 890 SVG-ресурсов, 54 производственных файла TS/Svelte, 14 файлов историй, 6 тестовых файлов, 33 generated aggregator и README/LICENSE/`.git`. В домене нет классов.

| Кластер / joint      | Состав                                                                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data/icon`          | 920 файлов `index.svg`; имена синхронизируются с TokenIconName                                                                                     |
| `data/flag`          | 10 файлов: cn, de, es, fr, gb, it, jp, kr, ru, us; registry добавляет alias uk → gb                                                                |
| `const/record`       | `icon-registry`, `flag-registry`: ленивые Vite-загрузчики raw SVG; `icon-size`: шесть размеров xs…2xl                                              |
| `const/object`       | `svg-short-demo`: сериализуемая сцена сборки дома с тремя дорожками                                                                                |
| `type/alias`         | `icon-name`: сгенерированный union 920 имён; `icon-size`: ключ размера либо number                                                                 |
| `type/object`        | `svg-timeline-track`, `svg-playback-snapshot`                                                                                                      |
| `interface/behavior` | `svg-playback`, `svg-preview`                                                                                                                      |
| `interface/slot`     | `icon`, `svg-name`, `svg-timeline`                                                                                                                 |
| `interface/contract` | `svg-playback`: интерфейс контроллера                                                                                                              |
| `interface/recipe`   | 13 рецептов компонентов; композиция через ComputeIntersectAll                                                                                      |
| `function/script`    | 5 функций: экранирование атрибутов, классы, нормализация имени, размер и сборка SVG markup                                                         |
| `function/async`     | `resolve-icon-svg`, `resolve-flag-svg`                                                                                                             |
| `function/check`     | `icon-name`: isIconName с Object.hasOwn                                                                                                            |
| `function/create`    | `svg-playback`: общий clock для paused WAAPI animations                                                                                            |
| `component/atom`     | 11 компонентов: Icon, Flag, Svg, SvgCircle, SvgGroup, SvgLine, SvgPath, SvgPolygon, SvgPolyline, SvgRect, SvgText; локальные state у icon/flag/svg |
| `component/molecule` | SvgTimeline и SvgShorts, каждый с локальным state                                                                                                  |
| Истории              | 13 story contracts и один custom render для svg-group                                                                                              |
| `test/unit`          | icon-name, icon-palette, style-layer, svg-playback; style-layer требует переноса в render                                                          |
| `test/render`        | icon, svg-shorts                                                                                                                                   |

Примитивы выводят SVG-элементы через Svelte. Svg преобразует доверенную строку в markup. Icon и Flag загружают ресурсы лениво внутри клиентских effects: при SSR первоначально показывают skeleton; для переданного `Icon.svg` также используется effect. SvgTimeline создаёт и уничтожает контроллер, управляет IntersectionObserver. SvgShorts добавляет transport, checkpoints и hover/focus preview.

```mermaid
flowchart LR
    D[data: icon и flag] --> R[const: lazy registries]
    R --> L[function: resolve SVG]
    L --> I[Icon и Flag state]
    I --> S[Svg и buildSvgMarkup]
    S --> DOM[SVG DOM]
    T[svg + tracks] --> TL[SvgTimeline state]
    TL --> P[createSvgPlayback: WAAPI + clock]
    SH[SvgShorts: controls и preview] --> TL
    P --> SNAP[snapshot и callbacks]
    SNAP --> SH
```

## Межрепозиторные зависимости

Владельцы установлены по корневому и вложенным `.gitmodules`, aliases — по `modules.json`, `tsconfig.json` и `scripts/prepare-module-sources.mjs`. Таблицы отражают локальные исходники, а не наличие файлов в опубликованном npm-пакете.

| Домен / пакет                                 | Репозиторий-владелец                                                                                                                      | Прямая связь и назначение                                                                                                                                                                       |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `theme`                                       | [stylist-svelte-theme](https://github.com/Godmy/stylist-svelte-theme), отдельный подмодуль `modules/design-system/theme`                  | **Runtime:** `$stylist/theme/function/collection/unique` в state SvgShorts; уникальные checkpoints                                                                                       |
| `theme`                                       | Тот же                                                                                                                                    | **Типы:** `$stylist/theme/type/compute/intersect-all` во всех 13 recipes; `interface/slot/class` в 10 recipes, `interface/slot/content` в RecipeSvg, `interface/slot/theme-border` в RecipeIcon |
| `typography`                                  | [stylist-svelte-typography](https://github.com/Godmy/stylist-svelte-typography), отдельный подмодуль                                      | **Типы:** `$stylist/typography/interface/slot/typography` в RecipeIcon; фактическое применение полей требует уточнения, SVG-007                                                                 |
| `design-token`                                | Родительский [stylist-svelte-design-system](https://github.com/Godmy/stylist-svelte-design-system), отдельного подмодуля этого домена нет | **Production types:** `const/array/size`, `type/alias/color-tone`, `type/alias/shape` в RecipeIcon. **Story values:** `const/array/size-rem` у Flag; `size`, `color-tone`, `shape` у Icon       |
| `html`                                        | Тот же design-system, отдельного подмодуля html нет                                                                                       | **Story types:** `interface/contract/story` в 13 contracts. **Test value:** `const/array/html-layer-order` в style-layer; production-imports html отсутствуют                                   |
| `svelte`, `svelte/elements`                   | npm; зависимости задаёт umbrella                                                                                                          | Runtime untrack в timeline state; HTMLAttributes/SVGAttributes в типах. Компоненты требуют Svelte compiler/runtime                                                                              |
| `vitest`, `@testing-library/svelte`, `svelte` | npm; тестовая среда umbrella                                                                                                              | Шесть suites; ComponentProps в render-тесте. Vite/Svelte plugin/jsdom и setup задаёт корневой vitest.config.ts                                                                                  |

Физический адрес внешней функции unique содержит дополнительный уровень `collection/unique`; это архитектурное замечание к зависимости, а не повод самовольно менять theme во время аудита svg. Прямого обратного импорта svg из theme или typography в просмотренных исходниках нет. Полный транзитивный граф этих репозиториев не строился.

### CSS и browser API

| Контракт                                                                                                       | Владелец / поведение                                                                                                                                                                 |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--color-icon-primary`, `--color-icon-secondary`, `--color-icon-tertiary`                                      | ManagerThemeResolver.resolve назначает палитру по scheme/mode; ManagerThemeCSS выпускает CSS vars. Проверен resolved minimal в light/dark. Сырые THEME_MODE_* этих ролей не содержат |
| `--color-{tone}-600`, text/background/border, opacity, space, radius, font-size, font-weight, duration, easing | CSS-контракт с theme emitter и шкалами design-token. Часть имеет fallback, часть рассчитывает на provider                                                                            |
| `--icon-color`, `--color-icon-brand`, `--color-icon-on-brand`, tooltip vars                                    | Локальные/опциональные overrides, не обычные TS-imports. Brand-переменные использует ресурс stylist с собственными fallback                                                          |
| `--font-size-sm`, `--radius-md`, `--shadow-md`, `--space-11`                                                   | В checked resolved minimal light/dark не выпускаются. Компоненты используют fallback; следует согласовать с канонической шкалой, SVG-014                                             |
| CSS layer order                                                                                                | Совпадение с HTML_LAYER_ORDER проверяет style-layer; сами имена слоёв не означают imports всех доменов                                                                               |
| WAAPI, requestAnimationFrame, performance, document visibility, matchMedia                                     | Прямые browser API, внешней animation-библиотеки нет. Без WAAPI и при reduced motion timeline оставляет статическую сцену                                                            |
| IntersectionObserver                                                                                           | Timeline state наблюдает видимость host; при отсутствии API считает его видимым                                                                                                      |

Собственного package.json нет: установки, aliases, тесты и сборка принадлежат umbrella. Vite `import.meta.glob` — обязательная инфраструктура registry; native Node без преобразования Vite этот код не выполняет. Синхронизация TokenIconName доступна через `scripts/write-icon-names.mjs`; в аудите скрипт не запускался, поскольку он записывает исходник. Инструкция выше про `yarn stylist:manifest` историческая: такого скрипта в текущем package.json stylist-svelte нет, штатный внешний механизм агрегаторов нужно уточнить отдельно.

### Обратные статические зависимости

В `src` и `modules` вне svg найдено **310 файлов с прямыми import declarations из svg**, принадлежащих **20 Git-репозиториям**. Подсчёт выполнен по TypeScript AST после извлечения script из Svelte; владельцем считается наиболее глубокая зарегистрированная Git-граница. Колонки imports считают объявления импорта, а не количество импортируемых символов; файлы и imports — разные величины. Включены production, stories и тесты.

| Владелец: физическая Git-граница                                      | Файлов | Type imports | Value imports |
| --------------------------------------------------------------------- | -----: | -----------: | ------------: |
| `modules/interaction` — stylist-svelte-interaction                    |    103 |           38 |            72 |
| `modules/sandbox` — stylist-svelte-sandbox                            |     38 |            8 |            39 |
| `modules/customer` — stylist-svelte-customer                          |     32 |            7 |            26 |
| `modules/information` — stylist-svelte-information                    |     32 |            6 |            27 |
| `modules/management` — stylist-svelte-management                      |     22 |            6 |            20 |
| `modules/architecture` — stylist-svelte-architecture                  |     21 |           10 |            11 |
| `modules/global` — stylist-svelte-global                              |     20 |            8 |            12 |
| `modules/global/geo` — stylist-svelte-geo                             |      9 |            1 |             8 |
| `modules/business/booking` — stylist-svelte-booking                   |      7 |            0 |             7 |
| `modules/science` — stylist-svelte-science                            |      4 |            0 |             4 |
| `modules/business/stuff` — stylist-svelte-stuff                       |      4 |            0 |             4 |
| `modules/design-system` — stylist-svelte-design-system (localization) |      3 |            0 |             5 |
| `modules/business/sakartvelo` — stylist-svelte--sakartvelo            |      3 |            1 |             2 |
| `modules/prototype/presentation` — stylist-svelte-presentation        |      2 |            0 |             2 |
| `modules/business/yoga` — stylist-svelte-yoga                         |      2 |            0 |             4 |
| `modules/customer/auth` — stylist-svelte-auth                         |      2 |            0 |             2 |
| `modules/business/wbd` — stylist-svelte-wbd                           |      2 |            1 |             1 |
| `modules/business/admin` — stylist-svelte-admin                       |      2 |            0 |             8 |
| `modules/business/spanish` — stylist-svelte-spanish                   |      1 |            0 |             2 |
| `modules/design-system/layout` — stylist-svelte-layout                |      1 |            0 |             1 |

Основные поверхности: Icon — 217 import declarations через `$stylist` и `stylist-svelte`; TokenIconName — 52; SlotIcon — 34; isIconName — 17. Есть также Svg, Flag, примитивы, прямые `data/icon/*.svg?raw`/`?url` и flag-registry. У части потребителей npm-подобный specifier заканчивается `index.js`: при миграциях нужно учитывать source/package resolution и сохранять query suffixes. Generated re-exports umbrella учитываются отдельно от обычных imports. Внешние приложения и динамически составляемые specifiers поиском не покрыты.

## Чек-лист аудита

Отметка означает выполненный анализ, включая регистрацию проблем, а не отсутствие замечаний.

- [x] Установить Git-границу, HEAD, владельца и логические адреса.
- [x] Описать сущности, ресурсы, state, stories и tests.
- [x] Проверить глубину собственных адресов: лишних уровней под семействами не обнаружено.
- [x] Проверить размещение и скрытые объявления — SVG-009–SVG-012.
- [x] Проверить направление сборки: новая production-зависимость от function в const не вводилась; reverse interface → const для типизации fixture допускается ADR-005.
- [x] Разделить прямые type/runtime/stories/tests зависимости и определить репозитории-владельцы.
- [x] Зафиксировать CSS-контракты, browser API и инфраструктуру Vite/Yarn.
- [x] Найти обратных потребителей по самым глубоким Git-границам.
- [x] Проверить Svelte props, Snippet, state и обработку асинхронной загрузки.
- [x] Проверить registry и TokenIconName; выполнить разбор всех SVG-ресурсов.
- [x] Проверить сборку markup и error cleanup проигрывателя граничными пробами.
- [x] Выполнить существующие тесты и компиляцию всех Svelte-файлов.
- [x] Зафиксировать замечания отдельно от исправлений.
- [ ] Исправить замечания и добавить регрессионные проверки.
- [ ] При изменении адресов обновить обратных потребителей и штатной генерацией exports/catalog.
- [ ] Проверить реальные браузеры, SSR/hydration, CSS cascade и accessibility; выполнить общие checks и проверить публикуемый пакет.

## Результаты проверки

2026-12-18: `yarn test:unit modules/design-system/svg/test` — **6 файлов, 47 тестов пройдены**, включая render suites. Проверяются имена и размеры иконок, paints всей коллекции, CSS layers, playback и transport/preview. Отдельного render-теста Flag и общего рендера всех 13 stories нет.

Все **14 Svelte-файлов** (13 компонентов и один custom story render) скомпилированы через Svelte compiler с `generate: 'server'` без предупреждений. Все **890 ресурсов** разобраны XML DOMParser: ошибок и неверных root namespace не обнаружено. У 34 ресурсов есть исходные width/height — дублирование атрибутов при buildSvgMarkup относится не только к искусственному примеру. Повторяющихся id между ресурсами в этой коллекции не найдено; повторная вставка одного ресурса на странице этим не проверяется.

Одноразовые пробы через Vite SSR loader подтвердили некорректные prototype-имена в обоих async resolvers. Прямые вызовы buildSvgMarkup и DOMParser подтвердили дубли атрибутов и замену внутри комментария. Проба controller с ошибкой target.animate подтвердила восстановление transform-стилей только при destroy, а не немедленно при ошибке.

Исходники, тесты, generated exports и dist не менялись. Общие lint/tsc/build, реальные браузеры, standalone-клон, полная матрица scheme/mode, поведение SSR/hydration и публикация не проверялись.
