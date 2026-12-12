# Cherry Petal (`cherry-petal-background`)

Soft spring canvas with drifting cherry petals and a blush radial glow — weddings, florists, and seasonal campaigns.

- **Category:** Background Gradient
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-gradient/cherry-petal-background.tsx
- **Live catalog:** https://opensourceui.in/components/cherry-petal-background
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `CherryPetalBackground`, `CherryPetalBackgroundProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `cherry-petal-background.tsx` from this folder into
your project (upstream path `components/background-gradient/cherry-petal-background.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { CherryPetalBackground } from "@/components/background-gradient/cherry-petal-background";

<CherryPetalBackground className="min-h-screen p-8"><h1>Spring</h1></CherryPetalBackground>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
