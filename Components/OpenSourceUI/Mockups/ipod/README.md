# Apple iPod (`ipod`)

Classic iPod frame with a screen slot and click wheel — silver, black, white, pink, blue, green, or red finishes. Drop any UI into the screen area.

- **Category:** Mockups
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/mockups/apple-ipod-mockup-card.tsx
- **Live catalog:** https://opensourceui.in/components/ipod
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `IpodFrameVariant`, `IpodMockupCard`

## Install

OpenSourceUI is copy-paste, not a package: copy `apple-ipod-mockup-card.tsx` from this folder into
your project (upstream path `components/mockups/apple-ipod-mockup-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { IpodMockupCard } from "@/components/mockups/apple-ipod-mockup-card";

<IpodMockupCard variant="silver">{screenContent}</IpodMockupCard>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
