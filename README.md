# SYX Design System

![License: MIT](https://img.shields.io/badge/License-MIT-7c3aed.svg)
![Version](https://img.shields.io/badge/version-5.1.0-7c3aed)
![CSS](<https://img.shields.io/badge/CSS-@layer%20%7C%20color--mix()-informational>)
![Sass](https://img.shields.io/badge/Sass-Dart%20Sass-CC6699?logo=sass)

> A modern, token-driven SCSS design system built on Atomic Design principles.  
> Zero external CSS dependencies. Dart Sass native.  
> Built by **José Luis Pizarro**

---

## Start here

| You want to… | Read | Time |
|---|---|---|
| Use SYX in a page or an app | *Quick Start* below, then `THEMING-RULES.md` | 5 min |
| Build an app on SYX with any AI agent | `npx syx-init` in the app (writes the contract to `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, Copilot's instructions and a closed `SYX-VOCABULARY.md`), then `CONSUMING.md` | 5 min |
| Change SYX itself through an AI agent | `CLAUDE.md` (Claude Code) or `AGENTS.md` (any other agent), and register the MCP server | 5 min |
| Write or change a component | `scss/GETTING-STARTED.md`, then `scss/AUTHORING-GUIDE.md` | 15 min |
| Understand why the system is the way it is | `mind-system/README.md` (precedence ladder), `docs/decisions/` | as long as it takes |

Everything else in the root is either the package itself or one of these entry points.

---

## What is SYX?

SYX is a **component-first design system** that provides:

- A **4-kind token architecture** — primitive, theme (structure: radius, focus ring), semantic, component — whose colour path is always primitive → semantic → component
- A **native SCSS mixin library** (15 files, Bourbon-philosophy, null-safe)
- An **Atomic Design component hierarchy** (Atoms → Molecules → Organisms)
- A **multi-context bundle system** (docs / app / marketing / blog per theme)
- **CSS `@layer`** for specificity management, with a single deliberate `!important` (`[hidden]`, so the attribute always hides)
- **Fluid typography** with `clamp()` on every scale step
- **AI First contracts layer** — machine-readable token registry, component inventory, automated validation (`syx-validate.js`) and agent-native workflows

---

## Quick Start

Five minutes, one bundler, one theme. Everything in this section is exercised by
`npm run check:quickstart` (see *What runs, and when*): it packs this repo, installs
it in an empty Vite project, copies the two files below **verbatim from this README**,
builds, and checks in Chromium that the tokens resolve and the tabs switch. If this
section lies, that check goes red.

### 1. Install

```bash
npm install syx-design-system
```

Each release is published with provenance, so `npm audit signatures` can check that it was built
from this repository. A tagged release also installs straight from GitHub, where the `prepare` step
builds `dist/`: `npm install github:Pizarradas/syx#v5.1.0`.

### 2. Import one theme (and the JS, only if you use tabs)

<!-- quickstart:src/main.js -->
```js
// The whole system for one theme, minified, without SYX's own site layer
import 'syx-design-system/themes/syx-sketch.css';

// Optional. Only the components with behaviour need JavaScript (see JavaScript
// below); this one gives mol-tabs click, arrow keys and Home/End.
import 'syx-design-system/js/syx-tabs.js';
```

### 3. Write the markup

<!-- quickstart:index.html -->
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Settings</title>
    <script type="module" src="/src/main.js"></script>
  </head>
  <body>
    <h1 class="atom-title atom-title--h2">Settings</h1>

    <div class="mol-tabs">
      <div class="mol-tabs__list" role="tablist" aria-label="Settings">
        <button class="mol-tabs__tab" role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1">Profile</button>
        <button class="mol-tabs__tab" role="tab" id="tab-2" aria-selected="false" aria-controls="panel-2" tabindex="-1">Notifications</button>
      </div>
      <div class="mol-tabs__panel" role="tabpanel" id="panel-1" aria-labelledby="tab-1" tabindex="0">
        <label class="atom-switch"><input class="atom-switch__input" type="checkbox" role="switch"><span class="atom-switch__slider" aria-hidden="true"></span><span class="atom-switch__label">Public profile</span></label>
      </div>
      <div class="mol-tabs__panel" role="tabpanel" id="panel-2" aria-labelledby="tab-2" tabindex="0" hidden>
        <div class="mol-alert mol-alert--info" role="status"><p class="mol-alert__title">No notifications yet</p></div>
      </div>
    </div>

    <div class="mol-btn-group">
      <button class="atom-btn atom-btn--primary atom-btn--filled" type="button">Save</button>
      <button class="atom-btn atom-btn--secondary" type="button">Cancel</button>
    </div>
  </body>
</html>
```

No classes are required on `<html>` or `<body>`: the theme is the sheet you imported.
Every component, its markup, modifiers, tokens and accessibility notes are in
[`docs.html` → Component reference](docs.html#components), generated from
`component-registry.json`.

### 4. Light and dark

Without anything else, SYX follows the operating system (`prefers-color-scheme`).
To let the user choose, set `data-theme` on `<html>`:

```js
document.documentElement.dataset.theme = 'dark';   // or 'light'; remove it to follow the OS again
```

### JavaScript

The CSS is the system; JavaScript only adds what CSS cannot. Each file is optional,
dependency-free, and imported by its package path. `package.json` declares `./js/*.js`
in `sideEffects`, so a bare import survives `vite build`, webpack and Rollup
(`check:package` fails if a new file isn't covered).

| File | For | Bare import does | For markup rendered later |
| ---- | --- | ---------------- | ------------------------- |
| `js/syx-tabs.js` | `mol-tabs` | wires every `[role="tablist"]` present on load | `import { initTabs } from 'syx-design-system/js/syx-tabs.js'; initTabs(container);` |
| `js/syx-site-nav.js` | `org-site-header` (mobile drawer) | wires every burger with `aria-controls`: inert drawer when closed, focus into it on open, Escape returns focus | `import { initSiteNav } from 'syx-design-system/js/syx-site-nav.js'; initSiteNav(container);` |
| `js/syx-toast.js` | `mol-toast` | wires close buttons and `data-duration` countdowns of toasts in the HTML, and every `[data-syx-toast]` button | `import { showToast } from 'syx-design-system/js/syx-toast.js'; showToast('Saved', { tone: 'success' });` — `initToasts(container)` for toasts rendered later |
| `js/syx-menu.js` | `mol-menu` | wires every `.mol-menu__trigger` with `aria-controls`: WAI-ARIA menu button keyboard (arrows, Home/End, typeahead, Escape/Tab return focus), `aria-expanded` kept in sync, list placed under the button | `import { initMenus } from 'syx-design-system/js/syx-menu.js'; initMenus(container);` |
| `js/syx-tooltip.js` | `mol-tooltip` | opens each `__bubble` (a `popover="hint"`) from the control that names it in `aria-describedby`/`aria-labelledby`: keyboard focus and hover, hoverable, Escape closes, placed above or below, never over the control | `import { initTooltips } from 'syx-design-system/js/syx-tooltip.js'; initTooltips(container);` |
| `js/syx-colors.js` | canvas charts (ECharts, Chart.js, D3) | nothing on the page; exposes `window.SYX.resolveColor` | `import { resolveColor } from 'syx-design-system/js/syx-colors.js'; resolveColor('--semantic-color-primary', { format: 'rgb' });` — reads the token as the page resolves it and converts `oklch()` to hex/rgb (`CONSUMING.md` → *Colours in JavaScript and canvas charts*) |
| `js/syx-char-count.js` | `mol-form-field__count` (optional textarea counter) | writes what is left of `maxlength` into every `__count` named by a field's `aria-describedby`, and announces it once typing pauses | `import { initCharCount } from 'syx-design-system/js/syx-char-count.js'; initCharCount(container);` |

Frameworks that render after load (React, Vue, Svelte…) should call the init
function after mounting instead of relying on the bare import. Without a bundler:
`<script type="module" src="node_modules/syx-design-system/js/syx-tabs.js"></script>`.

### Without a bundler

Link the same sheet the `themes/` export resolves to:

```html
<link rel="stylesheet" href="node_modules/syx-design-system/dist/syx-sketch.full.min.css" />
```

`dist/<theme>.core.min.css` is the leaner production bundle: base components, forms and
minimal layout (reset, elements, grid, the form atoms and molecules, alerts, dialogs,
disclosures, tabs and the site header). It leaves out the full Lucide icon set, the
`.syx-*` helpers and utilities and the documentation components (code, stat,
feature-icon, code-snippet, feature-card). `npm run build:dist` prints the current size
of each sheet and writes them to `dist/sizes.json` (raw, gzip, brotli); they are not
written here because a number in a README is the first thing to go stale.

### Components and theme tokens, separately

Every all-in-one sheet is two independent pieces glued together, and you can load them
apart. The components are **the same CSS for all seven themes**; a theme is only its
token sheet. Switching theme means swapping one small file:

```html
<!-- once, shared by every theme -->
<link rel="stylesheet" href="node_modules/syx-design-system/dist/syx.components.min.css" />
<!-- the theme: swap this href to change theme -->
<link rel="stylesheet" id="theme" href="node_modules/syx-design-system/dist/example-03.tokens.min.css" />
```

```js
import 'syx-design-system/components.css';        // or components/core.css (+ utilities.css)
import 'syx-design-system/tokens/example-03.css';
```

| Sheet | What it holds |
| ----- | ------------- |
| `syx.components.min.css` | Every component and the `.syx-*` utilities, with no theme tokens. Defaults that are the same in every theme travel here, inside `@layer syx.tokens`, so any theme's `:root` wins over them whatever the load order |
| `syx.components.core.min.css` | The core above, same idea |
| `syx.utilities.min.css` | The `.syx-*` helpers and utilities, to add to the core |
| `<theme>.tokens.min.css` | The theme: what it changes, light and dark, plus its `@font-face`. Works with either components sheet |
| `<theme>.tokens.all.min.css` | Every token the theme declares, unpruned |

Order does not matter: every sheet starts with the same `@layer` order statement.

**Pruned tokens.** The sheets in `dist/` only carry the custom properties their rules
can reach through `var()` (transitively), **plus the public token API: every
`--semantic-*`, always** — those are the ones to use in your own CSS, and they resolve
in every theme and mode. Unused `--component-*`, `--primitive-*` and legacy aliases are
dropped. If your CSS reads a primitive directly (`var(--primitive-color-blue-500)`) or
needs the whole set for tooling, load `<theme>.tokens.all.min.css` instead of
`<theme>.tokens.min.css`. Pruning is checked in a browser: the components rendered with
the pruned sheets and with the full showroom sheet are pixel-identical in light and dark
(`tests/browser/run.mjs --hojas`, `tests/browser/paginas.mjs`).

### Themes

Swap `syx-sketch` in the import for any of these. Same markup, same classes.

| Theme | Character | Import |
| ----- | --------- | ------ |
| `syx-sketch` | Blueprint: one brand blue, ink and cool greys (the docs default) | `syx-design-system/themes/syx-sketch.css` |
| `example-01` | Indigo / Amber — Swiss poster | `syx-design-system/themes/example-01.css` |
| `example-02` | Purple / Pink — rounded bento | `syx-design-system/themes/example-02.css` |
| `example-03` | Coral / Orange — printed magazine | `syx-design-system/themes/example-03.css` |
| `example-04` | Forest / Earth — man page | `syx-design-system/themes/example-04.css` |
| `example-05` | Midnight / Gold — art deco | `syx-design-system/themes/example-05.css` |
| `example-06` | Cyber — instrument panel | `syx-design-system/themes/example-06.css` |

`scss/themes/_template/` is the starting point for a theme of your own, not a shipped theme.

### Query the system from your own code

```js
const syx = require('syx-design-system');

syx.getToken({ token: '--component-button-primary-filled-bg', mode: 'dark' }).value;
// → 'oklch(0.740 0.133 267)'

syx.findTokenByValue({ value: 'oklch(0.498 0.282 266.24)' }).exact;
syx.getComponent({ name: 'btn' }).modifiers;
syx.validateSnippet({ code: '.card { color: var(--semantic-color-primary); }' }).valid;
```

The API, the MCP server and `syx-scan --json` answer from the same layer with the same
English keys. The ones that are not self-explanatory:

| Key | Returned by | Means |
| --- | ----------- | ----- |
| `found` / `suggestions` | `getToken`, `getComponent`, `getMixin`, `getFigmaSpec` | whether the name exists / close names when it does not |
| `chain` | `getToken` | the alias chain, from the token down to the literal (`token`, `declared`) |
| `isExpression` / `unresolved` | `getToken` | the value is a CSS expression only a browser can reduce / why the token has no value in that theme and mode |
| `exact` / `partial` | `findTokenByValue` | tokens holding exactly that value / partial matches |
| `valid` | `validateSnippet` | `true` when the snippet breaks no rule |
| `violations` / `unknownTokens` / `exceptions` / `note` | `validateSnippet` | the broken rules (`rule`, `severity`, `cases`, `replacement`) / tokens that do not exist / the `syx-allow` lines used / a remark |
| `change` / `destination` / `destinationTier` | `classifyChange` | the trust tier of the paths / the file a new token belongs in / that file's tier |
| `findings` / `byType` / `bySeverity` | `scan` | the drift findings (`type`, `severity`, `file`, `line`, `what`, `detail`, `suggestion`) and their counts |
| `properties` / `unmapped` / `untranslated` | `getFigmaSpec` | each token as a Figma node property / tokens with no node property / tokens that could not be converted |

Keys are English; values are not translated (rule descriptions and finding texts are in
Spanish, and severities are `alta`, `media`, `baja`). Up to 5.x the Node API keeps the
former Spanish key names (`encontrado`, `exactos`, `hallazgos`…) as non-enumerable aliases,
so existing code keeps working; JSON output (MCP, `--json`) carries only the English keys.
The aliases go in 6.0.

The **contracts travel with the package**, so your app validates against the exact
version it has installed — not against whatever is on `main` today.

| Subpath | What it is |
| ------- | ---------- |
| `syx-design-system` | Node API (the queries above, same surface as the MCP server) + `paths` to every artifact |
| `syx-design-system/themes/<theme>.css` | One theme, the whole system, minified, without SYX's own site layer (`dist/<theme>.full.min.css`) |
| `syx-design-system/bundles/<theme>.core.min.css` | The leaner production bundle for one theme. Other bundles (app, blog, marketing) compile from `scss/themes/<theme>/` |
| `syx-design-system/components.css`, `/components/core.css`, `/utilities.css` | The shared component sheets, without theme tokens (`dist/syx.components*.min.css`, `dist/syx.utilities.min.css`) |
| `syx-design-system/tokens/<theme>.css`, `/tokens/<theme>.all.css` | One theme's tokens, pruned / complete (`dist/<theme>.tokens*.min.css`) |
| `syx-design-system/js/syx-*.js` | Optional behaviour (table above) |
| `syx-design-system/scss/...` | SCSS source, to compile your own build |
| `syx-design-system/contracts/resolved-tokens.json` | Every token resolved, 7 themes × light/dark |
| `syx-design-system/tokens.json`, `/component-registry.json` | Registries |
| `npx syx-mcp` | The MCP server, from the installed package |
| `npx syx-tintas-respaldo <sheet.css> <partial.scss>` | For a theme of your own: writes its brand inks as literals for browsers without relative colour syntax (see `THEMING-RULES.md`) |

Before tagging, `npm run build:metricas` writes `metrics/X.Y.Z.json` — package size, gzip of every sheet in `dist/`, font bytes per theme, scanner warnings on the theme template and the number of guards — and prints the difference with the previous version; the release checks it and attaches it. Releases are cut by pushing a `vX.Y.Z` tag: `.github/workflows/release.yml` checks
that the tag, `package.json` and `CHANGELOG.md` agree, runs the full chain and
attaches the package and the minified sheets to a GitHub release. It also publishes to npm while the
repository variable `PUBLICAR_NPM` is `true`. Build, release and publish are three jobs with the least permissions each: the one that publishes to npm installs nothing, authenticates with Trusted Publishing (OIDC, no stored token) and publishes the very `.tgz` attached to the release, checked by its sha256, with `--ignore-scripts`. `npm run check:acciones` guards that, and that every action is pinned to a commit SHA.

### Working on SYX itself

```bash
npm install
npm run build          # compiles the 7 themes into css/, dist/ and the derived artifacts
npm run build:dist     # only dist/ (also runs on `prepare`)
npm run watch          # watches all themes for changes
npm run check          # every guard
```

`css/styles-theme-<theme>.css` is the *showroom* sheet: the system **plus** the site
layer (`scss/site/`), compiled from `scss/styles-theme-<theme>.scss`. It is what the SYX
pages load (the theme switcher swaps it), and `theme-builder.html` loads
`css/setup-builder.css`, compiled from `scss/setup-builder.scss`. Every sheet the pages
link comes from an entry point in `scss/`, so Prepros (or `npm run build:css`) is all it
takes to see them styled. `dist/` is built by Node only for the npm package (minified,
pruned, split per context) and is not versioned. An app should use `dist/` — through the
exports — and never `css/`.
To compile your own bundle from source, see [`scss/GETTING-STARTED.md`](scss/GETTING-STARTED.md).

#### Compiling with Prepros

The SCSS architecture owns every sheet: the 8 entry points in `scss/*.scss` (the 7
`styles-theme-*.scss` and `setup-builder.scss`) compile to `css/` with **Sass**, no
autoprefixer. The published `css/` is what Prepros writes, **minified**; `npm run
build:css` (`scripts/build-css.js`) compiles the same entry points expanded and leaves a
sheet alone when it already means the same, so `npm run check` never dirties the tree of
whoever compiles with Prepros. The few prefixes the published browser minimum still needs
(`-webkit-user-select`, `-webkit-text-decoration`) are written in the SCSS. Open the
project in Prepros, save any `.scss`, and the pages pick up the result.

- `npm run check:prepros` fails if an entry point is missing from `prepros.config`, if
  autoprefixer is on for any of them, if some are minified and others not, or if a page
  links a sheet that no entry point produces.
- `check-limpio` compares the compiled CSS **normalized**: formatting and what Prepros'
  minifier rewrites (selector-list order, `::before` → `:before`, `from` → `0%`) pass; a
  different rule, value or string content fails.
- A new entry point = a new non-partial `scss/<name>.scss`, its line in `prepros.config`
  (the guard tells you), and a `<link href="css/<name>.css">`.

```bash
npm run export:tokens  # the tokens in W3C DTCG format (contracts/dtcg/, not versioned)
npm run export:figma   # variables + components for Figma (contracts/figma/, see below)
```

---

## Browser support

**Chrome 111 · Edge 111 · Safari 16.2 (macOS and iOS) · Firefox 121.** That floor is
set by `color-mix()` and `oklch()`, which the CSS uses without a fallback build. It is
written down once, as the `browserslist` in `package.json`: Autoprefixer reads it, so
the compiled CSS carries no prefixes for browsers below it, and `npm run check:soporte`
reads it to fail the build if the compiled CSS uses anything the floor lacks outside an
`@supports` block. Fonts ship as woff2 only, each with a metric-matched local fallback
so the swap does not move the layout.

---

## MCP server (for AI agents)

SYX ships an MCP server so an agent can **ask** the design system instead of reading it.
Until now an agent had to open `tokens.json`, `component-registry.json` and the theme
files, and resolve the cascade in its head — which is where wrong token names come from.
The server answers with the value the browser would paint.

```bash
npm run mcp        # starts the server on stdio
npm run check:mcp  # smoke test: talks to it like a client would
npm run check:capacidades  # the capability ledger behind find_capability still has its evidence
```

Register it in any MCP client (Claude Desktop, Claude Code, Cursor…):

```json
{
  "mcpServers": {
    "syx": { "command": "npx", "args": ["-y", "-p", "syx-design-system", "syx-mcp"] }
  }
}
```

From a clone instead of the installed package:

```json
{
  "mcpServers": {
    "syx": {
      "command": "node",
      "args": ["scripts/mcp-server.js"],
      "cwd": "/absolute/path/to/syx"
    }
  }
}
```

| Tool | Answers |
| ---- | ------- |
| `list_themes` | Which themes and modes exist |
| `get_token` | The real value of a token in a theme + mode, with its alias chain |
| `find_token_by_value` | Which token holds this colour/measure (use before hardcoding one) |
| `list_components` | The component inventory, layer and base classes |
| `get_component` | Classes, modifiers, elements, states and tokens of one component |
| `validate_snippet` | Runs R01–R04 and R09–R11 over SCSS **before** it is written, flags non-existent tokens, and names the mixin to use instead |
| `classify_change` | The trust tier of a change, and where a new token belongs |
| `scan_for_drift` | Where a consuming app has drifted from the system |
| `list_mixins` / `get_mixin` | The 44 mixins: signature, defaults, what they emit, how often each is used |
| `get_figma_spec` | One component in the shape Figma's Plugin API understands: node property, converted value, variable name |
| `find_capability` | Whether SYX already solves an idea, by concept: done · partial · rejected · open, with the file and line that prove it (`contracts/capabilities.json`) |

No dependencies: plain JSON-RPC over stdio. It reads `contracts/resolved-tokens.json`
and `component-registry.json`, both generated from source and arbitrated against the
compiled CSS — so everything it returns exists. The server and the Node API in the Quick Start
answer from the same layer (`scripts/lib/consulta.js`), so an agent and an application
get the same answer to the same question.

---

## Figma

Two exports, one translation layer, and the point of both is the same: **SYX sets the
pace, Figma follows.** Not the other way round.

```bash
npm run export:figma    # contracts/figma/<theme>.figma.json  (7 files)
npm run check:figma     # fails if those files are stale
```

Each file carries the whole library for one theme: two **variable collections**
(`SYX · Semantic`, `SYX · Component`) with a `light` and a `dark` mode, and the 40
components with the node property each token maps to.

| In SYX | In Figma |
| ------ | -------- |
| `--component-button-border-radius: 0.25rem` | `cornerRadius: 4` |
| `--semantic-color-primary: oklch(0.498 0.282 266.24)` | variable `semantic/color/primary`, `{r:0.1175, g:0.2275, b:0.9999, a:1}` |
| `.atom-btn--primary` | variant property `primary` on component `atom/btn` |

**Why this and not the DTCG export.** `npm run export:tokens` already speaks the W3C
standard, and Style Dictionary is happy with it. Figma is not: a COLOR variable stores
numeric `{r,g,b,a}`, and SYX is written entirely in `oklch()`. A DTCG file containing
`oklch(0.498 0.282 266.24)` imports as text or doesn't import at all. The conversion is
the real border, and no format crosses it — a function does, in `scripts/lib/figma.js`,
the same one `get_figma_spec` answers from, so the imported variable and the value an
agent paints cannot diverge.

**Three decisions worth knowing before you import:**

- **Primitives don't go up.** R01 forbids a component from reading a `--primitive-*` in
  CSS; shipping them to Figma as pickable variables would open in design exactly the
  shortcut the contract closes in code.
- **One file per theme, not one with fourteen modes.** Figma caps modes per collection
  by plan (four on Professional). A theme is a library; its two modes are light and dark.
- **What can't be translated is listed, not hidden.** ~250 tokens per theme stay out —
  fluid `clamp()` type, `color-mix()`, relative units, shadows, gradients, embedded SVGs.
  Each one appears in `omitidos` with its reason. A system that exports 543 tokens and
  keeps quiet about the 247 it dropped lies by omission.

Bind node properties **to the variables**, don't copy the values: a copied value loses
dark mode. The per-property `valores.light` / `valores.dark` are there so you can verify
a binding without opening Figma.

**Why this one is versioned and `contracts/dtcg/` is not.** Both are derived and both
weigh about 3 MB, so the difference is not size — it is the guard. `contracts/figma/` has
`npm run check:figma` in the `npm run check` chain, so it cannot go stale without CI
going red; the DTCG export has none, and a derived artifact nobody checks rots on its
own. Versioning it means a designer can be handed the JSON without running npm. If you
ever drop the guard, drop the versioning with it.

### With Figma's own MCP server

Register both servers and the loop closes: `get_figma_spec` says what SYX means,
Figma's write tools (`use_figma`, which runs Plugin API code) put it on the canvas.
Ask SYX before creating anything — `get_component` returns token *names*, and a node
needs numbers.

What is **not** in this repo, and can't be: **Code Connect**. Mapping a Figma component
back to `<button class="atom-btn atom-btn--primary">` needs node IDs, which only exist
once the components exist in a file. `component-registry.json` already holds the verified
classes for it; the mapping is the half that has to be done from the Figma side.

---

## The proposal path (how an agent writes)

Reading is safe; writing is not. SYX grades what an agent may change by how far
the change travels — the boundary follows the direction of the cascade the system
already declares. The three tiers live in `contracts/trust.json`, so they can be
read without running anything, and `classify_change` serves them over MCP.

| Tier | What | Why |
| ---- | ---- | --- |
| **Automatic** | Derived artifacts: `css/`, generated contracts, the registry | A generator writes them and a guard checks the result |
| **Via proposal** | Docs, changelog, component tokens, components, utilities | Scoped to one component — reviewable at a glance, but it ships |
| **Human only** | Primitives, semantics, themes, mixins, the guards, the rules themselves | One change lands in all 7 themes at once, or changes the criteria everything else is judged by |

Anything that matches no pattern falls to **human only**. `contracts/rules.json`,
`contracts/trust.json` and `scripts/` are human-only on purpose: an agent that
could rewrite the rules it is judged by, or the guard that judges it, would not
have permissions — it would have a suggestion.

<!-- syx: ejemplo-nuevo -->
```bash
# Where does this change sit?
npm run propose classify scss/atoms/_btn.scss CHANGELOG.md

# Propose a component token — nobody says which file it goes in
npm run propose token -- --name --component-feature-card-glow \
  --value "var(--semantic-shadow-md)" --why "Optional lift for the featured card"

# Propose a component or utility already written in the working tree
npm run propose files -- scss/atoms/_pill.scss --why "Outline variant for dense tables"
```

`files` takes the paths you changed — and only those: any other change in the tree
is refused — checks every one is tier `pr`, then compiles, validates (and regenerates
the component registry when a component changed) and leaves the same branch, commit
and evidence. If validation fails, it undoes what the build generated and leaves your
change where it was.

The destination is deduced from the token's family (which file already declares
`--component-feature-card-*`), never from a lookup table that would go stale. Then
the tool writes it, recompiles the CSS, runs the validator **over the result**, and
only if that is green does it create a branch, a commit and an evidence file in
`contracts/propuestas/`. If it is not green, there is no branch. Review starts with
the proof in front of you instead of a claim that it works.

It refuses, with the reason and whose call it is: a primitive or semantic token, a
literal colour (naming the semantic token that already holds it), a value that skips
the semantic layer, a token that already exists, an invented family, a destination
(deduced or given with `--file`) that is not tier `pr`, and a dirty working tree. **It never pushes on its own** — it prints the exact command. `--pr`
publishes and opens the PR, and has to be asked for.

`npm run check:propuesta` exercises all of it in a throwaway copy of the tree.

---

## Drift scanner (for apps that consume SYX)

A design system only stays a system if what ships still matches it. `syx-scan`
reads an app's HTML and CSS and reports where it has drifted — comparing against
**the version of SYX that app has installed**, which is the only comparison that
means anything.

```bash
npx syx-scan "src/**/*.html" src/app.css          # from a consuming app
npm run scan -- docs.html --todo                  # from this repo
npx syx-scan app/ --json > drift.json             # for CI
npx syx-scan src --tema example-03                # against the app's theme
```

It compares against the theme the app loads (`--tema`, else `"syx": { "theme" }` in
the app's `package.json`, else `syx-sketch`), and in `.js`/`.ts` files it reads the
class literals the code puts in the DOM. The details are in
[CONSUMING.md §8](CONSUMING.md#8-checking-the-work).

| What it finds | Why it matters |
| ------------- | -------------- |
| `var(--token, #6d28d9)` where the token is now blue | The fallback is a copy of a value that expired. Nobody notices, because the browser only uses it the day the token is missing |
| `var(--token-that-never-existed, …)` | The app paints the fallback **always**, believing it's an exception |
| A colour written by hand that already is a token | Names the semantic token that holds it |
| `.atom-icon--lc-users` when the icon is `--lc-user` | The modifier paints nothing at all |
| A `syx-`/`atom-` class the compiled CSS never declares | Same |
| `!important` and raw `position` in consumer CSS | SYX governs the cascade with `@layer`; an `!important` outside voids it |

It ignores everything inside `<pre>`, `<code>`, `<script>` and `<textarea>` — a
documentation page teaches exactly what would otherwise be an error, and a scanner
that shouts at every example is a scanner people turn off. It also tells a dead
class apart from a JavaScript hook, and says nothing about colours that are the
app's own.

**It fixes nothing, on purpose.** What it finds goes through `scripts/propose.js`
or through someone's hands. By default it exits 0; `--fallar-si-alta` makes it
fail a build.

---

## What runs, and when

Around forty guards (`npm run check` and the browser suites), and none of them used to run unless somebody remembered to type
`npm run check`. `.github/workflows/ci.yml` splits them by what they cost:

| Job | When | What |
| --- | ---- | ---- |
| **Contratos** (contracts) | every push · Node 20.19, 22, 24 | `check-limpio` (the committed CSS is the compiled one), then the whole `npm run check` chain |
| **Entrega** (delivery) | pull requests | `check:consumible` (packs and installs for real), `check:quickstart` (the Quick Start above, built with Vite and opened in Chromium) and `check:propuesta` |
| **Desviación** (drift) | every run, never fails | The drift report, written into the run summary |

The heavy jobs are on PRs on purpose: paying a 10 MB pack on every `git push` is
the surest way to get the whole thing switched off.

`check:quickstart` needs network (it installs Vite in a throwaway project — Vite is not a
dependency of this repo) and a Chromium, so it is not part of `npm run check`. To run it
locally: `npm ci --prefix tests/browser` once, then `npm run check:quickstart`
(`SYX_CHROMIUM=/path/to/chrome` if Playwright cannot download its own).

`check-limpio` runs **first**, on the freshly cloned tree — `npm run check` ends
by building, and after that there is no telling what was already there from what
was just generated. `css/` is versioned deliberately (the showroom sheets the SYX pages link), and half
the system measures itself against it: the registry uses it as arbiter, the
scanner decides from it which class exists, the token snapshot comes out of it. A
committed CSS that doesn't match the SCSS doesn't break the build — it makes every
guard measure against a world that no longer exists.

The drift job never fails the run. The scanner is a report, not a rule: today's
drift predates the tool that measures it, and failing every push over it would only
teach people to ignore red. When it reaches zero, `--fallar-si-alta` turns it into a
real guard — and that will be a decision, not an oversight.

---

## Project Structure

```
syx/
│
├── scss/                        # All source SCSS
│   ├── abstracts/               # Tokens, mixins, maps, paths
│   │   ├── tokens/
│   │   │   ├── primitives/      # Raw values (colors, spacing, fonts)
│   │   │   ├── semantic/        # Contextual aliases (color-primary, etc.)
│   │   │   └── components/      # Per-component tokens (btn, form, header…)
│   │   ├── mixins/              # 44 SYX native mixins
│   │   ├── maps/
│   │   └── _paths.scss          # Compile-time config (fonts/images paths)
│   │
│   ├── base/                    # Reset, elements, helpers
│   ├── atoms/                   # 23 atoms
│   ├── molecules/               # 15 molecules
│   ├── organisms/               # 2 organisms (app-shell, site-header)
│   ├── site/                    # SITE LAYER: SYX's own pages only — removable
│   ├── layout/                  # Grid system
│   ├── utilities/               # Display, spacing, text utilities
│   ├── pages/                   # Page-specific styles
│   │
│   ├── styles-theme-*.scss      # One entry point per theme
│   └── themes/                  # Theme definitions
│       ├── _base/               # Universal layer, shared by every theme
│       ├── _shared/             # Shared core + 5 bundle definitions
│       ├── _template/           # Template for new themes
│       ├── example-01/          # Theme 01 (Indigo/Amber)
│       ├── example-02/          # Theme 02 (Purple/Pink)
│       ├── example-03/          # Theme 03 (Coral/Orange)
│       ├── example-04/          # Theme 04 (Forest/Earth)
│       ├── example-05/          # Theme 05 (Midnight/Gold)
│       ├── example-06/          # Theme 06 (Cyber/OKLCH)
│       └── syx-sketch/          # Theme 07 (Blueprint: brand blue, ink, cool greys)
│
├── css/                         # Compiled output of the scss/ entry points (committed; Prepros or npm run build:css)
│
├── fonts/                       # Self-hosted webfonts
├── img/                         # Images and icons
│
├── _agents/                     # THE ENGINE — loaded always, ships with the package
│   ├── modes/                   # 10 mode definitions (Trust + Knowledge blocks)
│   ├── workflows/               # Step-by-step task guides
│   └── prompts/                 # Copy-paste prompt templates
│
├── mind-system/                 # THE CORTEX — loaded on demand, not published
│   ├── README.md                # The two layers and the precedence ladder
│   ├── constitution.md          # Mode domains, overlaps, composition protocols
│   ├── routing.md               # Which knowledge module feeds which mode, and when
│   ├── governance/              # Editorial context ↔ modes composition
│   ├── atlas-rules/             # Editorial rules (guest domain)
│   └── knowledges/              # ux · ui · front · syx · branding · motion · vendors
│
├── index.js                     # Package entry point — the Node API
├── home.html                    # Landing page (AI First, features, tokens, themes)
├── docs.html                    # Complete unified documentation (Foundations, Components, Guidelines)
├── why-syx.html                 # Measured comparison: 14 criteria, 7 systems, 6 weighted profiles (scores in contracts/why-syx.json)
├── theme-builder.html           # Interactive theme builder (OKLCH, live preview)
├── CLAUDE.md                    # Claude Code entry point — mode system, base rules
├── AGENTS.md                    # Agnostic AI entry point (Codex, Cursor, Copilot…)
└── AI_GUIDELINES.md             # AI First field guide — contracts, tokens, mixins
```

---

## Documentation

| Document                                                                | Description                                         |
| ----------------------------------------------------------------------- | --------------------------------------------------- |
| [ARCHITECTURE.md](scss/ARCHITECTURE.md)                                 | Technical architecture deep-dive                    |
| [GETTING-STARTED.md](scss/GETTING-STARTED.md)                           | Step-by-step guide for new developers               |
| [AGENTS.md](AGENTS.md)                                                  | Agnostic AI entry point (Codex, Cursor, Copilot…) — mode system, base rules, workflows |
| [CLAUDE.md](CLAUDE.md)                                                  | Claude Code entry point — mode routing, base rules, workflow references |
| [AI_GUIDELINES.md](AI_GUIDELINES.md)                                    | AI First field guide — contracts, tokens, mixins, naming conventions |
| [_agents/architecture.md](_agents/architecture.md)                      | The ecosystem as diagrams-as-code; [architecture.json](_agents/architecture.json) is the same graph, machine-readable |
| [_agents/modes/README.md](_agents/modes/README.md)                      | Mode system — 10 specialist lenses activated by `[SYX: MODE]:` prefix |
| [mind-system/README.md](mind-system/README.md)                          | The cortex — precedence ladder, engine vs. knowledge |
| [mind-system/routing.md](mind-system/routing.md)                        | Mode ↔ knowledge wiring, with the reverse index |
| [THEMING-RULES.md](THEMING-RULES.md)                                    | Token substitution contract                         |
| [abstracts/mixins/README.md](scss/abstracts/mixins/README.md)           | Complete mixin reference                            |
| [abstracts/tokens/TOKEN-GUIDE.md](scss/abstracts/tokens/TOKEN-GUIDE.md) | Token system guide                                  |
| [CONTRIBUTING.md](scss/CONTRIBUTING.md)                                 | Contribution guidelines                             |
| [themes/\_template/README.md](scss/themes/_template/README.md)          | How to create a new theme                           |
| [contracts/validation-report.md](contracts/validation-report.md)        | Last automated validation report                    |

---

## Key Concepts

### Token Layers

```
Primitive  →  Semantic  →  Component
#3B82F6       color-primary  btn-primary-bg
```

Never use primitive tokens directly in components. Always go through semantic → component.

### Mixin Usage

```scss
// Always use SYX mixins instead of raw CSS
@include transition(color 0.2s ease); // not: transition: color 0.2s ease;
@include absolute(
  $top: 0,
  $right: 0
); // not: position: absolute; top: 0; right: 0;
@include padding(1rem null); // not: padding-top: 1rem; padding-bottom: 1rem;
```

### CSS @layer Stack

```
syx.reset → syx.base → syx.tokens → syx.atoms → syx.molecules → syx.organisms → syx.utilities
```

Utilities always win over components. No `!important` needed.

---

## Themes

Seven themes, each with light and dark: `syx-sketch` and `example-01` … `example-06`.
The table with what each one looks like and how to import it is in the
[Quick Start](#themes). To make your own, start from `scss/themes/_template/README.md`.

---

## Versioning

SYX follows [semantic versioning](https://semver.org). What counts as public:

| Stable | Not stable |
| ------ | ---------- |
| `--semantic-*` tokens, the `exports` of the package, documented classes and modifiers, the Node API, the MCP tools, `syx-scan` and `syx-init` flags | `--primitive-*`, `--component-*`, anything under `scripts/` that is not a `bin`, `scss/site/`, the contents of `contracts/` beyond `rules.json` |

- **Major:** removes or renames something stable. A removal is announced first: the name keeps working as a deprecated alias for at least one minor release, and `@deprecated` says what replaces it.
- **Minor:** adds something, or makes a guard stricter so that code which used to pass can now fail.
- **Patch:** fixes something without changing what is stable.

Report vulnerabilities as [SECURITY.md](SECURITY.md) explains. Contributing: [CONTRIBUTING.md](CONTRIBUTING.md).

## Status

Deliberately undated: the dated facts live in `CHANGELOG.md`, and the measured ones
are regenerated by the guards instead of being copied here.

- **Package**: published on npm as `syx-design-system`. The
  version is the badge at the top, which `check:version` keeps in step with `package.json`.
- **Components**: the inventory is `component-registry.json`, rendered in
  [`docs.html` → Component reference](docs.html#components). Any count of components
  written in these docs is checked against it by `check:recuentos`.
- **Contracts**: rules R01–R11 run in `npm run check`; the latest report is
  `contracts/validation-report.md`, regenerated on every run.
- **Known gaps** are listed, with their measurements, in `why-syx.html` → *Where SYX loses*.
