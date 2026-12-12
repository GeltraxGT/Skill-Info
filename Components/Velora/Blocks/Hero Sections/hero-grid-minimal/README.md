# Developer tool hero

Minimal hero on a retro grid with a typed headline accent, an install terminal and two CTAs.

- **Type:** block
- **Category:** Hero Sections
- **Source:** https://velora.colorlib.com/blocks/hero-sections#hero-grid-minimal
- **Registry:** https://velora.colorlib.com/r/hero-grid-minimal.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/hero-grid-minimal.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/hero-grid-minimal
```

## Files

- `hero-grid-minimal.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`, `retro-grid`, `terminal`, `typewriter`
- shadcn/ui primitives / helpers: `utils`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { HeroGridMinimal } from "@/components/blocks/hero-grid-minimal";

export default function HeroGridMinimalDemo() {
  return <HeroGridMinimal />;
}
```
