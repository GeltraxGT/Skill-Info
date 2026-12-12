# Penpot — Plugins

Penpot is programmable: a TypeScript plugin API (types + runtime + styles), sample plugins, and an official MCP server built on the same API. Note a metadata quirk at this snapshot: plugins/package.json declares "license": "MIT" while plugins/LICENSE contains the MPL-2.0 text — treat the tree as MPL-2.0 unless upstream clarifies.

Snapshot `31c139b49f349699cb838968c8504f0f6813a360` (2026-12-11) in `~/workspace/penpot-local/`; index only, no source copied. Back to [../README.md](../README.md).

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
