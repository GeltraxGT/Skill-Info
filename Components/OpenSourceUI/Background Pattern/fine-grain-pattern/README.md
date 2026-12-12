# Fine Grain (`fine-grain-pattern`)

Micro dot grain for a film-paper feel — hero backgrounds that need texture without competing with content.

- **Category:** Background Pattern
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-pattern/fine-grain-pattern.tsx
- **Live catalog:** https://opensourceui.in/components/fine-grain-pattern
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `FineGrainPattern`, `FineGrainPatternProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `fine-grain-pattern.tsx` from this folder into
your project (upstream path `components/background-pattern/fine-grain-pattern.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { FineGrainPattern } from "@/components/background-pattern/fine-grain-pattern";

<FineGrainPattern className="min-h-screen p-8"><h1>Quiet stage</h1></FineGrainPattern>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
