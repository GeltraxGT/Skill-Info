# Twitter Profile (`twitter-profile`)

Twitter/X profile with cover, avatar, bio, location, website link, and follower counts. Follow button included.

- **Category:** Socials
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/socials/twitter-profile-card.tsx
- **Live catalog:** https://opensourceui.in/components/twitter-profile
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `TwitterProfileCard`, `TwitterProfileCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `twitter-profile-card.tsx` from this folder into
your project (upstream path `components/socials/twitter-profile-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { TwitterProfileCard } from "@/components/socials/twitter-profile-card";

<TwitterProfileCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
