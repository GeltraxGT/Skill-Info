# Dot Grid (`dot-grid-pattern`)

Soft dotted grid on neutral paper — watch mockup stages, device demos, and minimal product sections.

- **Category:** Background Pattern
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/background-pattern/dot-grid-pattern.tsx
- **Live catalog:** https://opensourceui.in/components/dot-grid-pattern
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `DotGridPattern`, `DotGridPatternProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `dot-grid-pattern.tsx` from this folder into
your project (upstream path `components/background-pattern/dot-grid-pattern.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { DotGridPattern } from "@/components/background-pattern/dot-grid-pattern";

<DotGridPattern className="min-h-screen p-8"><section>Content</section></DotGridPattern>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
