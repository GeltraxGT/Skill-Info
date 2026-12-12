# Slider (`slider`)

An input where the user selects a value from within a given range.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/slider.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`
- **Imports from this library:** `@coss/ui/lib/utils`
- **Exports:** `Slider`, `SliderValue`, `SliderPrimitive`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/slider
```

Or copy `slider.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-slider-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-slider-1.tsx)):

```tsx
"use client";

import { Slider } from "@/registry/default/ui/slider";

export default function Particle() {
  return <Slider getAriaLabel={() => "Value"} defaultValue={50} />;
}
```

23 upstream examples are in `examples/`: `p-slider-1.tsx`, `p-slider-10.tsx`, `p-slider-11.tsx`, `p-slider-12.tsx`, `p-slider-13.tsx`, `p-slider-14.tsx`, `p-slider-15.tsx`, `p-slider-16.tsx`, `p-slider-17.tsx`, `p-slider-18.tsx`, `p-slider-19.tsx`, `p-slider-2.tsx`, `p-slider-20.tsx`, `p-slider-21.tsx`, `p-slider-22.tsx`, `p-slider-23.tsx`, `p-slider-3.tsx`, `p-slider-4.tsx`, `p-slider-5.tsx`, `p-slider-6.tsx`, `p-slider-7.tsx`, `p-slider-8.tsx`, `p-slider-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
