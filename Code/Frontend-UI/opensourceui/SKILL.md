---
name: opensourceui
description: Use Opensource UI copy-paste React/Next.js components from opensourceui.in — 200+ components across 30 categories, TypeScript, Tailwind CSS v4. Use when building or refining a React/Next.js interface and a ready component (button, form, table, widget, mockup, calendar, notification, social card, background, loader, pricing, profile, travel, wallet) would fit, or when the user asks for an Opensource UI component or its clean neutral design language.
---

# Opensource UI (Muse adapter)

Free copy-paste React/Next.js UI. There is **no `opensourceui` npm package** — you copy a component file into the target project, bring its imports along, and ship it. MIT, personal and commercial use, credit welcome not required. Maintained by Bidyut Kundu, live at https://opensourceui.in.

Source on disk (original repo, kept intact, do not edit it):
`~/workspace/ui-skills/opensourceui/` — shallow clone of https://github.com/bidyut10/opensourceui.git, HEAD `892f486`.

Upstream agent kit (read it in full before building UI):
- `~/workspace/ui-skills/opensourceui/skills/opensource-ui/SKILL.md`
- `~/workspace/ui-skills/opensourceui/skills/opensource-ui/references/catalog.md` — component index, 208 slugs
- `~/workspace/ui-skills/opensourceui/skills/opensource-ui/references/design.md` — full design system
- `~/workspace/ui-skills/opensourceui/skills/opensource-ui/references/implementation.md` — repo layout and copy-paste steps
- `~/workspace/ui-skills/opensourceui/skills/opensource-ui/references/source_inventory.txt` — exact file paths

## What it is, measured

- **Type:** copy-paste component library + Next.js showcase/docs site + agent skill kit. Not a framework, CLI, MCP server, or installable package.
- **Stack:** Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS v4, `cn()` from `clsx` + `tailwind-merge`, `lucide-react`, hand-written SVG icons in `icons/`. Optional PostHog / Sentry in the showcase site only — copied components do not need them, and do not depend on shadcn, MUI, or Radix.
- **Counts, verified 2026-11-09:** `node scripts/checks/check-showcase-files.mjs` — PASS, 205 component files exist. `node scripts/checks/check-catalog-integrity.mjs` — PASS, 208 unique slugs, 205 files, inventory in sync. `components/` holds 210 `.tsx` files in 32 folders; the README claims 200+ components across 30 categories (the extra folders are `system/` app-only code and support files).
- **Categories:** audio, background-gradient (26), background-pattern, buttons (22), calender [upstream spelling], contact, docks, dropdowns, event, files, folder, forms, frames, gallery, inputs, loaders, mockups, notifications, others, otp, pricing, profile, resources, socials, system, table, text, travel, underlines, users, wallet, widgets (27).
- **Node:** upstream requires Node 22.x. The checks above ran on Node v24.22.1 in this VM.

## Muse translation (upstream is written for Cursor / Claude Code / Codex)

- There is no Cursor `@skills/opensource-ui/SKILL.md` reference here and no Claude Code slash command. In Muse, read the upstream `SKILL.md` and references by absolute path above.
- Delegation is `subagent.spawn`, never a `Task` tool or an `ecc:` command. There are no `ecc:` commands here.
- Questions to the user go through `muse.create_options`. Track multi-step work with `todo.write`.
- The upstream `.cursor/rules/*.mdc` files (component-design, no-sm-breakpoints, opensource-ui, showcase-registry, site-chrome) are plain rules — read the relevant one when adding a component to the showcase site, do not treat `.mdc` as a Muse feature.

## Core workflow

1. Identify the UI role: button, input, calendar, widget, mockup, notification, table, social card, editorial card, background, loader, etc.
2. Search `references/catalog.md` for the closest entry by category, name, and slug. Do not invent a component name or a prop API when the source is available — the catalog and the file in `components/` are the authority.
3. Read `references/design.md` and `references/implementation.md` in full before generating UI.
4. Copy the component file from `~/workspace/ui-skills/opensourceui/components/<category>/<file>.tsx` into the target project. Copy `lib/cn.ts` when it uses `cn`, plus `clsx` and `tailwind-merge` as dependencies. Copy imported icons from `icons/` (kebab-case files, PascalCase exports) and keep `lucide-react` imports where the source uses them. Keep `"use client"` when the source has it.
5. Adapt import paths / aliases (`@/` in the repo) and Tailwind setup to the target project. The target needs Tailwind CSS v4 and TypeScript; for a non-Next.js React project, drop `next/image` usage and adapt it.
6. Verify in the target project: interaction states, reduced-motion behaviour, mobile layout, focus visibility, and import paths. Build / test the target project before reporting PASS. A component that has only been copied, not built, is UNVERIFIED, not PASS.

## Design rules (from upstream, apply them)

- Neutral stage: paper white surfaces, ink text (`#171717`), hairline borders (`#e5e5e5`), sparse rose / cyan / amber / teal / emerald accents only for state. Instrument Serif for brand display text, Geist for UI text.
- Flat surfaces by default. Avoid purple-family colours, gradients, glow, coloured blur, glassmorphism, stacked card shadows, generic AI styling, and heavy dashboard chrome. (Note: several `background-gradient/` components are gradient demos by design — that is their content, not a licence to gradient the site chrome.)
- `rounded-md` buttons, `rounded-lg` fields and small cards, `rounded-2xl` larger editorial surfaces. `p-4` common internal padding. Input focus is a darker border with `ring-0`, never a coloured ring. Rose for errors and required markers.
- `forwardRef`, native HTML props, `cn()` for class merging. Base styles plus `md:` responsive variants only — do not introduce `sm:` breakpoints.
- WCAG AA aim, respect `prefers-reduced-motion`, keyboard support, labels, visible error text.

## When not to use it

- The target is not React / Next.js, or it cannot take Tailwind v4 — say so instead of forcing a copy.
- The user wants a design system with a theme/provider, or an installable package — this library has neither by design.
- A component needs a dependency the target cannot add (e.g. `lucide-react`) — name the dependency and ask, via `muse.create_options`, whether to add it or pick a different component.

## Alternatives for better results

- When the components are in place but the UI feels off, review with `interface_polish` for polish principles and a verdict, and with the `local-skills` bundle (`better-interface`) for a cross-discipline review.
- For motion beyond the library's defaults, use `motion_design` for the build sequence, audit, and reduced-motion tiering.
- For a Figma-first build, use `local-component-contracts-figma` instead of picking components by eye.

## Limits, honestly

- Verified here: the repo's own node-only checks (showcase + catalog integrity, PASS, above). No `npm install`, no `npm run build`, no Vitest / Playwright run was done for this adaptation — a full build and the upstream `verify` gate are UNVERIFIED in this VM, and a live-browser look at a copied component was not done.
- Upstream inventory file lists 199 showcase files while the check reports 205 — the check is the authority, the inventory text is slightly stale at this HEAD.
