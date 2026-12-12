# Team Member Profile Grid (`team-member-profile-grid`)

Responsive team grid with vertical portrait cards — section header plus name, role, bio, and profile link per member.

- **Category:** Profile
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/profile/team-member-profile-grid.tsx
- **Live catalog:** https://opensourceui.in/components/team-member-profile-grid
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `TeamMemberProfile`, `TeamMemberProfileGrid`, `TeamMemberProfileGridProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `team-member-profile-grid.tsx` from this folder into
your project (upstream path `components/profile/team-member-profile-grid.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { TeamMemberProfileGrid } from "@/components/profile/team-member-profile-grid";

<TeamMemberProfileGrid title="The team" members={[{ name: "Bidyut Kundu", role: "Founder", bio: "...", image: "/profile-picture.png", profileHref: "/about" }]} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
