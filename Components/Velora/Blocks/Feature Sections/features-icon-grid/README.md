# Icon feature grid

Heading and six icon feature cards in a three-column grid, each border lit by a cursor-following glow.

- **Type:** block
- **Category:** Feature Sections
- **Source:** https://velora.colorlib.com/blocks/feature-sections#features-icon-grid
- **Registry:** https://velora.colorlib.com/r/features-icon-grid.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/features-icon-grid.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/features-icon-grid
```

## Files

- `features-icon-grid.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`, `glowing-effect`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { FeaturesIconGrid } from "@/components/blocks/features-icon-grid";

export default function FeaturesIconGridDemo() {
  return <FeaturesIconGrid />;
}
```
