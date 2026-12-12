# Gallery Grid (`gallery-grid`)

Album preview with title, subtitle, and a three-cell photo grid — last cell shows a +N overflow count. Portfolio and gallery index pages.

- **Category:** Gallery
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/gallery/gallery-grid-card.tsx
- **Live catalog:** https://opensourceui.in/components/gallery-grid
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `GalleryGridCard`, `GalleryGridCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `gallery-grid-card.tsx` from this folder into
your project (upstream path `components/gallery/gallery-grid-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { GalleryGridCard } from "@/components/gallery/gallery-grid-card";

<GalleryGridCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
