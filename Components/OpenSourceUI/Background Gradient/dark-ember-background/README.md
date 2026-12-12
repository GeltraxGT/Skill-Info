# Dark Ember (`dark-ember-background`)

Warm noir base with amber, ember orange, and rose glow pools — luxury dining, nightlife, and editorial dark modes.

- **Category:** Background Gradient
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-gradient/dark-ember-background.tsx
- **Live catalog:** https://opensourceui.in/components/dark-ember-background
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `DarkEmberBackground`, `DarkEmberBackgroundProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `dark-ember-background.tsx` from this folder into
your project (upstream path `components/background-gradient/dark-ember-background.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { DarkEmberBackground } from "@/components/background-gradient/dark-ember-background";

<DarkEmberBackground className="min-h-screen p-8"><h1 className="text-neutral-100">Ember</h1></DarkEmberBackground>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
