# Incoming Call Notification (`incoming-call-notification`)

Incoming call card — large avatar, caller name, FaceTime label, Accept and Decline buttons.

- **Category:** Notifications
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/notifications/incoming-call-notification-banner.tsx
- **Live catalog:** https://opensourceui.in/components/incoming-call-notification
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `IncomingCallNotificationBanner`, `IncomingCallNotificationBannerProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `incoming-call-notification-banner.tsx` from this folder into
your project (upstream path `components/notifications/incoming-call-notification-banner.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { IncomingCallNotificationBanner } from "@/components/notifications/incoming-call-notification-banner";

<IncomingCallNotificationBanner caller="Sarah Chen" callType="FaceTime Audio" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
