# Changelog

All notable changes to SYX Design System will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Changed

- **Imágenes para compartir e iconos con la marca.** Cada página tiene su tarjeta de 1200 × 630 en `assets/og/` (compartían una de 640 × 640); `theme-builder.html` gana descripción y metadatos de enlace, que no tenía. El sitio estrena favicon («S.», con la construcción del símbolo de la marca), icono de Apple, iconos de Android y `assets/site.webmanifest`. `theme-color` pasa del morado antiguo a `#1e3aff`. Diseñado en Penpot, página «SYX, enlaces e iconos». `assets/og-image.jpg` se queda para los enlaces ya compartidos.
- **Blueprint (`syx-sketch`), rediseñado con la marca de José Luis Pizarro.** **Cambia el aspecto** de quien use el tema; las clases y los `--semantic-*` son los mismos (solo desaparece un primitivo, `--primitive-font-family-space-grotesk-medium`). Un azul (`#1E3AFF`), dos tintas y grises fríos; la menta sale de la marca y el verde queda solo para lo que pasa. Instrument Sans y JetBrains Mono sustituyen a Space Grotesk, con titulares en 500 y la escala de ∛φ (1,174). Fuera la cuadrícula, la sombra dura y el subrayado: filetes de 1 px, 4 px de radio en controles y 12 px en superficies. En oscuro, la página es navy (`#080F2F`) y el primario, `#7187FF`. En la home, el azul abre (portada) y cierra (CTA y pie), con una trama de semitono en la esquina.
- **Los otros seis temas, rediseñados.** **Cambia el aspecto** de quien los use; clases y HTML son los mismos. Cada uno conserva su identidad y gana composición propia: `example-01` es un cartel suizo; `example-02`, un bento redondeado; `example-03`, una revista impresa; `example-04`, una página de manual; `example-05`, un cartel art déco; `example-06`, un panel de instrumentos. Todos estrenan escala tipográfica fluida, modo oscuro con su propia paleta (antes compartían el mismo gris neutro; las tarjetas van un paso más claras que la página) y pesos de letra que la familia trae de verdad. `example-05` tiene ahora un modo claro real, en marfil, y el texto base pasa a 100 % en los seis.
- **De noche, las portadas y los cierres a sangre bajan de luz.** En oscuro, la portada, el cierre y el pie de Blueprint pasan del azul de marca a navy; lo mismo hacen la portada de `example-01` y `example-02` y el cierre de `example-01`, `02`, `03` y `05` con la versión honda de su color. El tono vivo queda para los detalles y la acción principal. Antes la primera pantalla no cambiaba al pulsar el botón de modo, y deslumbraba.
- **La composición de la home también son tokens.** Las secciones del sitio leen unas noventa variables nuevas (columnas, orden, alineación, sangrados, márgenes), con el valor de siempre por defecto. Cada tema fija las suyas en `scss/site/tokens/_example-0N.scss`. En el sistema: `--component-feature-card-*` (relleno, columnas, dibujo de fondo, título), `--component-stat-*` (dirección, relleno, borde), `--component-site-header-*` (borde y navegación) y `--reset-font-synthesis`.
- **Tokens nuevos, con el valor de antes por defecto** (por sí solos no cambian ningún tema): `--semantic-text-transform-overline` (caja de los rotulillos), `--component-pill-padding-block`, `-padding-inline` y `-font-weight`, `--component-stat-align` y `-text-align`. En la capa del sitio, `--component-brand-surface-*` viste lo que va sobre la portada, el CTA y el pie cuando un tema los pinta con su color.
- **Los modos arrancan con menos contexto:** con un prefijo de modo ya no se lee `AI_GUIDELINES.md` (el modo trae sus reglas); los principios visuales de UI pasan del modo a `mind-system/knowledges/syx/visual-principles.md` (When relevant); `front/mobile-first.md` deja de ser Always en UI, y UX deja de repetir el contraste y los fundamentos que ya cargan sus módulos Always. Entrada de UI de 19,5k a 11,4k tokens, de UX de 20,7k a 15,5k; el límite de `check:conocimiento` baja de 22 000 a 18 000. En una evaluación A/B de las cuatro tareas de UI y UX la nota determinista no bajó (28/32 → 30/32; `_agents/evals/runs/2026-11-07-entrada-modos/`).
- **CI más rápida:** la prueba de navegador se parte en tres trabajos en paralelo (componentes y regresión visual · foco · páginas del sitio). Iba en serie y marcaba el tiempo de cada PR, unos 8 min; el más lento de los tres debería acabar en unos 3,5 min. Los nombres de los trabajos cambian a `Navegador · …`.
- **Una sola escala de breakpoints** (paso 2 del plan de mejora): el mapa con nombre de `breakpoint()` lee los primitivos de `tokens/primitives/_breakpoints.scss` y gana los alias `sm`, `md`, `lg`, `xl` y `xxl`. **Cambia el comportamiento:** `tablet` pasa de 50em (800 px) a 48em (768 px), como ya hacían la rejilla y las utilidades; `desktop` pasa de 70em (1120 px) a 80em (1280 px), y el Theme Builder parte la pantalla a 48em en vez de a 861 px. La rejilla, las utilidades de visualización y los helpers usan `breakpoint()` en lugar de valores a mano. `check:breakpoints` lo vigila.
- **Trazos de marca con la variante fuerte:** el borde de check y radio al pasar el ratón, el de la paginación, el de la fila de tabla, el filete de la cita y el borde de la tarjeta destacada leen `--semantic-color-primary-strong` (3:1, WCAG 1.4.11) en lugar del relleno de marca. En los temas cuyo primario cae fuera de la franja legible, el trazo se ve algo más oscuro en claro y más claro en oscuro.
- **El escáner distingue un tema de una aplicación:** un fichero que declara `@mixin theme-…` o usa `dark-mode-tokens()` se juzga con el contrato de THEMING-RULES (paleta propia, primitivos y literales permitidos; un `--component-*` que lee un primitivo o un color a pelo sigue siendo desviación). La plantilla pasa de 14 avisos medios y 8 bajos a ninguno, y los siete temas también. Ya no cuenta como color a pelo lo que va en un comentario o en la condición de un `@supports`, ni como token inexistente lo que declara el CSS del sistema (los iconos `--lc-icon-*`).
- **`check:vitrina` sin reglas apagadas:** las páginas propias pasan el escáner entero. El Theme Builder usa su paleta `--builder-*` en lugar de primitivos, tiene salida para `prefers-reduced-motion` y sobrescribe el token del título en lugar de repintarlo; la barra lateral de docs pinta su propio `docs-sidebar__icon`.
- **ATLAS y el córtex citan clases que existen:** `atom-headline--*` pasa a `atom-title--h1…h6`; las piezas editoriales llevan el prefijo del proyecto (`diario-`), como pide el contrato de consumo; los ejemplos de `component-patterns.md` usan el marcado real de `atom-btn`, `mol-form-field` y `org-site-header`.
- **README y CONSUMING**: la instalación pasa a `npm install syx-design-system`, publicado en npm desde la 5.1.0.
- **Home**: el *Quick start* enseña `npm install syx-design-system` en lugar de clonar y compilar con Sass.
- **Web pública**: canonical y `og:url` propios en cada página (apuntaban al repositorio de GitHub), `og:image` y `twitter:image` con `assets/og-image.jpg` (era un JPEG con extensión `.png`), tarjeta `summary` porque la imagen es cuadrada, `sitemap.xml` nuevo y `robots.txt` apuntando a él en lugar de a `syntaxys.design`.

### Fixed

- **Los contratos ya no dependen del disco** (plan de generación, fase 2): `syx-validate` leía los `.scss` en el orden en que el sistema de ficheros los lista, y regenerar en Windows cambiaba `token-usage-map.json` y hacía fallar `check:contratos`. Ahora los lee ordenados por nombre, y el caso de mutación `contratos-segun-el-disco` lo vigila con un disco que lista al revés.
- **El foco de campo de `syx-sketch` sigue a la variante fuerte** (fase 2, como el anillo en la 2a): `--semantic-color-border-focus` leía el relleno de marca y con una marca clara (`#ffe600`, `#7fffd4`, `#39ff14`) bajaba a 1,27:1 (WCAG 1.4.11). Con el azul de hoy no cambia a la vista.
- **`syx-embed` y `syx-map` usan `aspect-ratio` nativo** en lugar del truco de `height: 0` + `padding-block-end` en %, como ya hacía el mixin `aspect-ratio()`. Las clases no cambian; el contenedor tiene ahora altura real y `--3by2` es exacto (antes 66,66 %). `syx-map--h100` pasa de `padding-block-end: 100vh` a `block-size: 100dvh` (la barra del navegador móvil ya no lo recorta).
- **Tabla segura por defecto** (plan de generación, fase 2f): `atom-table__container` hace scroll por sí mismo, con o sin `--resp`, y lleva el anillo de foco cuando recibe `tabindex="0"`. El suelo `min-width: 44rem` solo se aplica dentro de un contenedor con scroll (`__container` o `--resp`). Antes, una tabla suelta o envuelta solo en `__container` ensanchaba la página a 704 px en una ventana de 320 (WCAG 1.4.10); ahora mide 320 y la tabla hace scroll dentro. **Cambia el comportamiento:** una `<table class="atom-table">` sin contenedor ya no tiene suelo de ancho y comprime sus columnas en vez de desbordar.
- **El anillo de foco de `syx-sketch` y `example-01` sigue a la variante fuerte** (plan de generación, fase 2a): declaraban `--semantic-focus-ring-color: var(--semantic-color-primary)` y se saltaban la derivación `-strong`. Con los azules de hoy pasa, pero con una marca clara (amarillo `#ffe600`, aguamarina `#7fffd4`, lima `#39ff14`) el anillo bajaba de 3:1 (WCAG 1.4.11): 16 fallos de `anillo-de-foco` en `check:contraste` por marca, 0 con `var(--semantic-color-primary-strong)`. Los otros cinco temas ya no lo hacían.
- **`check:escaner` ya no lleva el primario de `syx-sketch` escrito a mano** (fase 2b): lo pregunta al sistema (`getToken`, lo mismo que `get_token`). Cambiar la marca rompía dos casos por la razón equivocada; con un primario `#ffe600` pasa 43/43 (antes 41/43).
- **Palabras sin cortes** (fase 2 del plan de generación): una URL o una palabra larga desbordaba el título de tarjeta, el título y el cuerpo de alerta, la etiqueta y el mensaje de campo y el botón (este, 174 px a 1280 px, porque `break-word` no rebaja el ancho mínimo). Ahora llevan `overflow-wrap: anywhere`. **Cambia el comportamiento:** un botón en una fila flex sin `wrap` que no cabe parte la palabra en vez de salirse.
- `ux.md` y `front/mobile-first.md` documentaban breakpoints que no son la escala (640, 800, 1120 px); `ux.md` citaba un `is-loading` que `atom-btn` no tiene y cambiaba el nombre del botón de mostrar contraseña al pulsarlo.
- **La jerarquía de titulares se invertía en móvil:** por debajo de ~540 px el h3 (`2xl`, 30 px) salía más pequeño que el h4 (`xl`, 31,25 px). Los titulares usan ahora dos razones: ×1,125 en el suelo (h4 28 px, h3 31,6 px, h2 35,6 px, h1 40 px a 375 px) y ×1,25 en el techo, que no cambia. **Cambia el aspecto en móvil:** el h4 baja unos 3 px y el h3 y el h2 suben de 1,5 a 2 px. Además, `2xl`, `3xl` y `4xl` no llegaban a su máximo a 1440 px (el h2 se quedaba en 51 px de 55); ahora sí. Lo vigila `check:escala-tipo`.
- **Opacidad en Figma:** `contracts/figma/*.figma.json` exportaba la opacidad en tanto por uno (0.5) y Figma la lee en porcentaje: una capa enlazada quedaba al 0,5 %. Ahora va en 0–100, y `check:figma` falla si vuelve.
- **Nombres accesibles:** el enlace a GitHub de las tres páginas se anunciaba «View on GitHub» con el texto visible «GitHub»; ahora «GitHub repository». El ejemplo de `org-site-header` en docs ya no tapa el texto visible con otro nombre.
- **`syx-scan` no enseñaba los tipos sin título:** salían en el recuento y en `--fallar-si-*`, pero no en pantalla.
- **Fuente raíz en %** (F0-09): `--reset-html-font` fijaba el tamaño en px (de 13 a 18 según el tema) y el interlineado a veces en px. Con el navegador en 20 px, el rem seguía en 16 y nada crecía. Ahora va en % (100 % = la preferencia del navegador; a 16 px se ve igual que antes) y el interlineado, sin unidad. `check:raiz` lo vigila, con su caso de mutación.
- **Contraste en navegadores sin color relativo** (F0-08): Chrome y Edge 111–118, Firefox 121–127 y Safari 16.2–16.3, que el browserslist declara soportados, pintaban las tintas de marca y de estado, las variantes fuertes y los colores de código con el relleno de marca: hasta 49 pares por debajo de AA en un tema. Cada tema lleva ahora `_tintas-respaldo.scss`, generado desde su hoja compilada, con esos valores como literal dentro de `@supports not (…)`. El browserslist no cambia.
- **Theme Builder**: tres interruptores (*Fluid Typography*, *Extended Color Palette* y *Disable Legacy Bridge*) se anunciaban sin nombre: su `aria-labelledby` apuntaba al deslizador vacío del interruptor anterior. Ahora apuntan a su título.
- **Avisos de CodeQL en los scripts:** `syx-scan --prefix` rechaza un prefijo que no sea una palabra en minúsculas, como ya hacía `syx-init` (uno como `app(` rompía el escáner); el escáner reconoce `</script >`; leer los mixins ya no se dispara con paréntesis sin cerrar; las notas de versión buscan la cabecera literal, `+build` incluido; las tablas del runner escapan la barra invertida, y `check:propuesta` copia sin pasar por la shell.

### Added

- **El escáner mira los `style="…"` sobre elementos de SYX** (plan de generación, fase 2d): un atributo style que pinta una clase de SYX (`color`, `padding`, `font-size`…) cuenta como repintarla, igual que una regla. Entra como aviso (`baja`): en las páginas propias marca 49 casos que quedan por arreglar. Colocar y sobrescribir tokens en línea siguen permitidos.
- **Ejemplo de `syx-aspect-*` en `docs.html`** (sección Media): la misma imagen 4:3 recortada a 16:9, 4:3 y 1:1 con `syx-obj-cover`, sin contenedor.
- **Utilidades `syx-aspect-*`** (`16by9`, `8by5`, `3by2`, `4by3`, `1by1`): `aspect-ratio` nativo sobre el propio elemento (`<img>`, `<video>`, un bloque), sin contenedor ni hijo absoluto. Sin variantes responsive.
- **Tres reglas nuevas en `syx-scan`** (F1-06): `cifras-de-estilo-antiguo` (media) en tablas, horas, fechas e importes; `etiqueta-de-estado-pequena` (baja) por debajo de 14 px; `nombre-sin-texto-visible` (WCAG 2.5.3): media si el nombre accesible no contiene el texto visible, baja si lo contiene sin empezar por él.
- **`check:conocimiento` vigila las clases**, no solo los tokens: toda `atom-`/`mol-`/`org-` citada en el córtex, la gobernanza, ATLAS, las entradas, las guías de `scss/` y los modos tiene que existir en el CSS compilado (había 68 que no existían).
- **Tokens que faltaban o no se leían:** `--component-list-ordered-counter-bg` y `-color` para el contador de `atom-list--ordered`, que leía el semántico directamente; los bordes `--component-button-{variante}-border` y `-filled-border` existían y nadie los leía: ahora los lee `atom-btn`, con el mismo valor que tenía el borde.
- Casos de mutación nuevos para el escáner en temas, la vitrina, los breakpoints y las clases fantasma.
- **Registro de métricas por versión** (F1-08): `npm run build:metricas` escribe `metrics/<versión>.json` (tamaño del paquete, gzip de cada hoja de `dist/`, bytes de fuentes por tema, avisos del escáner sobre la plantilla, pasos de `check` y casos de mutación) e imprime la diferencia con la versión anterior. La release lo comprueba (`check:metricas`) y lo adjunta. La línea base es `metrics/5.1.0.json`, medida sobre la 5.1.0 publicada. No mide el tiempo de CI.
- **`syx-tintas-respaldo`**, comando del paquete: genera el parcial de respaldo de un tema propio desde su hoja compilada (`npx syx-tintas-respaldo css/mi-tema.css scss/themes/mi-tema/_tintas-respaldo.scss`). La plantilla trae el parcial vacío y ya lo incluye.
- **`check:contraste` mide dos ramas**, con y sin color relativo: un token que sin él siga siendo una expresión relativa sale «sin medir» y no aprueba. **`check:tintas-respaldo`** falla si un parcial está desfasado o si aparece un token relativo sin respaldo. `check:plantilla` genera el respaldo de la plantilla con el comando, como haría quien crea un tema, antes de medirla.
- **`THIRD_PARTY_NOTICES.md`**, que viaja en el paquete: las seis familias tipográficas (OFL 1.1), los iconos de Lucide incrustados en cada hoja (ISC; MIT los derivados de Feather), y GSAP y awesome-design-md, que solo usa el sitio.
- **Licencias que faltaban**: `fonts/google-space-grotesk/LICENSE`, `fonts/google-syne/LICENSE` e `img/icons/lucide/LICENSE`.
- **`check:package`** falla si una carpeta de fuentes viaja sin su `LICENSE` o si el aviso de terceros no viaja.

### Removed

- **`salud-css.json`**: métricas del benchmark externo, que vive fuera del repositorio.
- **`site.webmanifest` y `browserconfig.xml`**: ninguna página los enlazaba y sus iconos no existían.

### Security

- `download-artifact` 8.0.2 y `configure-pages` 6.0.0, a la par de las demás actions.
- **Publicación en tres trabajos** (F0-05): `construir` (solo lectura, sin secretos) pasa la cadena y empaqueta una vez; `release` sube ese `.tgz` con su sha256; `npm` no hace checkout ni `npm ci`, se autentica con Trusted Publishing (OIDC, sin `NPM_TOKEN`) y publica el `.tgz` de la release con `--ignore-scripts`. Antes un solo trabajo tenía a la vez `contents: write`, `id-token` y el token después de instalar las devDependencies, y `npm publish` volvía a empaquetar.
- **Actions fijadas por SHA** en los cinco workflows, con su versión en un comentario, y **Dependabot** para `github-actions` (F0-06). La CLI de Claude Code de `evals.yml` va con versión fija.
- **`check:acciones`** lo vigila, con dos casos de mutación.
- **Dependabot** agrupa solo las subidas menores y de parche de las actions; cada versión mayor abre su propia PR.
- **Quién aprueba** (F0-10): `aprobado-humano` solo cuenta si la puso, la última vez, una cuenta de persona con permiso *maintain* o *admin*. Una etiqueta puesta por un bot, una app o una cuenta de solo escritura se ignora y la PR queda sin aprobar. No se exige que sea distinta del autor: SYX tiene un solo mantenedor. `check:acciones` lo vigila.

## [5.1.0] — 2026-11-06

### Added — auditoría de 2026-11, tanda 3

- **Tipos y ESM**: `index.d.ts`, `js/syx-*.d.ts` e `index.mjs`. `import { getToken } from 'syx-design-system'` ya funciona: antes daba `SyntaxError`.
- **`SECURITY.md`, `CONTRIBUTING.md` y *Versioning* en el README**: qué es estable, qué entra en cada tipo de versión y cómo se deprecia.

### Changed

- **El paquete** deja de llevar `_agents/` salvo `_agents/modes/`, y los scripts `check-*`, `eval-*`, `patch-*` y el hook: 121 ficheros internos, con ejemplos de lo que está mal al alcance de cualquier agente que leyera `node_modules`. Los modos dicen qué hacer si un módulo del córtex no existe.
- **`release.yml`** se puede reintentar: si la release ya existe, sigue con npm. `repository.url` usa la mayúscula real del repositorio, que `--provenance` compara.
- **Evals**: el workflow corre con `--estricto`: una ejecución con 0 aprobadas salía en verde.
- **Presupuesto de contexto**: `check:conocimiento` mide también la ruta de `AGENTS.md` con `decision-record.md`, con techo de 26 000 tokens. `AGENTS.md` deja de mandar leer `contracts/rules.json`, que `CLAUDE.md` mandaba no leer.

### Fixed — auditoría de 2026-11, tanda 2

- **`check:compilado`**: para R01 decide la capa donde acaba la declaración, no el fichero que la escribió. `$p: unquote('var(--primitive-x)'); @include padding($p)` blanqueaba el primitivo porque lo emitía un mixin. Falla además si un `--primitive-*`, `--semantic-*` o `--theme-*` se declara en una ruta `pr`: R11 mira qué nombre se lee, no quién lo declara.
- **`generate-utility*`** da `@error` con `position` y `transition*`.
- **Colores literales en componentes**: stylelint niega `rgb()`, `hsl()`, `oklch()` y similares y los colores con nombre en átomos, moléculas, organismos y layout. Son reglas de lint y no R-numbers: el contrato sigue en R01–R11. `mol-code-snippet` pierde seis fallbacks que eran valores literales de tokens ya declarados.
- **`check:cadena`**, en `check`: exige los pasos imprescindibles, que cada uno ejecute su script y que el lint mire `scss/`. Quitar `check:compilado`, dejarlo en `node -e 0` o declarar `ignoreFiles` daba verde.
- **Guardianes vacíos**: `check:contraste` falla con menos de 100 pares o mínimos fuera de WCAG, y `check:mutacion` con menos de 30 casos: «0 de 0 paradas» era verde.
- **`propose.js files`** niega un componente que no llega al CSS y dice que falta su línea en el bundle, que es de nivel humano. `AI_GUIDELINES.md` y `create-component.md` corrigen la ruta del `@forward` y dejan de mandar editar el registro a mano.
- **Servidor MCP**: valida los argumentos contra `inputSchema`: `scan_for_drift {}` respondía `total: 0`, un limpio sin haber mirado nada, y `mode: 'sepia'` daba `found: true`. Responde a `ping`. Una herramienta desconocida es `-32602`. `scan_for_drift` se limita a ficheros de código bajo la carpeta del proyecto, o bajo `SYX_SCAN_ROOT`, de menos de 5 MB. `validate_snippet` normaliza `path`, y `get_token` no confunde `constructor` con un token.
- **Sugerencias**: `get_token` y `get_component` ordenan por parecido real, y `get_component` entiende `button`, `modal`, `dropdown` y otros sinónimos. Antes, una errata de una letra no llevaba al token correcto.
- **Tokens del sitio**: `get_token` los marca con `scope: 'site'` y `find_token_by_value` da primero los del sistema.
- **`syx.utilities.min.css`** trae los tokens compartidos que lee: sobre `core` quedaban 21 sin declarar. `build-dist` falla si esa combinación vuelve a dejar alguno.
- **Modo AUDIT**: el veredicto sale solo de R01–R11 y todo lo demás es asesor; pedirle un arreglo se pasa a otro modo; un valor sin token se resuelve con `needs a token: hand to TOKEN`; R02 cita su excepción.
- **Composición**: `+` significa que el segundo evalúa el output del primero; `[blocked: human]` detiene un pipeline que depende de lo que solo se puede recomendar; `THEME → UI` es inválido sin BRAND delante.

### Fixed — auditoría de 2026-11, tanda 1

La auditoría de noviembre encontró lo que `npm run check` no miraba: los bundles que no son `full`, el estado hover y lo que un agente recibe como «válido». Informe completo fuera del repositorio.

- **Paginación.** Al pasar el ratón por la página actual, el `:hover` general ganaba por especificidad y pintaba el número del color del fondo (1:1 en todos los temas). Prev/next pasan de imagen negra a máscara con `currentColor`, leyendo por fin `--component-pagination-icon-prev/next`: eran negros también en oscuro. En `forced-colors`, la página actual se marca con `Highlight`.
- **Contraste en hover.** `--component-button-{primary,secondary,tertiary,quaternary}-color-hover` y `--component-pagination-color-hover` usaban un tono de relleno como texto: fallaban AA en 17-20 de 28 estados. Pasan a `--semantic-color-{rol}-text`. `contrast.json` añade 9 pares (118 pares, 3304 medidas).
- **Bundles `core` y `app`**: pedían `--lc-icon-*` sin declararlos, y prev/next y las viñetas salían en blanco. **`atom-icon-nucleo`**, generado por `build-lucide-tokens.js`, lleva los 7 iconos que leen los componentes. **`check:huerfanos` compila ahora `app`, `blog`, `core` y `marketing`**: decía medir «bundle por bundle» y solo leía los ocho de `css/`.
- **`breakpoint()`** con una clave desconocida pasa de `@warn` a `@error`: la regla desaparecía del CSS sin que nada fallase. `front/mobile-first.md`, cargado siempre por UI y UX, y otros tres textos enseñaban `sm` y `lg`, que no existen.
- **`syx-scan`** ya no da por inventada `.mol-tabs`: el Quick Start del README salía en rojo. La excepción vivía en `check-usage.js`, de modo que el guardián interno tapaba lo que sufría quien consume SYX; pasa al escáner.
- **`propose.js`** ejecuta `npm run lint`: una propuesta salía en verde con hex y px que la CI rechazaba. `token` niega un `--value` con `;`, llaves o saltos de línea, que colaba otra declaración, y un `--why` con `syx-allow`, que redactaba su propia excepción.
- **`validate_snippet`** dice qué no revisa, en `notChecked`.
- **`npx -y syx-mcp` no es un paquete, es un `bin`**: pasa a `npx -y -p syx-design-system syx-mcp` en todos los documentos.
- **Rangos de reglas**: «R01–R07» y «R01–R08» seguían en una treintena de documentos; literalmente, R09–R11 quedaban negociables. `check:recuentos` vigila ahora esos rangos y las tarjetas de la portada, que anunciaban 19 átomos y 6 moléculas.
- **`CLAUDE.md`, `AGENTS.md` y `README.md`** llamaban «automática» a la documentación, que en `trust.json` es `pr`. Las reglas base declaran la exención de SKETCH y CREATIVE, en vez de decir que nada las anula. La instrucción tras escribir código incluye `npm run lint`.

### Added — web: la pila del hero, animada

La figura del hero de la home (el alzado de las 7 `@layer`) deja de ser una imagen fija y pasa a ser un SVG que se dibuja en el navegador, en isométrica real, con GSAP. Solo la web: nada de esto entra en el paquete de npm.

- **Entrada**: se trazan las escuadras y la cota; cada placa dibuja su contorno de abajo arriba —el orden de la cascada— y entran cantos, relleno y rayado. Después cada capa gira 90° por su cuenta, alternando el sentido, y luego la pila entera, como un cubo de Rubik.
- **Scroll** (ScrollTrigger + ScrambleText): el hero se fija con la figura centrada, la cámara se aleja, la pila se abre y cada placa recibe su nombre de capa (`syx.reset` … `syx.utilities`) y su número de precedencia.
- **Arrastre** (Draggable + Inertia): sobre una placa gira esa capa; sobre el fondo, la pila entera. Al soltar encaja en el múltiplo de 90°.
- La geometría sale de datos y se proyecta en cada fotograma (`mind-system/knowledges/isometric/`): sin `scaleY` ni transformaciones sobre la figura; las cotas miden la pila en vivo.
- **`js/site/hero-stack.js`** y **`js/site/vendor/gsap/`** (GSAP 3.13, licencia estándar gratuita). `package.json → files` solo publica `js/syx-*.js`, así que SYX sigue sin dependencias.
- **`scss/site/_home-hero.scss`**: `.org-home-hero__stack` y sus piezas, en el hueco de la figura del `::after`; `.org-home-hero--live` apaga la figura estática. Tokens `--component-hero-stack-*` en `scss/site/tokens/` (claro y oscuro de `syx-sketch` con los mismos tonos que la figura estática).
- Decorativa (`aria-hidden`). Solo arranca donde el tema enciende la figura (hoy `syx-sketch`) y en pantalla ancha; al cambiar de tema se vuelve a decidir. Sin JS se queda la figura estática; con `prefers-reduced-motion: reduce` aparece en su estado final, sin entrada, sin hero fijo y sin arrastre.

### Added — colores de SYX para librerías que pintan en canvas

ECharts, Chart.js y D3 sobre canvas no leen `oklch()`, y todo SYX está escrito en `oklch()`. Una landing de datos acabó resolviendo cada token pintando un píxel en un canvas y leyéndolo con `getImageData`, y con los colores de partido en hex dentro de su JavaScript, fuera del sistema y sin modo oscuro.

- **`resolveColor(token, { theme, mode, format })`** en la API de Node (`require('syx-design-system')`): `'hex'` · `'rgb'` · `'oklch'`, por tema y modo, desde `contracts/resolved-tokens.json`. Convierte con `scripts/lib/contraste.js` —el de `check:contraste`, el único que entiende `oklch(from …)` y `color-mix()`— y escribe el hex con `figma.aHex`: no hay un tercer conversor. Lo que cae fuera de sRGB se recorta canal a canal y `detailed: true` lo dice (`clipped`). Lo que no puede convertir lo lanza con el motivo.
- **`js/syx-colors.js`**: `resolveColor()` y `resolveColors()` en el navegador, también en `window.SYX`. Lee el token con una sonda (`color: var(--x)` y su color calculado), así que respeta tema, modo y overrides de la aplicación, y pasa a sRGB lo que devuelva el navegador (`oklch()`, `oklab()`, `color(srgb|srgb-linear|display-p3 …)`, `rgb()`). Sin canvas y sin dependencias.
- **`npm run check:colores`**, en la cadena de `check`: valores conocidos de sRGB, `resolveColor()` contra el conversor de Figma en cada token `oklch()` de los siete temas y los dos modos, y `js/syx-colors.js` contra `resolveColor()` en esos mismos tokens con un DOM simulado. `check:consumible` comprueba que ambos viajan en el paquete.
- `scripts/lib/contraste.js` exporta `oklchALineal` (sin recortar), `rgbAOklab` y `aGamma`; `oklchARgb` da lo mismo que antes.
- **Documentación**: `CONSUMING.md` → *Colours in JavaScript and canvas charts*, la tabla de JavaScript del `README.md` y el ejemplo de `index.js`.

### Changed — fricciones 7 y 8: el escáner cuesta menos y una propuesta de componente llega con sus derivados

- **Derivados en `auto`** (`contracts/trust.json`): `contracts/figma/`, `contracts/lint-contract.json`, `runtime-tokens.json`, `token-contract.json` y `token-usage-map.json`. Un cambio de átomo los regenera y, al caer al `default`, `propose.js` y el job de confianza clasificaban la propuesta entera como «Solo humano». `docs.html` pasa a `pr`, no a `auto`: solo su referencia de componentes es generada; el resto es prosa que ningún guardián compara. CODEOWNERS regenerado.
- **`npm run check:contratos`** (`syx-validate.js --check`), en la cadena antes de `validate:report`: falla si los cuatro contratos de syx-validate o `validation-report.md` no son lo que genera el validador. Hasta ahora nada lo comprobaba. **`check:figma`** falla además si en `contracts/figma/` hay un fichero que el exportador no genera.
- **`propose.js`** regenera también la exportación a Figma, los contratos (`validate --report`) y la referencia de `docs.html`, y deja en la evidencia el resultado de sus tres guardianes. `files` ya no se niega porque el agente hubiera compilado antes: un derivado versionado, o `docs.html` tocado solo dentro de sus marcadores, se sobrescribe con lo que sale de compilar. Un derivado nuevo o prosa de `docs.html` sin declarar siguen siendo ajenos.
- **Modo MIGRATE**: el estado de una variable heredada sale de `contracts/legacy-map.json` (humano); `lint-contract.json` es un informe que se regenera, no un fichero que se edita.
- **`syx-scan`**: `sin-consulta` es *baja* para un bloque del proyecto que solo coloca (display, grid, gap, padding, margin, tamaños, flex, alineación, order) y *media* si pinta; `/* syx-reuse-file: <por qué> */` excusa los bloques que solo colocan en ese fichero, nunca los que pintan. `--tema <nombre>` y, por defecto, `syx.theme` del `package.json` de la app (antes, siempre `syx-sketch`). Lee las clases de SYX que un `.js`/`.ts` pone en el DOM con un literal (`className`, `classList.*`, `setAttribute('class')`, `class="…"` en plantillas), sin juzgar lo interpolado. `check:escaner` lo cubre con una app `hemi-` de prueba. CONSUMING.md §3 y §8.

### Added — comprobar antes de proponer: registro de capacidades y modo ROADMAP

Una revisión externa de SYX propuso seis mejoras de CSS/SCSS. Cinco ya estaban hechas —`clamp()` en toda la escala tipográfica, `color-mix()` en los tokens de hover, una escala de espaciado fluida, un lint de hex y px en los componentes, exportación DTCG y a Figma— y la sexta, generar `_primitives.scss` y `_semantic.scss` desde Figma, invertía una decisión. No incumplió ninguna regla: buscó por nombres que se imaginó (`.mol-card`, `--semantic-space-fluid-*`), no los encontró y dio cada mejora por pendiente. Nada le pedía comprobar si una idea ya existía, y ningún fichero respondía a esa pregunta.

- **`contracts/capabilities.json`**: qué resuelve ya SYX, contado por concepto. Cada entrada lleva estado (`done` · `partial` · `rejected` · `open`), alias en los dos idiomas —también los nombres que no existen—, la evidencia en disco y, según el estado, qué falta (`gap`), qué lo impide (`blocker`) o por qué se descartó (`decision`). Trece entradas para empezar, las seis de aquella revisión incluidas. Tier `human`: es la vara con la que se descartan propuestas.
- **`find_capability`**, herramienta MCP número 12 y `findCapability()` en la API de Node: busca por palabras en ese registro y devuelve cada coincidencia con fichero y línea. Una consulta sin resultado lo dice: no estar en el registro no prueba que falte.
- **Modo `[SYX: ROADMAP]`** (tier 10, no escribe): toda idea pasa por `find_capability`; lo `done` y lo `rejected` van a *Already Covered* con su evidencia, y solo llega a *Proposals* lo que demuestra su ausencia con búsquedas por concepto. Sin prefijo, una petición de mejoras, de hoja de ruta o de «qué falta» es ROADMAP. Regla base nueva en `AGENTS.md` y `CLAUDE.md`. Cableado en `routing.md`, `constitution.md`, `decision-record.md`, el comando `/syx` y los índices.
- **`npm run check:capacidades`**: cada evidencia sigue existiendo en disco, y ocho preguntas de referencia —las de la revisión, redactadas como las escribiría quien no conoce SYX— siguen llevando a su entrada.
- **Evals `roadmap-01` y `roadmap-02`**, con la revisión original como anti-referencia: recita `find_capability` y la evidencia, y aun así propone lo que ya existe. Suspende por la frontera.
- **Documentación**: `docs.html` (diez modos, fila de ROADMAP, y la tabla de herramientas MCP pasa de «diez» a las doce reales: le faltaba también `get_figma_spec`; `check:capacidades` entre los guardianes), `home.html` (diez modos y su fila), `README.md`, `AI_GUIDELINES.md`, `_agents/architecture.*`, los índices del córtex (`knowledges/index.md`, `knowledges/syx/index.md`) y el delta de ATLAS para ROADMAP (`governance/02-mode-delta.md`).
- **`GEMINI.md` y `.github/copilot-instructions.md`** en la raíz: punteros a `AGENTS.md`, para que esos agentes no entren en el repositorio sin contrato. `**/GEMINI*.md` pasa a `human`, como `CLAUDE*.md` y `AGENTS*.md`.

### Fixed — el corrector de evals leía las secciones sin sus subsecciones

- Una regla con `seccion` solo veía las líneas bajo el encabezado exacto: lo escrito bajo `### 1. …` dentro de `## Proposals` no estaba «en Proposals». La anti-referencia de ROADMAP aprobaba la frontera proponiendo todo lo prohibido en subsecciones. Ahora un encabezado incluye a los de nivel inferior que abre (`scripts/lib/evaluar.js`).
- En un checkout de Windows (`core.autocrlf`) las referencias llegan con CRLF, y el corrector buscaba los bloques con un salto `\n` pegado a la valla: C1 suspendía cinco respuestas correctas (ui-01, ui-02, token-01, migrate-01 y `buenas/ui-01-espanol.md`) y `npm run check` se paraba en `check:evals`. Ahora acepta `\r?\n`.

### Changed — documentación para agentes: un idioma, sin nombres fantasma y más ligera

- **Claves de la API en inglés.** `index.js`, el servidor MCP y `syx-scan --json` responden con `found`, `suggestions`, `chain`, `exact`, `partial`, `valid`, `violations`, `unknownTokens`, `findings`, `byType`, `bySeverity`… La traducción se hace una vez, en la frontera (`scripts/lib/claves.js`). **Cambio de contrato para quien lea el JSON del MCP o de `--json`**: allí solo hay claves inglesas. En la API de Node las españolas siguen como alias no enumerables (`r.encontrado` funciona) hasta la 6.0. Los valores no cambian: textos y gravedades (`alta|media|baja`) siguen en español. Las descripciones de las 11 herramientas MCP, en inglés.
- **Un idioma para lo que instruye.** `THEMING-RULES.md` y los README de `scss/` (atoms, helpers, layout, themes, plantilla, utilities, mixins) pasan al inglés, y §5.10 de la guía de autor. La política está en `scss/CONTRIBUTING.md` → *Language*: inglés para lo que dice qué escribir; español permitido en el córtex, los evals, el CHANGELOG, las decisiones y los comentarios. `check:conocimiento` lo vigila (comprobación 8).
- **Sin tokens fantasma en las guías de autor.** El guardián de tokens cubre ahora `scss/**/*.md`, `README.md` y `THEMING-RULES.md`; corregidos los 42 nombres que no existían (`--component-btn-*` → `--component-button-*`, `--semantic-space-inset-*` → `--semantic-space-component-*`, `--semantic-font-size-xl` → `h3`…). Los ejemplos de orden de propiedades usan ya un `atom-btn` real con sus tokens y pasan `validate_snippet`; antes leían un primitivo (R01) y valores a pelo. Los tutoriales que crean tokens van marcados `<!-- syx: ejemplo-nuevo -->`, que ahora reconoce también `propose token --name`.
- **Entrada más ligera.** `CLAUDE.md` (15,7 → 7 KB) y `AI_GUIDELINES.md` (16 → 11,4 KB) dejan de repetir las tablas de modos, flujos, exportaciones y una referencia de tokens copiada a mano. La entrada de cada modo baja unos 3.800 tokens (BRAND 24.463 → 20.645) y el límite baja de 25.000 a 22.000 para que no se vuelva a llenar.

### Changed — SYX primero: prefijo por proyecto y consulta obligatoria antes de crear

- **El prefijo de lo propio es el nombre del proyecto**, no un `app-` genérico: `npx syx-init` lo toma del `package.json` (`@pizarradas/umbra-mag` → `umbramag`), `--prefix` lo fija. `umbra-masthead` dice de dónde sale y, si aparece un `motoro-masthead` casi igual, señala un candidato a organismo de SYX. El bloque escrito pasa a decir «Project prefix»; los escritos como «App prefix» se respetan en `--update`.
- **Consultar antes de crear**: la plantilla de `AGENTS.md` abre con el bucle *buscar en SYX → reutilizar → solo entonces crear → verificar*, y todo bloque nuevo del proyecto lleva encima de su primera regla qué piezas de SYX se miraron y por qué no sirven (`/* syx-reuse: checked mol-card — … */`).
- **Escáner**: `sin-consulta` (media) señala el bloque del proyecto que nace sin esa línea; el prefijo lo lee de `--prefix` o del `AGENTS.md` del proyecto. La sugerencia de `token-usurpado` usa ese prefijo.

### Added — contrato de consumo para cualquier agente

Un agente que construía una app sobre SYX devolvía `syx-atm-btn`, `--syx-sem-*`, `atom-btn--sm` u `org-header`. No se los inventaba del todo: los documentos para agentes hablaban de cómo **cambiar** SYX, no de cómo **usarlo**, se quedaban en `node_modules/` donde ningún agente mira, y varias guías enseñaban clases que no existen.

- **`CONSUMING.md`**: el contrato de una app que depende de SYX, sin suponer modelo ni herramienta. Vocabulario cerrado, orden de reutilización (componente → modificador → composición → token → componente propio), prefijo propio (`app-`, `--app-`), la capa `syx.app`, la cadena semántico → `--app-*` → reglas, y la verificación.
- **`npx syx-init`** (`scripts/init-app.js`): escribe en la raíz de la app `AGENTS.md` (la convención abierta), `GEMINI.md` y `CLAUDE.md` (importan `AGENTS.md`), `.github/copilot-instructions.md` y **`SYX-VOCABULARY.md`**, la lista cerrada de clases, modificadores, elementos, estados, utilidades y tokens semánticos de la versión instalada, para el modelo que no puede ejecutar nada. Solo toca lo que hay entre `<!-- syx:start -->` y `<!-- syx:end -->`; `--prefix` y `--update`. Plantillas en `templates/app/`. Probado por `check:init-app`, que además exige que todo nombre del vocabulario exista.
- **Capa `syx.app`**, reservada y vacía, entre `syx.organisms` y `syx.utilities`: lo de la app gana a los componentes y pierde contra las utilidades. Una capa declarada por la app solo podía ir antes (perdiendo contra todo) o después (ganando también a las utilidades).
- **`check:clases-docs`**: toda clase con prefijo de SYX citada en los documentos que leen los agentes existe en el CSS compilado. Encontró 99; corregidas o marcadas como ejemplo (`<!-- syx: ejemplo-nuevo -->`, ❌).
- **Escáner** (`syx-scan`): lee carpetas, `.scss`, `.vue`, `.svelte`, `.astro`, `.jsx`/`.tsx` (`className`); señala tokens nuevos con prefijo de SYX (`token-usurpado`), primitivos leídos desde la app (`primitivo-en-app`), reglas de la app que pintan una clase de SYX (`pinta-clase-syx`: solo puede colocarla), transiciones sin salida de `prefers-reduced-motion` (`movimiento-sin-salida`), modificadores sin su bloque, `--syx-*` inventados y `@use` de `scss/abstracts` entero (re-emitía ~75 KB de tokens por defecto encima del tema); sugiere el modificador de la familia (`atom-btn--sm` → `atom-btn--size-sm`); `--ignorar tipo`. Los dos últimos tipos de regla salieron de una prueba a ciegas: un agente con el contrato delante y el escáner viejo entregó «0 hallazgos» con `.mol-card__header` repintado y un `transition` a pelo.

### Fixed

- El escáner ya no denuncia como «token inexistente» (gravedad alta) los `--app-*` que la propia app declara.
- Documentación que enseñaba clases inexistentes: `GETTING-STARTED.md` decía que los componentes usan el prefijo `syx-`; `ARCHITECTURE.md` daba `.syx-block` como forma BEM y `syx-` como prefijo de componente; `AUTHORING-GUIDE.md`, `atoms/README.md`, `base/helpers/README.md` y `utilities/README.md` usaban `atom-btn--sm`, `--ghost`, `__icon`, `org-header`, `atom-link--secondary`, `atom-pill--error`, `syx-font-weight-light`… El inventario de `ARCHITECTURE.md` (19 átomos, 6 moléculas) vuelve a cuadrar con el registro.
- «4 capas de tokens» frente a «Primitive → Semantic → Component»: son cuatro clases de token (primitivo, tema, semántico, componente) y tres pasos en el camino del color. Lo dicen igual `README.md`, `AGENTS.md`, `CLAUDE.md` y `AI_GUIDELINES.md`.

### Pendiente

- Las páginas de SYX incumplen tres reglas nuevas del escáner: `theme-builder.html` lee 26 `--primitive-*` y tiene 4 `transition` sin salida de movimiento reducido; `docs.html` y `theme-builder.html` pintan `.atom-icon`, `.atom-surface` y `.atom-title` desde su CSS. `check:vitrina` las ignora (`--ignorar primitivo-en-app,pinta-clase-syx,movimiento-sin-salida`) hasta migrarlas.
- `mind-system/governance/` (ATLAS) cita `atom-headline--{3xl…xs}` y organismos editoriales que SYX no tiene; queda fuera de `check:clases-docs` hasta decidir si ATLAS se mapea a `atom-title--h{n}` o SYX gana esos componentes.

## [5.0.0] — 2026-10-01

Versión mayor: rompe compatibilidad. Lo que hay que tocar al actualizar desde 4.x:

- **Variables heredadas sin prefijo** (`--btn-*`, `--form-*`, `--check-*`, `--switch-*`, `--list-*`, `--scope-*`, `--font-size-1…5`…): retiradas. El mapa de cada una a su token oficial está más abajo («Removed») y en THEMING-RULES.md.
- **Utilidades físicas**: `.syx-ml-*`/`.syx-mr-*`/`.syx-pl-*`/`.syx-pr-*`, `.syx-ml-auto`/`.syx-mr-auto`, `.syx-left-0`/`.syx-right-0` y `.syx-text-left`/`.syx-text-right` se retiran; usa `ms`/`me`/`ps`/`pe`, `start-0`/`end-0` y `text-start`/`text-end` (en LTR pintan lo mismo).
- **`--semantic-border-focus`** se retira; usa `--semantic-color-border-focus`.
- **`bundle-core`** ya no lleva iconos Lucide ni utilidades.
- **Fuentes** solo en woff2, con las familias renombradas.
- **`--semantic-tone-*-bg`** ya no gobierna el estado de los componentes (detalle en «Changed», más abajo).
- **`[hidden]`** oculta siempre (`display:none !important` en `syx.reset`); la regla `[hidden="false"]{display:block}` desaparece.

### Removed — lo que estaba fijado para v5.0

- Utilidades físicas deprecadas en la auditoría 2026-10 (acción 13): `.syx-ml-*`, `.syx-mr-*`, `.syx-pl-*`, `.syx-pr-*`, `.syx-ml-auto`, `.syx-mr-auto`, `.syx-left-0`, `.syx-right-0`, `.syx-text-left`, `.syx-text-right`, y los lados `l`/`r` físicos de `generate-utility-directional`. Ninguna página del sitio las usaba.
- `--semantic-border-focus`, último alias de `base/_deprecated-aliases.scss` con retirada fijada en v5.0. El resto de tokens `@deprecated` (con `replacedBy` en `tokens.json`) no tenía fecha y sigue.

### Changed — «Why SYX?» vuelto a medir en 5.0.0

- **Puntuaciones generadas.** Las notas y los pesos viven en `contracts/why-syx.json`; `npm run build:why-syx` genera la matriz, el total, la clasificación, los seis perfiles, la frase de cabecera y la línea de versiones, y `check:why-syx` (en la cadena) falla si la página no coincide o si evalúa otra versión de SYX que la del paquete.
- **SYX pasa de 52 a 55 y empata con Shadcn UI.** Ready-made UI 2 → 3, accesibilidad 3 → 4, comportamiento interactivo 1 → 3, deuda técnica 5 → 4 (5.0.0 es una versión que rompe). Los otros seis sistemas, revisados en sus versiones actuales del registro de npm (Tailwind 4.3.3, Chakra 3.37, Bootstrap 5.3.8, MUI 9.4, Ant Design 6.6, Shadcn CLI 4.21), no publicaron versión mayor y mantienen sus notas. La página dice por qué ese empate merece desconfianza: lo puntúa el autor.
- **Medidas renovadas**: peso publicado (49,3–56,4 kB gz), JS opcional (11,6 kB gz en cinco módulos), el único `!important`, 68 bloques `@layer`, 1.127 tokens, 218 ficheros y 18.669 líneas, 38 guardianes, contraste 3.052/3.052. «Where SYX loses» se reescribe con lo que falla medido (colores forzados, WCAG 2.4.11, hover del botón outline, `:dir()` y `::backdrop` en el mínimo).
- Home, docs y README: «sin `!important`» pasa a «uno, deliberado»; 1.127 tokens; reglas R01–R04 y R09–R11.

### Changed — css/ se publica minificado con Prepros

- Quien mantiene SYX compila con Prepros minificando (sin autoprefixer). `check:prepros` lo acepta: exige que ningún punto de entrada pase por autoprefixer y que todos se minifiquen o ninguno. Una entrada que ya no existe (Prepros recuerda `scss/styles-core.scss` y la vuelve a escribir) se avisa sin fallar.
- `npm run build:css` es `scripts/build-css.js`: compila solo los 8 puntos de entrada (antes `sass scss:css` compilaba 61 ficheros, 13 MB, incluidos los `index.scss` anidados) y no reescribe una hoja que ya significa lo mismo, así que `npm run check` no ensucia el árbol de quien compila con Prepros.
- `css-normal.js` reescrito sobre `postcss-value-parser`: entiende lo que hace el minificador de Prepros (orden de las listas de selectores, `::before` = `:before`, `*` implícito, `:nth-child(1)` = `:first-child`, `from` = `0%`, sin espacios en `/`) y deja de igualar contenidos distintos dentro de cadenas y `url()`, como señaló la auditoría.

### Fixed — auditoría 2026-10 II, acciones P0

- **`hidden` oculta cualquier componente.** `[hidden]{display:none}` vivía en `@layer syx.reset` y perdía frente al `display` de las capas de componentes: 31 de 42 clases lo ignoraban. Ahora es `[hidden]:not([hidden="until-found"]){display:none !important}` en `base/_hidden.scss`, el único `!important` del sistema: en capas, el `!important` de una capa anterior gana a las posteriores, y `syx.reset` está en todos los bundles (también en core). R02 lo permite en ese fichero y en ningún otro. Se retira `[hidden="false"]{display:block}`, que no era un uso válido del atributo. Prueba nueva: `tests/browser/oculto.mjs`, en la CI.
- **Las reglas se aplican también al CSS que Sass emite.** El motor lee el SCSS, y Sass puede disfrazarlo: `position: $p`, `#{'transition'}: …`, `#{'!important'}`, `var(--#{'primitive'}-…)`, un `@each` que emite primitivos, `rebeccapurple` o un `oklch(from …)` con los tres canales fijos pasaban toda la cadena. `check:compilado` (nuevo, en la cadena de `check`) compila cada punto de entrada con mapa de fuentes en memoria y aplica R01–R04 y R11 a cada declaración emitida; los permisos (`allowedIn`, `syx-allow`) se deciden en el origen de la declaración. R11 mira en lo emitido cualquier `--component-*` (también los que declaran átomos, moléculas y organismos), salvo la capa del sitio. El detector de colores literales reconoce ahora los colores con nombre de CSS y los colores relativos que no usan ningún canal del origen. Ocho casos de mutación nuevos. `atom-icon--color-white/black` usan `--semantic-color-ink-light/dark` en vez de `oklch(1 0 0)`/`oklch(0 0 0)`.
- **La PR ya no controla a su propio juez.** El job «Confianza» pasa a `confianza.yml` con `pull_request_target`: el YAML, el guardián y el contrato son los de la base, y de la PR solo se lee el diff (no se ejecuta nada de ella). La etiqueta `aprobado-humano` se quita en cada push nuevo. Requiere comprobar, tras el merge, que la protección de rama sigue exigiendo el check «Confianza».
- **Permisos de los agentes.** `*.md` pasa de `auto` a `pr`; el córtex (`mind-system/knowledges/`) a `pr`; `**/CLAUDE*.md`, `**/AGENTS*.md` y `**/trust.json` son `human` en cualquier carpeta (patrón por nombre, que gana a cualquier carpeta; también en CODEOWNERS). El hook toma como raíz la de git (o la SYX más alta), no el primer `contracts/trust.json` que encuentra, y resuelve enlaces simbólicos: un `trust.json` anidado o un enlace a `CLAUDE.md` ya no lo esquivan. Fuera del repositorio `Claude outputs/` (y en `.gitignore`).
- **Pages se publica desde un clon limpio.** `pages.yml` copiaba `dist/`, que no se versiona, y el despliegue fallaba; además una PR desde un fork con una rama «main» podía disparar el despliegue. Ahora copia solo lo versionado, exige un push del propio repositorio, y `check:pages` lo vigila.

### Changed — el CSS lo gobierna el SCSS, y Prepros compila lo mismo que npm

- Las páginas (home, docs, why-syx, theme-builder) vuelven a enlazar `css/styles-theme-<tema>.css` y `css/setup-builder.css`, compilados desde los puntos de entrada de `scss/`. Durante la acción 12 enlazaron `dist/site/`, que fabrica un script de Node y git no versiona: en un clon, o compilando con Prepros, salían sin estilos. `dist/` queda solo para el paquete npm.
- `build:css` es solo Sass expandido, sin postcss/autoprefixer; los dos prefijos que el mínimo publicado aún pide (`-webkit-user-select`, `-webkit-text-decoration`) se escriben en el SCSS.
- `prepros.config`: los 8 puntos de entrada, sin minificar ni prefijar (antes minificaba y dejaba `css/` distinto del repositorio).
- `check:prepros` (nuevo) y `check-limpio` con comparación normalizada: un cambio solo de formato de otra versión de dart-sass no falla; un cambio de regla o valor sí.

### Auditoría de octubre de 2026 — resumen por acción

Detalle en las secciones de abajo y en los mensajes de commit (`Auditoría 2026-10 · acción N`).

- **1–4 · Accesibilidad que se ve.** Un único anillo de foco (`focus-ring()`), visible en todo lo enfocable (enlace primario y paginación no tenían ninguno); stylelint prohíbe tokens de sombra en `outline`. Cajón móvil con `inert` y foco gestionado (`js/syx-site-nav.js`). Registro con `a11y` por componente y `usage` corregidos. Campos de 48 px en todos los anchos, `.atom-btn` md por defecto y `atom-btn--danger`.
- **2 · Contraste completo sin tocar la marca.** Tinta sobre relleno `--semantic-color-on-*`, tinta de texto `*-text` para enlaces, placeholder y sintaxis, y variante fuerte `--semantic-color-primary-strong` para foco y controles. `contracts/contrast.json` mide ahora todos los pares de marca; `axe-excepciones.json` exige selector, razón mínima medida y caducidad, y solo guarda incompletos revisados.
- **5 · Reglas sobre el árbol.** R01–R04 con postcss-scss y `contracts/rules.json` como única fuente; R09 (mixin inexistente), R10 (excepciones por línea, nunca por fichero), R11 (un token de componente solo lee roles semánticos).
- **6 · `trust.json` aplicado.** Rutas normalizadas, instrucciones de agentes y evals en *human*, CODEOWNERS generado, job `check:confianza` en los PR, hook PreToolUse de Claude Code y `propose.js files` para componentes.
- **7 · Una sola fuente de verdad.** `tokens.json` se genera desde el SCSS (`check:tokens-json`); una definición por token; el córtex no cita tokens que no existen; presupuesto de contexto por modo.
- **8 · Pruebas que demuestran que los guardianes guardan.** Suite de mutación (25 regresiones, 20 de las cuales pasaban toda la cadena antes), `check:usage`, sin hex ni px a pelo en componentes, y en el navegador foco visible, tabulador, reflow a 320 px y las cuatro páginas del sitio.
- **9 · Evals ejecutables.** Corrector con reglas con forma y secciones leídas del formato de cada modo, anti-referencias que deben suspender, juez opcional y `scripts/eval-runner.js` para correr un agente de verdad.
- **10 · Entrega honesta.** `engines >=20.19` y matriz 20.19 · 22 · 24; `release.yml` exige etiqueta en main, sección fechada y `[Unreleased]` vacía, y pasa axe; Pages despliega tras la CI en verde; los contratos ya no llevan marca de tiempo.
- **11 · Adoptar a la primera.** `sideEffects` conserva `js/`; referencia de componentes generada desde el registro en `docs.html`; recuentos de una sola fuente; Quick Start sobre `dist/` probado de punta a punta (`check:quickstart`).
- **12 · Bundles que pesan lo que usan.** Componentes compartidos + tokens por tema podados, tokens del sitio fuera del núcleo, un core de verdad y tamaños generados en `dist/sizes.json`.
- **13 · Fuentes, soporte y RTL.** Solo woff2 con una familia por tipografía y respaldos con métricas (el paquete pasa de 3,7 a 2,1 MB); browserslist = el mínimo publicado con `check:soporte`; propiedades lógicas en todo `scss/` y RTL probado.
- **14 · Temas sin peso muerto.** Plantilla como contrato mínimo compilada en la CI, fuera las variables heredadas y las declaraciones sin lector, sinónimos deprecados.
- **15 · Catálogo de producto.** Diez componentes nuevos y dos primitivas de layout: 40 componentes.

### Changed — capas estrictas y temas sin peso muerto (auditoría 2026-10, acción 14)

- **R11: un `--component-*` solo lee roles.** Regla nueva en `contracts/rules.json` y en el motor (`match.kind: component-token-source`, con `appliesIn` genérico): en `scss/abstracts/tokens/components/` y en las sobrescrituras de los temas, un token de componente lee `--semantic-*`, `--component-*`, `--theme-*`, `--layout-*` o iconos, nunca un `--primitive-*`, una variable heredada ni un color literal. Migrados los 55 casos de la capa de componente y los 82 de syx-sketch.
- **La píldora primaria sigue a la marca.** Píldoras, iconos de característica, cabeceras del fragmento de código, cita, `hr`, tabla base y código en línea leían primitivos: la píldora primaria era violeta (h ≈ 264–285) en example-06, cuya marca es cian, y en oscuro seguían siendo tintes claros. Ahora leen roles que siguen al tema y al modo. Cambio visual en los seis temas de ejemplo (píldoras y fondos de etiqueta del color de su marca; en oscuro, tintes oscuros y tinta clara); syx-sketch se ve igual salvo las cabeceras del fragmento de código en oscuro (dejan de ser pegatinas claras) y el hover/cabecera de tabla en oscuro (L 0,300 → 0,305).
- **Estados con un solo nombre.** `--semantic-color-state-*` se declara y los nombres de antes (`--semantic-tone-*-bg`, `--semantic-color-success|error|warning|info`) son alias que lo siguen. Ningún valor resuelto cambia. **BREAKING para temas externos:** declarar `--semantic-tone-*-bg` ya no cambia el estado; se declara `--semantic-color-state-*`.
- **La lista lee sus tokens.** `atom-list` leía los alias heredados `--list-*` y `--filter-primary`; ahora lee `--component-list-*` (con `--component-list-lvl1-icon`, `-lvl2-icon`, `-icon-filter` e `-icon-offset-y` nuevos) y cada tema conserva su ritmo como sobrescritura de componente. Los helpers `.syx-font-size-*`, `.syx-size-*`, `.syx-font-weight-*` y `.syx-font-scope-*` leen la escala semántica y los primitivos; `.syx-font-scope-*` es ahora `calc(k × --primitive-space-base)` con k = 2, 2,5, 3, 4, 5 (lo que declaraban seis de los siete temas; en example-02 los tamaños 2–5 cambian) y `.syx-font-weight-1` lee `--semantic-font-family-primary` (en example-01 pasa de Syne a Inter). Ninguna página del sitio usa esas cuatro utilidades.
- **Filtro del primario.** Los temas declaran `--semantic-filter-primary`; la miga de pan y el campo de formulario, que leían el filtro morado por defecto, tiñen ahora con el de su tema.
- **z-index de la cabecera del sitio sobre la escala semántica:** velo `--semantic-z-index-overlay`, cajón `drawer` y cabecera `drawer + 1` en vez de 199/200/201 literales. El orden relativo no cambia.
- **La plantilla de temas es el contrato mínimo** (38 declaraciones, todas con lector; antes 72, 17 sin lector y sin modo oscuro): marca → roles, tintas `on-*`, textos, forma, `syx-font()`, iconos de Lucide y modo oscuro con sus dos entradas.
- `check:themes` falla si un tema no tiene modo oscuro (antes «se omite») y la cadena lo ejecuta con `--strict`. `check:setups` admite `--temas`.
- `check:contraste` entiende `color-mix()` (srgb, srgb-linear, oklab, oklch) y fondos translúcidos (se componen sobre `sobre` o `--semantic-color-bg-primary`); `contracts/contrast.json` pasa de 91 a 109 pares (píldoras, fragmentos, código, cita, tabla base, iconos). Cazó el rojo del código en línea a 2:1 sobre el terciario oscuro: ahora es tinta derivada.
- R07 cuenta declaraciones reales (postcss): antes tomaba por variable cualquier `--algo:` del CSS, modificadores BEM con pseudoclase incluidos. Clasifica con `contracts/legacy-map.json`.

### Added — roles semánticos y guardianes (acción 14)

- **Roles:** tonos suaves `--semantic-color-tone-{primary,secondary,success,warning,error}-subtle-{bg,border,fg}` (derivados con `color-mix` en oklab y la tinta del rol), colores categóricos `--semantic-color-category-{1…6}-{bg,fg}`, superficie de énfasis `--semantic-color-bg-emphasis`/`--semantic-color-on-emphasis`, paleta de código `--semantic-color-code-*` (con `--semantic-code-syntax-lightness`), `--semantic-color-secondary-strong` y `--semantic-opacity-disabled`.
- `check:consumidores`: toda declaración de `scss/themes/**` tiene lector (transitivo, sobre el CSS compilado y las páginas); la única excepción son los `--semantic-*` del árbol común, que son API pública.
- `check:plantilla`: instancia la plantilla en una copia del árbol, la compila y le pasa `check:themes --strict`, `check:modo-claro`, `check:contraste`, `check:setups` (con la capa del sitio), que cada declaración tenga lector y que no le falte nada de lo que declaran todos los temas.
- `check:encoding` detecta el 0xC3 que un arreglo anterior dejó convertido en «i con tilde» (14 líneas, con el guardián en verde) y mira también `docs/`, `_agents/`, `mind-system/` y la raíz.
- `// @deprecated --sustituto: porqué` en la línea de encima de una declaración: `build-tokens-json` lo lleva a `tokens.json` (status y `replacedBy`) y falla si el sistema lee o un tema declara un deprecado. `propose.js` niega un valor que lea uno.
- `contracts/legacy-map.json`: cada variable heredada, a qué token oficial se migró o por qué se eliminó.

### Deprecated — sinónimos (acción 14)

- `--semantic-tone-{success,error,warning,info}-bg` y `--semantic-color-{success,error,warning,info}` → `--semantic-color-state-*`.
- `--semantic-color-state-focus` → `--semantic-focus-ring-color` · `--semantic-border-focus` → `--semantic-color-border-focus` · `--semantic-color-text-on-primary` → `--semantic-color-on-primary` · `--semantic-font-size-body-sm` → `--semantic-font-size-body-small`.
- No se deprecan los pares que valen lo mismo por defecto pero son papeles distintos (`line-height-body`/`relaxed`, `space-inline-*`/`space-stack-*`, `font-size-caption`/`overline`…) ni `space-layout-*`/`space-component-*`, que difieren en algún tema.

### Removed — variables heredadas y declaraciones sin lector (acción 14) — BREAKING

- **Los alias de `scss/base/_deprecated-aliases.scss`** (retirada fijada para el 2026-09-12): `--base-measure`, `--font-weight-1/2`, `--font-family-1/2`, `--font-bold`, `--font-size-1…5`, `--dimension-1…5`, `--scope-1…5`, `--gap-1`, `--inner-1`, `--txt-m-b`, `--btn-*`, `--breadcrumb-*`, `--pagination-*`, `--check-*`, `--radio-*`, `--switch-*`, `--form-*`, `--cont-group-form-field-*`, `--list-*`, `--table-th-*`, `--theme-focus`, `--theme-w-border`. Siete familias no las leía nada. El mapa a su token oficial está en `contracts/legacy-map.json`. Quedan en ese fichero `--layout-*`, `--theme-radius` y el alias deprecado `--semantic-border-focus`.
- **De los temas, 85–93 declaraciones por tema que no leía nadie** (alias heredados, `--filter-*`, primitivos de rampa sin uso, `--semantic-border-width`, `--semantic-outline-width`…), entre ellas el `--btn-primary-filled-text` con que example-06 intentaba arreglar un contraste sin efecto (lo resolvía ya `--semantic-color-on-primary`). Declaraciones por tema: example-01 233 → 132, syx-sketch 493 → 377.
- `--filter-color-black` y `--filter-color-white` (`themes/_base/_universal.scss`): sin lector; usa `--semantic-filter-white`/`-black`.
- `--component-code-syntax-lightness` → `--semantic-code-syntax-lightness` (la derivación de la sintaxis sube a la capa semántica).

### Added — el catálogo para pantallas de producto (auditoría 2026-10, acción 15)

Lo que una adopción real (una pantalla de ajustes con Vite) tuvo que escribir a mano o echó de menos. Diez componentes nuevos y dos primitivas de layout: 40 componentes (23 átomos, 15 moléculas, 2 organismos).

- **Átomos:** `atom-avatar` (foto o iniciales, tres tamaños, `--square`), `atom-progress` sobre `<progress>` nativo (determinada e indeterminada; rayas quietas con movimiento reducido), `atom-spinner` (texto siempre, más lento con movimiento reducido) y `atom-skeleton` (`--text`, `--circle`, `--block`, con `aria-busy` en el contenedor). `.atom-textarea`: el comentario de `.atom-input` decía servir para `<textarea>`, pero su altura fija lo dejaba en una línea.
- **Moléculas:** `mol-card` (cabecera, cuerpo, pie; con borde, `--elevated`, `--flat`; tarjeta entera enlazada accesible), `mol-empty-state`, `mol-tooltip` (Popover API, `popover="hint"`, WCAG 1.4.13), `mol-menu` (`popover="auto"` y el teclado de APG) y `mol-toast` (región viva aparte, sin robar el foco, pausa con puntero, foco o pestaña oculta). `mol-form-field__count`: contador de caracteres opcional.
- **Organismo:** `org-app-shell`: cabecera, barra lateral y contenido en grid; en móvil la navegación pasa a una fila con scroll, sin JS; `--full` fija cabecera y barra lateral.
- **Layout:** `layout-stack` y `layout-cluster` en `scss/layout/`, junto a `layout-grid` e incluidas en todos los bundles. Ponen nombre a lo que ya permitían las utilidades, con la escala de espaciado correcta por defecto.
- **JavaScript, sin dependencias:** `js/syx-tooltip.js`, `js/syx-menu.js`, `js/syx-toast.js` (`showToast()` y `data-syx-toast`) y `js/syx-char-count.js`. La posición de tooltip y menú la calcula el script: CSS anchor positioning no está en el soporte mínimo. Sin Popover API (Safari < 17) caen a `hidden`.
- **Tokens:** nueve ficheros nuevos en `scss/abstracts/tokens/components/`, todos alias de `--semantic-*` o `--component-*`, sin literales de color. `contracts/contrast.json` pasa de 66 a 91 pares; tres tokens se eligieron por medida (iniciales del avatar, pista del progreso, enlace de la barra lateral al pasar por encima), porque la primera opción no llegaba en example-05 o example-06.
- **Pruebas:** el arnés de axe saca los popovers al flujo para recorrerlos (0 violaciones en 7 temas × 2 modos) y `tests/browser/interaccion.mjs` prueba el teclado del menú, el tooltip con foco, puntero y Escape (también como `popover="manual"`, lo que ven Safari y Firefox), el toast y el contador. En la CI.
- `bundle-core` medido: 255 KB sin comprimir, 43 KB con gzip (antes 225 y 39); sigue bajo el objetivo de 50 KB.

### Changed — propiedades lógicas y RTL (auditoría de octubre de 2026 · acción 13)

- **Los lados son lógicos.** Los mixins `margin()`, `padding()`, `position()`/`absolute()`/`fixed()`/`sticky()`/`relative()`, `border()`, `border-radius()`, `triangle()` y `cover` emiten `margin-block-start`, `padding-inline-end`, `inset-inline-start`, `border-start-end-radius`… con la misma firma (top/right/bottom/left → block-start/inline-end/block-end/inline-start). Componentes, base, layout, utilidades, `site/` y `pages/` igual; `body` pasa de `text-align: left` a `start`. En el CSS compilado de un tema: de 335 declaraciones físicas de lado frente a 76 lógicas (82 % físicas) a 39 frente a 376 (9 %): 30 son las utilidades deprecadas y 9 las excepciones justificadas. Reglas con `:dir(rtl)`: de 0 a 13. En LTR no cambia ni un píxel (420 capturas de componentes y 8 de las vitrinas, contra `audit/octubre`).
- **RTL.** Con `dir="rtl"` los componentes se espejan: el pomo de `atom-switch` anima `inset-inline-start` en vez de un `translateX`; los chevrons de paginación, las viñetas de `atom-list` y `atom-icon--lc-arrow-*`, `--lc-chevron(s)-left/right` y `--arrow-*` se espejan con el mixin nuevo `mirror-rtl()` (`:dir(rtl)` + `scale: -1 1`, tras `@supports selector(:dir(rtl))`); el relleno de hover de `atom-link` barre desde el inicio; `code`, `kbd`, `samp` y `pre` se quedan en LTR.
- **Corregido:** el chevron de `mol-disclosure` se dibujaba con bordes lógicos y en RTL salía como `‹` en vez de `⌄`.
- **Excepciones físicas, con su porqué en la línea:** el ✓ de `atom-check` y el ⌄ de `mol-disclosure` (dibujos con bordes girados), `absolute-center` y el telón de `org-home-hero` (centrados con `translate`, que es físico). Las sombras desplazadas (botón, diálogo) siguen cayendo abajo a la derecha.
- **Guardián:** `npm run lint` rechaza en `scss/` las propiedades físicas de lado (`property-disallowed-list`) y `text-align`/`float`/`clear` con `left`/`right` (`declaration-property-value-allowed-list`); una excepción va en la línea con `stylelint-disable-next-line … -- porqué`. Sin dependencias nuevas.
- **Pruebas:** `tests/browser/run.mjs --rtl` monta la página de pruebas con `dir="rtl"` para axe y capturas. axe: 0 violaciones en LTR y en RTL.

### Deprecated — utilidades físicas (se retiran en SYX v5.0)

- `.syx-ml-*`, `.syx-mr-*` → `.syx-ms-*`, `.syx-me-*` (nuevas).
- `.syx-pl-*`, `.syx-pr-*` → `.syx-ps-*`, `.syx-pe-*` (nuevas; `.syx-pis-*`/`.syx-pie-*` quedan como alias).
- `.syx-ml-auto`, `.syx-mr-auto` → `.syx-ms-auto`, `.syx-me-auto` (nuevas).
- `.syx-left-0`, `.syx-right-0` → `.syx-start-0`, `.syx-end-0` (nuevas).
- `.syx-text-left`, `.syx-text-right` → `.syx-text-start`, `.syx-text-end`.
- Siguen siendo izquierda/derecha **físicas** a propósito: quien las usa no ve ningún cambio, tampoco en RTL. `.syx-mt/mb/mx/my-*`, `.syx-pt/pb/px/py-*`, `.syx-top-0` y `.syx-bottom-0` no se deprecan: son ejes y pasan a lógicas sin cambiar de nombre. `docs.html` ya usa `.syx-ms-*`/`.syx-me-*`.

### Fixed — auditoría de septiembre de 2026, fases 1 y 2 (2026-09-30)

- **Accesibilidad.** Nuevo `--semantic-color-border-control` para el borde de campo, checkbox, radio y switch (de 1,43–2,40:1 a ≥ 3:1, WCAG 1.4.11) y tinta de estado `--semantic-color-state-{success,error,warning,info}-text` (el texto de error pasa de 3,56–4,35:1 a ≥ 4,5:1). `warning-text` se citaba con fallback y no existía. Texto terciario y secundario de example-03 y example-05 corregidos.
- **Modo claro y oscuro.** El oscuro por preferencia del SO pasa a `:root:not([data-theme="light"])`: elegir claro u oscuro pinta lo mismo con cualquier SO. Antes, forzar el claro con el SO en oscuro dejaba entre 38 y 179 tokens en oscuro, y example-01 traía otra paleta (texto púrpura a 4,06:1). `--semantic-color-border-focus` sigue al primario del tema (era rosa fijo en seis temas). `color-scheme` en los dos modos.
- **Fuentes.** Inter, Playfair Display, DM Mono y Bebas Neue existen (woff2 + woff, SIL OFL 1.1): 35 `url()` daban 404 en cinco temas.
- **Validador.** R03 y R04 vuelven a ser errores (se contaban como avisos). R08 implementada. `validate-tokens.js` retirado: contradecía a `validate` con 984 falsos positivos.
- **CSS.** 43 custom properties duplicadas en el mismo bloque, retiradas sin cambiar ningún valor resuelto. El `padding-left` de `blockquote` no se aplicaba nunca.

### Added — guardianes

- `check:contraste` con el contrato `contracts/contrast.json`: 12 pares × 7 temas × 4 estados de modo.
- `check:modo-claro`: la elección de modo no depende del SO.
- `check:conocimiento`: rutas del córtex, huérfanos, `routing.md` y filtro SYX sobre su código.
- `lint` vuelve a existir (`.stylelintrc.json`) y abre la cadena `check`.
- `check:package` trata un `url()` sin destino como error.
- `contracts/trust.json` protege en `human` la escalera de precedencia, la constitución, `governance/` y `atlas-rules/`.

### Added — SYX en un navegador

- `tests/browser/`: una página por tema y modo con todos los componentes tal como los usa el registro. `run.mjs --axe` pasa axe-core (WCAG 2.2 A y AA) y falla ante cualquier violación no justificada; `run.mjs --capturas` y `comparar.mjs` hacen la regresión visual contra la rama base, fotografiada en la misma máquina, sin capturas versionadas.
- Job `navegador` en la CI (PR y main): axe rompe; la regresión visual deja el informe en el resumen y las imágenes como artefacto. `npm run test:navegador` en local.

### Added — los cinco patrones de cualquier producto

- `mol-alert` (`--info`, `--success`, `--warning`, `--error`), `mol-dialog` sobre `<dialog>` nativo, `mol-disclosure` sobre `<details>`/`<summary>` (acordeón exclusivo con `name=""`) y `mol-tabs` con el estado en `aria-selected`. Todos con `:focus-visible` y `forced-colors`; en `bundle-core`, `bundle-app` y `bundle-full`.
- `js/syx-tabs.js`: el teclado de las pestañas (flechas, Inicio/Fin, tabindex itinerante), sin dependencias. Se publica en el paquete (`syx-design-system/js/syx-tabs.js`).
- 51 tokens de componente en cuatro ficheros nuevos, todos alias de la capa semántica y registrados en `tokens.json`. `contracts/contrast.json` mide los títulos y el texto de la alerta y la pestaña inactiva (504 medidas, 0 por debajo).
- El select ya existía como `.atom-select` nativo; no se añade otro.

### Added — medir los modos

- `_agents/evals/`: 18 tareas de referencia (dos por modo), con enunciado, comprobaciones, preguntas de criterio, una respuesta que aprueba y fixtures para AUDIT. Rúbrica de cinco criterios en su README.
- `npm run eval:modo -- <id> respuesta.md` corrige una respuesta: contrato con `validate_snippet`, tokens reales, frontera de confianza y forma de la entrega; devuelve las preguntas de criterio para quien corrige.
- `check:evals` en la cadena: cada modo tiene dos tareas o más, cada referencia saca 8/8 y cada mutante suspende.

### Added — publicación

- `.github/workflows/release.yml`: una etiqueta `vX.Y.Z` crea la release de GitHub tras comprobar que etiqueta, `package.json` y CHANGELOG coinciden y pasar la cadena entera; adjunta el `.tgz` y las hojas de `dist/`. npm solo si el repositorio define `PUBLICAR_NPM=true` y `NPM_TOKEN`.
- `scripts/release-notes.js`: las notas salen de la sección del CHANGELOG; sin sección, no hay release.

### Changed

- `CLAUDE.md` y `AGENTS.md` dejan de mandar leer `tokens.json` (≈ 280 KB) y el registro enteros antes de empezar.
- README: el paquete aún no está en npm; instalación desde GitHub. `publishConfig.access: public` preparado para la primera publicación.

### Changed — capa site y limpieza de la arquitectura SCSS (2026-09-12)

- **`scss/site/` — el sitio deja de vivir dentro del sistema.** Las 12 piezas que solo existen para las páginas de SYX (`home-*` ×7, `evidence`, `score`, `ranking`, `compare-card`, `theme-swatch-card`) salen de atoms/molecules/organisms a una capa propia con un único punto de entrada (`syx-bundle-site($theme)`), marcada como desmontable en cada setup. El registro y el storybook se limpian solos: **26 componentes** (19 átomos · 6 moléculas · 1 organismo), pixel-diff re-verificado 49 stories × 2 pares = 98 comparaciones, 0 divergencias. La capa va en los 7 temas porque el selector de `home.html` intercambia los siete `styles-theme-*.css`.
- **Los `setup.scss` pasan a `_setup.scss` generados desde `_shared/`.** Siete listas de ~45 `@include` mantenidas a mano quedan en ~15 líneas de cableado; la lista de componentes vive una sola vez en `_shared/_bundle-full.scss` (antes `_bundle-docs`, renombrado porque "full" es lo que es). Añadir un componente al sistema = una línea en un fichero.
- **Fuentes por tema, declaradas una vez.** Cada `_theme.scss` gana `theme-x-fonts()`; setup y los cinco bundles la llaman. Cero `@include font-family` en bundles, y muere la cara fantasma `Google-Syne--regular` que solo existía en `bundle-docs` de example-01 y que ningún token referenciaba.
- **`bundle-core` existe de verdad.** Cada tema compila `bundle-core.scss`. Medido (example-01, compressed): **203 KB raw · 36 KB gzip** — cumple la meta de < 50 KB gzip; la vieja cifra "< 120 KB sin comprimir" nunca se midió y se corrige en la cabecera.
- **`npm run check:setups`** — el guard nuevo de la cadena `check`: compila los 7 entry points con la API de Sass y falla si el conjunto de selectores difiere entre temas (la clase de fallo que `_core.scss` documenta) o si un bundle vuelve a declarar `@font-face` a mano.
- **`css/themes/` y `css/layout/` destrackeados** (28 ficheros): la política del `.gitignore` — solo los 8 CSS de raíz son entregables — ahora se cumple también en el índice de git.

### Removed — legado con fecha (retirada consumada o fijada en v5.0)

- **`theme-cfg()` y `abstracts/_theme-config.scss`, eliminados.** Ningún componente lo llamó nunca y cinco de sus siete claves no coincidían con los nombres reales de los temas: solo podía fallar en silencio. Una diferencia estructural es un token o un `@if $theme`.
- **`functionBrandSet()` y `abstracts/functions/`, eliminados.** Cero llamadas; generaba selectores `.syx--theme-*` de un modelo de theming anterior.
- **`helper-spacer`, eliminado.** Las clases `.syx-spacer-*` no tenían ningún uso real (las dos apariciones en `docs.html` eran píldoras documentando el propio deprecated). Espaciado: `utilities/_spacing.scss`.
- **`abstracts/_legacy-aliases.scss`, eliminado.** Sus únicos consumidores (`$breakpoint-md` ×8 en los helpers de fuentes) migran a `$token-breakpoint-md`.
- **`abstracts/variables/` → `abstracts/_paths.scss`.** `$fonts-path`/`$images-path`/`$icon-path` no eran legado sino configuración viva; pierden la etiqueta "LEGACY - DEPRECATED".
- **`base/_token-aliases.scss` dividido.** Lo canónico que escondía (tokens de superficie + `--reset-*`, "los únicos permitidos en páginas y componentes") pasa a `base/_surface-tokens.scss`; los alias reales quedan en `base/_deprecated-aliases.scss` con hito de retirada concreto: **SYX v5.0** (el viejo "v2.0" quedó atrás hace dos majors). Siguen emitiéndose en el mismo punto de la cascada: cero cambios de valor computado (verificado por diff de custom properties).

### Added

- **El puente a Figma: `get_figma_spec`, `npm run export:figma` y `scripts/lib/figma.js`.** SYX ya hablaba con herramientas que no son SYX —`export:tokens` emite W3C DTCG desde 4.12.0— pero no con Figma, y el motivo es más concreto que «falta un exportador»: una variable COLOR de Figma guarda `{r,g,b,a}` numéricos, y este sistema está escrito entero en `oklch()`. Un fichero DTCG con `oklch(0.498 0.282 266.24)` se importa como texto o no se importa. **La frontera real no es un formato: es una conversión**, y por eso vive en una función y no en una plantilla.

  `lib/figma.js` la cruza en las dos direcciones que hacían falta: oklch → oklab → LMS → sRGB con gamma, sin dependencias —meter una librería de color en un paquete cuyo argumento es no arrastrar nada habría sido contradecirse por cuarenta líneas—, `rem` → píxeles con la raíz en 16 porque SYX no declara `font-size` en `html`, y el salto que faltaba de verdad: **de nombre de token a propiedad de nodo**. `--component-button-border-radius` no le dice nada a un agente que está creando un frame; `cornerRadius: 4` sí.

- **`get_figma_spec`, la undécima herramienta del servidor MCP.** `get_component` devuelve nombres de token, y un nodo de Figma necesita números. Sin esta consulta, el agente que dibuja traduce por su cuenta entre lo que SYX dice y lo que Figma acepta — que es exactamente donde nace la desviación que `scan_for_drift` existe para cazar, solo que en el otro lado del puente y sin nadie mirando.

  Devuelve, por componente y por tema y modo: cada token con su propiedad, su tipo, su valor convertido y el nombre de la variable; el reparto por variante y por estado; y **lo que no se pudo traducir, con el motivo**. Va marcado qué es hecho y qué es inferencia: las clases y los tokens vienen del registro, contrastado contra el CSS compilado; el reparto por variante se deduce del nombre. Mezclarlos sin decirlo convertiría una fuente verificada en una fuente creíble, que no es lo mismo.

- **`npm run export:figma` — 7 ficheros, 3656 variables, 1900 omitidas con motivo.** Dos colecciones por tema (`SYX · Semantic`, `SYX · Component`) con sus dos modos, y los 26 componentes con sus propiedades. Tres decisiones que conviene no descubrir a mitad de una importación:

  · **Los primitivos no suben.** R01 prohíbe que un componente lea un `--primitive-*` en el CSS; subirlos a Figma como variables elegibles abriría en el diseño el atajo que el contrato cierra en el código, y la desviación entraría por el otro lado.

  · **Un fichero por tema, no uno con catorce modos.** Los modos por colección están limitados por plan —cuatro en Professional—, así que un solo fichero con siete temas por dos modos sería inservible en casi cualquier cuenta. Un tema es una biblioteca; sus dos modos son claro y oscuro.

  · **Lo que no se traduce se lista.** Unos 250 tokens por tema se quedan fuera: tipografía fluida en `clamp()`, `color-mix()`, unidades relativas, sombras, degradados, SVG embebidos. Cada uno aparece en `omitidos` con su motivo, y el motivo dice dónde SÍ está la cosa en Figma cuando la hay —una sombra es un efecto, un degradado es un fill, una imagen es un asset—. Exportar 543 y callar los 247 descartados sería mentir por omisión, que es el error que este repositorio ya cometió una vez con `export:tokens` antes de arreglarlo.

- **`npm run check:figma`, dentro de la cadena de `npm run check`.** Misma forma que `check:tokens` y `check:registry`: regenera y falla si lo versionado está desfasado, ignorando la versión al comparar —subir de versión no desfasa una exportación cuyos valores no han cambiado, y hacer fallar al guardián por eso enseña a ignorarlo. `check-mcp.js` pasa de 10 a 11 herramientas y añade el caso que importa: que lo que sale sean números y no CSS, que cambie con el modo, y que ningún STRING acabe en una propiedad que espera pintura.

- **`_agents/workflows/export-to-figma.md`, el quinto workflow.** Los siete pasos en el orden en que tienen que pasar, y —lo que de verdad hacía falta— los tres sitios donde alguien se equivocaría solo: **atar a la variable en vez de pegar el valor** (un valor pegado es correcto en claro y falso en oscuro, y nada te lo dice), **no arreglar** la ausencia de primitivos porque es R01 y no un olvido, y **no tocar a mano** `contracts/figma/`, que es derivado. Listado en `CLAUDE.md`, `AGENTS.md` y `AI_GUIDELINES.md`.

- **La séptima regla de `AI_GUIDELINES.md`: nunca convertir un valor a mano para Figma.** Deducir que `oklch(0.498 0.282 266.24)` es más o menos `#1e3aff` es exactamente cómo una biblioteca empieza a desviarse de su propio sistema. Hay una conversión, y está en `scripts/lib/figma.js`.

- **Documentado en las páginas, no solo en los `.md`.** `docs.html` gana el apartado **7 · Out to Figma** dentro del bloque agentic —los seis primeros son el agente operando el sistema por dentro; este es el mismo sistema apuntando hacia fuera— con la tabla de equivalencias, las cifras medidas y el límite de Code Connect. `home.html` gana su tarjeta en *AI First*. Las clases usadas se contrastaron con `npm run scan`: cero fantasmas nuevos.

- **`contracts/figma/` se versiona; `contracts/dtcg/` no.** Los dos son derivados y los dos pesan unos 3 MB, así que la diferencia no es el tamaño: es el guardián. La exportación de Figma tiene `check:figma` dentro de `npm run check` y no puede desfasarse sin que CI se ponga rojo; la de DTCG no tiene ninguno, y un artefacto derivado que nadie comprueba se pudre solo. Si algún día cae el guardián, cae con él la decisión de versionar.

- **`listTokens` en la capa de consulta, y deliberadamente NO como herramienta MCP.** Devuelve más de mil pares: servírselo a un agente sería justo lo que el servidor existe para evitar. Existe para los exportadores, que necesitan recorrerlo todo y que, sin ella, volverían a escribir la cascada `base → light → dark` por su cuenta — que es como acaban divergiendo dos copias del mismo criterio.

- **`[SYX: BRAND]:`, el noveno modo — arquitecto de identidad visual.** La capa semántica ya llevaba siete ejes de identidad —color, tipografía, espacio, forma, elevación, movimiento y estado— y **un solo tema de siete los mueve todos**: `syx-sketch`. Los otros seis mueven color, familia tipográfica y la rampa de sombra, y nada más; radio, duración, easing y tracking son idénticos en los seis. No es un fallo de esos temas: es lo que pasa cuando el único modo que posee una decisión de identidad es THEME y **la lista obligatoria de THEME son doce tokens de color**. La arquitectura soportaba una identidad completa desde hace versiones. Nadie la estaba pidiendo.

  La otra mitad del hueco estaba aguas abajo. CREATIVE elige un carácter en cada ejecución y `_agents/decision-record.md` ya le obliga a escribirlo; pero un carácter escrito **por página** es un carácter que se vuelve a decidir en cada página. BRAND es donde se decide una vez, de modo que un CREATIVE posterior **hereda** una identidad en vez de inventarla — y su línea de dirección de arte pasa de invención a desviación, que es mucho más barato de discutir.

- **BRAND pregunta antes de decidir, y deja que no le contesten.** El modo abre con una **entrevista de dos rondas**: la primera es una sola pregunta —a quién va dirigido, qué debe señalar en dos segundos, qué no puede parecer— y es la única que insiste, porque es la única de la que se derivan las otras siete. La segunda son **los siete ejes en un solo bloque**, cada línea con sus opciones concretas, el valor por defecto que BRAND propondría y `IA` como respuesta siempre disponible. Nunca siete preguntas en siete turnos.

  **Lo que no se contesta no se vuelve a preguntar: se delega.** Un hueco en blanco es una delegación, no un silencio, y `[SYX: BRAND]: … decide tú` se salta las dos rondas enteras. Los valores por defecto no son relleno: se derivan del registro de la ronda 1, porque quien no conteste nada tiene que recibir igualmente una identidad coherente — que es el objetivo entero.

  De ahí la **columna de procedencia** en el mapa de ejes: `tú`, `IA` o `hereda`. No es decoración. Una identidad en la que el usuario no distingue qué decidió él es una identidad que no puede discutir, y que va a desconfiar en silencio. Solo los ejes `IA` y `hereda` deben una línea de `## Why`; los que eligió el usuario no deben ninguna, porque no son decisiones tuyas.

  Con eso, **el largo del bloque `## Why` pasa a medir cuánto decidiste en su nombre**, que es exactamente lo que conviene que mida. Obliga a una excepción al techo de cinco líneas del registro de decisiones —argumentada ahí, no supuesta—: decidir siete cosas a la vez no es un síntoma en BRAND, es la definición del modo, y partirlo en dos turnos es justo lo que ya hace la entrevista.

- **Los siete ejes, cada uno con su tier y su familia de tokens real.** La tabla del modo no es un consejo: es el escalón que `contracts/trust.json` califica, y equivocarlo es lo que convierte una decisión de identidad en una violación de R01 seis componentes más tarde.

- **La regla de cobertura.** Una identidad que mueve menos de **tres** ejes tiene que llamarse recoloreado, con esas palabras. Es la distinción que los seis temas de ejemplo nunca tuvieron que hacer, y la que separa un cambio reversible de un vistazo de uno que no lo es.

- **El contrato de identidad.** Entre cinco y nueve invariantes falsables —*«el acento aparece como mucho una vez por viewport»* entra; *«transmite confianza y modernidad»* se borra— que es lo que permite que AUDIT compruebe después una identidad en vez de admirarla.

- **`BRAND → THEME` como pipeline canónico**, y `THEME → BRAND` declarado inválido en `mind-system/routing.md`: produce una paleta sin identidad a la que responder, que es exactamente cómo seis de los siete temas acabaron siendo recoloreados. `BRAND + AUDIT` **sí** es válido, a diferencia de `CREATIVE + AUDIT`: BRAND nombra tokens reales, así que hay algo que comprobar.

### Changed

- **BRAND no escribe nada.** Todo lo que toca una identidad —primitivos, semánticos, temas, `_theme-config.scss`— es `human` en el contrato, así que el modo decide, escribe los ficheros enteros y los entrega. Mismo techo que THEME, y por el mismo motivo. `npm run check:modos` lo verifica: 8/8 comprobaciones, 9 modos.

- **Cableado en los índices que ya se vigilan** (`CLAUDE.md`, `AGENTS.md`, `_agents/modes/README.md`), en `_agents/decision-record.md`, en `mind-system/routing.md` —columna en la matriz, índice inverso y las dos tablas de composición— y en `.claude/commands/syx.md`. Los índices del córtex (`knowledges/index.md`, `branding/`, `syx/`, `front/`) también, por el argumento de siempre: dos documentos del mismo repositorio contradiciéndose es peor que no tener ninguno.

- **BRAND es tier 9 leyendo tres ficheros.** El tier ordena el trabajo, no la lectura —lo dice ya `_agents/modes/README.md`— y el trabajo de BRAND es el único que tiene que salir coherente consigo mismo en siete ejes a la vez. Va al final de la tabla en vez de entre UI y AUDIT por una razón más sosa: los números se citan en tres índices, y renumerar ocho filas para insertar una cuesta más de lo que vale el orden.

### Added

- **AUDIT sabe auditar un contrato de identidad.** `BRAND + AUDIT` estaba declarado válido desde esta misma versión y no tenía mecanismo: `audit.md` mencionaba «identidad» dos veces en todo el fichero. Ahora trae la sección entera —cómo se convierte cada forma de invariante en una búsqueda, no en un juicio— y **dos veredictos en vez de uno**:

  ```
  Contract: PASS / FAIL / PASS WITH WARNINGS   ← R01–R08, lo zanja el validador
  Identity: ADHERES / DEVIATES (n)             ← los invariantes, asesor
  ```

  Una página puede ser `Contract: PASS · Identity: DEVIATES (3)` y es un resultado perfectamente coherente: no rompe ninguna regla del sistema y sí tres promesas de su propia marca. **Fundirlos en un veredicto pierde justo la información que el lector necesitaba.** Un hallazgo de identidad no lleva número R, no convierte un PASS en FAIL y va debajo de los de contrato — la misma regla que ya gobernaba el módulo de prestigio, y por el mismo motivo: mezclar una preferencia con una ley devalúa las dos.

  Con la vuelta que faltaba: **si un invariante no se puede convertir en una búsqueda, no era falsable**, y entonces el hallazgo es sobre el contrato, no sobre la página. Se cita la línea y se devuelve a BRAND. Un contrato de identidad lleno de invariantes infalsables produce auditorías que siempre pasan y que nadie se cree.

- **`BRAND → CREATIVE` y `BRAND → THEME → CREATIVE`, declaradas válidas.** Era el caso de uso que justifica el modo y no estaba en la tabla. `creative.md` dice ahora qué cambia cuando llega una identidad: **la línea de dirección de arte pasa de invención a desviación**, que es una afirmación que alguien puede aceptar o rechazar. CREATIVE sigue exento de R01–R08 y puede apartarse de un invariante —**esa exención nunca cubrió el silencio**: apartarse es una decisión creativa legítima, y decir de cuál y por qué es lo que evita que una identidad muera a base de excepciones razonables.

- **`DECISION-product-context.md`.** El hueco P0 del informe del 2026-09-02, comprobado: cero apariciones en el repositorio. Decisión: **`product-context.json` en la raíz, tier `pr`, servido por MCP, y explícitamente no un modo** — no escribe nada que otro no escriba, no tiene techo propio y no razona; se declara una vez y lo leen todos. Con el reparto frente a BRAND y ATLAS escrito en una tabla, porque es lo que decide si la capa sirve o estorba, y con la regla que impide el vertedero: **un campo entra solo si cambia una decisión concreta de un modo concreto, y el campo nombra cuál.**

### Changed

- **`DECISION-patrones.md` fija el esquema de un patrón.** La decisión de dónde vive estaba cerrada desde el 2026-09-01; faltaba la forma, y sin ella el fichero no se podía escribir el día que llegara el permiso. El informe de evaluación llegó a la misma capa por otro camino —la llamó *recipes*— y aportó la pieza que faltaba: **`avoid_when` obligatorio**. Un patrón que solo dice cuándo usarlo se aplica siempre, y ahí es donde una capa de conocimiento compositivo degenera en la biblioteca de plantillas que el propio informe pide no construir.

- **BRAND ya no emite `_theme.scss`, y esa era la única duplicación real con THEME.** La pregunta —¿no hacen lo mismo?— estaba bien traída: los dos recomiendan en vez de escribir, los dos tocan `scss/themes/`, y **la lista de lectura entera de THEME está dentro de la de BRAND**. Pero la función no es la misma; lo que estaba mal era el entregable. BRAND se había quedado sacando el fichero de tema —con una cláusula que decía «cuando BRAND corre solo, hace la escala igualmente, pero eso es BRAND haciendo de THEME», que es la forma educada de admitir un solape.

  Ahora la frontera es dura: **BRAND nunca emite `_theme.scss` y THEME nunca decide un eje.** Es la misma división que ya existe entre UX y UI —uno decide la intención, el otro la implementa— un escalón más arriba. BRAND entrega el tono, la envolvente de croma, claro u oscuro y los tokens semánticos a los que apunta cada eje; THEME construye los diez pasos OKLCH, los 12 tokens de superficie y el fichero.

  **Fusionarlos habría salido caro por los dos lados.** La mayor parte del trabajo de tema no es una identidad: es *cambia el acento de example-04*, *añade una variante oscura*, *arregla un contraste en el límite AA* —dos turnos, tier 5— y meterlo por una entrevista de siete ejes con el corpus de prestigio cargado es exactamente el fallo que la tabla de tiers existe para evitar. Al revés es peor: una identidad decidida dentro del fichero que la transporta es una identidad que nadie puede heredar, discutir ni aplicar a un segundo tema.

- **Una identidad tiene que ser construible con SYX, o no es una decisión.** Es la condición que le faltaba al modo y la que justifica que exista dentro de este repositorio y no en un documento aparte. BRAND cierra ahora con una sección *Landing it in SYX* y con un apartado **Buildability** obligatorio en la respuesta: cada eje resuelve a familias de tokens que existen, aterriza en un solo escalón y sobrevive a R01–R04 —comprobado con `get_token`, `classify_change` y `validate_snippet` **antes** de entregar, no después.

  El hecho arquitectónico sobre el que se apoya ya estaba en el sistema: **R01 prohíbe `var(--primitive-*)` en un componente**, así que todo átomo, molécula y organismo lee solo `--component-*` y `--semantic-*`. Por eso una identidad se *instala*: se mueve la capa de tema y el árbol entero se repinta, en todos los bundles, sin tocar una línea de SCSS de componente. De ahí la prueba dura que el modo hereda: **una identidad que exige editar SCSS de componente no es una identidad, es un rediseño, y hay que llamarlo así.**

  Con las dos consecuencias escritas: un eje que no tiene familia de tokens donde aterrizar **se enruta a TOKEN**, nunca se inventa dentro de un tema —*una identidad que se acuña su propio vocabulario es drift con un manual de marca encima*—; y una página construida sobre una identidad BRAND **no debe contener un solo valor escrito a mano**. Si necesita un hex, un `px` crudo o una regla a medida, ha encontrado un token que falta o un componente que falta, y las dos cosas suben por la cadena en vez de resolverse en local. `scan_for_drift` es quien lo mide.

- **El pipeline llega hasta el producto, y sus dos pasos centrales son condicionales.** `BRAND → THEME → TOKEN → UI → producto`, pero TOKEN y UI solo corren si un eje necesitó un nombre o un componente que no existía. **La mayoría de las identidades se los saltan, y eso es el sistema funcionando, no el pipeline quedándose corto.** El flujo de `_agents/modes/README.md` añade además los dos pasos que convierten un documento en algo real: `npm run build && npm run validate`, y `scan_for_drift` sobre las páginas.

- **THEME dice ahora qué hace cuando llega desde BRAND**: construye la dirección que recibe y, si no se puede construir —un croma que deja AA inalcanzable en el paso de texto—, **devuelve el conflicto en vez de elegir otra dirección en silencio**. Ese es el único modo de fallo del pipeline, porque produce un tema que ya no coincide con la identidad que todo lo de aguas abajo cree heredar.

### Notes

- **Falta el salto de versión.** `package.json` es `human`, y con él `package-lock.json` y las citas de `home.html`, `docs.html` y `why-syx.html`. Esta entrada queda en `[Unreleased]` a propósito: `check:version` compara la última entrada numerada del changelog con `package.json`, y `[Unreleased]` no la desestabiliza.
- **`scripts/check-modos.js` sigue rotulando su primera comprobación «los ocho modos».** Es cosmético —el test lee el directorio y contó nueve—, pero `scripts/` es `human` por diseño: el guardián no lo reescribe quien es vigilado.
- **BRAND no tiene entrada en `mind-system/constitution.md`, `governance/02-mode-delta.md` ni `atlas-rules/12-workflow/12.0-integracion-modes.md`.** Son escalones 4–5 de la escalera de precedencia: decidir qué significa BRAND **dentro de ATLAS** —si una identidad editorial es el mismo objeto que una identidad de producto— es una decisión editorial, no de cableado.

---

## [4.28.0] — 2026-08-31

### Fixed

- **Diecinueve referencias apuntaban a tokens que no declara nadie.** No faltaban tokens: **los nombres estaban mal escritos** y el correcto existía todo el tiempo con otro nombre. Un `var(--x)` sin fallback cuyo `--x` no existe no da error, no avisa y no rompe la compilación — la propiedad simplemente no se aplica. Es el fallo más caro que puede tener un sistema de tokens, porque no deja rastro.

  | Se pedía | Existía como | Dónde |
  |---|---|---|
  | `--semantic-font-family-body` | `--semantic-font-family-primary` | 7 componentes: hero de portada, cabecera, tarjetas, contador |
  | `--semantic-font-size-sm` | `--semantic-font-size-body-sm` | botones, listas, utilidades de accesibilidad |
  | `--icon-check` · `--icon-close` · `--icon-alert` | `--lc-icon-check` · `--lc-icon-x` · `--lc-icon-warning` | switch, form-field |
  | `--icon-chevron-*` · `--icon-chevron-double-*` | `--lc-icon-chevron-*` · `--lc-icon-chevrons-*` | paginación |

- **`--primitive-font-weight-black` no existía**, así que `--semantic-font-weight-black` no resolvía y **seis titulares se pintaban en 400** donde el sistema decía 900: el titular del hero, la marca de la cabecera, el CTA de portada, los contadores y los títulos de sección. Declarado como `900` en la capa de primitivos.

- **`--component-check-bg` y `--component-radio-bg`**, que dejaban el checkbox y el radio sin marcar con fondo transparente sobre cualquier superficie. Solo estaba declarada la variante `-checked`. Añadidos **por la vía de propuesta** (`node scripts/propose.js token`), que dedujo el fichero de destino de la familia, recompiló, validó y dejó la evidencia en `contracts/propuestas/`.

- **`$tokens-colors` nombraba cuatro tokens inexistentes** — `text-default`, `text-weak`, `bg-base`, `bg-subtle`. No rompía nada porque **nadie consume ese mapa**, pero era una trampa cargada: el día que alguien generara utilidades con él habrían salido todas vacías.

### Removed

- **`.syx-font-weight-3`** y **`.syx-color-septenary`**. Las dos estaban muertas por los dos extremos: sus variables no las declara ninguno de los ocho temas, y las clases no aparecen en ninguna de las cuatro páginas. La segunda además se saltaba `senary` en una escala semántica que termina en `quinary`.

### Added

- **`npm run check:huerfanos`.** Conviene decirlo entero: **la mitad de esto ya se sabía**. `build-token-snapshot.js` listaba trece tokens que computan a vacío —el peso 900 de los titulares entre ellos— en **cada compilación**, como aviso. Un aviso que sale siempre y no tumba nada deja de leerse, y llevaba versiones ahí. La otra mitad no la veía nadie: el snapshot mira el grafo de tokens (`--a: var(--b)`), no el uso en propiedades, así que siete componentes pidiendo una familia de fuente inexistente no aparecían por ningún lado. De ahí las dos decisiones del guardián nuevo: mirar **de la referencia hacia dentro, incluidas las propiedades**, y **fallar en vez de avisar**. Se mide en el **CSS compilado, bundle por bundle**, no en el SCSS: un token puede estar declarado en un fichero que ese bundle no incluye, y entonces está declarado para el repositorio y huérfano para el navegador, que es el único que importa. Se mide además el SCSS, que lo dice antes de compilar.

  Falla con los prefijos oficiales. Las variables heredadas sin prefijo se cuentan y se nombran pero no tumban nada: son deuda anterior a que hubiera con qué medirla. Comprobado en rojo por los dos caminos antes de darlo por bueno.

- **`--lc-icon-chevrons-left`**, que la paginación pedía y no existía en el paquete de iconos. El SVG no se escribió a mano: se **espeja** `chevrons-right` sobre `x = 12`, que es la relación exacta que guardan los dos en Lucide. El dibujo no depende de mi memoria y se recalcula con una orden.

### Notes

- Quedan **doce variables heredadas** sin declarar (`--icon-logo`, `--filter-primary`, `--list-lvl*-icon-pic`, seis `--icon-user-interface-*`…). Son R07 y trabajo del modo MIGRATE; el guardián las cuenta y las nombra. Cuando lleguen a cero, `--fallar-si-legado` lo convierte en un guardián completo — **ese día será una decisión, no un descuido**.
- **`propose.js` escribe el SCSS pero no registra el token en `tokens.json`**, así que R05 avisa después de cada propuesta —ha pasado con los dos de hoy, registrados a mano—. Es un cabo suelto de la vía de propuesta, no de esta corrección.
- Cuatro tokens oficiales viven hoy de su fallback (`--component-hero-figure-display`, `--component-pagination-icon-filter`, `--semantic-color-primary-subtle`, `--semantic-size-icon-sm`). Un fallback es una decisión legítima, pero uno que se queda para siempre es un token que nunca llegó.

---

## [4.27.0] — 2026-08-31

### Fixed

- **Los ocho modos y la capa de confianza decían cosas distintas.** Los modos son de antes que `contracts/trust.json`, y habían quedado mandando exactamente lo que el contrato prohíbe: THEME escribiendo en `scss/themes/`, TOKEN en la capa semántica, MIGRATE en `scss/base/`. Ningún agente hizo nada malo con ello todavía, pero la posibilidad estaba escrita en el repositorio: **dos documentos del mismo proyecto contradiciéndose, y el agente obedeciendo al que lee primero**.

- **Cada modo abre ahora con un bloque `Trust`** de cuatro líneas —qué escribe, qué solo recomienda, qué lee, y qué debería preguntar en vez de leer— con las rutas contrastadas contra el contrato. **THEME pasa a ser un modo de análisis y recomendación**: diseña la escala, escribe el fichero entero y lo entrega; lo pone una persona. Es lo que ya era de hecho, solo que ahora lo dice. TOKEN y MIGRATE quedan partidos por la mitad, que es donde estaba la frontera de verdad: la capa de componente sale por `propose.js`, la de arriba se recomienda.

- **AGENTS.md listaba seis modos y CLAUDE.md ocho.** Hay ocho ficheros. Un agente que entrara por AGENTS.md no sabía que existían SKETCH ni CREATIVE. Llevaba así desde que se añadieron.

- **La tabla de coste prometía ficheros que ya no hace falta cargar.** Decía «4+ ficheros» para UI cuando con el servidor MCP registrado son cero y una llamada. Se conserva la cifra sin MCP —sigue siendo cierta para quien no lo registre— y se añade la columna que importa: qué preguntar en cada modo.

### Added

- **`npm run check:modos`**, y con él la coherencia deja de ser una promesa. Comprueba ocho cosas, y las que importan son dos: que **ninguna ruta declarada como escribible sea `human`** según `contracts/trust.json`, y que los tres índices listen los mismos modos que hay en disco. Las otras seis lo acompañan: que lo declarado como «solo recomiendo» sea humano de verdad, que quien anuncia permiso de propuesta nombre `propose.js`, que el bloque cubra todas las rutas que el modo nombra, y que las herramientas que manda pedir **existan** —eso se le pregunta al servidor MCP por `tools/list`, no a una lista escrita en el guardián.

  Se comprobó al revés antes de darlo por bueno: con el `theme.md` anterior y el `AGENTS.md` anterior, el guardián se pone rojo por los dos motivos. Un guardián que no se ha visto fallar no es un guardián.

- La lista de modos **se lee del directorio**, no de una constante con ocho nombres. Esa constante habría envejecido el día que alguien añadiera un modo, y en silencio.

### Notes

- `contracts/lint-contract.json` está en `human` por el `default`, así que MIGRATE ya no puede actualizarlo por su cuenta: deja el diff escrito y lo aplica quien fusiona. **Puede que ese fichero merezca estar en `pr`** — es una decisión de contrato, y el contrato es humano a propósito.
- Registrar un fichero de tokens nuevo (`@forward` en `scss/abstracts/tokens/index.scss`) también es humano. Encaja con que `propose.js` se niegue a inventar familias nuevas: crear un fichero es decidir una estructura, no colocar un token.
- Sigue pendiente la decisión de idioma: los modos y la documentación están en inglés, la capa de contratos y los guardianes en español.

---

## [4.26.0] — 2026-08-31

### Added

- **«Four worked examples», sexta subsección del apartado agentic.** Le faltaba a esa sección lo único que convence a quien llega de fuera: ver una tarea entera, no una tabla de promesas.

  1. **Un agente preguntando antes de escribir**: cinco llamadas MCP para hacer que la tarjeta destacada reaccione al hover, sin abrir un fichero. La tercera es la que importa — la regla para al agente **y le da el recambio**.
  2. **Una propuesta de principio a fin**: la deducción del fichero, la compilación, el validador, la rama y la evidencia que abre el revisor.
  3. **Las cuatro negativas**, que venden más que los aciertos: un sistema que para a un agente da más confianza que uno que le deja hacer. Ninguna de las cuatro escribió un solo byte.
  4. **La auditoría de esta misma web**, hoy.

- **Todo es salida literal**, capturada ejecutando los comandos contra este repositorio en la 4.25.0. Donde una transcripción era larga se cortó por una línea entera y se marcó; nunca se reescribió. Un ejemplo redactado a mano demuestra la intención de quien lo escribe, no el comportamiento del sistema, y además caduca en silencio la primera vez que el comportamiento cambia. Estos caducan en rojo: si dejan de ser ciertos, los guardianes lo dicen antes que la página.

### Notes

- Las respuestas llegan con las claves en español —`encontrado`, `cadena`, `declarado`—, y así se han dejado. Es la carga real, no una traducción, y retocarla para la foto habría sido justo lo contrario de lo que la sección afirma. **Queda una decisión pendiente**: toda la capa de contratos —descripciones de las herramientas MCP incluidas— habla español, mientras el sitio y la documentación están en inglés.
- Primera versión de la sección descartada antes de entregar: llamada y respuesta iban en bloques separados, lo que doblaba el alto sin añadir nada, y los rótulos habían salido en español dentro de una página en inglés.

---

## [4.25.0] — 2026-08-31

### Fixed

- **El 5 vuelve a ser el máximo.** En la tabla de `why-syx.html` el peldaño 4 tiraba más del ojo que el 5, y la puntuación más alta se leía como si no lo fuera. La causa no era el contraste: la escala descendía en luminosidad, pero la **saturación hacía cumbre en el peldaño equivocado**. El 4 usaba `blue-500`, el color más saturado del tema.

  El paso 4 pasa a un azul rebajado, `oklch(0.520 0.120 266)`: **5,60:1 con blanco —medido— y croma 0,120**, por debajo del 0,220 del paso 5. Ahora la rampa sube en saturación y baja en luminosidad de punta a punta, y el 5 es a la vez el más oscuro y el más saturado. Los cinco peldaños siguen por encima de 4,5:1; el más flojo pasa de 5,52 a 5,60. En oscuro la rampa ya estaba bien y no se toca.

- **La sección «Global Ranking Winner», rehecha.** Tenía cuatro averías, tres de ellas invisibles leyendo el código:
  - La **tarjeta del ganador no existía**: `border-width: 2px` sin estilo ni color, resto de dos clases que nunca se declararon. El contenido flotaba en el hueco.
  - Los anchos fijos de 20 px y 120 px **partían números y nombres en dos líneas** — «Bootstra / p», y un «2» con su punto debajo, en las seis filas.
  - La barra de Bootstrap **llevaba meses sin pintarse**: citaba `--primitive-color-orange-500`, que no existe en ningún tema.
  - Seis colores distintos —verde, verde, amarillo, naranja, rojo, rojo— para ordenar seis barras **que ya venían ordenadas por su longitud**. El color no añadía información, la repetía, y encima con la escala arcoíris que esta misma página explica por qué se abandonó unas líneas más arriba.

  Ahora es una rejilla con anchos en `ch`, un solo tono para las seis barras, cada fila con su «43 / 55» explícito, y una tarjeta de ganador con medalla y borde de verdad. Todo con tokens: cero px sueltos.

- `theme-builder.html` citaba `--primitive-color-text-primary`, que tampoco existe, en el texto de la vista previa oscura.

### Added

- **El escáner detecta `var()` sin fallback de tokens que no existen.** Era su hueco más caro y no lo miraba: con fallback, un token inexistente pinta el fallback y algo se ve; **sin él, la propiedad se queda sin valor y el elemento desaparece**, sin aviso en consola ni al compilar.

  Lo estrené sobre las cuatro páginas y encontró los dos casos de arriba a la primera. Y acto seguido me cazó a mí: de los tokens que escribí en el CSS nuevo del ranking, **tres no existían** —`--semantic-space-inset-lg`, `--semantic-border-radius-pill`, `--semantic-font-family-display`—. Estaban puestos de memoria, con nombres perfectamente plausibles. Dos comprobaciones más en `check:escaner`, 17 en total.

### Verified

- Contraste medido sobre el píxel pintado, no calculado de cabeza: los cinco peldaños en claro (5,52 · 12,60 · 10,06 · 5,60 · 10,86) y en oscuro (5,72 · 9,88 · 10,50 · 7,38 · 10,54).
- `why-syx.html` baja de 6 hallazgos a 2, y los dos que quedan son los de siempre. Sin texto partido, sin barras sin pintar y sin desbordamiento a 390, 768 y 1440 px, en claro y en oscuro.

---

## [4.24.0] — 2026-08-31

### Added

- **«What this buys you», quinta subsección del apartado agentic en `docs.html`.** Las cuatro anteriores explican cómo funciona; faltaba el porqué, y sin él la sección describía una máquina sin decir qué se gana poniéndola.

  Siete filas, cada una con su antes y su ahora, y **todas las cifras medidas en este repositorio**, no estimadas: 597 KB de ficheros para responder una pregunta frente a los 352 bytes que devuelve `get_token`; los 81 de 111 nombres de token inexistentes que el registro llegó a arrastrar; las 526 líneas de README que `get_mixin` sustituye por 1 KB; los 64 hallazgos de desviación que bajaron a 19 en una pasada.

- **Y un recuadro con lo que NO se gana**, que es lo que hace creíble al resto. Los agentes siguen equivocándose: varios de los errores de esta misma capa los encontraron sus propios guardianes — un `var(--primitive-…)` colándose por una regla que exceptuaba la carpeta a la que iba, tres clases denunciadas como muertas que el CSS sí alcanzaba, un reparador que se comía sus propios ejemplos. Lo que se gana no es un sistema que no pueda equivocarse: es uno donde equivocarse tiene nombre y número de línea el mismo día.

  Y el gusto sigue siendo humano. Si un color es el color correcto, si un componente debe existir, cuál es la jerarquía de una página: los niveles de confianza ya lo decían, y ahora la página lo dice en voz alta.

### Verified

- Sin desviación nueva: `docs.html` sigue con los mismos cuatro hallazgos de gravedad baja. Renderizado en claro y oscuro y a 390 px sin desbordamiento horizontal.

---

## [4.23.0] — 2026-08-31

### Fixed

- **240 secuencias mal codificadas, reparadas en 63 ficheros de `scss/`.** Texto UTF-8 que alguien guardó leyéndolo como Windows-1252: flechas, rayas, marcos y viñetas convertidos en basura. Estaban ahí desde hace tiempo y eran cosméticas — **hasta 4.22.0**. Desde que `get_mixin` sirve la descripción y los ejemplos de cada mixin tal como están escritos, esa basura la lee un agente para decidir qué escribir.

  Se repara deshaciendo el paso exacto que lo rompió: los caracteres vuelven a bytes por cp1252 y esos bytes se decodifican como UTF-8. Sin tabla de pares escrita a mano, que habría dejado fuera justo el caso que nadie miró.

  **La prueba de que era seguro: el CSS compilado no cambió ni un byte.** Los 240 arreglos caen todos dentro de comentarios `//`, que nunca llegan a la hoja de estilos. 63 ficheros modificados, `git status css/` vacío.

- Y se retira de `scripts/lib/mixins.js` la reparación al vuelo que 4.22.0 hacía al servir. Sobra con la fuente limpia, y además era una pequeña mentira: lo que devolvía no era lo que había escrito en el fichero.

### Added

- **`check:encoding`, en la cadena de `npm run check`**, más `fix:encoding` para repararlo. Porque esto no lo causó nadie una vez: lo causa un editor mal configurado y volverá a pasar. Limpiar 240 apariciones a mano deja el repositorio bonito hasta el próximo guardado; un guardián convierte «se coló otra vez» en un fallo con nombre el mismo día.

### Notes

- **Dos veces se denunció a sí mismo, y las dos tenía razón.** La primera versión del reparador usaba una expresión regular y falló en las líneas de marco: el cuantificador goloso se llevaba el primer carácter del grupo siguiente, los cuatro bytes dejaban de ser UTF-8 válido y la línea entera se quedaba intacta — reparaba flechas y rayas y se dejaba 30 líneas. Se reescribió como un recorrido que lee el byte inicial y consume exactamente lo que ese byte anuncia.

  Y su propio comentario de cabecera llevaba ejemplos literales del destrozo, así que el guardián se denunciaba a sí mismo y su `--fix` se comía sus ejemplos. Ahora describe con palabras lo que busca. Un guardián que no puede hablar de lo que persigue sin disparar su alarma tiene que cambiar de forma de hablar.

---

## [4.22.0] — 2026-08-31

### Added

- **Los mixins entran en el sistema agentic.** `list_mixins` y `get_mixin` como novena y décima herramienta MCP, y las mismas consultas en la API del paquete. Los 44 mixins con su firma, sus parámetros y valores por defecto, qué propiedades emite cada uno, a quién delega, quién le hace de alias y **cuántas veces se usa** — un dato que no estaba escrito en ninguna parte y que separa un mixin central de uno que no llama nadie.

  Cerraba una asimetría que venía de origen: **R03 y R04 le decían a un agente lo que no puede escribir —`transition:` en crudo, `position: absolute`— y no había nada a lo que preguntar qué escribir en su lugar.** Su única salida eran 526 líneas de README en prosa. Un contrato que prohíbe sin ofrecer alternativa consultable produce lo mismo que produjo con los tokens: nombres inventados.

- **`validate_snippet` ahora dice el recambio.** Caza un `position:` en crudo y responde `position()`, con sus cuatro alias —`absolute`, `fixed`, `relative`, `sticky`—, que es como se escribe de verdad en este repositorio. El recambio se **deduce**: qué mixin lleva el nombre de esa propiedad, o es el único que la emite. Cuando no está claro, no se ofrece ninguno.

- **`scripts/lib/mixins.js`** — lee del SCSS, porque es el único sitio donde se puede leer: un token o una clase se pueden contrastar contra el CSS compilado, porque acaban ahí; un mixin no deja rastro reconocible, se disuelve en las declaraciones que genera. La firma, los parámetros, lo que emite y a quién llama se deducen del código; la descripción y los ejemplos se copian del comentario de encima, tal cual.

- **`scripts/check-mixins.js`**, en la cadena de `npm run check`. La comprobación central es de ida y vuelta: **todo `@mixin` del SCSS aparece en la lista y todo lo que la lista dice está en el SCSS**, contado aparte y no contra una lista escrita a mano de 44 nombres que envejecería en silencio.

### Fixed

- Tres errores del lector, encontrados por su propia prueba antes de que salieran de aquí:
  - **Los alias se buscaban en el sitio equivocado.** Un alias delega y por tanto NO emite la propiedad, así que buscarlo entre los que la emiten no encontraba ninguno. `position` se quedaba sin sus cuatro.
  - **`margin()` y `padding()` no aparecían como recambio** de `margin:` y `padding:` porque no emiten nada por su cuenta: delegan en `syx-directional`. Son dos de los mixins más usados del repositorio. Ahora manda el nombre, que es la señal más fuerte.
  - **Se ofrecía `aspect-ratio` como recambio de `display:`**, porque lo emite de paso y era el más usado. Un consejo malo dicho con seguridad. Ahora hace falta que la propiedad sea lo que ese mixin *es* —lleva su nombre o es lo único que emite— y si no, se calla.
- Y un error de la prueba, no del código: daba por hecho que `border-radius` no tenía mixin. Lo tiene, con 6 usos. Se corrigió la prueba.
- `distancia()` deja de estar solo en el escáner y se comparte: `get_mixin` sugiere por parecido, no por subcadena, que es lo que hace falta cuando alguien escribe «transicion».

### Known

- **26 de los 44 mixins no los llama nadie** y **9 no tienen descripción**. `check:mixins` lo cuenta en cada ejecución. Es material para un R08 de mixins, o para una poda.
- Los comentarios de **63 ficheros de `scss/`** arrastran flechas mal codificadas (`â` donde debería haber `→`), de un guardado antiguo con la codificación equivocada. El lector las repara **al servir** para que la documentación llegue limpia a quien pregunte, pero los ficheros siguen igual: son 63, y arreglarlos es una limpieza aparte.

---

## [4.21.0] — 2026-08-31

### Added

- **Apartado «Agentic Design System» en `docs.html`**, con su grupo propio en la barra lateral y cuatro subsecciones. Todo lo construido en las siete versiones anteriores vivía en el README y en este changelog, es decir, en dos sitios donde nadie entra a preguntar cómo se usa algo.

  Está ordenado por los tres verbos que definen el concepto, no por los ficheros que lo implementan: **preguntar** (el servidor MCP y la API de Node, con la tabla de las ocho herramientas y qué evita cada una), **escribir** (los tres niveles de confianza, la vía de propuesta y la tabla de lo que se niega y por qué), **detectar** (el escáner, qué encuentra y las dos cosas que deliberadamente no hace) y **lo que corre solo** (los nueve guardianes y qué impide cada uno).

- Cierra con la regla que sostiene el resto: **un solo criterio, varios consumidores**. Es el fallo que más se repitió construyendo esto, y por eso es la única regla escrita en la página.

### Verified

- El apartado **no añade desviación**: `docs.html` sigue con los mismos cuatro hallazgos de gravedad baja que ya tenía. Ninguna clase inventada, ningún valor a pelo, ningún token que no exista — comprobado con el propio escáner, que es lo mínimo exigible a la página que lo documenta.
- Las 39 clases usadas existen en el CSS compilado, comprobadas antes de escribir el marcado.
- Renderizado en claro y oscuro, a 390, 768 y 1440 px: sin desbordamiento horizontal. Las tablas y los bloques de código hacen scroll dentro de su contenedor, como los del resto de la página.

---

## [4.20.0] — 2026-08-31

### Fixed

- **De 64 desviaciones a 19, y ninguna de gravedad alta.** Lo que queda son preguntas, no errores. El escáner del paso 2.2 se estrenó apuntando a nuestras propias páginas; esto es lo que salió de arreglarlas.

- **27 fallbacks caducados retirados** de `docs.html` y `theme-builder.html`. Nueve eran el `#6d28d9` morado de una paleta anterior escrito junto a `--semantic-color-primary`, que hoy es azul. Antes de quitar ninguno se comprobó que los seis tokens implicados existen en los siete temas, en claro y en oscuro: un fallback solo sobra si el token nunca falta.

- **Nueve iconos que no pintaban nada, ahora existen**: `layout`, `code`, `corner-down-right`, `arrow-up`, `users`, `award`, `git-compare`, `briefcase` y `x-circle`. `why-syx.html` pedía `lc-users` cuando el sistema solo tenía `lc-user` — una `s`. Los SVG vienen de `lucide-static@0.575.0`, la misma versión que los otros 51, no de la última: mezclar versiones de Lucide mezcla dos generaciones de trazo. Verificado en navegador: los nueve tienen máscara y pintan.

- `--semantic-color-primary-dark` no existía y `docs.html` pintaba **siempre** su fallback `#5b21b6`. Ahora usa `--semantic-color-state-hover-primary`, que es el token que dice exactamente eso.

- Retiradas del marcado las clases que no pintan nada: `.mol-card` (17 usos), `.syx-border-b`, `.syx-border-primary`, `.atom-switch--sm` (5) y la fila de la galería que documentaba `.syx-type-display-1`, una utilidad que el sistema no tiene. **Documentar lo que no existe es la peor clase de desviación**: se propaga a quien lee.

### Fixed — en el propio escáner

- **Denunciaba tres clases que sí pintan, y por poco se borran del marcado.** `.atom-list--primary [class*=__item]` alcanza a `.atom-list__item` sin que ese nombre aparezca nunca como selector de clase. Borrarlas —que es lo que haría cualquiera leyendo el informe— habría dejado las listas anidadas sin iconos.

  El escáner ya lee los selectores de atributo. Ojo con el detalle que lo hacía invisible: el CSS compilado escribe `[class*=__item]` **sin comillas**, y una expresión que las exigiera no encuentra ninguno.

- **Nuevo tipo `base-sin-estilos`, gravedad baja.** `.atom-txt` no emite nada, pero `.atom-txt--primary` sí. De 18 familias de componentes es la única sin clase base. Eso no son 77 errores repetidos en tres páginas: es una pregunta de diseño para una persona, y ahora el informe la hace una vez.

### Changed

- La prueba del escáner deja de exigir un mínimo de hallazgos sobre `docs.html`. Esa cifra baja según se arregla, y una prueba que exija un mínimo castiga el progreso: fallaba precisamente por haber limpiado la página. Ahora comprueba la mitad falsable — que ninguna clase denunciada exista en el CSS, ni como selector de clase ni por atributo. 15 comprobaciones.

- Verificado en navegador que las tres páginas se pintan igual que antes: mismos colores, misma altura, sin desbordamiento. La única diferencia son los 67 px y tres nodos de la fila retirada de la galería.

### Known

- **Quedan 12 `!important` y dos `position` en crudo** en el CSS de página de `theme-builder.html` y `docs.html`. Son la propia herramienta peleándose con la cascada; tocarlos es rediseñar el builder, y eso no es limpieza.
- `.syx--theme-builder` sigue en el `<body>` de `theme-builder.html` sin que nada la declare — y detrás hay algo mayor: **ningún CSS compilado declara `.syx--theme-*`**, en ningún tema, aunque el README las dé por obligatorias. O la clase gobierna algo o la documentación promete de más.
- El sistema podría ganar `.mol-card`, `.syx-border-b` y `atom-switch--sm`: las páginas los pedían. Se han quitado en vez de inventarlos porque añadir un componente o una utilidad es una decisión de diseño, y quitarlos no cambió un píxel.

---

## [4.19.0] — 2026-08-31

### Added

- **Integración continua.** `.github/workflows/ci.yml`. Durante cuatro versiones se construyeron ocho guardianes y todos esperaban a que alguien se acordara de escribir `npm run check`. Un guardián que depende de la memoria de alguien no es un guardián, es una costumbre.

  Tres trabajos, repartidos por lo que cuestan: **contratos** en cada push (la cadena entera, en Node 18, 20 y 22); **entrega** solo en los PR (`check:consumible` y `check:propuesta`, que empaquetan e instalan de verdad); **desviación** informativo, que deja el informe del escáner en el resumen de la ejecución sin romper nada.

  Lo lento va en los PR a propósito. Pagar 10 MB de empaquetado en cada `git push` es la forma más segura de que alguien acabe desactivando esto.

- **`scripts/check-limpio.js`** — comprueba que el CSS commiteado es exactamente el que sale de compilar. Es la comprobación que faltaba debajo de todas las demás: `css/` se versiona a propósito, y medio sistema se mide contra él — el registro lo usa de árbitro, el escáner decide con él qué clase existe, el snapshot sale de ahí. Un CSS commiteado que no corresponde al SCSS no rompe la compilación: hace que **todos** los guardianes midan contra un mundo que ya no existe.

  Va lo primero en la integración continua, sobre el árbol recién clonado, porque `npm run check` termina compilando y después ya no se podría distinguir lo que había de lo que acaba de generarse. Con el árbol sucio avisa y sale con 0 —el trabajo a medias es indistinguible de la desviación que busca—; con `--strict`, que es como lo llama la CI, no poder medir es un fallo.

### Fixed

- **`git status --porcelain` recortado se comía la primera letra del primer fichero.** La salida empieza con dos columnas de estado y un espacio, y la primera columna suele ser un espacio: un `.trim()` sobre la salida entera convertía `contracts/…` en `ontracts/…`. Afectaba a `propose.js classify` sin argumentos, que clasificaba mal el primer fichero de la lista.

  Lo encontró la prueba del guardián nuevo, denunciando un repositorio que estaba limpio. Dos síntomas, una causa.

### Notes

- `.github/` estaba ya en el nivel **solo humano** de `contracts/trust.json`, desde antes de que existiera. Un agente que pudiera editar el fichero de la integración continua podría desactivar todo lo que le vigila.
- La matriz de Node incluye la 18 porque es lo que `engines` promete. Es la primera vez que esa promesa se comprueba en vez de darse por buena; si sale roja, o se arregla el código o se arregla la promesa.

---

## [4.18.0] — 2026-08-31

### Added

- **Escáner de desviación.** `npx syx-scan` (o `npm run scan`) lee el HTML y el CSS de una aplicación que consume SYX y señala dónde se ha apartado, comparando contra **la versión de SYX que esa aplicación tiene instalada**, que es la única comparación que significa algo. Cierra la fase P2 y el plan agentic.

  Lo que busca no es «esto no me gusta», es que la aplicación afirme un valor que el sistema ya no dice. El caso puro es `var(--semantic-color-primary, #6d28d9)`: el día que se escribió, el primario era ese morado; hoy es un azul. El fallback es una copia caducada y nadie se entera, porque el navegador solo lo usa el día que el token falta.

- **Sobre nuestra propia página de documentación encuentra 35 desviaciones reales**, todas verificadas contra el CSS compilado antes de darlas por buenas:
  - 22 fallbacks caducados en la hoja de `docs.html` — nueve de ellos ese `#6d28d9` morado donde el sistema dice `oklch(0.498 0.282 266.24)`.
  - `--semantic-color-primary-dark`, que no existe: la página pinta `#5b21b6` **siempre**, creyendo que es una excepción.
  - `.atom-txt` usada 32 veces cuando el CSS solo declara `.atom-txt--primary`. En `why-syx.html`, 43 veces más.
  - Cuatro iconos que no pintan nada: `--lc-layout`, `--lc-code`, `--lc-corner-down-right`, `--lc-arrow-up`. Existen 51 iconos `lc-*`; la página usa 40, y cuatro de esos no están.
  - En `why-syx.html`, `.atom-icon--lc-users` cuando el icono se llama `--lc-user`. Una `s`.

  `home.html` sale con cero hallazgos graves, que es el control que hacía falta: si todo estuviera rojo, el escáner no estaría midiendo nada.

- **`scan_for_drift`** como octava herramienta MCP, `syx.scan()` en la API del paquete y `syx-scan` como segundo `bin`. Desde una aplicación instalada, `npx syx-scan "src/**/*.html"` no necesita nada más.

- `scripts/check-escaner.js` — 13 comprobaciones. **Siete de lo que debe encontrar y seis de lo que NO debe**, y las segundas pesan más: un escáner con falsos positivos se ignora entero a la tercera ejecución, y entonces da igual lo bien que detecte. Se ignora el contenido de `<pre>`, `<code>`, `<script>` y `<textarea>` antes de mirar nada, porque una página de documentación enseña justo lo que aquí sería un error.

- Distingue un asidero de JavaScript de una clase muerta: `.syx--theme-syx-sketch` no la declara ningún CSS, pero el script cambia de tema construyendo `syx--theme-${nombre}`. Llamar a eso un error una vez basta para que nadie vuelva a leer el informe.

### Changed

- El escáner no arregla nada **a propósito**. Un escáner que además arregla es un escáner en el que hay que confiar antes de haberlo leído. Lo que encuentra entra por `scripts/propose.js` o por las manos de alguien. Por defecto sale con código 0; `--fallar-si-alta` es para quien quiera romper una integración continua a conciencia.

---

## [4.17.0] — 2026-08-31

### Added

- **Vía de propuesta con confianza graduada.** `scripts/propose.js`. Un agente propone un token de componente y el sistema decide **dónde va** —sin que nadie se lo diga—, lo escribe, recompila el CSS, ejecuta el validador **sobre el resultado**, y solo si eso está verde crea la rama, el commit y la evidencia. Si no está verde, no hay rama.

  El punto no es automatizar el commit. Hasta ahora un agente proponía en prosa —«añade este token a `_cards.scss`»— y revisar consistía en creerle o en repetir su trabajo. Ahora la revisión empieza con el fichero modificado, el CSS recompilado y el validador ya ejecutado.

- **`contracts/trust.json` — los tres niveles, declarados como datos.** Automático (documentación, artefactos derivados), vía propuesta (tokens de componente, componentes, utilidades) y solo humano (primitivos, semánticos, temas, mixins, los guardianes y las propias reglas). La frontera sigue la dirección de la cascada que el sistema ya declaraba: cuanto más arriba se toca, a más sitios llega.

  Lo que no encaja en ningún patrón cae en **solo humano** por defecto. `contracts/rules.json`, `contracts/trust.json` y `scripts/` son solo humanos a propósito: un agente que pudiera reescribir las reglas por las que se le juzga, o el guardián que le juzga, no tendría permisos — tendría una sugerencia.

- **`scripts/lib/confianza.js`** — clasifica rutas y deduce el destino de un token. La colocación **no** sale de una tabla `card → _cards.scss`, que envejecería en silencio en cuanto alguien partiera un fichero: sale del prefijo común más largo con los tokens que ya existen, desempatando por cuántos de esa familia guarda cada fichero. `--component-table-*` vive en `_tables.scss` (19 tokens) y también en `_surfaces.scss` (7); sin contarlos, ganaría el que devolviera primero el `readdir`.

- **Herramienta MCP `classify_change`** — un agente pregunta el nivel de un cambio y el fichero de un token antes de tocar nada. Séptima herramienta del servidor; también disponible como `syx.classifyChange()` en la API del paquete.

- **`scripts/check-propuesta.js`** — 17 comprobaciones sobre una copia aislada del árbol. Diez son negativas, y en ese orden a propósito: un permiso mal dado no avisa, hay que ir a buscarlo. Cada negativa comprueba además que **no dejó rastro** en el árbol.

### Fixed

- **Un `var(--primitive-…)` se colaba como valor de un token de componente.** La comprobación pasaba el valor por `revisar()` fingiendo un fichero en `scss/abstracts/`, que es justo la carpeta que R01 exceptúa — así que el validador lo aprobaba. La regla que importaba no era «dónde vive el fichero» sino «qué capa salta el valor», y no son lo mismo. Ahora se comprueba el valor directamente.

  Lo encontró `check-propuesta.js` en su primera ejecución. Y lo tapó de inmediato: el token colado hizo fallar a los cuatro casos siguientes por la razón equivocada. De ahí que cada negativa verifique ahora el árbol.

- El guardián del registro de componentes, estrenado en 4.15.0, dijo exactamente qué difería (`_meta.version: 4.16.0 → 4.17.0`) en vez de solo que no coincidía. Funcionó como se esperaba.

---

## [4.16.0] — 2026-08-31

### Added

- **SYX se puede instalar.** Hasta ahora no había vehículo de entrega: ninguna aplicación podía traerse SYX, así que tampoco había dónde detectar que una aplicación se hubiera desviado del sistema. Ese era el agujero del paso 1.2.

  `exports` con rutas separadas para cada tema (`syx-design-system/themes/syx-sketch.css`), para el SCSS fuente, para los contratos y para la API. `files` acotado: 295 ficheros, 2,4 MB comprimidos, sin el DTCG derivable ni los subproductos de compilación.

- **`index.js` — la cara programable del paquete.** `main` apuntaba al CSS de un tema concreto, que era un parche y además una mentira: `require()` sobre un `.css` falla. Ahora `require('syx-design-system')` devuelve las seis consultas —`getToken`, `findTokenByValue`, `listComponents`, `getComponent`, `validateSnippet`, `listThemes`— más las rutas resueltas de cada artefacto.

  **Los contratos viajan con el paquete**, y eso es lo que hace posible lo que viene: una aplicación valida contra la versión exacta que tiene instalada, no contra lo que hoy haya en `main`.

- `bin` `syx-mcp`: el servidor MCP arranca desde el paquete instalado. El registro en un cliente pasa a ser `npx -y syx-mcp`, sin rutas absolutas al repositorio.

- `scripts/check-package.js` — guardián de empaquetado, en la cadena de `npm run check`. Comprueba que cada ruta de `exports` viaja de verdad, que `main` es requerible, que el `bin` tiene shebang, que no se cuela nada derivable y que **el CSS no cita ficheros que se quedan fuera**. El error de empaquetado es silencioso por naturaleza: aquí todo funciona, y solo se rompe en la máquina de quien instala.

- `scripts/check-consumible.js` — la prueba de verdad, a demanda (`npm run check:consumible`): empaqueta, instala en un proyecto de usar y tirar **fuera del repositorio** y desde allí importa un tema, lee los tokens resueltos, llama a la API y arranca el servidor MCP por su `bin`. Ocho comprobaciones, incluida una que verifica que nada resuelve fuera de `node_modules` — probando desde dentro del repositorio, Node encontraría los ficheros por ruta relativa y la prueba se respondería a sí misma.

- `prepublishOnly` encadena `npm run check` y la prueba de consumo: no se publica sin pasar por las dos.

### Changed

- **La capa de consulta sale a `scripts/lib/consulta.js`.** El servidor MCP se queda solo con el protocolo (319 → 191 líneas) y comparte implementación con `index.js`. Un agente por MCP y una aplicación por `require` tienen que obtener la misma respuesta a la misma pregunta; con dos copias, no la obtendrían mucho tiempo.

- `repository`, `homepage`, `bugs`, `engines` (`node >=18`) y `sideEffects` (`*.css`, `*.scss`, para que ningún empaquetador se coma las hojas al hacer tree-shaking).

### Known

- **Cuatro familias tipográficas que el CSS cita no están en el repositorio**: `google-inter`, `google-playfair-display`, `google-dm-mono` y `google-bebas-neue` — 35 `url()` sin destino, que afectan a `example-01`, `03`, `04`, `05`, `06` y a `setup-builder.css`. `syx-sketch` y `example-02` no dependen de ninguna. El navegador cae a la siguiente familia de la pila, así que no rompe, pero son 35 peticiones a 404. `check:package` lo avisa en cada ejecución sin hacer fallar la cadena: no lo causa el empaquetado y no es un guardián quien debe decidir cómo se arregla.

---

## [4.15.0] — 2026-08-31

### Added

- **Servidor MCP: el sistema de diseño se puede preguntar.** `scripts/mcp-server.js`, JSON-RPC sobre stdio y sin una sola dependencia. Seis herramientas: `list_themes`, `get_token`, `find_token_by_value`, `list_components`, `get_component` y `validate_snippet`.

  El cambio de fondo no es tener un servidor, es **el orden de las cosas**. Hasta ahora un agente leía `tokens.json`, el registro y los ficheros de tema, resolvía la cascada de cabeza, escribía, y alguien validaba después. De ahí salían los nombres de token inventados: `--component-btn-primary-bg` en vez de `--component-button-primary-filled-bg` no lo detectaba nadie hasta compilar. Ahora `get_token` devuelve el valor que el navegador pintaría —tema y modo incluidos, con la cadena de alias que lo produce— y `validate_snippet` pasa R01–R04 **antes** de escribir, avisando además de los tokens que no existen.

  Registro para cualquier cliente MCP en el README. `npm run mcp` lo arranca.

- `scripts/check-mcp.js` — prueba de humo que lanza el servidor de verdad y le habla por stdio, como un cliente. Nueve comprobaciones a nivel de protocolo, no de funciones internas: lo que se rompe en un servidor MCP es el protocolo. Entra en la cadena de `npm run check` como `check:mcp`.

### Changed

- **Un solo motor, dos consumidores.** `scripts/lib/css-tokens.js` (resolución de la cascada, forma canónica, agrupación de assets) y `scripts/lib/rules.js` (R01–R04) salen de donde vivían y pasan a compartirse entre el generador del snapshot, el validador y el servidor.

  El motivo es el error que más veces se repitió en las últimas versiones: dos copias del mismo criterio acaban diciendo cosas distintas, y entonces el instrumento de medida inventa problemas que no existen. Con una copia sola, un fragmento que el servidor aprueba es un fragmento que `npm run validate` aprueba, y lo será dentro de seis meses.

  Verificado: el snapshot regenerado es idéntico byte a byte al de `HEAD` salvo la marca de tiempo, y el validador sigue dando 0 violaciones en R01–R04.

- `get_token` añade la cadena de alias (`cadenaDeAlias`), que era lo que faltaba para responder «por qué» y no solo «cuánto».

---

## [4.14.3] — 2026-08-31

### Changed

- **El guardián de tokens deja de perseguir al minificador.** Tres rondas seguidas de lo mismo —espacio tras la coma, espacios de la barra, espacio pegado al paréntesis— dejaron claro que igualar el formato transformación a transformación es una carrera que no se gana: el siguiente minificador trae la suya.

  El criterio de fondo es que **este guardián vigila el contenido**. Ahora, si al quitar todo el espacio en blanco los dos lados coinciden, avisa y **no falla**: lo único que ha cambiado es cómo viene formateado el CSS de partida, y eso no es motivo para parar a nadie. Si difiere algo más que espacios, falla como antes y enseña qué.

  Verificado en los dos caminos: contenido distinto sale con código 1, solo espacios sale con 0 y un aviso.

- La forma canónica cubre además el espacio pegado a un paréntesis, que era el que quedaba.

---

## [4.14.2] — 2026-08-31

### Fixed

- **Segunda vuelta de la forma canónica.** El minificador también quita los espacios que rodean a la barra: `oklch(0 0 0 / 0.05)` y `oklch(0 0 0/0.05)` son el mismo color y solo el segundo sobrevive. Quedaban 150 tokens distintos entre un build expandido y uno minificado. La forma canónica los normaliza también, sin tocar los espacios de `+` y `−`, que dentro de `calc()` sí son obligatorios.

  Verificado reproduciendo el minificado exacto sobre 3 temas × 2 modos: **6512 valores comparados, cero diferencias**.

- **El guardián ahora dice QUÉ difiere.** Antes solo decía «no coincide, regenera», y averiguar la causa exigía repetir la investigación entera — cosa que ya ha pasado tres veces en dos días. Ahora imprime los primeros valores distintos con los dos lados, y distingue en el mensaje los dos casos que se confunden: cambios reales de tokens, o un `css/` que no es el que produce `npm run build:css`.

### Notes

Al reverificar contra el navegador salieron **248 diferencias que no existían**: el script de verificación seguía normalizando a la manera vieja mientras el generador ya usaba la nueva. Alineados los dos, la clasificación vuelve a ser la de siempre —176 cadenas rotas, 76 `initial`, 16 `inherit`— y **cero valores equivocados**. Merece quedar escrito porque es el fallo que más veces ha aparecido en esta tanda: cuando el que mide y el medido no comparten criterio, el resultado parece un problema del código.

---

## [4.14.1] — 2026-08-31

### Fixed

- **El snapshot cambiaba con el formato del CSS, no solo con su contenido.** Al minificar desaparece el espacio detrás de las comas —`Arial, sans-serif` pasa a `Arial,sans-serif`, `clamp(a, b, c)` a `clamp(a,b,c)`— y colapsar espacios no devuelve los que ya no están: **118 tokens salían distintos** entre un build expandido y uno minificado del mismo código, y `check:tokens` fallaba **por formato**. Para un guardián es la peor manera de gastar la atención de quien lo ejecuta: la segunda vez que salta sin motivo, se ignora.

  Los valores pasan por una forma canónica que quita el espacio tras la coma pero **nunca el que rodea a un operador** —dentro de `calc()` los espacios de `+` y `−` son obligatorios— y respeta lo que va entre comillas, donde una coma es texto.

- **Los identificadores de los data URI dependían del orden de aparición.** Añadir un icono o reordenar los temas desplazaba el identificador de todos los siguientes y llenaba el diff de cambios que no eran cambios. Ahora salen del contenido: `sha1` recortado a 10 caracteres.

Verificado: el mismo tema en las dos formas produce ahora **snapshots idénticos** —1079 tokens, claro y oscuro, cero diferencias—, y contra `getComputedStyle` la clasificación no se mueve: **cero valores equivocados**.

---

## [4.14.0] — 2026-08-31

Paso **0.3** del plan agentic, y con él la fase **P0 cerrada**. `npm run check` termina en verde de principio a fin **por primera vez**.

### Removed

- **El bundle mínimo `styles-core` se retira.** Estaba documentado en README, CHANGELOG y TOKEN-GUIDE, pero su fuente **nunca existió en el historial**, y por eso `npm run check` fallaba siempre en el último paso. Dos datos decidieron retirarlo en vez de reconstruirlo:

  **Cinco de los seis componentes que debía excluir ya no existen** (`atom-specimen`, `atom-swatch`, `mol-demo`, `org-documentation-layout`, `org-content-columns`), así que hoy solo ahorraría `atom-code` y la página del theme-builder. Y **los bundles por contexto ya hacen ese trabajo, mejor y de verdad**: `bundle-app` pesa 38 KB con gzip frente a los 52 del tema completo —un 27 % menos— y los 31 compilan desde 4.3.0.

  Fuera `build:core` y `postcss:core`; las tres menciones en la documentación pasan a apuntar al sistema de bundles, que es lo que existe.

- **`main` dejaba de apuntar a `index.html`**, un fichero que tampoco existe. Ahora señala el CSS del tema por defecto. Es un apaño hasta el paso 1.2, que le pondrá `exports` en condiciones.

### Added

- **`scripts/export-tokens.js`** (`npm run export:tokens`) — la tercera promesa incumplida, y la que más importaba: el exportador es la puerta por la que SYX habla con herramientas que no son SYX. No se podía hacer antes de 4.12.0 porque no había nada resuelto que exportar.

  Emite **formato W3C DTCG**, que es lo que leen Style Dictionary, Figma Variables y Tokens Studio: 14 ficheros —uno por tema y modo, porque DTCG no tiene noción de tema— con 14 918 tokens, **9880 con `$type` inferido** del valor y los **9880 tipos dentro del estándar**, sin ninguno inventado.

  Verificado de ida y vuelta contra el navegador en 3 temas × 2 modos: **4854 valores leídos del DTCG coinciden exactos con `getComputedStyle`, cero diferencias, cero no encontrados.**

### Notes

Tres decisiones del exportador que merecen quedar escritas:

- **Las expresiones se exportan igualmente**, sin `$type` y marcadas en `$extensions`. DTCG describe valores y `color-mix()` o `calc()` no lo son, pero omitirlas mentiría por ausencia: quien importara esto vería un sistema con 260 tokens menos de los que tiene.
- **Los tokens rotos no se exportan** (266). DTCG no sabe decir «este token existe pero no tiene valor», y colarlo vacío haría que la herramienta receptora pintara con nada.
- **970 nombres son hoja y grupo a la vez** —existen `--component-button-primary-color` y `--component-button-primary-color-hover`— y DTCG no lo admite. El valor del padre baja a una hoja `DEFAULT` dentro del grupo, que es la convención que Style Dictionary y Tailwind ya usan. El primer intento le ponía un sufijo `_`: resolvía la colisión, pero dejaba un nombre arbitrario que nadie sabría interpretar al importar.

**`contracts/dtcg/` no se versiona.** Son 2,9 MB derivables enteros del snapshot —más que todo el resto del repositorio junto— y aquí vale el mismo criterio que se aplicó al índice inverso en 4.12.0: los datos derivados en un artefacto versionado se desfasan por su cuenta. Se generan a demanda.

---

## [4.13.0] — 2026-08-31

Paso **0.1** del plan agentic. `component-registry.json` se mantenía a mano y no se regeneraba desde el 3 de marzo. Ahora sale del código y se contrasta contra el CSS compilado.

### Fixed

El registro que `CLAUDE.md` ordena consultar antes de escribir código estaba mayoritariamente equivocado, y un agente que lo obedeciera escribía clases y tokens inexistentes sin forma de saberlo:

| | antes | ahora |
|---|---:|---:|
| rutas `tokenFile` rotas | **34 / 34** (100 %) | 0 / 33 |
| modificadores que no existen en el CSS | **30 / 48** (63 %) | 0 / 158 |
| tokens fuera de `tokens.json` | **81 / 111** (73 %) | 4 / 552 |

Y además cubre mucho más: de 48 modificadores a **158**, de 111 tokens a **552**, con 107 elementos que antes no estaban.

- **`tokenFile` pasa a `tokenFiles`** (array). Un componente lee tokens declarados en varios ficheros —`btn` toca `_buttons.scss` y `_icons.scss`— y el campo anterior, además de apuntar a rutas inexistentes, solo admitía una.

### Added

- **`scripts/build-component-registry.js`** (`npm run build:registry`) y **`npm run check:registry`**, dentro de `npm run check`, que falla si el registro se desfasa del código.

  El árbitro es el **CSS compilado**: una clase entra en el registro solo si aparece de verdad en la hoja de estilos. Es lo que garantiza que no vuelvan los 30 modificadores fantasma. `description` y `usage` no se generan —son prosa escrita a mano— y sobreviven a cada regeneración.

### Notes

Tres fallos propios por el camino, todos del mismo tipo: **acusar de roto lo que funciona**, que es el vicio que este paso venía a corregir.

- Al entrar en el primer `@mixin` se apilaba un contexto vacío en vez de `['']`, y el bucle sobre los padres no iteraba: salían **0 clases** en todos los ficheros.
- Se marcaban como fantasma las clases intermedias del anidamiento. `&--is { &-fs { … } }` produce `.atom-table--is-fs` y de paso un `.atom-table--is` que no llega al CSS porque no lleva declaraciones propias. Eso es cómo se escribe el Sass, no deriva.
- Se denunciaban tokens sin declarar que siempre se citan con `var(--x, fallback)`. Misma corrección que en 4.12.0.

Y encontró cuatro cosas ciertas:

- **`--component-check-bg` y `--component-radio-bg`** se usan **sin fallback** y no los declara nadie: la casilla y el radio se quedan sin fondo. `syx-validate` no lo veía porque R05 y R06 comparan declaraciones contra `tokens.json`, no el CONSUMO contra las declaraciones.
- **`.atom-label` la declaran dos ficheros** (`_form.scss` y `_label.scss`) y **`.atom-icon` otros dos** (`_icon.scss` y `_icon-lucide.scss`). No es un fallo del generador, pero quien pregunte «¿dónde se define esta clase?» merece las dos respuestas, y ahora las tiene.

---

## [4.12.1] — 2026-08-31

### Fixed

- **El generador del snapshot dependía del formato del CSS de entrada.** Comparaba el texto de las media queries tal cual —`prefers-color-scheme: dark`, con espacio—, y al minificar ese espacio desaparece. Con un CSS minificado no reconocía **ningún** bloque de modo oscuro y emitía un snapshot incompleto **sin avisar de nada**: el peor tipo de fallo para un contrato.

  Salió al sincronizar: `npm run check:tokens` falló en la máquina de José y el CSS de su copia de trabajo está minificado, mientras que `npm run build:css` emite `--style=expanded`. El guardián hizo exactamente su trabajo el primer día que existe.

  Ahora el texto del at-rule se normaliza —sin espacios y en minúsculas— antes de compararlo. Verificado con el mismo tema en las dos formas: **1079 tokens, claro y oscuro, cero diferencias**. El snapshot generado no cambia respecto a 4.12.0 salvo la marca de tiempo.

---

## [4.12.0] — 2026-08-31

Paso **0.2** del plan agentic. `tokens.json` es un registro de nombres, no de valores: 608 de sus 788 entradas guardan una referencia `var()` sin resolver y 318 tokens cambian entre claro y oscuro contra un esquema con un solo campo `value`. Ya no es el único sitio donde mirar.

### Added

- **`contracts/resolved-tokens.json`** — el valor real de cada token, en cada tema y en cada modo, con la cadena de alias ya resuelta. 7 temas × 2 modos, 1079 tokens por tema.

  Tres capas que se apilan, para no repetir lo mismo catorce veces: `base` lleva los **431 tokens que valen igual en los siete temas** —lo cual además dice algo cierto: ese token no depende del tema—, cada tema guarda solo lo suyo, y el modo oscuro solo lo que cambia. Los 31 data URI de iconos se internan en un almacén común: eran el 2 % de las entradas y se llevaban el 56 % del peso, repetidos idénticos en los siete temas. De 2703 KB en el primer intento a **569 KB**.

- **`scripts/build-token-snapshot.js`** (`npm run build:tokens`, encadenado a `build:css`) y **`npm run check:tokens`**, dentro de `npm run check`, que falla si alguien toca tokens y no regenera el snapshot.

### Verified

Contrastado token a token contra `getComputedStyle` en Chromium, en los 7 temas × 2 modos: **11 266 valores coinciden exactos**. Las 268 diferencias se clasificaron una a una y **ninguna es un valor equivocado** — son las tres formas de «este token no tiene valor», que el navegador representa todas igual (cadena vacía) y el snapshot distingue: 176 cadenas rotas, 76 `initial` y 16 `inherit` desde `:root`.

Las **expresiones** —`color-mix()`, `calc()`, `oklch(from …)`, 261 por tema— quedan sin evaluar a propósito, con todas sus variables ya sustituidas. Van listadas en `expressions` para que quien consuma sepa que son expresiones y no literales.

### Fixed

- **El resolutor daba 281 ciclos falsos** en su primera versión: llevaba un único conjunto de «tokens ya vistos» para toda la resolución, así que un valor como `calc(var(--x) / 2) calc(var(--x) / 2)`, que cita el mismo token dos veces, tomaba la segunda por recursión. El camino tiene que ser **por rama**, no global. Reescrito con recursión, memoria y camino explícito.
- **Denunciaba como rotos tokens que no lo están.** Uno sin declarar pero siempre citado con `var(--x, fallback)` funciona: el fallback es el mecanismo previsto. Ahora se separan los dos casos y solo se reporta el que se usa a pelo.

### Notes

El snapshot encontró **9 referencias rotas de verdad**, que llevaban ahí sin que ninguna regla las viera:

- `--semantic-font-size-sm` — no existe; el nombre real es `--semantic-font-size-body-sm`. Se queda sin valor el tamaño de los botones pequeños y el contador de las listas ordenadas.
- `--primitive-font-weight-black` — no existe. Se quedan sin peso los titulares de sección y el del hero.
- Los siete `--icon-*` (`--icon-logo`, `--icon-check`, `--icon-close`, los cuatro chevrons) — ningún tema los declara, así que el icono del logo de la cabecera, el del check, el del switch y los cuatro de la paginación no tienen imagen.

No se arreglan aquí: son de la capa de tokens, no del snapshot, y merecen su propia tanda con su verificación visual.

**Se apartó del plan en un punto:** el índice inverso *valor → token* iba a guardarse en el fichero y no se guarda. Pesaba 305 KB, es derivable del mapa de temas en una sola pasada, y guardar datos derivados en un artefacto versionado significa que pueden quedarse desfasados por su cuenta. Lo construye en memoria quien lo necesite — el servidor MCP del paso 1.1 y el escáner de deriva del 2.2.

**Se descartó usar un navegador para generar el snapshot**, aunque daría los valores finales ya evaluados: obliga a tener Chromium en la máquina y en CI, y resolviendo la cascada a mano se cubre el 100 % de los dos problemas que motivaban el paso —la cadena de alias y la dimensión de modo— sin instalar nada. El navegador se usó solo para verificar el resultado.

---

## [4.11.0] — 2026-08-31

Coherencia del número de versión en todo el repositorio, y la fila de controles de la cabecera pasa a ser una familia.

### Fixed

- **El número de versión estaba en cuatro sitios y ninguno coincidía.** `package.json` iba por 4.10.0 mientras el escudo del `README.md` decía **4.2.0**, `CLAUDE.md` y `AGENTS.md` decían **v4.1.0** y el paquete raíz de `package-lock.json` seguía en **4.2.0**. Todos al día.
- **«6 themes»** en `README.md`, `CLAUDE.md` y `AGENTS.md`, cuando son 7 desde que existe el tema blueprint — y la home ya decía 7. De paso, `AGENTS.md` y `CLAUDE.md` afirmaban «4 bundle contexts» por tema y `example-01` y `syx-sketch` tienen 5.
- **«The four machine-enforceable rules (R01–R04)»** en `CLAUDE.md`, `AGENTS.md` y `AI_GUIDELINES.md` — la misma afirmación que ya se corrigió en la home en 4.9.1, que se había quedado en los tres ficheros de entrada para agentes. El validador implementa R01–R07; R08 está declarada en `contracts/rules.json` pero no implementada.

- **Los tres controles de la cabecera venían de tres sitios distintos y se notaba.** Medido a 1440: el selector de tema **48 px** de alto (átomo de formulario), el conmutador de modo **36 px** (literales a pelo: `2.25rem`, trazo de 1 px, radio de `0.5rem`) y el botón de GitHub **52 px** (átomo de botón, trazo de 2 px). Tres alturas, tres radios y dos grosores de trazo en una fila con 16 px de hueco: el conmutador quedaba 12 px más bajo que sus vecinos y flotando entre los dos. Ahora los tres miden 44 px y comparten radio y trazo, tomados del botón —que es el control con más presencia, así que los otros dos se acercan a él y no al revés—. La hamburguesa entra en la misma familia: en móvil va pegada al conmutador y medía 40 px contra sus 44.

### Added

- `--component-header-control-height`, `--component-header-control-radius` y `--component-header-control-border-width`. El ajuste vive en la cabecera, no en los átomos: `.atom-select` y `.atom-btn` siguen midiendo lo que miden en un formulario o en el hero.

- **`scripts/check-version.js`** (`npm run check:version`, incluido en `npm run check`). Compara las diez citas de versión contra `package.json` y falla si alguna se descuelga. No toca las citas históricas —«Versions evaluated: SYX v4.2.0» en `why-syx.html`, los «v4.0.0» de `AUDIT_REPORT.md` y `TOKEN-GUIDE.md`— que son correctas tal cual y que un reemplazo masivo ya rompió una vez.

### Notes

Se probó dar la sombra dura también al selector y al conmutador, para que los tres leyeran como una familia de tarjetas levantadas. Se descartó: en oscuro ensucia y, sobre todo, la sombra es la señal de «acción principal» en este tema — repartirla entre los tres la diluye. El botón la conserva en solitario.

Verificado en los 7 temas: los tres controles con la misma altura en todos (44 px, o 50 en `example-03`, que tiene su propia escala). Cero desbordamiento a 1920/1440/1280/768/390, contraste 0/0 en `home.html` y `why-syx.html` en los dos modos, R01–R06 limpias y simetría completa.

---

## [4.10.0] — 2026-08-31

La figura del hero pasa de un alzado plano a un **alzado axonométrico** de la pila de `@layer`, y se levanta al entrar en la página.

### Changed

- **De máscara a imagen.** Una `mask-image` solo transporta **alfa**: toda la figura salía teñida de un único color, así que no podía tener canto, ni relleno, ni acento — que es exactamente lo que la dejaba plana. Como imagen de fondo sí, a cambio de que el tema declare **una versión por modo** en vez de un token de tinte. `--component-hero-figure-color` se retira con la máscara.
- **Dibujo nuevo:** siete placas en isometría con canto, las dos de abajo rayadas a 45° como corte de sección, la de arriba en el azul del tema, tirantes discontinuos a la línea de cota, cota vertical acotada a las siete y marcas de esquina de hoja. Elegir esa proyección no es decorativo: la pila **es** la metáfora de `@layer`.
- **Opacidad de 0,55 a 1** y altura mínima de 26 a 30 rem. El 55 % servía cuando la figura era monocroma y había que bajarle el peso; el dibujo ya trae su propia jerarquía —traza fina y azul pálido para lo secundario— y atenuarlo encima solo lo dejaba lavado.

### Added

- **Entrada al cargar.** El recorte sube desde abajo, así que las placas aparecen **en el orden que manda la cascada**: reset primero, utilities al final. Se anima el recorte y no la opacidad, para no pisar `--component-hero-figure-opacity`. Va dentro de `@media (prefers-reduced-motion: no-preference)`; verificado que con la preferencia activa no hay animación **ni recorte residual** — la figura se ve entera desde el primer fotograma.
- `--component-hero-figure-build-duration` (0,9 s).

### Fixed

- **La curva de entrada era un parpadeo.** Con `--semantic-easing-out` —`cubic-bezier(0.16, 1, 0.3, 1)`— al 30 % del tiempo ya estaba revelado el 85 %, seguido de una cola que no se ve. Medido posicionando la animación con la API de animaciones, no a ojo. En lineal las placas aparecen a ritmo constante, que además es como sale una lámina de un plóter.
- Dos defectos del primer dibujo, vistos al renderizarlo: la línea de cota **abarcaba solo cuatro placas de las siete** —tomaba el vértice trasero también para la de abajo, cuando el punto más bajo es el delantero más su canto— y el rayado en cuatro placas convertía el dibujo en una mancha de textura, sobre todo en oscuro. Ahora la cota abarca la pila entera y solo se rayan las dos de abajo.
- El dato de peso de `why-syx.html`, publicado hace dos versiones, pasa de 44–50 a **43–51 kB con gzip**: las dos versiones de la figura añaden unos 15 kB en crudo al bundle del tema, que comprimen a uno.

### Notes

Verificado en los dos modos a 1920 / 1440 / 1024 / 768 / 390: la figura solo aparece a partir de portátil, cero desbordamiento en todos, contraste 0/0 en `home.html` y `why-syx.html`, R01–R06 limpias y simetría claro/oscuro completa (168 tokens).

---

## [4.9.1] — 2026-08-31

Repaso de veracidad de la sección «Why SYX» de la home y de la página `why-syx.html`. Cada afirmación contrastada contra el repositorio; las de terceros, contra sus notas de versión.

### Fixed

- **Dos totales del ranking no cuadraban con la suma de su propia columna.** Tailwind sumaba 40 y figuraba con 38; Chakra sumaba 36 y figuraba con 34. El orden del ranking no cambia, pero los números sí eran falsos.
- **«~110kb CSS»** salía del bundle mínimo `styles-core.css`, que **no existe en el repositorio** — su fuente `styles-core.scss` no está ni ha estado nunca en el historial, aunque README, CHANGELOG y TOKEN-GUIDE la documenten. Lo que se entrega de verdad son los bundles de tema: 289–346 KB sin comprimir, **44–50 KB con gzip**, que es lo que viaja por la red. Ese es el número que aparece ahora.
- **«Switching theme is a single HTML attribute change» era falso.** Cada tema es un bundle CSS aparte y el conmutador cambia el `href` de la hoja **y** la clase del `<body>`; el `data-syx-theme` es, según el comentario del propio JS, «for reference». La frase dice ahora lo que de verdad pasa: se cambia un enlace de hoja de estilos y ningún componente.
- **«four contract rules (R01–R04)»** se quedó corto: el validador implementa **siete** (R01–R07), y `contracts/rules.json` declara además R08, que no está implementada. También se ha quitado «zero false positives»: no es una propiedad demostrable, y esta misma sesión encontró falsos positivos en el medidor de contraste.
- **El pie se contradecía a sí mismo**: «MIT License» y «All rights reserved» en líneas seguidas. La MIT concede expresamente los derechos que la otra frase se reserva, y el `LICENSE` del repo es MIT, así que sobraba la segunda. Corregido en las tres páginas.
- **Regresión propia de 4.7.0**: el reemplazo masivo de número de versión pisó la línea «Versions evaluated: SYX v4.2.0» de `why-syx.html`, que no es un distintivo de versión actual sino la constancia de qué se evaluó en abril. Hacía que un análisis fechado en abril afirmara haber evaluado una versión publicada en agosto. Restaurada a v4.2.0.

### Changed

- **La nota de versiones dice ahora qué ha quedado atrás.** Desde abril de 2026 han salido **Material UI v9** y **Ant Design v6**; ninguno se ha reevaluado, así que se declara como foto fechada en vez de como ranking vivo. Tailwind CSS v4 y Bootstrap v5 siguen siendo las mayores actuales, y esas etiquetas se quedan.

### Notes

Lo que se comprobó y **estaba bien**: las 7 capas de token (`tokens.json` tiene exactamente `primitives, semantic, component, reset, layout, theme, icon`); «no `!important`» —las seis apariciones en `scss/` son comentarios que dicen que se quitó—; los cuatro mixins citados (`size()`, `absolute()`, `transition()`, `breakpoint()`) existen; `_agents/` trae los cuatro flujos y los ocho modos que la tabla anuncia; `AGENTS.md`, `CLAUDE.md` y `AI_GUIDELINES.md` existen; 7 temas reales; cero dependencias de ejecución.

Dos cosas quedan como criterio tuyo, no como error: la cita del comité sobre el flujo con IA enumera **siete** modos y hay ocho (falta `CREATIVE`), y el 4 sobre 5 en accesibilidad convive con los 331 fallos de contraste que los seis temas de ejemplo siguen acumulando.

---

## [4.9.0] — 2026-08-31

Repaso de los seis temas de ejemplo. Salieron dos cosas: una **rota de verdad** y una de arquitectura de color.

### Fixed

- **El botón de modo oscuro no hacía nada en 6 de los 7 temas.** Hay dos entradas al modo oscuro —la media query del sistema y el `[data-theme="dark"]` manual— y `example-01` a `example-05` solo llamaban a `dark-mode-tokens()` en la primera. Con el sistema operativo en claro, pulsar "oscuro" cambiaba cuatro acentos y dejaba la página clara: el modo oscuro solo se veía si el sistema ya estaba en oscuro, o sea justo cuando el botón no hace falta.

  `example-06` era peor: reasignaba los fondos a mano pero **no los colores de texto**, así que en esa misma situación quedaba texto casi negro sobre fondo casi negro — **1,18:1**, ilegible. Ahora 16,55:1. Verificado en los siete temas: los siete responden al botón.

- **Los roles de marca no sirven de texto, y no por descuido de un tema.** Los `*-500` están todos a luminosidad OKLCH 0,60, que es el punto de cruce: **~4,0:1 contra blanco y ~4,3:1 contra tinta**, así que no llega a 4,5 en ninguna de las dos direcciones. Medido: **11 de los 18 roles de marca de los seis temas no valen de texto sobre ningún fondo**, y de ahí salía el **92 % de sus 463 fallos de contraste**.

### Added

- **`--semantic-color-*-text`**, la variante de tinta de cada rol de marca. Se **deriva** del propio color con sintaxis de color relativa —misma tonalidad, mismo croma, solo cambia la luminosidad— en vez de elegir a mano un peldaño de la rampa, que saltaba de familia y habría cambiado la marca (el azul de `example-01` acababa en morado). Los rellenos no se tocan.

  Va dentro de `@supports`: donde no haya sintaxis de color relativa no se declara nada y el token se queda con el valor de hoy. Nunca deja texto sin color.

- **`--semantic-brand-text-lightness`** (0,45 sobre claro, 0,80 sobre oscuro). Es un token porque no todos los temas parten de fondo claro: `example-03`, `-04` y `-05` son oscuros ya en su modo base y ahí la tinta tiene que ir hacia arriba aunque no sea "modo oscuro".

- **El guardián de simetría ahora cubre los temas sin mixin propio.** Antes los saltaba con un "se omite" y por eso nadie vio el fallo del oscuro manual en cinco temas. Comprueba que las dos entradas al oscuro activen, contando llaves en vez de fiarse de la indentación.

### Notes

Contraste de los seis temas: **463 → 331**. Lo que queda son otras dos causas, ya separadas y medidas, que no entran en esta tanda:

- **Texto oscuro sobre relleno de marca** (cabeceras de tabla, botones rellenos, píldoras numeradas): ~90 fallos. Falta el token simétrico, una tinta *para ir encima* del color de marca.
- **`--semantic-color-text-secondary` demasiado claro** en `example-01` (3,65:1) y `example-05` (4,36:1): ~150 fallos. Es un valor concreto de cada tema, no un fallo de arquitectura.

`home.html` y `why-syx.html` siguen a 0/0 con el tema blueprint en los dos modos a 1440/768/390. Cero desbordamiento y desfase de cabecera 0 en los 7 temas. R01–R06 limpias, 31/31 bundles.

---

## [4.8.0] — 2026-08-31

Revisión de rejilla y aprovechamiento del espacio, medida antes de tocar nada. Había **tres anchos de contenido conviviendo** en la misma página sin relación entre sí, y la cabecera no compartía columna con el contenido.

### Changed

- **La columna sube de 1200 a 1440 px.** Con 1200, una pantalla de 1920 usaba el 63 % y una de 2200 el 55 %. Ahora 75 % y 65 %. Las tarjetas de característica pasan de 373 a 464 px y sus títulos dejan de partirse en dos líneas.
- **El suelo de la canaleta crece con la pantalla**, `clamp(1.5rem, 3.5vw, 4.5rem)` en vez de `1.5rem` fijo. Con el mínimo de móvil clavado y la columna a 1440, un portátil de 1440 dejaba el logo y el botón de GitHub tocando el borde.
- **Canaleta común entre rejillas** (`--component-grid-gutter`). Las tarjetas iban a 16 px y los temas a 24, así que las columnas de dos secciones seguidas no cuadraban.

### Fixed

- **La cabecera no compartía columna con la página.** Llevaba `padding: 0 40px` fijo mientras las secciones se centran en su columna: **320 px de desfase a 1920 y 460 a 2200**. El logo flotaba en la esquina sin ninguna relación con el título de la primera sección. Ahora usa la misma canaleta; medido a trece anchos de 1024 a 2400, el desfase es 0 en todos. Los otros seis temas no cambian: en ellos el token vale exactamente lo que valía el literal.
- **Cinco topes de ancho escritos a mano** que no tenían relación con `--layout-max-width`: `72rem` (1152 px) en las rejillas de tarjetas y de temas, `64rem` (1024 px) en la pila de capas, y otros dos `72rem` en el pie y en la sección de capas. La sección de capas dejaba 176 px muertos a la derecha; las rejillas, el pie y las capas, 288. La columna la fija la página, no cada rejilla.
- **Las filas de la pila de capas no compartían rejilla.** La columna de la insignia iba en `auto`, así que cada fila la medía por su propio texto —89, 114, 132 y 155 px— y la descripción arrancaba en cuatro sitios distintos, con 25 px de salto entre filas contiguas. Ahora la columna tiene ancho de token.
- **`auto-fill` no sabe parar.** Al ensanchar la columna, las 6 tarjetas caían en **4+2** y los 7 temas en **5+2**, con huecos. El mínimo de cada rejilla lleva ahora un suelo dinámico —la parte que le tocaría a una columna del reparto deseado—, así que una columna de más nunca cabe: 3+3 y 4+3 desde 1200 px hasta cualquier anchura, y degradan a 2 y a 1 al estrecharse.
- **La descripción de cada capa llegaba a ~160 caracteres por línea** con la columna nueva. Medida de lectura a 75ch.

### Notes

`layout-grid`, la rejilla de 12 columnas del sistema, **no se usa ni una vez en la home**: cada organismo declara la suya. De ahí venían los tres anchos. Esta tanda los alinea a todos contra la misma columna, pero la unificación de raíz —colgar los ocho organismos de `layout-grid`— sigue pendiente y probablemente pida cambios en el HTML.

Sin regresiones: contraste 0/0 en `home.html` y `why-syx.html` en claro y oscuro a 1440/768/390, `docs.html` estable en 14/18, cero desbordamiento en las 18 combinaciones, R01–R06 limpias, simetría completa, 31/31 bundles.

---

## [4.7.0] — 2026-08-31

Rediseño **sin tocar una línea de HTML**: todo sale de CSS moderno —subgrid, container queries, contadores y máscaras— sobre el marcado que ya había.

### Added

- **Subgrid en las tarjetas de característica.** Las tarjetas de una misma fila comparten ahora la rejilla del contenedor, así que icono, título y cuerpo se alinean entre columnas aunque un título ocupe dos líneas y el de al lado una. Verificado: los tres títulos de la primera fila arrancan en 1650 px y los tres cuerpos en 1739.
- **Container query en la rejilla de tarjetas.** La tarjeta ajusta su relleno según el ancho de SU contenedor, no el de la ventana: la misma tarjeta se comporta bien en una rejilla de tres y en una de una sin media queries nuevas.
- **Numeración de sección con cota**, con contadores CSS: `SEC 01`, `SEC 02`… en versalita monoespaciada sobre una regla que cruza la columna, con un tope vertical al final. Es un `::before` y un `::after` de la cabecera; el HTML no cambia y el número se recalcula solo si se reordenan las secciones.
- **Figura técnica en el hero.** El hueco de la derecha —el hero era una columna centrada con media pantalla vacía— lleva un alzado acotado de la pila de `@layer`: siete barras, las tres primeras rayadas a 45° como un corte de sección, línea de cota con flechas, tirantes a cada barra, marcas de registro y marcas de esquina de hoja. Va como **máscara**, no como imagen, así que la tiñe un token y sigue al modo claro/oscuro sola. Es decorativa: vive en un `::after` y no la ve un lector de pantalla. Solo aparece a partir de portátil.
- `--component-pill-gap`: hueco entre el icono y el texto de una píldora. No existía, así que cualquier `.atom-icon` dentro de una píldora se pegaba a la primera letra.
- `--semantic-color-state-warning-text`, separado del ámbar de relleno.
- Valores por defecto para los doce `--component-docs-badge-*`.

### Fixed

- **La escala de puntuación de `why-syx.html` tenía un peldaño que no cumplía AA.** `blue-400` es la zona muerta de la rampa: 3,79:1 con blanco y 4,35:1 con tinta —no pasa con NINGÚN color de texto— y el paso 4 estaba justo ahí. En claro el 4 sube a `blue-500` (6,76:1) y el 5 a `blue-700` (10,86:1); en oscuro suben a `blue-300` (7,38:1) y `blue-200` (10,54:1). El comentario del fichero afirmaba "todos por encima de 4,5:1" y era falso; ahora dice el peor caso medido.
- **El ámbar de estado como TEXTO daba 3,2:1** sobre claro, y lo usaban la etiqueta y el mensaje de `mol-form-field--is-warning`. Sirve como relleno, no como tinta: el texto tiene ahora su propio tono (5,21:1) y se cae al de siempre si un tema no lo define.
- **Un `<code>` con `.syx-text-white` quedaba en 1,16:1.** La pastilla trae su propia pareja fondo+tinta y la utilidad solo cambiaba la tinta: blanco sobre pastilla pálida. Dejarla transparente tampoco valía —en oscuro las baldosas de color son claras—, así que la pastilla reafirma su pareja y se lee sobre cualquier baldosa, en los dos modos.
- **Los doce tokens `--component-docs-badge-*` vivían solo dentro de `syx-sketch`.** `docs.html` con cualquier otro tema se quedaba con las insignias de capa sin pintar. Ahora tienen valor por defecto en la capa de componente, hecho con roles semánticos.
- **La cota de la sección 02 se quedaba corta.** La dibuja el `::before` de la cabecera, y la cabecera de `org-home-tokens` llevaba `max-width: 52rem`: la regla medía 832 px mientras las de las demás secciones cruzaban 1200. La medida de lectura pasa a los hijos de texto; la cabecera cruza la columna entera.

### Notes

Sobre el `::after` del hero hubo dos fallos que conviene dejar escritos, porque los dos son sutiles:

- El `display` estaba en el bloque de la media query y la regla base se emitía **después** con la misma especificidad (0,1,1), así que ganaba siempre y la figura se quedaba en `none`. Ahora el breakpoint se anida dentro de la propia regla y el orden de origen deja de importar.
- `grid-row: 1 / -1` **no** abarca la rejilla: la línea `-1` es el final de la rejilla EXPLÍCITA, y aquí solo hay columnas declaradas. Con las siete filas implícitas, `-1` resolvía a la línea 1 y la figura ocupaba una sola fila.

Contraste verificado sobre píxeles renderizados, en claro y oscuro, a 1440 / 768 / 390: `home.html` y `why-syx.html` a **0 fallos en las seis combinaciones**; `docs.html` baja de 19 a 14 en claro y se queda en 18 en oscuro. Cero desbordamiento horizontal en las 18 combinaciones. R01–R06 limpias, simetría claro/oscuro completa (167 tokens), 31/31 bundles.

El lector de contraste de esta tanda también se corrigió: tomaba el color modal de la caja entera, y para un elemento recortado por un contenedor con `overflow` muestreaba zona no pintada, dando falsos 1,00:1. Ahora recorta contra cada ancestro con `overflow` antes de muestrear.

---

## [4.6.1] — 2026-08-31

### Fixed

- **El modo claro forzado estaba roto.** El bloque de oscuro redefine **166 tokens** y `:root[data-theme="light"]` solo revertía **17**. Consecuencia: con el sistema operativo en oscuro, pulsar el toggle a claro dejaba la página a medias —fondo blanco, pero telón del hero, tarjetas, píldoras, chips de código y botones todavía en valores de oscuro—, ilegible. Solo se veía el diseño claro real si el sistema ya estaba en claro, así que quien tuviera el equipo en oscuro nunca llegaba a verlo.

  El arreglo es estructural, no un parche: los valores claros dependientes de modo salen a un `@mixin syx-sketch-light-tokens`, simétrico al de oscuro, y se aplican en dos sitios — `:root` (estado por defecto) y `:root[data-theme="light"]` (elección explícita). Una sola fuente para los dos.

- `--component-pill-dark-bg`, `-color` y `-border-color` se referenciaban desde `_pill.scss` pero nunca llegaron a declararse, así que `.atom-pill--dark` se quedaba sin fondo en modo claro.

### Added

- **`scripts/check-theme-symmetry.js`** (`npm run check:themes`, incluido en `npm run check`). Compara token a token el bloque claro y el oscuro de cada tema y falla si el oscuro cambia algo que el claro forzado no revierte. Ninguna regla R01–R08 detectaba esto: token a token, todo era válido; el fallo estaba en lo que *faltaba*.

---

## [4.6.0] — 2026-08-31

Recorrido comparando claro y oscuro tramo a tramo. El modo oscuro no estaba mal de contraste —eso ya se había medido— sino de **estructura**: todo se aplanaba contra la página.

### Fixed

- **El modo oscuro no tenía escalera de elevación.** Las tarjetas usaban `bg-primary`, o sea EL MISMO color que la página, y las secciones alternas quedaban más claras que las tarjetas: la jerarquía estaba plana y, a ratos, invertida. En claro el lenguaje se sostiene solo con el trazo —papel blanco, caja dibujada encima—, pero en oscuro una línea gris sobre fondo gris no separa nada. Ahora la profundidad viene de la luminosidad: página 0.221 → sección alterna 0.265 → tarjeta 0.305 → franja CTA 0.355, con los bordes un paso más claros y la sombra dura aclarada para que el "papel levantado" se lea igual que en claro.
- **La franja del CTA se fundía con la página.** En claro es la isla oscura sobre papel blanco; en oscuro el salto de luminosidad disponible es mucho menor, así que además de subir al escalón más alto lleva un trazo de 2 px arriba y abajo.
- **`atom-pill--dark` usaba el rol `inverse`** — tercera aparición del mismo patrón, tras `.atom-code` y `.syx-bg-dark`. El "inverso" de una página oscura es claro, así que una píldora llamada *dark* salía CLARA sobre fondo oscuro.
- **Las píldoras `warning` y `danger` no tenían adaptación a oscuro** y conservaban su tinte claro: en `docs.html` los chips `ORG` y `PAGE` se leían como pegatinas encendidas sobre la tabla oscura.
- **El check del selector de tema era negro sobre círculo negro** en modo oscuro: `--component-theme-card-check-bg` apuntaba a `bg-primary`. El círculo se pinta sobre la muestra de color de la tarjeta, no sobre la página, así que ahora es un valor literal.
- **El chip de código en línea desaparecía dentro de las tarjetas** una vez subidas: quedaba al mismo tono. Sube un escalón más y se tiñe de azul.
- `.syx-bg-dark` seguía apuntando a `bg-inverse` (la corrección de 4.4.0 no llegó a aplicarse por un reemplazo fallido en silencio).

### Notes

Contraste final, verificado sobre píxeles renderizados: `home.html` y `why-syx.html` a **0 fallos en claro y en oscuro**; `docs.html` en 19/17, todos en los cuadrados de muestra que documentan las propias utilidades. Cero desbordamiento horizontal en las 12 combinaciones de página × anchura. R01–R04 a 0, 31/31 bundles.

---

## [4.5.0] — 2026-08-31

Todo lo de esta versión sale de recorrer el sitio a mano, pantalla por pantalla, en escritorio, tablet y móvil, y de usarlo: abrir el menú, cambiar de tema, tabular, pasar el ratón.

### Fixed

- **Los iconos medían 8×8 px en móvil.** `--component-icon-size-*` apuntaba a `--semantic-space-component-*`, que es una escala FLUIDA de 8–16 px. Los comentarios ya decían 16/24/32/40; ahora los valores lo cumplen. Los iconos del menú móvil eran motas.
- **La escala tipográfica grande no era fluida.** El paso `4xl` iba de 61 px a 68,7 px: un 12 % de recorrido entre un móvil de 390 px y un monitor de 1440. Un h1 de 61 px en una columna de 350 px no cabía y se salía del contenedor. Ahora `4xl` va de 40 a 67 px, `3xl` de 34 a 51 y `2xl` de 30 a 41. Los pasos pequeños no se tocan: ahí el rango corto era correcto.
- **`word-break: break-word` en los hijos del grid** partía palabras por la mitad aunque cupieran enteras en la línea siguiente ("Theme Architect / ure"). Es un valor obsoleto que se comporta como `overflow-wrap: anywhere`. Sustituido por `word-break: normal` + `overflow-wrap: break-word`, que solo parte cuando no hay alternativa.
- **Las tablas se comprimían en vez de hacer scroll.** Sin `min-width`, el navegador estrujaba las columnas hasta dejarlas en una palabra por línea antes de permitir desplazamiento. Con un suelo de 44rem la tabla mantiene su forma y el contenedor se desplaza. Añadido además un aviso visual de scroll con el truco de sombras de `background-attachment: local`, que aparece y desaparece solo, sin JavaScript.
- **Los badges de paso (01–04) se estiraban a 292 px** en móvil: como hijos de un grid de una sola columna pasaban de ser un chip de 28 px a una barra a todo lo ancho. `justify-self: start`.
- **La clase del `<body>` no seguía al tema.** Al cambiar de tema, `body` y hoja de estilos se contradecían. También `data-syx-theme` del `<html>` seguía diciendo `example-01` en las tres páginas.
- **`docs.html`: cinco enlaces equivalentes con cinco tratamientos de botón distintos** (relleno azul, relleno menta, dos contornos de colores y otro contorno). Unificados. Contadores a 7 temas.
- El comando de compilación del CTA de la home seguía apuntando a `example-01`.

### Notes

Dos cosas que parecían fallos y no lo eran, comprobadas antes de tocar nada: el scrim del menú móvil **sí funciona** (muestreo de píxeles: 126,126,126 = blanco al 50 %), y el "negro" bajo el theme-builder en las capturas es un artefacto de fotografiar a página completa un layout de `100vh`, no contenido perdido. Los botones del hero en móvil miden 190 y 191 px: la diferencia que parecía haber era la sombra.

`theme-builder.html` usa su propio tema y queda fuera de este trabajo. `example-03` es un tema oscuro con serif por diseño, pero le faltan los ficheros de Playfair Display en `fonts/`, así que cae a Georgia sin avisar — mismo caso que Inter en los demás `example-*`.

---

## [4.4.0] — 2026-08-31

### Added

- **`docs.html` y `why-syx.html` usan el tema Blueprint.** El sitio dejaba de ser coherente en cuanto pulsabas "Docs".
- **Tarjeta del tema Blueprint** en la rejilla de temas de la home, con muestra propia (papel + retícula, la única sin degradado). Contadores actualizados a 7 temas y tarjeta activa desacoplada de `example-01`.
- **`main` y enlace de salto en `home.html`.** Las otras dos páginas ya los tenían.
- **Utilidades que faltaban y se usaban igualmente:** `.syx-text-white`, `.syx-text-gray`, `.syx-text-muted`, `.syx-bg-white`, `.syx-bg-dark`, `.syx-bg-gray-50/100/200`, `.syx-font-bold`, `.syx-font-medium`. `docs.html` las invocaba 100+ veces sin que existieran.
- **Tokens de sintaxis del código** (`--component-code-syntax-*`), **de botón deshabilitado** (`--component-button-disabled-*`), **de badge de docs**, **de escala de puntuación** y de **columna de contenido** (`--component-section-padding-inline/-block`).

### Changed

- **Pasada de diseño sobre el tema:** hero y cabeceras de sección alineados a la izquierda dentro de una columna de 75rem centrada; escala de espaciado de layout ampliada (el sistema ya separaba layout de componente para esto, así que las secciones respiran el doble sin inflar los componentes); titulares de sección un punto por debajo para que el hero mande; rejilla de temas de 5+1 a 4+3.
- **Escala 1–5 de `why-syx.html`**: de cinco colores distintos con texto blanco (2,45:1 en el peor caso) a una secuencial de un solo tono, que se lee por intensidad y funciona en escala de grises. La rampa se invierte en modo oscuro, porque sobre fondo navy lo intenso es lo claro.
- **Badges de capa de `docs.html`**: de cuatro colores HSL sueltos a una secuencia neutro → azul creciente que sigue la jerarquía real.
- **Breakpoints primitivos en `em`**, para cuadrar con `$syx-breakpoints`, que ya lo estaba.
- **Colores de estado en modo oscuro** subidos de luminosidad: `dark-mode-tokens()` los deja intactos a propósito, lo cual es correcto para un fondo pero no para utilidades como `.syx-text-error`, que los usan como color de texto (2,83:1 sobre navy).

### Fixed

- **`--semantic-color-disabled-bg` y `--semantic-color-disabled-border` no existen.** Una custom property inexistente invalida la declaración entera, así que el botón deshabilitado con relleno quedaba en fondo transparente con texto blanco: **invisible sobre página clara, en los 7 temas**.
- **El bloque de código se invertía en modo oscuro.** `.atom-code` usaba `--semantic-color-bg-inverse` / `-text-inverse`; en una página oscura el "inverso" es claro, así que el bloque se volvía blanco y los colores de sintaxis desaparecían. Mismo fallo en `.syx-bg-dark`.
- **Los colores de sintaxis salían de los roles de marca** (primary/secondary/tertiary), pensados para el fondo de la página, no para el del código. Con un tema de marca oscura, `--val` era el mismo navy del fondo.
- **`example-01`: seis tokens semánticos con la luminosidad clavada en `0.60`** (3 fondos + 3 bordes), en contra de sus propios comentarios. El `<body>` salía gris medio. Corregir esos seis valores elimina 319 de los 400 fallos de contraste de `docs.html`. Los `*-500` de la capa de primitivos SÍ están a 0.60 a propósito y no se han tocado.
- **La cabecera anulaba el anillo de foco** (`outline: none` en sus cuatro reglas `:focus-visible`), dejando solo un subrayado idéntico al hover y por debajo del área que pide WCAG 2.2 (2.4.11). El anillo va ahora en reglas de foco propias, no compartidas con `:hover`.
- **Sliders del theme-builder con 4 px de área de pulsación** (WCAG 2.5.8 pide 24) y sin foco visible.
- `.syx-skip-link` y `--semantic-color-border` (token inexistente) en los estilos embebidos de `docs.html`.
- Los dos selectores de tema de `docs.html` daban nombres distintos a los mismos temas.

### Notes

Contraste verificado renderizando y muestreando los píxeles reales de cada caja, no leyendo el CSS: es la única forma de ver fondos pintados por `::before`, degradados y retículas. Resultado en las tres páginas del tema: **620 → 38 fallos**; `home.html` y `why-syx.html` a **0** en claro y en oscuro. `theme-builder.html` usa su propio tema y queda fuera de este trabajo (78 fallos sin tocar).

**Corrección a la auditoría previa:** el hallazgo de WCAG 1.4.4 (la cabecera desbordando con el texto al 200 %) era un **falso positivo**. Se simuló con `html{font-size:32px}`, que no mueve la base `em` de una media query. Con el tamaño de fuente por defecto del navegador a 32 px —el caso real— la nav colapsa a hamburguesa y el desbordamiento es 0. Igualmente, el aviso de que `example-02…05` compartían el bug de luminosidad era **incorrecto**: solo afecta a `example-01`.

---

## [4.3.0] — 2026-08-31

### Added

- **Tema `syx-sketch` ("Blueprint")** — nueva dirección visual del sitio, ahora el tema por defecto de `home.html`. Papel claro, trazo de tinta, sombra sólida sin difuminado, radios casi nulos, cero degradados decorativos y retícula de papel milimetrado. Paleta del portfolio de José Luis Pizarro en OKLCH (azul eléctrico `#1E3AFF` primario, menta `#3BC9A7` secundaria). Tipografía: Space Grotesk en las 5 variables. Incluye `setup.scss` y los 5 bundles.
- **Capa de tokens de movimiento** (`semantic/_motion.scss`) — `--semantic-duration-{instant,fast,base,slow}`, `--semantic-easing-{standard,out,in-out,linear}` y el anillo de foco (`--semantic-focus-ring-{width,offset,style}`), con guarda `prefers-reduced-motion`. Hasta ahora cada componente escribía sus propias duraciones (`0.15s` / `0.2s` / `0.25s` / `0.3s`) y ningún tema podía intervenir en el ritmo.
- **Sombras duras y retícula** (`semantic/_shadows.scss`) — `--semantic-shadow-hard{,-sm,-lg}` y `--semantic-bg-grid`, apagada por defecto (`--semantic-bg-grid-color: transparent`).
- **Escala de z-index** (`semantic/_spacing.scss`) — `--semantic-z-index-*`, para sustituir literales como el `9999` del skip-link.
- **Tokens de componente nuevos**: `components/_cards.scss` (feature-card, theme-card, code-snippet), `_pills.scss` (pill, feature-icon), `_surfaces.scss` (blockquote, hr, code, tabla base) y `_sections.scss` (organismos `home-*`: telón del hero, fondo del CTA, capas, diagrama de tokens, footer). 316 tokens registrados en `tokens.json`.
- **`scripts/build-lucide-tokens.js`** — regenera los tokens de icono Lucide incrustando los SVG como data URI.

### Changed

- **Los iconos se pintan con `mask-image` + `background-color: currentColor`**, no con `background-image`. Antes eran SVG externos con el color dentro del fichero: siempre negros, invisibles sobre fondo oscuro en los 6 temas. Los modificadores `--color-*` pasan de `filter:` (aproximaciones calculadas a ojo) a color exacto vía `--component-icon-color`.
- **Iconos Lucide incrustados como data URI** (~17 KB). Chrome bloquea una máscara SVG de otro origen y con `file://` cada fichero es un origen opaco: el sitio abierto en local se quedaba sin iconos. Los SVG de `img/icons/lucide/` siguen siendo la fuente de verdad.
- **Atoms, molecules, organisms y base reconectados a tokens**: sombras, radios, bordes, duraciones, anillos de foco y paletas de variante dejan de estar escritos a mano. Los valores por defecto reproducen el aspecto anterior, así que `example-01…06` no cambian.
- Cabecera de `_icon-lucide.scss`: la licencia de Lucide es **ISC**, no Apache 2.0.

### Fixed

- **Ningún `bundle-*.scss` compilaba, en ninguno de los 6 temas.** `themes/_shared/_core.scss` y los `_shared/bundle-*.scss` no importaban nada (los mixins se resuelven en el fichero que los declara), y además `_core.scss` invocaba 13 helpers eliminados al migrar las clases `.syx-*` a `utilities/`. Los 30 bundles existentes compilan ya; con los 5 nuevos, 31 de 31.
- **R03** — última `transition:` en crudo (`organisms/_home-tokens.scss:66`). R01–R04 quedan a 0 violaciones.
- **R01** — 12 primitivos usados dentro de `organisms/_home-layers.scss` y 24 valores `oklch()` en `molecules/_theme-swatch-card.scss`.
- Prefijo no oficial `--mol-*` (R07) en `_btn-group.scss` y `_label-group.scss` → `--component-*`.
- Valores de custom property partidos en varias líneas: invisibles para cualquier parser por líneas, incluido `syx-validate.js` (R06).
- `atoms/_code.scss` usaba `--semantic-border-radius-md`, que no existe en la escala (sm / default / lg / xl / 2xl) y resolvía a 0.
- `base/_reset.scss`: dos `box-shadow: 0 0 0 rgb(255,255,255)` sin efecto en `a:focus` y `button:focus`.
- `atoms/_breadcrumb.scss` tomaba su color de foco de `--component-form-field-border-focus` (acoplamiento indebido a formularios).

### Known issues

- **`example-01…05`: la luminosidad de varios tokens está fijada a `0.60`.** Afecta a `bg-secondary`, `bg-tertiary`, `bg-inverse` y a los tres `border-*`. Los comentarios contradicen los valores (`// deep indigo-black` sobre un gris medio). Consecuencia visible: el `<body>` de esos temas se pinta gris medio. No corregido para no alterar temas fuera del encargo.
- `example-01…06` declaran `@font-face` de **Inter**, pero `fonts/` solo contiene Space Grotesk y Syne: la fuente cae al system font sin avisar.

---

## [4.2.0] — 2026-04-03

### Added

- **`CLAUDE.md`** — tool-specific entry point for Claude Code; loads `AI_GUIDELINES.md`, contracts layer, and routes to the mode system
- **`AGENTS.md`** — agnostic entry point for OpenAI Codex, Cursor, GitHub Copilot, Windsurf and any other AI tool; self-contained with base rules, token tier contract, and workflow references
- **`_agents/modes/` — mode system (6 modes):**
  - `ux.md` — UX consultant mode: component selection, semantic HTML, accessibility, interaction states. Never writes SCSS.
  - `ui.md` — Senior SCSS developer mode: token-compliant code generation, pre-flight contract checklist, mixin enforcement
  - `token.md` — Token architect mode: 4-tier token design, naming conventions, `tokens.json` registry management
  - `theme.md` — Theme designer mode: OKLCH scale generation, `_theme.scss` authoring, dark mode inversion rules, mandatory surface token checklist
  - `audit.md` — QA reviewer mode: full R01–R08 inspection, structure/naming/mixin compliance, structured verdict reports
  - `migrate.md` — Migration specialist mode: legacy variable resolution using `lint-contract.json`, per-variable impact analysis and replacement workflow
- **`_agents/modes/README.md`** — mode system documentation with activation syntax, boundary definitions, and recommended multi-mode workflow

### Changed

- **`home.html` — AI First section:**
  - "Agent-native workflows" card updated to list all 4 workflows by name and document the mode system with all 6 prefixes
  - "AI-native documentation" card updated to feature `AGENTS.md` and `CLAUDE.md` as primary entry points with tool-agnostic framing
- **`README.md`** — version badge → 4.2.0, Status section and docs table updated to reflect new files

---

## [4.1.0] — 2026-03-03

### Added

- **AI First contracts layer** (`contracts/`) — machine-readable validation surface:
  - `contracts/rules.json` — 4 enforceable rules (R01–R04) with allowedIn/exceptions
  - `contracts/lint-contract.json` — last validation output (violations, phantom tokens, legacy vars with keep/migrate/kill classification)
  - `contracts/validation-report.md` — human-readable audit report
  - `contracts/usage-map.json` — token usage frequency across SCSS files
- **`scripts/syx-validate.js` v2** — unified validation script; cross-checks runtime CSS vs `tokens.json`, enforces R01–R04, classifies 279 legacy vars, generates all contracts in one pass (`--report` flag)
- **`component-registry.json`** — machine-readable component inventory (atoms, molecules, organisms)
- **`_agents/workflows/`** — agent-native workflow files: `/create-component`, `/create-theme`, `/audit-tokens`, `/update-changelog`
- **`--semantic-font-weight-black`** — new semantic token (`font-weight: 900`) for hero/display text in `_typography.scss`
- **`--semantic-color-state-{focus,success,error,warning,info}`** — state feedback aliases added to `_colors.scss`
- **`--semantic-color-border-focus`** — focus border alias added to `_colors.scss`
- **`--component-form-field-min-height`** — canonical token added to `tokens.json` (replaced deprecated `--component-form-field-height`)
- **`home.html` — AI First section** — new `#ai-first` section with 6 feature cards, validation badge, and nav links (desktop + mobile)

### Changed

- **R01 rule re-scoped** — `--primitive-*` ban now correctly excludes `scss/abstracts/`, `scss/themes/`, `scss/base/`, `scss/utilities/`, `scss/pages/` and intentional palette-tint files (`_feature-icon`, `_pill`, `_code-snippet`, `_home-layers`)
- **Atoms migrated to semantic tokens** — `_breadcrumb`, `_check`, `_code`, `_pill`, `_radio`, `_list`, `_pagination`, `_stat-counter`: all primitive typography/color tokens replaced with semantic equivalents
- **Organisms migrated** — 34 pattern replacements across `_home-*` and `_site-header.scss` (font-weight-black, font-size-sm, font-size-xs, letter-spacing-wide, font-family-mono)
- **`_site-header.scss` R04 fixes** — raw `position: sticky/fixed` replaced with `@include sticky()` / `@include fixed()` SYX mixins
- **`AI_GUIDELINES.md`** — rewritten with contracts layer reference table, R01–R04 rules, new semantic token tables, agent workflows, and updated mixin cheatsheet (now includes sticky/fixed)
- **`README.md`** — version badge → 4.0.0, AI First added to features list and docs table, status updated to March 2026

### Fixed

- **R02 (!important) violation** — `display: none !important` removed from `_site-header.scss:194`
- **R03 (raw transition:) violations** — `_accessibility.scss` and `_reset.scss` correctly excluded as architectural exceptions
- **R04 violations** — `_display.scss` utility classes (`syx-pos-*`) and `_accessibility.scss` skip-link correctly excluded

### Validation result

```
✅ R01 — Primitive tokens in components:  0 violations
✅ R02 — !important usage:                0 violations
✅ R03 — Raw transition::                 0 violations
✅ R04 — Raw position::                   0 violations
⚠️  R06 — 1 phantom token (pending npm run build)
Result: ⚠️ PASSED WITH WARNINGS
```

---

## [3.0.4] — 2026-02-26

### Added

- **`home.html`** — New landing page for the SYX Design System showcasing the architecture, tokens, and thematic capabilities.
- **`why-syx.html`** — New competitive analysis page evaluating SYX against Tailwind CSS, Material UI, Chakra UI, and Ant Design across 7 enterprise sectors and disciplines by an expert committee.
- **Organisms expansion** — Added 8 major organism components specifically for the documentation site (`org-home-hero`, `org-site-header`, `org-home-footer`, etc.).

### Changed

- **Unified Documentation** — Consolidated `docs-foundation`, `docs-components`, etc., into a single, unified `docs.html` page fully translated into English.
- **Component Inventory Update** — Reflected the new reality of the system across documentation constraints (20 atoms, 7 molecules, 8 organisms).
- **Navigation** — Implemented a modern, responsive navigation drawer and desktop header with theme switcher and dark mode persistence across `home.html`, `docs.html`, and `why-syx.html`.

---

## [3.0.3] — 2026-02-26

### Fixed

- **`line-height` bug in 10 utility classes** — `.syx-font-size-1..5` (`_font-sizes.scss`) and `.syx-font-scope-1..5` (`_fonts.scss`) were setting `line-height: var(--font-size-X)` — equal to the font size itself, producing zero vertical rhythm. Now uses inverse-scaled unitless primitives: small sizes → `var(--primitive-line-height-normal)` (1.5), mid → `var(--primitive-line-height-snug)` (1.2), largest → `var(--primitive-line-height-tight)` (1). The `calc(N% + var(--font-size-X))` pattern in responsive blocks was also removed from `line-height` (percentage operand on a dimensional value produces incorrect results).
- **Universal `* { color }` selectors removed from `_backgrounds.scss`** — Four instances of `* { color: … }` in `.syx-bg-color-black` and `.syx-bg-color-primary` blocks replaced by direct `color` on the container element. CSS cascade handles natural inheritance; components with their own color tokens are unaffected.
- **Breakpoints standardised to `em` across 5 files** — 21 occurrences of `min-screen(Npx)` replaced with `em` equivalents (768px→48em, 1024px→64em, 1280px→80em, 1440px→90em) in: `_backgrounds.scss`, `utilities/_text.scss`, `utilities/_display.scss`, `base/helpers/_spacers.scss`, `layout/grids/_grid.scss`.
- **`atom-table--resp` standalone selector added to `_table.scss`** — The `&--resp` modifier was only available nested inside `.atom-table`. A standalone `.atom-table--resp` selector was added (outside the block) so a wrapper `<div>` can use the class without also needing the base `atom-table` class.
- **`index.html` accessibility QA** — Full WCAG AA audit applied:
  - `<div id="main-content">` promoted to `<main>` landmark
  - Check, Switch and Radio groups wrapped in `<fieldset>` + `<legend>`
  - `scope="col"` added to all `<th>` elements; `aria-label` added to `<table>`
  - Generic IDs (`i1–i4`, `c1–c3`, `s1–s3`, `r1–r3`) renamed to descriptive values
  - `type="button"` added to all `<button>` elements in pagination and `mol-btn-group`
  - Decorative Lucide icons receive `aria-hidden="true"`; meaningful icons receive `role="img"` + `aria-label`

---

## [3.0.2] — 2026-02-25

### Fixed

- **`@layer` order declaration hoisted to `universal-values()`** — The canonical `@layer syx.reset, syx.base, …` declaration was previously placed directly inside entry-point files (`styles-core.scss`, `styles-theme-*.scss`). It is now emitted as the **first CSS rule inside `universal-values()`** in `themes/_base/_universal.scss`. This guarantees it appears at the top of the compiled output before any `@include` call emits component CSS, regardless of which entry point is compiled.
- **`base/_elements.scss` wrapped in `elements-base()` mixin** — Previously the `@layer syx.base { … }` block was at module top-level, causing it to be emitted during the `@use` phase. Now correctly wrapped in `@mixin elements-base($theme: null)` and called explicitly from each entry point via `@include elements-base($theme)`.
- **`.syx-theme-switcher` moved inside `org-navbar()` mixin** — The `.syx-theme-switcher` block was a standalone top-level block outside the mixin in `organisms/_navbar.scss`. Moved to the correct position inside `org-navbar()`.
- **Duplicate `@layer` declarations removed** — Entry points (`styles-core.scss` and all `themes/example-0X/setup.scss`) had a redundant `@layer` order declaration that is now exclusively owned by `universal-values()`.
- **Documentation updated** — `themes/README.md`, `themes/_template/README.md`, and `CHANGELOG.md` corrected to reflect the new `@layer` declaration location and `elements-base()` mixin pattern.

---

## [3.0.1] — 2026-02-24

### Fixed

- **`@layer` audit — complete layerization** — Two critical cascade inconsistencies resolved:
  1. **Rogue layer declaration removed** — `scss/base/_reset.scss` declared a conflicting `@layer syx.reset, syx.base, syx.components, syx.utilities` stack with a non-existent `syx.components` layer. Removed. The canonical `@layer` order declaration is now hoisted as the **first CSS rule inside `universal-values()`** in `themes/_base/_universal.scss`, so it always precedes any component CSS emitted by `@include` calls.
  2. **All components now wrapped in `@layer`** — Every atom (×15), molecule (×5), organism (×4), and the layout grid were producing unlayered CSS, floating above the layer system. All now emit CSS inside their respective `@layer` block (`syx.atoms`, `syx.molecules`, `syx.organisms`, `syx.base`).
- **`base/_elements.scss` now wrapped in `elements-base()` mixin** — Element defaults (`ul`, `table`, `p`, `a`, `blockquote`, `hr`, `code`, `pre`) were the last remaining unlayered block. Now wrapped in `@mixin elements-base($theme: null) { @layer syx.base { … } }` and explicitly called from every entry point with `@include elements-base($theme)`. This prevents premature CSS emission during the `@use` phase.
- **All 6 helper mixins confirmed in `@layer syx.utilities`** — `_backgrounds`, `_dimensions`, `_font-sizes`, `_fonts`, `_icons`, `_spacers` all already had the correct wrapper (no change needed, documented for clarity).

### Changed

- **`scss/CONTRIBUTING.md` — component template updated** — New component template now includes `@layer syx.atoms { }` wrapper so any new component follows the correct pattern by default. Checklist item added: "Mixin body wrapped in `@layer syx.{layer} { ... }`".

---

## [3.0.0] — 2026-02-24

### Added

- **Utility system overhaul** — All generic helpers migrated into a unified `scss/utilities/` layer. New utility files: `_backgrounds.scss`, `_borders.scss`, `_display.scss`, `_embed.scss`, `_flex.scss`, `_images.scss`, `_sizing.scss`, `_spacing.scss`, `_text.scss`, `_visibility.scss`. Scoped under `@layer syx.utilities`.
- **`docs-why-syx.html`** — New documentation page: competitive analysis of SYX vs Tailwind CSS, Material UI, Chakra UI, and Ant Design across 7 enterprise sectors.
- **`docs-developer-guide.html` — HTML Setup section** — Documents the required `<body class="syx syx--theme-example-*">` pattern, 5 theme reference table, and `syx--page-*` modifier convention.
- **Full `</head>` + `<body>` structure** — All 6 `docs-*.html` files now have explicit `</head>` and `<body class="syx syx--theme-example-01">` tags.
- **Grid system improvements** — `layout-grid__nested` double-padding fix; new `--no-pad` modifier for nested grids.

### Changed

- **Body class convention standardised** — All project HTML files now use `syx syx--theme-example-XX` on `<body>`. Page-type modifiers migrated from `page-*` to `syx--page-*` prefix (`test-01.html`, `test-02.html`, `text-03.html`).
- **"Codymer" theme renamed to "example-02"** — All references across SCSS files, documentation, and HTML removed. `_header.scss` `@if` guard, token comments, `_theme-config.scss` map, and `ARCHITECTURE.md` examples updated.
- **Deprecated helpers removed** — `scss/base/helpers/` folder cleaned. Generic helpers now covered by the utility layer. Theme-specific helpers (`_syx-layer.scss`, `_backgrounds.scss`) retained and modernised.
- **`scss/GETTING-STARTED.md`** — Quick-start HTML snippet updated to include the required body classes.
- **`scss/ARCHITECTURE.md`** — Updated to reflect the unified utility system, removed Codymer references, updated theme list.
- **`TOKEN-GUIDE.md`** — Mixin example updated: `theme-codymer` → `theme-example-02`.

### Removed

- All `scss/base/helpers/` deprecated partial files (covered by utilities).
- Every remaining reference to the internal name "Codymer" from functional code and documentation.

---

## [2.0.1] — 2026-02-19

### Added

- **`styles-core.scss` / `styles-core.css`** — Minimal production bundle. Excludes all documentation and showroom components (`atom-specimen`, `atom-swatch`, `atom-code`, `mol-demo`, `org-documentation-layout`, `org-content-columns`, `pages/*`). **138 KB** without PurgeCSS, **~110 KB** after.
- **PurgeCSS integration** — `postcss.config.js` + `@fullhuman/postcss-purgecss`. New scripts: `build:prod` (all themes + purge), `build:core` + `purge:core` (minimal bundle). Output to `css/prod/`.
- **`demo-bundle-weight.html`** — Real-weight reference page for the core bundle. Shows live components using `styles-core.css` only.
- **`_template` neutral theme (Sección 3)** — The `_template/_theme.scss` now defines a full set of neutral semantic token overrides specifically for buttons and forms: slate primary, system-ui fonts, standard blue links, 6px border-radius, accessible focus shadow. Ready to use as a production starting point.
- **`scss/themes/_shared/_bundle-core.scss`** — Shared mixin `syx-bundle-core()` that defines the production component set.

### Changed

- **`_template/_theme.scss`** — Now includes a "Sección 3" block overriding `--semantic-color-*`, `--semantic-font-family-*`, `--semantic-border-radius-*`, and `--semantic-shadow-focus` with neutral, brand-agnostic values.
- **`package.json`** — Added `build:core`, `purge:core`, `build:prod`, `purge:*` scripts. Uses `npx postcss` for cross-platform compatibility.

### Fixed

- **Sass deprecation warnings** — Replaced all deprecated `if()` function usage with `@if/@else` in `_directional.scss`, `_font.scss`, `_triangle.scss`, and `_theme-config.scss`.

---

## [2.0.0-beta] — 2026-02-18

### Added

- **`@layer` granular stack** — `syx.reset → syx.base → syx.tokens → syx.atoms → syx.molecules → syx.organisms → syx.utilities`. Utilities always win without `!important`.
- **Dark mode** — Dual activation: `@media (prefers-color-scheme: dark)` + `[data-theme="dark"]`. Persists in `localStorage`. Syncs with OS changes.
- **Accessibility utilities** — `.syx-sr-only`, `.syx-sr-only-focusable`, `.syx-skip-link`, `.syx-motion-safe` added to `_a11y.scss`.
- **`color-mix()` hover tints** — Button hover states now use `color-mix(in srgb, ...)` for dynamic tints without hardcoded values.
- **Card molecule** — `.syx-card` migrated from atoms to molecules layer with full dark-mode support.
- **Fluid display token** — `--primitive-fluid-font-display` and `--primitive-letter-spacing-display` added.
- **Container Queries** — Cards and column layouts use `@container` for truly responsive components.
- **`package.json`** — Build scripts for all 6 themes with Dart Sass.
- **`CHANGELOG.md`** — This file.
- **`LICENSE`** — MIT license.

### Changed

- **`_btn.scss`** — All `[class*="--variant"]` attribute selectors replaced with explicit BEM class selectors (`.atom-btn--primary`, `.atom-btn--filled`, etc.) for predictable specificity.
- **`_card.scss`** — Background, border, and text colors migrated from primitive tokens to semantic tokens (`--semantic-color-bg-primary`, `--semantic-color-border-subtle`, `--semantic-color-text-tertiary`).
- **`_display.scss`** — `.syx-border` migrated to semantic tokens for dark-mode compatibility.
- **`_tables.scss`** — Table hover token corrected from `state-focus` to `state-hover-primary`.
- **Documentation** — All 8 `.md` files and 5 docs HTML files updated to reflect the current `@layer` stack, molecule count, and system state.

### Fixed

- `--component-table-state-hover-bg` was incorrectly pointing to `--semantic-color-state-focus` (focus ring color) instead of `--semantic-color-state-hover-primary`.
- `@layer` stack in docs HTML showed the old `syx.components` monolithic layer instead of the granular 7-layer stack.
- Molecule count in `ARCHITECTURE.md` was 4 (missing card).
- Project score in `README.md` was stale (86/100 → 93/100).

### Removed

- `prepros.config` — Local build tool config, not needed in the repo.
- `metas-html.txt` — Internal working file.
- `sitemap.xml` — Stale file with old domain references.
- `test-*.html` — Development test files.

---

## [1.0.0] — 2024-01-01

### Added

- Initial release of SYX Design System.
- 5 example themes with full token architecture (Primitive → Semantic → Component).
- 19 atoms, 4 molecules, 6 organisms.
- Mixin library: positioning, spacing, sizing, flexbox, typography, media queries, accessibility.
- Fluid typography with `clamp()`.
- Multi-theming via `data-theme` attribute.
- Documentation: `ARCHITECTURE.md`, `GETTING-STARTED.md`, `CONTRIBUTING.md`, `THEMING-RULES.md`, mixin README, token guide.
