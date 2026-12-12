# Light Rays

God rays fanning down from the top of a section.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 0.7 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/light-rays
- **Registry:** https://velora.colorlib.com/r/light-rays.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/light-rays.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/light-rays
```

## Files

- `light-rays.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### LightRays
- `count?: number` (default `9`) — Number of rays fanning out from the origin
- `spread?: number` (default `70`) — Total spread of the fan, in degrees
- `className?: string`

## Accessibility

- Reduced motion: No change: the rays are static gradients with no animation.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative: the rays are aria-hidden.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "color-brand": "var(--brand)",
   "color-brand-from": "var(--brand-from)",
   "color-brand-via": "var(--brand-via)",
   "color-brand-to": "var(--brand-to)"
  },
  "light": {
   "brand": "oklch(0.546 0.245 263)",
   "brand-from": "oklch(0.546 0.245 263)",
   "brand-via": "oklch(0.623 0.214 260)",
   "brand-to": "oklch(0.685 0.169 237)"
  },
  "dark": {
   "brand": "oklch(0.623 0.214 260)",
   "brand-from": "oklch(0.623 0.214 260)",
   "brand-via": "oklch(0.707 0.165 255)",
   "brand-to": "oklch(0.746 0.16 233)"
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { LightRays } from "@/components/velora/light-rays";

export default function LightRaysDemo() {
  return (
    <div className="flex h-full min-h-64 w-full items-center justify-center overflow-hidden rounded-lg relative bg-neutral-950">
      <LightRays count={7} />
      <p className="relative text-xl font-semibold text-white">Light Rays</p>
    </div>
  );
}
```
