# Penpot — Frontend-UI

Where Penpot's own application UI lives in the local clone. Almost everything is ClojureScript (`.cljs`) paired with SCSS, rendered with Rum/React; DS components also carry Storybook stories (`.stories.jsx`) and `.mdx` docs. Read these as reference for how a large design tool structures its UI — they are not copy-paste components for a React app (contrast shadcn-ui / coss-ui / Motion Brew elsewhere in Components/).

Snapshot `31c139b49f349699cb838968c8504f0f6813a360` (2026-12-11) in `~/workspace/penpot-local/`; index only, no source copied. Back to [../README.md](../README.md).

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
