# Linked In Profile (`linked-in-profile`)

LinkedIn profile card with cover photo, avatar, headline, stats, bio, and Connect/Message buttons. Professional social, component-sized.

- **Category:** Socials
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/socials/linked-in-profile-card.tsx
- **Live catalog:** https://opensourceui.in/components/linked-in-profile
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `LinkedInProfileCard`, `LinkedInProfileCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `linked-in-profile-card.tsx` from this folder into
your project (upstream path `components/socials/linked-in-profile-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { LinkedInProfileCard } from "@/components/socials/linked-in-profile-card";

<LinkedInProfileCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
