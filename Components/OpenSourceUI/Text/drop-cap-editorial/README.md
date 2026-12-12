# Drop Cap Editorial (`drop-cap-editorial`)

Editorial quote block with a large drop-cap letter, body text, and author attribution. Magazine typography without opening InDesign.

- **Category:** Text
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/text/drop-cap-editorial-card.tsx
- **Live catalog:** https://opensourceui.in/components/drop-cap-editorial
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `DropCapEditorialCard`, `DropCapEditorialCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `drop-cap-editorial-card.tsx` from this folder into
your project (upstream path `components/text/drop-cap-editorial-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { DropCapEditorialCard } from "@/components/text/drop-cap-editorial-card";

<DropCapEditorialCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
