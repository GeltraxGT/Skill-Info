# Prototyper UI

Composable, design-first React component library built on Base UI primitives. shadcn-compatible, copy-paste distribution model.

## Quick Reference

| Command               | Purpose                                                       |
| --------------------- | ------------------------------------------------------------- |
| `pnpm dev`            | Dev server on port 3333                                       |
| `pnpm build`          | Full production build (registry:build → Next.js)              |
| `pnpm registry:build` | Generate shadcn-compatible registry JSON + `__registry__.tsx` |
| `pnpm typecheck`      | TypeScript check across all packages                          |
| `pnpm lint`           | ESLint across all packages                                    |
| `pnpm format`         | Prettier format all files                                     |
| `pnpm format:check`   | Check formatting without writing                              |
| `pnpm test`           | Run all tests                                                 |

## Architecture

**Monorepo**: Turborepo + pnpm workspaces

- `apps/docs` — Next.js docs site (components, gallery, theme builder, Compose playground)
- `packages/ui` — Publishable component package (`@prototyperco/ui`)
- `packages/cli` — CLI tool (`@prototyperco/cli`)
- `packages/mcp` — MCP server for AI tooling (`@prototyperco/mcp`)
- `packages/machine-mode` — Structured JSON interface for LLM-driven setup (`@prototyperco/machine-mode`)
- `packages/compose` — Compose rendering engine (`@prototyperco/compose`)

## Component Locations

| What                   | Where                                     |
| ---------------------- | ----------------------------------------- |
| Component source       | `apps/docs/registry/ui/*.tsx`             |
| Component source (pkg) | `packages/ui/src/components/*.tsx`        |
| Examples               | `apps/docs/registry/example/<component>/` |
| Docs (MDX)             | `apps/docs/content/docs/components/*.mdx` |
| Registry manifest      | `apps/docs/registry/registry.ts`          |
| Auto-generated index   | `apps/docs/registry/__registry__.tsx`     |
| Auto-generated JSON    | `apps/docs/public/r/*.json`               |
| Design tokens          | `apps/docs/app/globals.css`               |
| Themes                 | `apps/docs/registry/themes.ts`            |

## Component Conventions

Every component follows these patterns:

- `"use client"` directive at top
- `data-slot="component-name"` on every rendered element
- CVA (`class-variance-authority`) for variants
- `cn()` utility for class merging (clsx + tailwind-merge)
- Compound component pattern with flat named exports
- Props extend Base UI primitive props + CVA `VariantProps`
- No `forwardRef` needed (Base UI handles ref forwarding)
- All naming is **kebab-case** for files and registry names (e.g., `number-field.tsx`, not `numberfield.tsx`)

## Styling

- **Tailwind CSS v4** with PostCSS
- **OKLCH color tokens** with `color-mix()` for derived states
- **Dark mode** via `.dark` class (next-themes)
- **CSS-first animation** — no framer-motion, signature easing `--ease-out-fluid`
- **Utilities**: `focus-ring`, `focus-field-ring`, `invalid-field-ring`, `status-disabled`, `status-pending`
- **Surface hierarchy**: `bg-background` → `bg-surface` → `bg-surface-secondary` → `bg-surface-tertiary`

## Key Dependencies

- `@base-ui/react` — UI primitives (NOT Radix)
- `class-variance-authority` — Variant management
- `lucide-react` — Icons
- `sonner` — Toasts
- `next-themes` — Dark mode

## Design Bridge

Live AI-to-browser design system. MCP tools push Compose specs and theme changes through a real-time sync layer; the browser renders updates instantly.

| What             | Where                             |
| ---------------- | --------------------------------- |
| Bridge server    | `packages/bridge`                 |
| Bridge SDK       | `packages/bridge-client`          |
| Design page      | `apps/docs/app/design/`           |
| MCP design tools | `packages/mcp/src/tools/design-*` |

**How to start**: `pnpm dev` runs both the docs site (port 3333) and the bridge server (port 4321).

| URL                            | Purpose                                |
| ------------------------------ | -------------------------------------- |
| `http://localhost:3333/design` | Design workspace (add `?session=<id>`) |
| `http://localhost:4321`        | Bridge API (Yjs/Hocuspocus WebSocket)  |

**MCP tools**: `design_create`, `design_update`, `design_theme`, `design_get`, `design_extract`, `design_list`, `design_close`, `design_export`

**Architecture**: MCP Server → Bridge Server (Yjs/Hocuspocus) → Browser (WebSocket)

**Environment**: `PROTOTYPER_BRIDGE_URL` (default `http://localhost:4321`)

## Adding a New Component

1. Create `apps/docs/registry/ui/<name>.tsx` following conventions above
2. Add entry to `apps/docs/registry/registry.ts`
3. Create examples in `apps/docs/registry/example/<name>/`
4. Create MDX docs in `apps/docs/content/docs/components/<name>.mdx`
5. Add to `meta.json` for navigation ordering
6. Run `pnpm registry:build` to regenerate index

See `COMPONENT-TEMPLATE.md` for the MDX page template and `ROADMAP.md` for design system details.
