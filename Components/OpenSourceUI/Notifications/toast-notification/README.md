# Toast Notification (`toast-notification`)

Light snackbar with check icon — message, undo action, slides up on dismiss. For save confirmations and quick feedback.

- **Category:** Notifications
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/notifications/toast-notification-banner.tsx
- **Live catalog:** https://opensourceui.in/components/toast-notification
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `ToastNotificationBanner`, `ToastNotificationBannerProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `toast-notification-banner.tsx` from this folder into
your project (upstream path `components/notifications/toast-notification-banner.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { ToastNotificationBanner } from "@/components/notifications/toast-notification-banner";

<ToastNotificationBanner message="Changes saved" actionLabel="Undo" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
