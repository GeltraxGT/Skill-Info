# Vortex CTA band

Dark rounded call-to-action band over a brand-tinted particle vortex, with two actions and fine print.

- **Type:** block
- **Category:** CTA Sections
- **Source:** https://velora.colorlib.com/blocks/cta-sections#cta-vortex
- **Registry:** https://velora.colorlib.com/r/cta-vortex.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/cta-vortex.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/cta-vortex
```

## Files

- `cta-vortex.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `vortex`
- shadcn/ui primitives / helpers: `utils`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { CtaVortex } from "@/components/blocks/cta-vortex";

export default function CtaVortexDemo() {
  return <CtaVortex />;
}
```
