# Split CTA with product visual

Two-column CTA card with a benefit list and a dashboard mock-up, traced by an animated border beam.

- **Type:** block
- **Category:** CTA Sections
- **Source:** https://velora.colorlib.com/blocks/cta-sections#cta-split-image
- **Registry:** https://velora.colorlib.com/r/cta-split-image.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/cta-split-image.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/cta-split-image
```

## Files

- `cta-split-image.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `border-beam`, `grid-pattern`, `meteors`
- shadcn/ui primitives / helpers: `utils`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { CtaSplitImage } from "@/components/blocks/cta-split-image";

export default function CtaSplitImageDemo() {
  return <CtaSplitImage />;
}
```
