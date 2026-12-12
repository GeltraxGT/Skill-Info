# Depth Outline (`depth-outline-button`)

Premium outline button with layered float depth, a soft top lip, and a press-in sink — secondary CTA that still feels tactile. Pass any children.

- **Category:** Buttons
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/buttons/depth-outline-button.tsx
- **Live catalog:** https://opensourceui.in/components/depth-outline-button
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `DepthOutlineButton`, `DepthOutlineButtonProps`, `DepthOutlineButtonSize`

## Install

OpenSourceUI is copy-paste, not a package: copy `depth-outline-button.tsx` from this folder into
your project (upstream path `components/buttons/depth-outline-button.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { DepthOutlineButton } from "@/components/buttons/depth-outline-button";

<DepthOutlineButton>Learn more</DepthOutlineButton>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
