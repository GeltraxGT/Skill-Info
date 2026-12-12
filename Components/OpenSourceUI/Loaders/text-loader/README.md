# Text Loader (`text-loader`)

Animated text loader with a spinning color orb and staggered letter pulses. Pass text, variant, and textColor to match your UI.

- **Category:** Loaders
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/loaders/text-loader.tsx
- **Live catalog:** https://opensourceui.in/components/text-loader
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `TextLoader`, `TextLoaderProps`, `TextLoaderVariant`

## Install

OpenSourceUI is copy-paste, not a package: copy `text-loader.tsx` from this folder into
your project (upstream path `components/loaders/text-loader.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { TextLoader } from "@/components/loaders/text-loader";

<TextLoader text="Searching" variant="ocean" textColor="#ffffff" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
