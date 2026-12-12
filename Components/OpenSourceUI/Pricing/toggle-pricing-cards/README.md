# Toggle Pricing Cards (`toggle-pricing-cards`)

Monthly and yearly billing toggle that updates three plan cards side by side — price and feature checklist included. SaaS pricing page, one paste away.

- **Category:** Pricing
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/pricing/toggle-pricing-cards.tsx
- **Live catalog:** https://opensourceui.in/components/toggle-pricing-cards
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `PricingPlan`, `TogglePricingCards`, `TogglePricingCardsProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `toggle-pricing-cards.tsx` from this folder into
your project (upstream path `components/pricing/toggle-pricing-cards.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { TogglePricingCards } from "@/components/pricing/toggle-pricing-cards";

<TogglePricingCards />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
