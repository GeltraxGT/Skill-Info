# User Profile (`user-profile`)

Author byline on warm editorial paper — square portrait, serif name, and text links. Built for personal sites and portfolio sidebars.

- **Category:** Profile
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/profile/user-profile-card.tsx
- **Live catalog:** https://opensourceui.in/components/user-profile
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `UserProfileCard`, `UserProfileCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `user-profile-card.tsx` from this folder into
your project (upstream path `components/profile/user-profile-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { UserProfileCard } from "@/components/profile/user-profile-card";

<UserProfileCard name="Bidyut Kundu" title="Founder" emailHref="mailto:hello@site.com" websiteHref="https://yoursite.com" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
