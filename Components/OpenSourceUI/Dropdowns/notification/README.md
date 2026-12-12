# Notification (`notification`)

Square bell trigger with a gray inset tray — each notification is a small bordered card inside the panel.

- **Category:** Dropdowns
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/dropdowns/notification-dropdown.tsx
- **Live catalog:** https://opensourceui.in/components/notification
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `NotificationDropdown`, `NotificationDropdownProps`, `NotificationItem`

## Install

OpenSourceUI is copy-paste, not a package: copy `notification-dropdown.tsx` from this folder into
your project (upstream path `components/dropdowns/notification-dropdown.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { NotificationDropdown } from "@/components/dropdowns/notification-dropdown";

<NotificationDropdown onNotificationClick={(n) => console.log(n.id)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
