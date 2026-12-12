# Wavy hero

Bold centered hero over flowing waves, with a rotating headline word and avatar social proof.

- **Type:** block
- **Category:** Hero Sections
- **Source:** https://velora.colorlib.com/blocks/hero-sections#hero-waves
- **Registry:** https://velora.colorlib.com/r/hero-waves.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/hero-waves.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/hero-waves
```

## Files

- `hero-waves.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `avatar-circles`, `blur-fade`, `flip-words`, `shimmer-button`, `wavy-background`
- shadcn/ui primitives / helpers: `utils`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { HeroWaves } from "@/components/blocks/hero-waves";

export default function HeroWavesDemo() {
  return <HeroWaves />;
}
```
