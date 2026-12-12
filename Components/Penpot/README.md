# Penpot — platform index (metadata only)

38 index entries across 5 areas, indexed 2026-12-12 from a local snapshot of <https://github.com/penpot/penpot>. **No Penpot source code is copied into this repository** — this is a map to a local clone plus official docs.

## What Penpot is

Penpot is the open-source design platform for teams that build digital products: a browser-based, real-time collaborative design/prototyping tool (the open-source counterpart to Figma), built on open standards (SVG, CSS, HTML, JSON), with CSS Grid/Flex layout, native W3C DTCG design tokens, components and variants, an inspect mode that emits SVG/CSS/HTML, a plugin API, an MCP server, and full self-hosting. Use it in the cloud at <https://design.penpot.app> or deploy it on your own servers. Upstream: <https://penpot.app> · user guide <https://help.penpot.app/user-guide/> · technical guide <https://help.penpot.app/technical-guide/>.

## Licence — MPL-2.0, and why this is index-only

The monorepo is **Mozilla Public License 2.0** (root `LICENSE` in the clone; `frontend`, `library` and `mcp` package.json agree). Summary (not legal advice): you may use, modify and distribute the code, including commercially; MPL-2.0 is file-level copyleft, so modified MPL-covered files must stay MPL-2.0 with source available and notices kept, while a larger work combining them with other code can be under other terms; it includes a patent grant and no warranty. Full text: <https://www.mozilla.org/en-US/MPL/2.0/>.

Vendoring the monorepo (or slices of it) into this public Skill-Info repo would import those obligations for no practical gain: Penpot's UI is ClojureScript application code for a whole design tool, not components you paste into your app. So this tree indexes areas/resources and points at the local clone, the same treatment as React-Bits (different licence, same shape).

Quirk at this snapshot: `plugins/package.json` declares `"license": "MIT"` while `plugins/LICENSE` contains the MPL-2.0 text. Treat the plugins tree as MPL-2.0 unless upstream clarifies.

## Local clone (data only)

- Path: `~/workspace/penpot-local/` (outside this repo; never publish it as part of Skill-Info)
- Snapshot HEAD: `31c139b49f349699cb838968c8504f0f6813a360` (commit date 2026-12-11; CHANGELOG top section 2.21.0)
- Size: 316 MiB of file content (du reports ~334M with block rounding), 7066 files
- How it got there: `git clone --depth 1 https://github.com/penpot/penpot.git` was attempted and failed after 600s (`fetch-pack: unexpected disconnect while reading sideband packet`, ~121 MB fetched, no checkout). The snapshot is the codeload tarball of the HEAD commit above, extracted with `--strip-components=1`, so there is no `.git` directory.
- Nothing from the clone was built, run or installed for this index; it was only read as data (paths, counts, docs).
- Refresh: re-clone/re-download into `~/workspace/penpot-local/`, update `HEAD_SHA` in `scripts/pull-penpot-index.py`, re-run it.

Top-level structure of the snapshot: `frontend/` (164M, ClojureScript app + Storybook + Playwright), `docs/` (99M, help.penpot.app source), `backend/` (Clojure server), `common/` (shared model), `plugins/` (plugin API, runtime, samples), `library/` (@penpot/library), `mcp/` (MCP server), `exporter/`, `render-wasm/` (WebGL/WASM renderer), `media-processor/`, `docker/` (images + compose), `sample_media/`, `experiments/`, `scripts/`, `operations/`.

## How this differs from the component libraries in this repo

shadcn-ui, coss-ui, Velora, Motion Brew and Keyline Icons are libraries of components/icons you copy or install **into your app**; React-Bits is indexed because its licence forbids redistribution. Penpot is different in kind: it is the **tool you design in** — a whole platform you run (or use hosted), whose outputs are design files, tokens and inspect code. The useful things to take from it here are: where a mature design system lives in a real product (`ui/ds`), how native DTCG tokens are modelled, and the plugin/MCP API surface for automating design work. If you want components for an app, use the neighbouring libraries; if you want to design the app, run Penpot.

## Run / self-host (official pointers)

- Hosted: <https://design.penpot.app>
- Self-hosting guide: <https://help.penpot.app/technical-guide/getting-started/>
- Docker: <https://help.penpot.app/technical-guide/getting-started/docker/> (compose file: `docker/images/docker-compose.yaml` in the clone, or raw from upstream; serves on http://localhost:9001)
- Kubernetes/Helm: <https://help.penpot.app/technical-guide/getting-started/kubernetes/>
- Elestio: <https://help.penpot.app/technical-guide/getting-started/elestio/>
- Configuration: <https://help.penpot.app/technical-guide/configuration/>
- Developer environment (contributing): <https://help.penpot.app/technical-guide/developer/devenv/>
- Plugins: <https://help.penpot.app/plugins/> · API <https://help.penpot.app/plugins/api/>
- MCP: <https://help.penpot.app/mcp/>
- Libraries & templates: <https://penpot.app/libraries-templates> · plugins hub <https://penpot.app/penpothub/plugins>

## Frontend-UI (16)

Where Penpot's own application UI lives in the local clone. Almost everything is ClojureScript (`.cljs`) paired with SCSS, rendered with Rum/React; DS components also carry Storybook stories (`.stories.jsx`) and `.mdx` docs. Read these as reference for how a large design tool structures its UI — they are not copy-paste components for a React app (contrast shadcn-ui / coss-ui / Motion Brew elsewhere in Components/).

Detail: [Frontend-UI/README.md](Frontend-UI/README.md)

- **DS design system (root)** (`ds-design-system`) — `~/workspace/penpot-local/frontend/src/app/main/ui/ds` — 158 files
  Penpot's own design system for its app UI: ClojureScript + SCSS pairs, many with .stories.jsx and .mdx docs. Root holds colors.scss, typography.scss, spacing.scss, elevations.scss, borders/sizes/z-index and mixins. This is application code, not a drop-in component kit.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds>
- **DS buttons** (`ds-buttons`) — `~/workspace/penpot-local/frontend/src/app/main/ui/ds/buttons` — 8 files
  Button and icon-button components (cljs + scss + stories + mdx).
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/buttons>
- **DS controls** (`ds-controls`) — `~/workspace/penpot-local/frontend/src/app/main/ui/ds/controls` — 47 files
  Form controls: checkbox, combobox, input, numeric input, radio buttons, select, switch (each cljs + scss + stories + mdx), plus shared/ and utilities/ helpers.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/controls>
- **DS foundations** (`ds-foundations`) — `~/workspace/penpot-local/frontend/src/app/main/ui/ds/foundations` — 23 files
  Foundations: assets (icons), typography, and utilities incl. the token utility used to reference design tokens from DS styles.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/foundations>
- **DS layout (menu/modal/tabs)** (`ds-layout`) — `~/workspace/penpot-local/frontend/src/app/main/ui/ds/layout` — 13 files
  Context menu, menu, modal and tab switcher components with stories/mdx.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/layout>
- **DS product components** (`ds-product`) — `~/workspace/penpot-local/frontend/src/app/main/ui/ds/product` — 30 files
  Product-level pieces: avatar, CTA, empty placeholder/state, input-with-meta, loader, milestone(s), panel title.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/product>
- **DS notifications, layers, tooltip** (`ds-notifications-layers-tooltip`) — `~/workspace/penpot-local/frontend/src/app/main/ui/ds/notifications` — 11 files
  Toast, actionable and context notifications; sibling dirs ds/layers (layer button), ds/tooltip and ds/utilities (date, swatch).
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/notifications>
- **Legacy UI components** (`legacy-ui-components`) — `~/workspace/penpot-local/frontend/src/app/main/ui/components` — 42 files
  Older shared components not yet in DS: dropdown, select, search bar, color input/bullet, numeric input, editable label/select, file uploader, progress, portal, title bar, etc.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/components>
- **Workspace (editor) UI** (`workspace-ui`) — `~/workspace/penpot-local/frontend/src/app/main/ui/workspace` — 291 files
  The design editor itself: viewport (incl. WASM/WebGL), sidebar (layers, assets, history, options), top/right/left headers, toolbar, color picker/palette, libraries panel, comments, presence, shapes, and the tokens panel (see Design-Tokens). Largest UI area.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/workspace>
- **Dashboard UI** (`dashboard-ui`) — `~/workspace/penpot-local/frontend/src/app/main/ui/dashboard` — 46 files
  Project/file dashboard: grids, search, team and file management UI.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/dashboard>
- **Inspect / dev-mode UI** (`inspect-ui`) — `~/workspace/penpot-local/frontend/src/app/main/ui/inspect` — 64 files
  Inspect tab that exposes SVG/CSS/HTML code for selected shapes — the design-to-code handoff surface.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/inspect>
- **Viewer / prototype UI** (`viewer-ui`) — `~/workspace/penpot-local/frontend/src/app/main/ui/viewer` — 16 files
  Prototype viewer and presentation UI.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/viewer>
- **Auth and settings UI** (`auth-and-settings-ui`) — `~/workspace/penpot-local/frontend/src/app/main/ui/auth` — 12 files
  Login/register flows; sibling ui/settings holds account/team settings.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/auth>
- **Storybook setup** (`storybook`) — `~/workspace/penpot-local/frontend/.storybook` — 2 files
  Storybook config for the DS components (stories live beside the components in ui/ds; there is also docker/images/Dockerfile.storybook). Indexed only — not built or run here.
  <https://github.com/penpot/penpot/tree/develop/frontend/.storybook>
- **frontend/packages/ui (TS)** (`packages-ui`) — `~/workspace/penpot-local/frontend/packages/ui` — 20 files
  Small TypeScript/React package (menu + modal) alongside the ClojureScript app; sibling packages are draft-js and mousetrap forks.
  <https://github.com/penpot/penpot/tree/develop/frontend/packages/ui>
- **Global styles and assets** (`styles-and-assets`) — `~/workspace/penpot-local/frontend/resources/styles` — 27 files
  Global SCSS (common/ + main/); sibling frontend/resources holds fonts, images/icons, cursors and mustache templates; frontend/translations holds the i18n catalogues.
  <https://github.com/penpot/penpot/tree/develop/frontend/resources/styles>

## Design-Tokens (6)

Penpot has native design tokens in the W3C DTCG format: sets, themes, aliases and equations, with JSON import/export, shared between files through shared libraries. This category maps the panel UI, the data layer, the docs and the tests. The token *values* of your own design system live in your Penpot files, not in this repo.

Detail: [Design-Tokens/README.md](Design-Tokens/README.md)

- **Tokens panel UI** (`tokens-panel-ui`) — `~/workspace/penpot-local/frontend/src/app/main/ui/workspace/tokens` — 69 files
  Workspace tokens panel: sets, themes, management, import/export, remapping, settings and tokens-source (using a shared library as the token source for a file).
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/workspace/tokens>
- **Tokens data layer** (`tokens-data-layer`) — `~/workspace/penpot-local/frontend/src/app/main/data/workspace/tokens` — 11 files
  Token logic: application, color, typography, format, import/export (W3C DTCG JSON), propagation, remapping, selected-set, library edit, errors/warnings.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/data/workspace/tokens>
- **Design tokens documentation** (`tokens-docs`) — `~/workspace/penpot-local/docs/user-guide/design-systems/design-tokens.njk` — 1 files
  User guide: native design tokens in W3C DTCG format — sets, themes, aliases ({token.name} references), math equations, JSON import/export. Tokens live in a file; share via a shared library.
  <https://help.penpot.app/user-guide/design-systems/design-tokens/>
- **DS token foundations (app styling)** (`ds-token-foundations`) — `~/workspace/penpot-local/frontend/src/app/main/ui/ds/foundations/utilities/token` — 4 files
  How Penpot's own DS styles consume tokens, with the app-level token values in ui/ds/colors.scss, typography.scss and spacing.scss.
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/main/ui/ds/foundations/utilities/token>
- **Token tests and specs** (`tokens-tests`) — `~/workspace/penpot-local/frontend/test/frontend_tests/tokens` — 30 files
  Unit tests for token logic; Playwright specs in frontend/playwright/ui/specs/tokens. Indexed only — not run here.
  <https://github.com/penpot/penpot/tree/develop/frontend/test/frontend_tests/tokens>
- **Token plugin examples** (`tokens-plugin-examples`) — `~/workspace/penpot-local/plugins/apps/colors-to-tokens-plugin` — 26 files
  Sample plugins that work with tokens: colors-to-tokens-plugin and poc-tokens-plugin (see Plugins).
  <https://github.com/penpot/penpot/tree/develop/plugins/apps/colors-to-tokens-plugin>

## Templates (5)

There is no folder of starter templates in the monorepo. Templates/libraries are .penpot files: get official ones from PenpotHub, publish your own files as shared libraries, or build .penpot files programmatically with @penpot/library. The only .penpot files in the clone are test fixtures.

Detail: [Templates/README.md](Templates/README.md)

- **Libraries documentation** (`libraries-docs`) — `~/workspace/penpot-local/docs/user-guide/design-systems/libraries.njk` — 1 files
  File libraries and shared libraries: publish a file as a shared library so its components, colors, typographies (and tokens) can be connected into other files in the team.
  <https://help.penpot.app/user-guide/design-systems/libraries/>
- **Components and variants documentation** (`components-variants-docs`) — `~/workspace/penpot-local/docs/user-guide/design-systems/components.njk` — 1 files
  Design-system components and variants inside Penpot files; sibling pages cover assets and variants (variants.njk). These are assets you author in Penpot, not code shipped in this repo.
  <https://help.penpot.app/user-guide/design-systems/components/>
- **PenpotHub libraries & templates** (`penpothub-libraries-templates`) — external resource (not in the clone)
  Official downloadable libraries/templates and plugins hub (https://penpot.app/penpothub/plugins). External resource — no template files are vendored in the monorepo or here; import .penpot files through Penpot itself.
  <https://penpot.app/libraries-templates>
- **@penpot/library (build .penpot files)** (`penpot-library-package`) — `~/workspace/penpot-local/library` — 25 files
  Programmatic library (MPL-2.0, v1.3.0 at snapshot) to build Penpot files in memory and export .penpot archives (ZIP) for import. Indexed only — not installed or run here.
  <https://github.com/penpot/penpot/tree/develop/library>
- **Sample media and .penpot fixtures** (`sample-media-and-fixtures`) — `~/workspace/penpot-local/sample_media` — 998 files
  Sample icons/images shipped with the repo; .penpot files in the tree are test fixtures only (backend/test/.../template.penpot, common/test/cases/*.penpot), not starter templates.
  <https://github.com/penpot/penpot/tree/develop/sample_media>

## Plugins (7)

Penpot is programmable: a TypeScript plugin API (types + runtime + styles), sample plugins, and an official MCP server built on the same API. Note a metadata quirk at this snapshot: plugins/package.json declares "license": "MIT" while plugins/LICENSE contains the MPL-2.0 text — treat the tree as MPL-2.0 unless upstream clarifies.

Detail: [Plugins/README.md](Plugins/README.md)

- **Plugin API types** (`plugin-api-types`) — `~/workspace/penpot-local/plugins/libs/plugin-types` — 5 files
  TypeScript type definitions for the Penpot plugin API (the `penpot` global: file, page, shapes, library, tokens, UI, etc.).
  <https://help.penpot.app/plugins/api/>
- **Plugins runtime** (`plugins-runtime`) — `~/workspace/penpot-local/plugins/libs/plugins-runtime` — 46 files
  Runtime that initialises a plugin and listens for page/file/selection changes; has its own README in the clone.
  <https://github.com/penpot/penpot/tree/develop/plugins/libs/plugins-runtime>
- **Plugins styles** (`plugins-styles`) — `~/workspace/penpot-local/plugins/libs/plugins-styles` — 17 files
  Basic CSS library with Penpot styles for styling plugin UIs so they match the host app.
  <https://github.com/penpot/penpot/tree/develop/plugins/libs/plugins-styles>
- **Sample plugins (apps)** (`sample-plugins`) — `~/workspace/penpot-local/plugins/apps` — 358 files
  Example plugins: contrast, create-palette, colors-to-tokens, icons, lorem-ipsum, rename-layers, table, poc-state, poc-tokens, example-styles, plus composable/plugin-api test suites and e2e.
  <https://github.com/penpot/penpot/tree/develop/plugins/apps>
- **Plugin documentation** (`plugin-docs`) — `~/workspace/penpot-local/docs/plugins` — 8 files
  Getting started, create-a-plugin, API reference, deployment, examples/templates and FAQ; developer notes also in plugins/docs/.
  <https://help.penpot.app/plugins/>
- **Frontend plugin host API** (`frontend-plugin-host`) — `~/workspace/penpot-local/frontend/src/app/plugins` — 35 files
  Host-side implementation of the plugin API in ClojureScript (api, file, page, shape, library, tokens, flex/grid, exports, fonts, history, local-storage, ...).
  <https://github.com/penpot/penpot/tree/develop/frontend/src/app/plugins>
- **Penpot MCP server** (`mcp-server`) — `~/workspace/penpot-local/mcp` — 158 files
  Official MCP server + MCP plugin: lets LLM clients query/transform/create design elements via the Plugin API. Indexed only — not run.
  <https://help.penpot.app/mcp/>

## Platform (4)

Running Penpot itself: SaaS at https://design.penpot.app or self-hosted (Docker Compose / Kubernetes / Elestio). Nothing here was built or run for this index; follow the official technical guide to deploy.

Detail: [Platform/README.md](Platform/README.md)

- **Self-hosting guide** (`self-hosting-docs`) — `~/workspace/penpot-local/docs/technical-guide/getting-started` — 6 files
  Deploy your own instance: Docker Compose (docker/images/docker-compose.yaml in the clone, listens on :9001), Kubernetes/Helm, Elestio, plus configuration and troubleshooting guides.
  <https://help.penpot.app/technical-guide/getting-started/>
- **User guide** (`user-guide`) — `~/workspace/penpot-local/docs/user-guide` — 37 files
  End-user docs: first steps, designing (flex/grid layouts), design systems, prototyping, dev tools, export/import, plugins/integrations, account/teams.
  <https://help.penpot.app/user-guide/>
- **Technical / developer guide** (`technical-guide`) — `~/workspace/penpot-local/docs/technical-guide` — 32 files
  Architecture, developer environment, frontend/backend/common guides, data model and the Penpot file format, integration (webhooks/API access tokens) and configuration.
  <https://help.penpot.app/technical-guide/>
- **Backend, common, exporter, render-wasm** (`backend-common-exporter`) — `~/workspace/penpot-local/backend` — 654 files
  Server side (Clojure backend, PostgreSQL/Redis in deployment), shared common/ model code, exporter/ service and render-wasm/ (WebGL/WASM renderer). Indexed for orientation only.
  <https://github.com/penpot/penpot/tree/develop/backend>
