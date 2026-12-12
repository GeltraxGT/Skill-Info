# Textarea (`textarea`)

Displays a form textarea or a component that looks like a textarea.

- **Category:** Forms
- **Library:** shadcn-ui/ui (MIT)
- **Source:** https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/ui/textarea.tsx
- **Fetched:** 2026-12-12 at commit `c666d3cf934de461faf5ebfb24717cf06ab3bbd5`
- **npm dependencies:** `cn`
- **Exports:** `Textarea`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add textarea
```

Or copy `textarea.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared `cn` helper (`_shared/lib/utils.ts`, backed by the `cn` package) and any sibling components named in the imports resolve in your project.

## Usage

From the upstream example `examples/textarea-demo.tsx` ([source](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/examples/textarea-demo.tsx)):

```tsx
import { Textarea } from "@/registry/new-york-v4/ui/textarea"

export default function TextareaDemo() {
  return <Textarea placeholder="Type your message here." />
}
```

5 upstream examples are in `examples/`: `textarea-demo.tsx`, `textarea-disabled.tsx`, `textarea-with-button.tsx`, `textarea-with-label.tsx`, `textarea-with-text.tsx`.

## License

MIT, from [shadcn-ui/ui](https://github.com/shadcn-ui/ui). See `../../LICENSE-shadcn-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
