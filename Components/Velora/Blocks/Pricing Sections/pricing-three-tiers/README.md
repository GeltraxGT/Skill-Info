# Three-tier pricing

Three plan cards with a monthly/yearly switch, a savings badge and a highlighted middle plan.

- **Type:** block
- **Category:** Pricing Sections
- **Source:** https://velora.colorlib.com/blocks/pricing-sections#pricing-three-tiers
- **Registry:** https://velora.colorlib.com/r/pricing-three-tiers.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/pricing-three-tiers.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/pricing-three-tiers
```

## Files

- `pricing-three-tiers.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`, `border-beam`, `grid-pattern`, `number-ticker`
- shadcn/ui primitives / helpers: `utils`, `badge`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { PricingThreeTiers } from "@/components/blocks/pricing-three-tiers";

export default function PricingThreeTiersDemo() {
  return <PricingThreeTiers />;
}
```
