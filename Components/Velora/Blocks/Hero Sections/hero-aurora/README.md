# Aurora hero

Centered hero with a drifting aurora, dotted backdrop, announcement pill and staggered copy.

- **Type:** block
- **Category:** Hero Sections
- **Source:** https://velora.colorlib.com/blocks/hero-sections#hero-aurora
- **Registry:** https://velora.colorlib.com/r/hero-aurora.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/hero-aurora.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/hero-aurora
```

## Files

- `hero-aurora.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `animated-gradient-text`, `aurora-background`, `blur-fade`, `grid-pattern`, `shimmer-button`
- shadcn/ui primitives / helpers: `utils`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { HeroAurora } from "@/components/blocks/hero-aurora";

export default function HeroAuroraDemo() {
  return <HeroAurora />;
}
```
