# Kebab Actions (`kebab-actions`)

List row that expands inline — actions open inside the same card so widths always align.

- **Category:** Dropdowns
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/dropdowns/kebab-actions-dropdown.tsx
- **Live catalog:** https://opensourceui.in/components/kebab-actions
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `KebabActionsDropdown`, `KebabActionsDropdownProps`, `KebabMenuItem`

## Install

OpenSourceUI is copy-paste, not a package: copy `kebab-actions-dropdown.tsx` from this folder into
your project (upstream path `components/dropdowns/kebab-actions-dropdown.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { KebabActionsDropdown } from "@/components/dropdowns/kebab-actions-dropdown";

<KebabActionsDropdown onItemClick={(item) => console.log(item.id)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
