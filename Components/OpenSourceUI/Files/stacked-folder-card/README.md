# Stacked Folder Card (`stacked-folder-card`)

Three stacked folder cards with thick white borders and smooth hover rotation — back and middle peeks bring any card to the front.

- **Category:** Files
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/files/stacked-folder-card.tsx
- **Live catalog:** https://opensourceui.in/components/stacked-folder-card
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `StackedFolderCard`, `StackedFolderCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `stacked-folder-card.tsx` from this folder into
your project (upstream path `components/files/stacked-folder-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { StackedFolderCard } from "@/components/files/stacked-folder-card";

<StackedFolderCard imageSrc="/background1.webp" backImageSrc="/wallpaper-2.png" middleImageSrc="/wallpaper-11.png" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
