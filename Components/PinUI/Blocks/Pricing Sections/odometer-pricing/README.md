# Odometer Pricing

Pricing block. Prices roll like an odometer on billing.

- **Type:** block
- **Category:** Pricing Sections
- **Source:** https://pinui.xyz/blocx/odometer-pricing
- **Registry:** https://www.pinui.xyz/r/blocx/odometer-pricing.json
- **License:** MIT (see `../../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/blocx/odometer-pricing.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `OdometerPricing.tsx` | `components/blocx/OdometerPricing.tsx` | `components/blocx/OdometerPricing.tsx` |
| `odometer-pricing.css` | `components/blocx/odometer-pricing.css` | `components/blocx/odometer-pricing.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { OdometerPricing } from "@/components/blocx/OdometerPricing";

export default function OdometerPricingDemo() {
  return <OdometerPricing />;
}
```
