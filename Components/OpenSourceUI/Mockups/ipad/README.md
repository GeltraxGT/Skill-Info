# Apple iPad (`ipad`)

iPad Air frame with metallic bezel, top-edge buttons, and a full-screen preview slot. Pass variant for space gray, space black, silver, starlight, blue, purple, pink, or yellow finishes. Use visibleRatio to crop from the top, and showCamera to toggle the front camera dot.

- **Category:** Mockups
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/mockups/tablet-mockup-card.tsx
- **Live catalog:** https://opensourceui.in/components/ipad
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `IpadFrameVariant`, `IpadMockupCard`

## Install

OpenSourceUI is copy-paste, not a package: copy `tablet-mockup-card.tsx` from this folder into
your project (upstream path `components/mockups/tablet-mockup-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { IpadMockupCard } from "@/components/mockups/tablet-mockup-card";

<IpadMockupCard variant="spaceGray" visibleRatio={2 / 3} showCamera={false} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
