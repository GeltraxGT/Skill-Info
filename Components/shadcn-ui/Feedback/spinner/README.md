# Spinner (`spinner`)

An indicator that can be used to show a loading state.

- **Category:** Feedback
- **Library:** shadcn-ui/ui (MIT)
- **Source:** https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/ui/spinner.tsx
- **Fetched:** 2026-12-12 at commit `c666d3cf934de461faf5ebfb24717cf06ab3bbd5`
- **npm dependencies:** `cn`, `lucide-react`
- **Exports:** `Spinner`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add spinner
```

Or copy `spinner.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared `cn` helper (`_shared/lib/utils.ts`, backed by the `cn` package) and any sibling components named in the imports resolve in your project.

## Usage

From the upstream example `examples/spinner-badge.tsx` ([source](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/examples/spinner-badge.tsx)):

```tsx
import { Badge } from "@/registry/new-york-v4/ui/badge"
import { Spinner } from "@/registry/new-york-v4/ui/spinner"

export default function SpinnerBadge() {
  return (
    <div className="flex items-center gap-4 [--radius:1.2rem]">
      <Badge>
        <Spinner />
        Syncing
      </Badge>
      <Badge variant="secondary">
        <Spinner />
        Updating
      </Badge>
      <Badge variant="outline">
        <Spinner />
        Processing
      </Badge>
    </div>
  )
}
```

10 upstream examples are in `examples/`: `spinner-badge.tsx`, `spinner-basic.tsx`, `spinner-button.tsx`, `spinner-color.tsx`, `spinner-custom.tsx`, `spinner-demo.tsx`, `spinner-empty.tsx`, `spinner-input-group.tsx`, `spinner-item.tsx`, `spinner-size.tsx`.

## License

MIT, from [shadcn-ui/ui](https://github.com/shadcn-ui/ui). See `../../LICENSE-shadcn-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
