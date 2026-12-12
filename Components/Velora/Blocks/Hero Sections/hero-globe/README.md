# Globe split hero

Split hero with copy, CTAs and live stats beside an interactive dotted globe with arcs.

- **Type:** block
- **Category:** Hero Sections
- **Source:** https://velora.colorlib.com/blocks/hero-sections#hero-globe
- **Registry:** https://velora.colorlib.com/r/hero-globe.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/hero-globe.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/hero-globe
```

## Files

- `hero-globe.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`, `globe`, `number-ticker`
- shadcn/ui primitives / helpers: `utils`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { HeroGlobe } from "@/components/blocks/hero-globe";

export default function HeroGlobeDemo() {
  return <HeroGlobe />;
}
```
