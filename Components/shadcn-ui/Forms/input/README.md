# Input (`input`)

A text input component for forms and user data entry with built-in styling and accessibility features.

- **Category:** Forms
- **Library:** shadcn-ui/ui (MIT)
- **Source:** https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/ui/input.tsx
- **Fetched:** 2026-12-12 at commit `c666d3cf934de461faf5ebfb24717cf06ab3bbd5`
- **npm dependencies:** `cn`
- **Exports:** `Input`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add input
```

Or copy `input.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared `cn` helper (`_shared/lib/utils.ts`, backed by the `cn` package) and any sibling components named in the imports resolve in your project.

## Usage

From the upstream example `examples/input-demo.tsx` ([source](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/examples/input-demo.tsx)):

```tsx
import { Input } from "@/registry/new-york-v4/ui/input"

export default function InputDemo() {
  return <Input type="email" placeholder="Email" />
}
```

6 upstream examples are in `examples/`: `input-demo.tsx`, `input-disabled.tsx`, `input-file.tsx`, `input-with-button.tsx`, `input-with-label.tsx`, `input-with-text.tsx`.

## License

MIT, from [shadcn-ui/ui](https://github.com/shadcn-ui/ui). See `../../LICENSE-shadcn-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
