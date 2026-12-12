# Ripple

Concentric rings pulsing outward — calm 'listening' backdrop.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 0.6 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/ripple
- **Registry:** https://velora.colorlib.com/r/ripple.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/ripple.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/ripple
```

## Files

- `ripple.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Ripple
- `circles?: number` (default `6`) — Number of concentric rings
- `baseSize?: number` (default `180`) — Diameter of the innermost ring, in px
- `className?: string`

## Accessibility

- Reduced motion: The rings stop pulsing and sit still as concentric circles at their nominal sizes, fading outward.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative: the rings are aria-hidden.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "color-brand": "var(--brand)",
   "color-brand-from": "var(--brand-from)",
   "color-brand-via": "var(--brand-via)",
   "color-brand-to": "var(--brand-to)",
   "animate-ripple-ring": "ripple-ring 3s ease-out infinite"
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
 },
 "css": {
  "@keyframes ripple-ring": {
   "from": {
    "transform": "scale(0.6)",
    "opacity": "0.5"
   },
   "to": {
    "transform": "scale(2.2)",
    "opacity": "0"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { RadioIcon } from "lucide-react";

import { Ripple } from "@/components/velora/ripple";

export default function RippleDemo() {
  return (
    <div className="relative flex min-h-80 w-full items-center justify-center overflow-hidden rounded-xl border bg-radial from-brand-from/15 to-background to-70%">
      <Ripple circles={6} baseSize={112} className="[&>span]:border-brand/60" />
      <div className="relative flex flex-col items-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30">
          <RadioIcon aria-hidden className="size-7" />
        </span>
        <div className="absolute top-full mt-6 text-center whitespace-nowrap">
          <p className="font-semibold">Looking for devices…</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Keep your phone nearby
          </p>
        </div>
      </div>
    </div>
  );
}
```
