# Cafe Menu Board (`cafe-menu-board`)

Dark chalkboard-style menu with cafe header, item notes, and amber price accents — hospitality and local brand sites.

- **Category:** Text
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/text/cafe-menu-board-card.tsx
- **Live catalog:** https://opensourceui.in/components/cafe-menu-board
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `CafeMenuBoardCard`, `CafeMenuBoardCardProps`, `CafeMenuItem`

## Install

OpenSourceUI is copy-paste, not a package: copy `cafe-menu-board-card.tsx` from this folder into
your project (upstream path `components/text/cafe-menu-board-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { CafeMenuBoardCard } from "@/components/text/cafe-menu-board-card";

<CafeMenuBoardCard cafeName="Corner & Steam" items={menuItems} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
