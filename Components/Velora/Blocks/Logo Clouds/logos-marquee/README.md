# Logo marquee

A “Trusted by” line over a scrolling strip of grayscale logos that take their colour on hover.

- **Type:** block
- **Category:** Logo Clouds
- **Source:** https://velora.colorlib.com/blocks/logo-clouds#logos-marquee
- **Registry:** https://velora.colorlib.com/r/logos-marquee.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/logos-marquee.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/logos-marquee
```

## Files

- `logos-marquee.tsx`

## Dependencies

- npm: none
- Velora components (installed alongside by the CLI; also in this library): `marquee`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { LogosMarquee } from "@/components/blocks/logos-marquee";

export default function LogosMarqueeDemo() {
  return <LogosMarquee />;
}
```
