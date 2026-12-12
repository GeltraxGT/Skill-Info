# Chat Bubble Notification (`chat-bubble-notification`)

Messenger-style bubble — small avatar, sender name, rounded message bubble with a flat tail corner.

- **Category:** Notifications
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/notifications/chat-bubble-notification-banner.tsx
- **Live catalog:** https://opensourceui.in/components/chat-bubble-notification
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `ChatBubbleNotificationBanner`, `ChatBubbleNotificationBannerProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `chat-bubble-notification-banner.tsx` from this folder into
your project (upstream path `components/notifications/chat-bubble-notification-banner.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { ChatBubbleNotificationBanner } from "@/components/notifications/chat-bubble-notification-banner";

<ChatBubbleNotificationBanner sender="Maya" message="Running 5 min late" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
