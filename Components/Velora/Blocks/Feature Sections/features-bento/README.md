# Bento feature grid

Five-card bento grid with live visuals: integration beams, orbiting icons, a chart, a tag marquee and a globe.

- **Type:** block
- **Category:** Feature Sections
- **Source:** https://velora.colorlib.com/blocks/feature-sections#features-bento
- **Registry:** https://velora.colorlib.com/r/features-bento.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/features-bento.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/features-bento
```

## Files

- `features-bento.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `animated-beam`, `bento-grid`, `blur-fade`, `globe`, `marquee`, `number-ticker`, `orbiting-circles`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { FeaturesBento } from "@/components/blocks/features-bento";

export default function FeaturesBentoDemo() {
  return <FeaturesBento />;
}
```
