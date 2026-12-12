# Deploy Notification (`deploy-notification`)

Deploy alert on the iOS grid — Vercel triangle tile, short status line with project, branch, and duration.

- **Category:** Notifications
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/notifications/deploy-notification-banner.tsx
- **Live catalog:** https://opensourceui.in/components/deploy-notification
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `DeployNotificationBanner`, `DeployNotificationBannerProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `deploy-notification-banner.tsx` from this folder into
your project (upstream path `components/notifications/deploy-notification-banner.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { DeployNotificationBanner } from "@/components/notifications/deploy-notification-banner";

<DeployNotificationBanner appName="Vercel" project="app-ui" branch="main" duration="42s" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
