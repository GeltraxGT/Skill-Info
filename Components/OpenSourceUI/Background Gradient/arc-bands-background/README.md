# Arc Bands (`arc-bands-background`)

Retro poster arcs with sky, teal, amber, and rose blending in soft radial gradients from the base — festivals, launches, and playful brand moments.

- **Category:** Background Gradient
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-gradient/arc-bands-background.tsx
- **Live catalog:** https://opensourceui.in/components/arc-bands-background
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `ArcBandsBackground`, `ArcBandsBackgroundProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `arc-bands-background.tsx` from this folder into
your project (upstream path `components/background-gradient/arc-bands-background.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { ArcBandsBackground } from "@/components/background-gradient/arc-bands-background";

<ArcBandsBackground className="min-h-screen p-8"><h1>Celebrate</h1></ArcBandsBackground>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
