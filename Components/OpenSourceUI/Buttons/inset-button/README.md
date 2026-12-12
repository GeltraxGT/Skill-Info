# Recessed Inset (`inset-button`)

Recessed inset button — looks pressed into the surface. Light or dark variant. Pass any children.

- **Category:** Buttons
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/buttons/inset-button.tsx
- **Live catalog:** https://opensourceui.in/components/inset-button
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `InsetButton`, `InsetButtonProps`, `InsetButtonSize`, `InsetButtonVariant`

## Install

OpenSourceUI is copy-paste, not a package: copy `inset-button.tsx` from this folder into
your project (upstream path `components/buttons/inset-button.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { InsetButton } from "@/components/buttons/inset-button";

<InsetButton variant="dark">Confirm</InsetButton>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
