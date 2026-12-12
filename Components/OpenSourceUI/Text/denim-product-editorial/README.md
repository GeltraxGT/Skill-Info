# Denim Product Editorial (`denim-product-editorial`)

Fashion editorial with two square photos, rotated callout labels, and uppercase product description. Lookbook energy for apparel and accessories.

- **Category:** Text
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/text/denim-product-editorial-card.tsx
- **Live catalog:** https://opensourceui.in/components/denim-product-editorial
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `next`
- **Internal imports:** `@/icons/annotations/loop-arrow`, `@/lib/cn`
- **Exports:** `DenimProductEditorialCard`, `DenimProductEditorialCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `denim-product-editorial-card.tsx` from this folder into
your project (upstream path `components/text/denim-product-editorial-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { DenimProductEditorialCard } from "@/components/text/denim-product-editorial-card";

<DenimProductEditorialCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
