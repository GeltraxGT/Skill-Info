# System Alert (`system-alert`)

Settings-style iOS alert — amber app tile, title: description in one natural line. For storage, limits, and warnings.

- **Category:** Notifications
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/notifications/system-alert-banner.tsx
- **Live catalog:** https://opensourceui.in/components/system-alert
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `SystemAlertBanner`, `SystemAlertBannerProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `system-alert-banner.tsx` from this folder into
your project (upstream path `components/notifications/system-alert-banner.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { SystemAlertBanner } from "@/components/notifications/system-alert-banner";

<SystemAlertBanner appName="Settings" title="Storage" description="Your device is almost full." />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
