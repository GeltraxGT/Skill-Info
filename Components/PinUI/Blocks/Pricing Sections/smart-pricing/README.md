# Smart Pricing

Pricing block. Lime plans with a yearly switch and rolling prices.

- **Type:** block
- **Category:** Pricing Sections
- **Source:** https://pinui.xyz/blocx/smart-pricing
- **Registry:** https://www.pinui.xyz/r/blocx/smart-pricing.json
- **License:** MIT (see `../../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/blocx/smart-pricing.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `SmartPricing.tsx` | `components/blocx/SmartPricing.tsx` | `components/blocx/SmartPricing.tsx` |
| `smart-pricing.css` | `components/blocx/smart-pricing.css` | `components/blocx/smart-pricing.css` |
| `dot-popular.svg` | `public/blocx/smart-pricing/dot-popular.svg` | `public/blocx/smart-pricing/dot-popular.svg` |
| `knob.svg` | `public/blocx/smart-pricing/knob.svg` | `public/blocx/smart-pricing/knob.svg` |
| `union-basic.svg` | `public/blocx/smart-pricing/union-basic.svg` | `public/blocx/smart-pricing/union-basic.svg` |
| `union-growth.svg` | `public/blocx/smart-pricing/union-growth.svg` | `public/blocx/smart-pricing/union-growth.svg` |
| `union-scale.svg` | `public/blocx/smart-pricing/union-scale.svg` | `public/blocx/smart-pricing/union-scale.svg` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { SmartPricing } from "@/components/blocx/SmartPricing";

export default function SmartPricingDemo() {
  return <SmartPricing />;
}
```
