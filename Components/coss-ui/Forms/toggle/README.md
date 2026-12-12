# Toggle (`toggle`)

A two-state button that can be toggled on or off.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/toggle.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`, `class-variance-authority`
- **Imports from this library:** `@coss/ui/lib/utils`
- **Exports:** `toggleVariants`, `Toggle`, `TogglePrimitive`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/toggle
```

Or copy `toggle.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-toggle-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-toggle-1.tsx)):

```tsx
import { Toggle } from "@/registry/default/ui/toggle";

export default function Particle() {
  return <Toggle>Toggle</Toggle>;
}
```

8 upstream examples are in `examples/`: `p-toggle-1.tsx`, `p-toggle-2.tsx`, `p-toggle-3.tsx`, `p-toggle-4.tsx`, `p-toggle-5.tsx`, `p-toggle-6.tsx`, `p-toggle-7.tsx`, `p-toggle-8.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
