# File Menu (`file-menu`)

Folder icon you can right-click or tap to open a centered action menu — edit, duplicate, pin, move, delete. Keyboard-friendly item hints included.

- **Category:** Dropdowns
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/dropdowns/file-menu-dropdown.tsx
- **Live catalog:** https://opensourceui.in/components/file-menu
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `ContextMenuItem`, `FileMenuDropdown`, `FileMenuDropdownProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `file-menu-dropdown.tsx` from this folder into
your project (upstream path `components/dropdowns/file-menu-dropdown.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { FileMenuDropdown } from "@/components/dropdowns/file-menu-dropdown";

<FileMenuDropdown cardTitle="My file" onItemClick={(item) => console.log(item.id)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
