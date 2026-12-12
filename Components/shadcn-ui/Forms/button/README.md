# Button (`button`)

Displays a button or a component that looks like a button.

- **Category:** Forms
- **Library:** shadcn-ui/ui (MIT)
- **Source:** https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/ui/button.tsx
- **Fetched:** 2026-12-12 at commit `c666d3cf934de461faf5ebfb24717cf06ab3bbd5`
- **npm dependencies:** `class-variance-authority`, `cn`, `radix-ui`
- **Exports:** `Button`, `buttonVariants`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add button
```

Or copy `button.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared `cn` helper (`_shared/lib/utils.ts`, backed by the `cn` package) and any sibling components named in the imports resolve in your project.

## Usage

From the upstream example `examples/button-as-child.tsx` ([source](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/examples/button-as-child.tsx)):

```tsx
import Link from "next/link"

import { Button } from "@/registry/new-york-v4/ui/button"

export default function ButtonAsChild() {
  return (
    <Button asChild>
      <Link href="/login">Login</Link>
    </Button>
  )
}
```

13 upstream examples are in `examples/`: `button-as-child.tsx`, `button-default.tsx`, `button-demo.tsx`, `button-destructive.tsx`, `button-ghost.tsx`, `button-icon.tsx`, `button-link.tsx`, `button-loading.tsx`, `button-outline.tsx`, `button-rounded.tsx`, `button-secondary.tsx`, `button-size.tsx`, `button-with-icon.tsx`.

## License

MIT, from [shadcn-ui/ui](https://github.com/shadcn-ui/ui). See `../../LICENSE-shadcn-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
