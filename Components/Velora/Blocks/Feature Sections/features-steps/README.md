# Numbered steps

How-it-works section with four numbered steps on a gradient connector line, each with a small UI visual.

- **Type:** block
- **Category:** Feature Sections
- **Source:** https://velora.colorlib.com/blocks/feature-sections#features-steps
- **Registry:** https://velora.colorlib.com/r/features-steps.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/features-steps.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/features-steps
```

## Files

- `features-steps.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `avatar-circles`, `blur-fade`, `border-beam`, `number-ticker`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { FeaturesSteps } from "@/components/blocks/features-steps";

export default function FeaturesStepsDemo() {
  return <FeaturesSteps />;
}
```
