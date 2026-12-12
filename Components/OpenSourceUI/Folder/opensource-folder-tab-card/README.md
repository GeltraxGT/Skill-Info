# Opensource Folder Tab Card (`opensource-folder-tab-card`)

Folder tab card with black frame, top-half image, and dark panel showing library stats. Opensource App branding by default.

- **Category:** Folder
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/folder/opensource-folder-tab-card.tsx
- **Live catalog:** https://opensourceui.in/components/opensource-folder-tab-card
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `OpensourceFolderTabCard`, `OpensourceFolderTabCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `opensource-folder-tab-card.tsx` from this folder into
your project (upstream path `components/folder/opensource-folder-tab-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { OpensourceFolderTabCard } from "@/components/folder/opensource-folder-tab-card";

<OpensourceFolderTabCard title="UI blocks" primaryValue="116" primaryLabel="Components" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
