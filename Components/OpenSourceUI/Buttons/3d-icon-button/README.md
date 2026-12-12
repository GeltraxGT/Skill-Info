# Tactile 3D Icon (`3d-icon-button`)

Square 3D icon button — pass any icon as children and a required label for accessibility. Same solid / soft / muted materials as ThreeDButton.

- **Category:** Buttons
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/buttons/three-d-icon-button.tsx
- **Live catalog:** https://opensourceui.in/components/3d-icon-button
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `ThreeDIconButton`, `ThreeDIconButtonProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `three-d-icon-button.tsx` from this folder into
your project (upstream path `components/buttons/three-d-icon-button.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { ThreeDIconButton } from "@/components/buttons/three-d-icon-button";

<ThreeDIconButton label="Settings" variant="soft"><Settings /></ThreeDIconButton>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
