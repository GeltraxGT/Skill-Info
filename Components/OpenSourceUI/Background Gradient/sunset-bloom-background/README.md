# Sunset Bloom (`sunset-bloom-background`)

Golden-hour aurora with orange, rose, amber, and sun yellow blooms — events, photography, and warm brand storytelling.

- **Category:** Background Gradient
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-gradient/sunset-bloom-background.tsx
- **Live catalog:** https://opensourceui.in/components/sunset-bloom-background
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `SunsetBloomBackground`, `SunsetBloomBackgroundProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `sunset-bloom-background.tsx` from this folder into
your project (upstream path `components/background-gradient/sunset-bloom-background.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { SunsetBloomBackground } from "@/components/background-gradient/sunset-bloom-background";

<SunsetBloomBackground className="min-h-screen p-8"><h1>Golden hour</h1></SunsetBloomBackground>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
