# Linen Weave (`linen-weave-background`)

Warm editorial linen with crosshatch weave, soft paper grain, and a gentle vignette — portfolios, magazines, and craft-brand pages.

- **Category:** Background Gradient
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-gradient/linen-weave-background.tsx
- **Live catalog:** https://opensourceui.in/components/linen-weave-background
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `LinenWeaveBackground`, `LinenWeaveBackgroundProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `linen-weave-background.tsx` from this folder into
your project (upstream path `components/background-gradient/linen-weave-background.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { LinenWeaveBackground } from "@/components/background-gradient/linen-weave-background";

<LinenWeaveBackground className="min-h-screen p-8"><article>Story</article></LinenWeaveBackground>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
