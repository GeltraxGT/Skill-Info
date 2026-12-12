# Apple Watch (`apple-watch`)

Apple Watch frame with sport band and a rounded display slot for your UI. Pass variant for black, silver, titanium, starlight, blue, gold, or rose finishes.

- **Category:** Mockups
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/mockups/apple-watch-mockup-card.tsx
- **Live catalog:** https://opensourceui.in/components/apple-watch
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** none
- **Exports:** `AppleWatchFrameVariant`, `AppleWatchMockupCard`

## Install

OpenSourceUI is copy-paste, not a package: copy `apple-watch-mockup-card.tsx` from this folder into
your project (upstream path `components/mockups/apple-watch-mockup-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { AppleWatchMockupCard } from "@/components/mockups/apple-watch-mockup-card";

<AppleWatchMockupCard variant="black" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
