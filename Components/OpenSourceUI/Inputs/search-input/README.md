# Search Input (`search-input`)

Search field with leading icon and clear button. Controlled or uncontrolled value, hidden native cancel, and keyboard-friendly reset.

- **Category:** Inputs
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/inputs/search-input.tsx
- **Live catalog:** https://opensourceui.in/components/search-input
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `SearchInput`, `SearchInputProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `search-input.tsx` from this folder into
your project (upstream path `components/inputs/search-input.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { SearchInput } from "@/components/inputs/search-input";

<SearchInput value={query} onChange={setQuery} onClear={() => setQuery("")} hint="Filter by name or category." />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
