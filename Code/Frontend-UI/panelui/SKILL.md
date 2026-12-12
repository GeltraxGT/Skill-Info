---
name: panelui
description: Build UIs with PanelUI — 143 React Native / Expo components (panelui-native 1.3.0) and the React web collection (panelui-web 0.15.0), plus apparatus isometric explainers and logo-maker. Use when the user mentions PanelUI, or asks for a bottom sheet, dialog, chart, form, chat UI, KPI card, kanban board, node graph, or any Expo / React screen UI. Read the owning sub-skill in full before using a component; never guess a prop.
---

# PanelUI (adapted for Muse)

PanelUI is an open-source React Native UI component library for Expo apps,
styled with Tailwind CSS v4 (via Uniwind) and animated on the UI thread with
Reanimated 4. Pure TypeScript, no native modules, so it runs in Expo Go with
no prebuild. MIT licence, by Khalid Abdi.

- Original repo (intact, do not edit): `~/workspace/ui-skills/PanelUI/`
  — shallow clone of `https://github.com/panel-ui/PanelUI.git`,
  HEAD `7f5b59a` ("panelui-native 1.3.0, panelui-web 0.15.0"), 255M, 4,074 files.
- This file is the Muse adapter. The repo's own Claude Code skill files live
  in that repo; read them in full before using a component. Do not restate
  their rules from memory.

## The four PanelUI skills — pick the right one first

| Task | Read first |
| --- | --- |
| Expo / React Native screen UI | `~/workspace/ui-skills/PanelUI/skills/panelui/SKILL.md` (name: `panelui`) |
| React web UI | `~/workspace/ui-skills/PanelUI/skills/panelui-web/SKILL.md` (name: `panelui-web`) |
| Interactive isometric explainer in an app ("show me how X works") | `~/workspace/ui-skills/PanelUI/skills/apparatus/SKILL.md` (name: `apparatus`) |
| App logo / icon / brand mark | `~/workspace/ui-skills/PanelUI/skills/logo-maker/SKILL.md` (name: `logo-maker`) |

Never mix native and web: the native skill is React Native only, the web
skill is React only. If the user says "PanelUI" without a platform, ask
which one with `muse.create_options` — do not assume.

Counts, verified on disk 2026-11-09:

- Native: **143 component modules** (`packages/panelui/src/components/`,
  `skills/panelui/components/` — 143 `.md` files, matching
  `catalogue.json` `componentModules`). Buttons, inputs, forms, dialogs,
  bottom sheets, charts (area/bar/bubble/candlestick/funnel/heatmap/pie/
  radar/sankey/treemap/waterfall…), calendars, maps, AI chat components.
- Web: **79 component docs** in `skills/panelui-web/components/` (the
  README's "forty" is out of date for v0.15.0). Same visual language,
  built on shadcn/ui tokens, Tailwind v4, React 19.
- Packages: `panelui-native` 1.3.0, `panelui-web` 0.15.0,
  `panelui-cli` 0.8.0, `create-panelui-app` 0.2.2. Monorepo workspaces
  `packages/*`, `apps/*`. Docs site: `apps/docs/` (Next.js, panelui.dev).
  Example app: `apps/example/`.
- Vendored third-party skills inside the repo (do not treat as PanelUI's
  own): `.agents/skills/` — `animate-expo`, `coss`, `coss-particles`,
  `grill-me`, `remotion-best-practices`, `shadcn`; `.claude/skills/` —
  `dithercn`, `shieldcn-badges`. See `skills-lock.json` (8 entries).

## How to use it here (Muse translation)

Claude Code / Cursor specifics in the repo do **not** apply here:

- There are no `/slash` commands and no `ecc:` commands in Muse. A
  PanelUI skill's "run the CLI" step means: run the command with
  `muse.exec` only when the task authorises it, and report the result.
  Never run an install script or `npm install` without first reading
  `package.json` and confirming it is safe and needed.
- The repo's `allowed-tools: Bash(npx panelui-cli@latest *)` /
  `Bash(npx shadcn@latest *)` means the same commands via `muse.exec`,
  with the project's own runner (`npx` / `pnpm dlx` / `bunx`).
- `panelui-cli mcp` (the repo's MCP server) has no Muse attach here:
  read the skill files directly instead of going through MCP.
- Delegation: use `subagent.spawn` with a brief naming the exact skill
  file path the delegate must read in full first. Never run a playbook
  inside a delegate.
- Questions / choices: use `muse.create_options`. Todos: `todo.write`.
- The repo's `.claude-plugin/` marketplace and `.claude/skills/` are
  Claude Code packaging. They are reference only here; the adapter in
  this file is the Muse surface.

## Before writing any UI

1. Read the owning sub-skill's `SKILL.md` in full.
2. Read its `components.md` to see what exists. Use an existing
   component before writing a custom one.
3. Read that component's own file in `components/` before using it.
   It has the import line, every part and every prop, read from source.
   Do not guess a prop.
4. Check how the project consumes PanelUI — read its `package.json`
   and look for `panelui.json`:

   | What you find | Meaning | Import |
   | --- | --- | --- |
   | `panelui-native` in dependencies | The package (default) | `import { Button } from 'panelui-native'` |
   | A `panelui.json` | Source copied in via CLI, owned and editable | `import { Button } from '@/components/ui/button'` |
   | Both | Package, with one component forked | Whichever the file is |
   | Neither | Not installed yet — set it up first, do not hand-write component source | See Setup below |

5. If anything is unstyled / `className` does nothing / the screen is
   blank: go straight to the sub-skill's `setup.md` (almost always a
   wrong path in `metro.config.js`). Do not start reading component code.

## Setup

Requires Node 20+, Expo SDK 57+ for native, React 19 + Tailwind v4 +
shadcn/ui for web.

New app:

```bash
npx create-panelui-app@latest
```

Existing Expo app:

```bash
npx expo install panelui-native
npx expo install uniwind tailwindcss react-native-reanimated react-native-worklets react-native-gesture-handler react-native-safe-area-context react-native-svg @react-native-masked-view/masked-view expo-linear-gradient
```

Then the three setup files (Metro config, CSS entry, provider) per
`skills/panelui/setup.md`.

Copy-the-source route (own and edit a component):

```bash
npx panelui-cli@latest init
npx panelui-cli@latest add button
```

CLI commands in `packages/cli/src/`: `init`, `add`, `remove`, `update`,
`doctor`, `diff`, `patch`, `config`, `lock`, `discovery`, `registry`,
`templates`, `mcp`.

Web route: either copy components in with the shadcn CLI from the
`@panelui` registry (`components.json` with a `@panelui` registry), or
import from the `panelui-web` package. See
`skills/panelui-web/setup.md`.

## Rules that carry over from the PanelUI skills

- **Colour is a role, never a value.** Components take
  `color="primary" | "info" | "success" | "warning" | "destructive"`.
  Do not pass hex values or Tailwind palette classes for a component's
  own colour. Pick the role by meaning.
- **Look before you build.** Never write a custom component when a
  PanelUI one exists.
- **Give data its own text.** Labels, counts and names come from the
  project's data, not the sample text in the component docs.
- **Compound parts:** in a `"use client"` file, write parts with a dot
  (`Planet.Globe`); in a Server Component, import every part by name
  (`PlanetGlobe`).
- **Lead with a frame** on the web: a muted band with a title, round an
  inner bordered card.
- **Label what a screen reader needs:** pass `label` and, where a value
  is shown, `valueText`. Every interactive native component wires up
  `accessibilityRole` and mirrors its state.
- **Semantic tokens, light and dark:** one colour system
  (`background`, `primary`, `muted`, `destructive`, …) across themes.
  Do not invent a parallel palette.

## Verification (honest record, 2026-11-09)

- `node scripts/catalogue-manifest.mjs --check` in the cloned repo:
  **PASS** — "component, docs, example, export and registry parity
  verified" (exit 0). No `npm install` was run.
- CLI unit tests (`node --test packages/cli/test/*.test.mjs`, Node
  v24.22.1, no `npm install`): **80 pass / 2 fail, exit 1**. Both
  failures are the same environment cause, not a code defect:
  `ERR_MODULE_NOT_FOUND: Cannot find package 'panelui-cli'` from
  `packages/create-panelui-app/index.mjs` — the workspace packages
  are not linked without `npm install`. Do not present the CLI as
  fully verified until an install + re-run is done.
- **UNVERIFIED:** no live-browser look, no Expo Go / real-device run,
  no full `npm run test` / `npm run build` (those need `npm install`,
  which was not run). Headless checks prove catalogue parity only,
  never feel, animation smoothness, or real-device behaviour.
