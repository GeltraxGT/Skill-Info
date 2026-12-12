# Editorial Staff Profile (`editorial-staff-profile`)

Numbered editorial roster row with serif name, uppercase role, and a square photo. Built for about pages and team indexes.

- **Category:** Profile
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/profile/editorial-staff-profile-card.tsx
- **Live catalog:** https://opensourceui.in/components/editorial-staff-profile
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `EditorialStaffProfileCard`, `EditorialStaffProfileCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `editorial-staff-profile-card.tsx` from this folder into
your project (upstream path `components/profile/editorial-staff-profile-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { EditorialStaffProfileCard } from "@/components/profile/editorial-staff-profile-card";

<EditorialStaffProfileCard index="04" name="Mira Okonkwo" role="Design editor" image="/profile-picture.png" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
