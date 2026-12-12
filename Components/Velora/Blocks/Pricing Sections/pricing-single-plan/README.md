# Single plan pricing

One all-inclusive plan card beside a benefit list and short reassurance answers.

- **Type:** block
- **Category:** Pricing Sections
- **Source:** https://velora.colorlib.com/blocks/pricing-sections#pricing-single-plan
- **Registry:** https://velora.colorlib.com/r/pricing-single-plan.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/pricing-single-plan.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/pricing-single-plan
```

## Files

- `pricing-single-plan.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `avatar-circles`, `blur-fade`, `glowing-effect`, `grid-pattern`, `spotlight-card`
- shadcn/ui primitives / helpers: `utils`, `badge`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { PricingSinglePlan } from "@/components/blocks/pricing-single-plan";

export default function PricingSinglePlanDemo() {
  return <PricingSinglePlan />;
}
```
