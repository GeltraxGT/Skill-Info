# Quantity Stepper (`quantity-stepper-button`)

Inline minus / count / plus control for carts and forms. Clamps between min and max, disables at the edges.

- **Category:** Buttons
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/buttons/quantity-stepper-button.tsx
- **Live catalog:** https://opensourceui.in/components/quantity-stepper-button
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `QuantityStepperButton`, `QuantityStepperButtonProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `quantity-stepper-button.tsx` from this folder into
your project (upstream path `components/buttons/quantity-stepper-button.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { QuantityStepperButton } from "@/components/buttons/quantity-stepper-button";

<QuantityStepperButton value={1} min={0} max={99} onChange={setQty} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
