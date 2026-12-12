# Filter Sort (`filter-sort`)

Native select-style box — dropdown is flush below the trigger with matching width and a left-border active state.

- **Category:** Dropdowns
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/dropdowns/filter-sort-dropdown.tsx
- **Live catalog:** https://opensourceui.in/components/filter-sort
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `FilterSortDropdown`, `FilterSortDropdownProps`, `FilterSortOption`

## Install

OpenSourceUI is copy-paste, not a package: copy `filter-sort-dropdown.tsx` from this folder into
your project (upstream path `components/dropdowns/filter-sort-dropdown.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { FilterSortDropdown } from "@/components/dropdowns/filter-sort-dropdown";

<FilterSortDropdown value="newest" onValueChange={(o) => console.log(o.id)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
