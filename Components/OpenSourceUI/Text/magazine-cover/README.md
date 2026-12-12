# Magazine Cover (`magazine-cover`)

Tall magazine cover with issue badge, category, title, author, and read time. Hover zoom on the cover image — editorial hero material.

- **Category:** Text
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/text/magazine-cover-card.tsx
- **Live catalog:** https://opensourceui.in/components/magazine-cover
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `MagazineCoverCard`, `MagazineCoverCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `magazine-cover-card.tsx` from this folder into
your project (upstream path `components/text/magazine-cover-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { MagazineCoverCard } from "@/components/text/magazine-cover-card";

<MagazineCoverCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
