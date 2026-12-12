# Line Grid (`line-grid-pattern`)

Horizontal ruled lines with a soft paper gradient — editorial layouts, docs, and notebook-style sections.

- **Category:** Background Pattern
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-pattern/line-grid-pattern.tsx
- **Live catalog:** https://opensourceui.in/components/line-grid-pattern
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `LineGridPattern`, `LineGridPatternProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `line-grid-pattern.tsx` from this folder into
your project (upstream path `components/background-pattern/line-grid-pattern.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { LineGridPattern } from "@/components/background-pattern/line-grid-pattern";

<LineGridPattern className="min-h-screen p-8"><article>Notes</article></LineGridPattern>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
