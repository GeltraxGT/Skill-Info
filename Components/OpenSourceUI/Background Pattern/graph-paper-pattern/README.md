# Graph Paper (`graph-paper-pattern`)

Clean square grid for sketches, wireframes, and planning boards — subtle ink lines on white.

- **Category:** Background Pattern
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-pattern/graph-paper-pattern.tsx
- **Live catalog:** https://opensourceui.in/components/graph-paper-pattern
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `GraphPaperPattern`, `GraphPaperPatternProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `graph-paper-pattern.tsx` from this folder into
your project (upstream path `components/background-pattern/graph-paper-pattern.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { GraphPaperPattern } from "@/components/background-pattern/graph-paper-pattern";

<GraphPaperPattern className="min-h-screen p-8"><div>Wireframe</div></GraphPaperPattern>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
