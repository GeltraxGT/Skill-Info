# Diagonal Box (`diagonal-box-pattern`)

Classic 45° hairline hatch on white — the same quiet stage used across marketing mockups and component previews.

- **Category:** Background Pattern
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-pattern/diagonal-box-pattern.tsx
- **Live catalog:** https://opensourceui.in/components/diagonal-box-pattern
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `DiagonalBoxPattern`, `DiagonalBoxPatternProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `diagonal-box-pattern.tsx` from this folder into
your project (upstream path `components/background-pattern/diagonal-box-pattern.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { DiagonalBoxPattern } from "@/components/background-pattern/diagonal-box-pattern";

<DiagonalBoxPattern className="min-h-screen p-8"><section>Content</section></DiagonalBoxPattern>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
