# Badge (`badge`)

A badge or a component that looks like a badge.

- **Category:** Data Display
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/badge.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`, `class-variance-authority`
- **Imports from this library:** `@coss/ui/lib/utils`
- **Exports:** `badgeVariants`, `BadgeProps`, `Badge`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/badge
```

Or copy `badge.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-badge-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-badge-1.tsx)):

```tsx
import { Badge } from "@/registry/default/ui/badge";

export default function Particle() {
  return <Badge>Badge</Badge>;
}
```

20 upstream examples are in `examples/`: `p-badge-1.tsx`, `p-badge-10.tsx`, `p-badge-11.tsx`, `p-badge-12.tsx`, `p-badge-13.tsx`, `p-badge-14.tsx`, `p-badge-15.tsx`, `p-badge-16.tsx`, `p-badge-17.tsx`, `p-badge-18.tsx`, `p-badge-19.tsx`, `p-badge-2.tsx`, `p-badge-20.tsx`, `p-badge-3.tsx`, `p-badge-4.tsx`, `p-badge-5.tsx`, `p-badge-6.tsx`, `p-badge-7.tsx`, `p-badge-8.tsx`, `p-badge-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
