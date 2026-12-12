# Contributing to Prototyper UI

Thank you for your interest in contributing to Prototyper UI. This guide will help you get started.

## Prerequisites

- **Node.js** 20 or later
- **pnpm** 9 or later
- **Bun** 1.1 or later, for the terminal UI and Bun-specific CLI tests

## Development Setup

1. Fork the repository and clone your fork:

   ```bash
   git clone https://github.com/<your-username>/prototyper-ui.git
   cd prototyper-ui
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

   The docs site will be available at `http://localhost:3333`.

## Project Structure

| Path                    | Description                                                                     |
| ----------------------- | ------------------------------------------------------------------------------- |
| `apps/docs`             | Next.js documentation site, component registry, and examples                    |
| `packages/cli`          | `@prototyperco/cli` -- Bun-powered terminal UI and installer for consumers      |
| `packages/mcp`          | `@prototyperco/mcp` -- MCP server exposing component data to LLM tooling        |
| `packages/compose`      | `@prototyperco/compose` -- Compose rendering engine for AI-generated interfaces |
| `packages/machine-mode` | `@prototyperco/machine-mode` -- Machine-readable component metadata package     |

Components live in `apps/docs/registry/ui/`, examples in `apps/docs/registry/example/`, and documentation pages in `apps/docs/content/docs/components/`.

## Component Patterns

When creating or modifying components, follow these conventions:

- **`"use client"` directive** -- Every component file must start with `"use client"`.
- **`data-slot` attribute** -- Every rendered element must include a `data-slot="component-name"` attribute for styling and testing hooks.
- **CVA for variants** -- Use `class-variance-authority` to define component variants.
- **`cn()` utility** -- Merge class names with the `cn()` helper (located in `apps/docs/lib/utils.ts`), which combines `clsx` and `tailwind-merge`.
- **Compound component pattern** -- Expose sub-components as flat named exports (e.g. `DialogTrigger`, `DialogContent`), not nested properties.
- **No `forwardRef`** -- Base UI primitives handle ref forwarding internally, so wrapping with `React.forwardRef` is unnecessary.

For a complete component authoring walkthrough, see [COMPONENT-TEMPLATE.md](./COMPONENT-TEMPLATE.md).

## Submitting a Pull Request

1. Create a new branch from `main`:

   ```bash
   git checkout -b my-feature
   ```

2. Make your changes.

3. Run the local verification gates:

   ```bash
   pnpm format:check
   pnpm lint
   pnpm typecheck
   pnpm test
   pnpm registry:build
   ```

4. Push your branch and open a pull request against `main`.

Please include a clear description of what your PR changes and why. If it relates to an open issue, reference it in the PR body.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
