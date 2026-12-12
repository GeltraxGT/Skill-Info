# User Menu (`user-menu`)

Account pill with avatar, name, and email that opens into profile, settings, messages, and sign out. The header dropdown every SaaS app needs, with keyboard shortcut labels.

- **Category:** Dropdowns
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/dropdowns/user-menu-dropdown.tsx
- **Live catalog:** https://opensourceui.in/components/user-menu
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `UserMenuDropdown`, `UserMenuDropdownProps`, `UserMenuItem`

## Install

OpenSourceUI is copy-paste, not a package: copy `user-menu-dropdown.tsx` from this folder into
your project (upstream path `components/dropdowns/user-menu-dropdown.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { UserMenuDropdown } from "@/components/dropdowns/user-menu-dropdown";

<UserMenuDropdown userName="Your Name" userEmail="you@email.com" avatarSrc="/avatar.png" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
