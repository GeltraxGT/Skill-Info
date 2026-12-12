# Input (`input`)

A native input element.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/input.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`
- **Imports from this library:** `@coss/ui/lib/utils`
- **Exports:** `InputProps`, `Input`, `InputPrimitive`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/input
```

Or copy `input.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-input-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-input-1.tsx)):

```tsx
import { Input } from "@/registry/default/ui/input";

export default function Particle() {
  return <Input aria-label="Enter text" placeholder="Enter text" type="text" />;
}
```

19 upstream examples are in `examples/`: `p-input-1.tsx`, `p-input-10.tsx`, `p-input-11.tsx`, `p-input-12.tsx`, `p-input-13.tsx`, `p-input-14.tsx`, `p-input-15.tsx`, `p-input-16.tsx`, `p-input-17.tsx`, `p-input-18.tsx`, `p-input-19.tsx`, `p-input-2.tsx`, `p-input-3.tsx`, `p-input-4.tsx`, `p-input-5.tsx`, `p-input-6.tsx`, `p-input-7.tsx`, `p-input-8.tsx`, `p-input-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
