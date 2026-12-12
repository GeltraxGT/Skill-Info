# Share Menu (`share-menu`)

Square icon trigger opens a horizontal brand rail — four social tiles in a row plus a full-width copy button.

- **Category:** Dropdowns
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/dropdowns/share-menu-dropdown.tsx
- **Live catalog:** https://opensourceui.in/components/share-menu
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/icons/brands/discord`, `@/icons/brands/github`, `@/icons/brands/linkedin`, `@/icons/brands/twitter`, `@/lib/cn`
- **Exports:** `ShareMenuDropdown`, `ShareMenuDropdownProps`, `ShareMenuItem`

## Install

OpenSourceUI is copy-paste, not a package: copy `share-menu-dropdown.tsx` from this folder into
your project (upstream path `components/dropdowns/share-menu-dropdown.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { ShareMenuDropdown } from "@/components/dropdowns/share-menu-dropdown";

<ShareMenuDropdown copied={false} onItemClick={(item) => console.log(item.id)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
