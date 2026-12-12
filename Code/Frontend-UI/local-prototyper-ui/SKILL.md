# Prototyper UI Components

- Use this skill when a React interface needs interactive components: dropdowns, dialogs, toasts, tooltips, forms, navigation, or any primitive you would otherwise hand-roll. Prefer the library over hand-rolling, because hand-rolled primitives are where keyboard, focus, and ARIA defects recur.

- Treat the repo's WCAG 2.1 AA claim as repo-documented, not as verified in this project. The monorepo in this skill's folder is the source of truth for components, tokens, and the MCP server.

## Add components

- Initialize once per project with `bunx @prototyperco/cli init`, which scaffolds the design tokens, utilities, and Tailwind configuration. The CLI needs Bun 1.1 or newer.

- Add one component at a time with `bunx @prototyperco/cli add NAME`. Without Bun, use `npx shadcn@latest add https://prototyper-ui.com/r/NAME.json`.

- Read the component source and example in this skill's folder under `apps/docs/registry/ui/` and `apps/docs/registry/example/` before composing, so variants and props match the library.

## Follow its conventions

- Keep components as copy-paste project files and extend the OKLCH tokens in the project's globals rather than forking a parallel theme.

- Respect the library's conventions: `"use client"` at the top, `data-slot` on rendered elements, CVA for variants, the `cn()` utility, compound components with flat named exports, kebab-case file names. Keep the CSS-first animation approach.

## Use the design bridge (optional)

- The repo ships an MCP design bridge (`packages/mcp`, `pnpm dev` serves the docs on port 3333 and the bridge on port 4321). Use it only when live AI-to-browser iteration is set up for the project.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- When the components are in place but the UI feels off, review the result with interface_polish for the polish principles and a verdict.

- When adding motion beyond the library's CSS-first defaults, use motion_design for the build sequence, audit, and reduced-motion tiering.
