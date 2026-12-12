# Tactile 3D (`3d-button`)

Universal 3D button with tactile keycap shadows — pass any children (label, icon + label). Variants: solid, soft, muted. Sizes: sm, md, lg, icon. Press sinks the key in.

- **Category:** Buttons
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/buttons/three-d-button.tsx
- **Live catalog:** https://opensourceui.in/components/3d-button
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `ThreeDButton`, `ThreeDButtonProps`, `ThreeDButtonSize`, `ThreeDButtonVariant`

## Install

OpenSourceUI is copy-paste, not a package: copy `three-d-button.tsx` from this folder into
your project (upstream path `components/buttons/three-d-button.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { ThreeDButton } from "@/components/buttons/three-d-button";

<ThreeDButton variant="solid"><ArrowRight /> Continue</ThreeDButton>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
