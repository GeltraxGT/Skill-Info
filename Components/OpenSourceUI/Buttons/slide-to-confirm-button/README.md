# Slide to Confirm (`slide-to-confirm-button`)

Drag the knob across the track to commit an action — snaps back if you release early, locks green when confirmed. Great for irreversible or high-intent actions.

- **Category:** Buttons
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/buttons/slide-to-confirm-button.tsx
- **Live catalog:** https://opensourceui.in/components/slide-to-confirm-button
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `SlideToConfirmButton`, `SlideToConfirmButtonProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `slide-to-confirm-button.tsx` from this folder into
your project (upstream path `components/buttons/slide-to-confirm-button.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { SlideToConfirmButton } from "@/components/buttons/slide-to-confirm-button";

<SlideToConfirmButton label="Slide to pay" onConfirm={handlePay} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
