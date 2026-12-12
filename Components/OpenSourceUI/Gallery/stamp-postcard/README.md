# Stamp Postcard (`stamp-postcard`)

Vintage postcard with landscape photo, postage stamp overlay, handwritten message, and posted-from address. Travel and lifestyle brands love this one.

- **Category:** Gallery
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/gallery/stamp-postcard-card.tsx
- **Live catalog:** https://opensourceui.in/components/stamp-postcard
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `StampPostcardCard`, `StampPostcardCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `stamp-postcard-card.tsx` from this folder into
your project (upstream path `components/gallery/stamp-postcard-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { StampPostcardCard } from "@/components/gallery/stamp-postcard-card";

<StampPostcardCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
