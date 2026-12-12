# Delivery Notification (`delivery-notification`)

Shipping update — package icon, delivery status, ETA, and order number in a compact row.

- **Category:** Notifications
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/notifications/delivery-notification-banner.tsx
- **Live catalog:** https://opensourceui.in/components/delivery-notification
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `DeliveryNotificationBanner`, `DeliveryNotificationBannerProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `delivery-notification-banner.tsx` from this folder into
your project (upstream path `components/notifications/delivery-notification-banner.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { DeliveryNotificationBanner } from "@/components/notifications/delivery-notification-banner";

<DeliveryNotificationBanner status="Out for delivery" eta="Arriving today by 6:15 PM" orderId="#4821" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
