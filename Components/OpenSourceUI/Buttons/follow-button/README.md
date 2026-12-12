# Follow Toggle (`follow-button`)

Social follow toggle — dark Follow pill becomes a quiet Following state with a user-check icon. Tap again to unfollow.

- **Category:** Buttons
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/buttons/follow-button.tsx
- **Live catalog:** https://opensourceui.in/components/follow-button
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `FollowButton`, `FollowButtonProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `follow-button.tsx` from this folder into
your project (upstream path `components/buttons/follow-button.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { FollowButton } from "@/components/buttons/follow-button";

<FollowButton label="Follow" followingLabel="Following" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
