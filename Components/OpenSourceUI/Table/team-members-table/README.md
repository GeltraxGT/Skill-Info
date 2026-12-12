# Team Members Table (`team-members-table`)

Team members with profile photos, email, role, and status. Uses /profile-picture.png and /woman.png avatars.

- **Category:** Table
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/table/team-members-table.tsx
- **Live catalog:** https://opensourceui.in/components/team-members-table
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `TeamMembersTable`

## Install

OpenSourceUI is copy-paste, not a package: copy `team-members-table.tsx` from this folder into
your project (upstream path `components/table/team-members-table.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { TeamMembersTable } from "@/components/table/team-members-table";

<TeamMembersTable />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
