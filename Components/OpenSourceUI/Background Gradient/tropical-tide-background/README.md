# Tropical Tide (`tropical-tide-background`)

Vibrant aurora wash in turquoise, lime, sky blue, and sea green — travel, resorts, and summer product drops.

- **Category:** Background Gradient
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-gradient/tropical-tide-background.tsx
- **Live catalog:** https://opensourceui.in/components/tropical-tide-background
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `TropicalTideBackground`, `TropicalTideBackgroundProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `tropical-tide-background.tsx` from this folder into
your project (upstream path `components/background-gradient/tropical-tide-background.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { TropicalTideBackground } from "@/components/background-gradient/tropical-tide-background";

<TropicalTideBackground className="min-h-screen p-8"><h1>Island</h1></TropicalTideBackground>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
