# Logo grid

Bordered grid of customer logos with a cursor spotlight per cell, beside a heading and stories link.

- **Type:** block
- **Category:** Logo Clouds
- **Source:** https://velora.colorlib.com/blocks/logo-clouds#logos-grid
- **Registry:** https://velora.colorlib.com/r/logos-grid.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/logos-grid.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/logos-grid
```

## Files

- `logos-grid.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`, `spotlight-card`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { LogosGrid } from "@/components/blocks/logos-grid";

export default function LogosGridDemo() {
  return <LogosGrid />;
}
```
