# Payment Notification (`payment-notification`)

Payment received on the iOS grid — emerald tile, amount, and sender name.

- **Category:** Notifications
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/notifications/payment-notification-banner.tsx
- **Live catalog:** https://opensourceui.in/components/payment-notification
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `PaymentNotificationBanner`, `PaymentNotificationBannerProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `payment-notification-banner.tsx` from this folder into
your project (upstream path `components/notifications/payment-notification-banner.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { PaymentNotificationBanner } from "@/components/notifications/payment-notification-banner";

<PaymentNotificationBanner amount="$128.00" from="Acme Corp" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
