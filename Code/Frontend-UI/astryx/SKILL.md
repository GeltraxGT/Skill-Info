---
name: astryx
description: Use the Astryx design system from Meta for React 19 interfaces, 174 accessible components, 7 themes, page templates, and an agent-friendly CLI. Use when building a React UI with Astryx, picking a component, theming, scaffolding a page from a template, ejecting a component with swizzle, or migrating between Astryx versions.
---

# Astryx

- Use this skill when a React project needs UI built with Astryx (`@astryxdesign/core`), or when an existing Astryx UI needs a new component, a theme change, a template, or a version upgrade.
- Astryx is Meta's open-source design system, currently in Beta, MIT licensed. It grew inside Meta over eight years and powers 13,000+ apps there. Repo (read-only reference): `~/workspace/ui-skills/astryx/` — commit `d0ab3cb2`, core/CLI 0.7.12. Published npm is 0.7.11; the repo is one patch ahead.
- Stack: React 19+ (`react` and `react-dom` are peer dependencies), StyleX for authoring styles (invisible to consumers — no styling library to adopt), TypeScript throughout. No build plugin, no PostCSS or Babel config needed for consumers.

## Install (consumer project, not the repo)

- `npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex`
- `npm install -D @astryxdesign/cli` — or run the CLI without installing, always with the scoped name: `npx @astryxdesign/cli <cmd>`. Never use the unscoped `astryx` on npm: it resolves to an unrelated package until `@astryxdesign/cli` is a project dependency.
- Add a script so agents and new developers invoke it reliably: `"astryx": "node node_modules/@astryxdesign/cli/clients/cli/bin/astryx.mjs"`, then `npm run astryx -- component --list`.
- Verified in this workspace (2026-11-09, smoke install in `/tmp/astryx-smoke`): published 0.7.11 core imports in Node with 528 exports including `Button` and the theme APIs, and the CLI's `component --list` prints 174 components. The repo checkout itself has no `node_modules`, so its CLI does not run until dependencies are installed — do not run `pnpm install` on the whole monorepo just to use Astryx in a project; install the published packages in the consumer project instead.

## Start every Astryx task with the CLI bootstrap

- Run `astryx help` to discover commands, then `astryx docs` to list doc topics. The CLI reflects the installed version's actual API, so re-run the bootstrap when the version changes.
- `astryx docs principles --dense` — design rules, anti-patterns, `xstyle`, tokens.
- `astryx docs tokens --dense` — spacing, color, radius, typography, shadow.
- `astryx docs theme --dense` — theme provider, light/dark, overrides.
- `astryx component --list` — all components grouped by category.
- `astryx component <Name> --dense` — props, variants, usage, anatomy for one component. Always run this before using a component you have not used before, and before modifying one.
- `astryx template --list` / `astryx template <name>` — page templates; `--skeleton` gives the layout skeleton with spatial annotations.
- `astryx template <name> --skeleton` first when laying out a page, full template when building it.
- `astryx swizzle <Name>` — eject a component's full source into the project to own it, for deep customization. Prefer theming first; swizzle only when theming cannot do it.
- `astryx upgrade --from <old version> --apply` — run version migration codemods after every `@astryxdesign/core` bump.

## Use components the Astryx way

- Import per component, as the CLI prints it: `import {Button} from '@astryxdesign/core/Button';`. Do not guess a barrel import; check `astryx component <Name> --dense` for the exact import path.
- The component docs are the source of truth: each component directory under `packages/core/src/<Name>/` in the repo carries a `<Name>.doc.mjs` (props, examples, best practices, accessibility criteria). Read the doc file, or the CLI output built from it, before composing — never guess props from a component name.
- 174 components (CLI list), 122 component directories in `packages/core/src/`, 255 `.doc.mjs` files. Categories include Action, layout, navigation, forms, data display, overlays, and feedback.
- Accessibility is part of the contract: each doc lists WCAG criteria and contrast requirements (e.g. Button text 4.5:1 in every state). Do not ship a component whose documented accessibility requirement you have not met.
- Conventions: strong, documented naming/prop/composition rules shared across components — once a few are learned, the rest are predictable. Guidance over enforcement: if you pass a value, the component renders it; design opinions live in docs and examples, not in guardrails that fight you.

## Theming and customization

- Seven ready-made themes: `neutral`, `butter`, `chocolate`, `matcha`, `stone`, `gothic`, `y2k` (packages `@astryxdesign/theme-*`, 0.7.12 in repo). Start with `theme-neutral` unless the project asks for a named look.
- A theme is a set of CSS custom property overrides — customize without forking or wrapping component source. A designer can make Astryx unmistakably theirs with token overrides alone.
- No styling lock-in: override with `className` using Tailwind, CSS modules, or plain CSS — whatever the project already uses. StyleX is the authoring tool, not a consumer requirement.
- Dark mode and brand-level theming are built in; see `astryx docs theme --dense` before hand-rolling either.

## What Astryx is not

- It is not a skill bundle. The repo's `.claude/` folder holds two contributor skills (`writing-component-docs`, `dense-compression-protocol`) and two contributor commands (`create-component`, `create-theme`) — those are for building Astryx itself, not for using it. Do not treat them as consumer guidance.
- It is not shadcn / Prototyper UI: those are copy-paste component collections. Astryx is a full system — components + themes + templates + CLI + codemods — installed as versioned packages.
- `@astryxdesign/lab` is experimental, used internally for Storybook/sandbox, and is not published. `@astryxdesign/vega` and `@astryxdesign/charts` are published only under the `@canary` dist-tag — no stable release yet, so do not depend on them in a production project without the user asking.

## Muse translations (Claude Code / Cursor specifics in the repo, mapped)

- The repo's `AGENTS.md` and `CLAUDE.md` are the same instruction surface; in Muse, `AGENTS.md` is the file that matters. Astryx's `init` command writes its component guide into `AGENTS.md`/`CLAUDE.md` — in a Muse project, let it write `AGENTS.md` and ignore the `CLAUDE.md` half.
- The repo's `/create-component` and `/create-theme` slash commands do not exist in Muse. To create a component or theme, follow the lifecycle in the repo's `AGENTS.md` and the wiki links in `.claude/commands/`, and do the work directly or via `subagent.spawn` — do not look for a slash command.
- The repo's `/vibe-test` command maps to `subagent.spawn` (one delegate per test prompt) plus the `pnpm -F @astryxdesign/vibe-tests` commands in its `AGENTS.md`. It also triggers a GitHub workflow; only do that on the user's word.
- The repo's `pnpm specs:for <path>` / `pnpm review:pre` contributor checks apply only when contributing to Astryx itself, not when consuming it. Do not run them in a consumer project.
- Delegation: use `subagent.spawn` for parallel or independent component work, one delegate per coherent scope. Questions to the user: `muse.create_options`. Task tracking: `todo.write`. There are no `ecc:` commands here.

## Verification

- Before reporting PASS on Astryx UI work: build the consumer project, run its tests, and check the result in the live browser when one is available. A headless-only or static-only check is UNVERIFIED for feel and rendering, never PASS.
- Treat the repo's accessibility claims as repo-documented, not as verified in the consumer project, until the project's own checks pass.
- After a core bump, run the upgrade codemods and re-run `astryx component <Name> --dense` for every component touched — the API is Beta and can move between versions.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- When the components are in place but the UI feels off, review the result with interface_polish for the polish principles and a verdict, and with local-skills (`better-interface`) for a cross-discipline review.

- When adding motion beyond Astryx defaults, use motion_design for the build sequence, audit, and reduced-motion tiering.

- For a copy-paste component model instead of a versioned design system, use local-prototyper-ui or shadcn — but do not mix Astryx and a second component system in one project without the user choosing.
