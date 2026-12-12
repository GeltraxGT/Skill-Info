# Button (`button`)

A button or a component that looks like a button.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/button.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`, `class-variance-authority`
- **Imports from this library:** `@coss/ui/components/spinner`, `@coss/ui/lib/utils`
- **Exports:** `buttonVariants`, `ButtonProps`, `Button`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/button
```

Or copy `button.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-button-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-button-1.tsx)):

```tsx
import { Button } from "@/registry/default/ui/button";

export default function Particle() {
  return <Button>Button</Button>;
}
```

40 upstream examples are in `examples/`: `p-button-1.tsx`, `p-button-10.tsx`, `p-button-11.tsx`, `p-button-12.tsx`, `p-button-13.tsx`, `p-button-14.tsx`, `p-button-15.tsx`, `p-button-16.tsx`, `p-button-17.tsx`, `p-button-18.tsx`, `p-button-19.tsx`, `p-button-2.tsx`, `p-button-20.tsx`, `p-button-21.tsx`, `p-button-22.tsx`, `p-button-23.tsx`, `p-button-24.tsx`, `p-button-26.tsx`, `p-button-27.tsx`, `p-button-28.tsx`, `p-button-29.tsx`, `p-button-3.tsx`, `p-button-30.tsx`, `p-button-31.tsx`, `p-button-32.tsx`, `p-button-33.tsx`, `p-button-34.tsx`, `p-button-35.tsx`, `p-button-36.tsx`, `p-button-37.tsx`, `p-button-38.tsx`, `p-button-39.tsx`, `p-button-4.tsx`, `p-button-40.tsx`, `p-button-41.tsx`, `p-button-5.tsx`, `p-button-6.tsx`, `p-button-7.tsx`, `p-button-8.tsx`, `p-button-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
