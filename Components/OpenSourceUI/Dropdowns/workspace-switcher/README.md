# Workspace Switcher (`workspace-switcher`)

Rectangular org bar that expands inline — workspace list opens inside the same bordered box, not a floating panel.

- **Category:** Dropdowns
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/dropdowns/workspace-switcher-dropdown.tsx
- **Live catalog:** https://opensourceui.in/components/workspace-switcher
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/icons/brands/github`, `@/icons/brands/next-js`, `@/icons/brands/vercel`, `@/lib/cn`
- **Exports:** `WorkspaceItem`, `WorkspaceSwitcherDropdown`, `WorkspaceSwitcherDropdownProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `workspace-switcher-dropdown.tsx` from this folder into
your project (upstream path `components/dropdowns/workspace-switcher-dropdown.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { WorkspaceSwitcherDropdown } from "@/components/dropdowns/workspace-switcher-dropdown";

<WorkspaceSwitcherDropdown onWorkspaceChange={(w) => console.log(w.id)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
