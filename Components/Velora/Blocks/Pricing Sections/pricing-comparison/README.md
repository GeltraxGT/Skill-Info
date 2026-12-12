# Pricing comparison table

Grouped feature comparison table with a sticky plan header, and per-plan tabs on mobile.

- **Type:** block
- **Category:** Pricing Sections
- **Source:** https://velora.colorlib.com/blocks/pricing-sections#pricing-comparison
- **Registry:** https://velora.colorlib.com/r/pricing-comparison.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/pricing-comparison.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/pricing-comparison
```

## Files

- `pricing-comparison.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`
- shadcn/ui primitives / helpers: `utils`, `badge`, `button`, `tabs`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { PricingComparison } from "@/components/blocks/pricing-comparison";

export default function PricingComparisonDemo() {
  return <PricingComparison />;
}
```
