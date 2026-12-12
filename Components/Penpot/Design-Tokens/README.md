# Penpot — Design-Tokens

Penpot has native design tokens in the W3C DTCG format: sets, themes, aliases and equations, with JSON import/export, shared between files through shared libraries. This category maps the panel UI, the data layer, the docs and the tests. The token *values* of your own design system live in your Penpot files, not in this repo.

Snapshot `31c139b49f349699cb838968c8504f0f6813a360` (2026-12-11) in `~/workspace/penpot-local/`; index only, no source copied. Back to [../README.md](../README.md).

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
