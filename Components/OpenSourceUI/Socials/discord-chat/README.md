# Discord Chat (`discord-chat`)

Dark Discord channel with server header, threaded messages, avatars, timestamps, and a send input. Community product mockups in one card.

- **Category:** Socials
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/socials/discord-chat-card.tsx
- **Live catalog:** https://opensourceui.in/components/discord-chat
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/icons/brands/discord`, `@/lib/cn`
- **Exports:** `DiscordChatCard`, `DiscordChatCardProps`, `DiscordMessage`

## Install

OpenSourceUI is copy-paste, not a package: copy `discord-chat-card.tsx` from this folder into
your project (upstream path `components/socials/discord-chat-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { DiscordChatCard } from "@/components/socials/discord-chat-card";

<DiscordChatCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
