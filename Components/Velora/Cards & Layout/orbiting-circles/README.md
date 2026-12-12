# Orbiting Circles

Items evenly distributed on rotating orbital rings.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/orbiting-circles
- **Registry:** https://velora.colorlib.com/r/orbiting-circles.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/orbiting-circles.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/orbiting-circles
```

## Files

- `orbiting-circles.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### OrbitingCircles
- `children: React.ReactNode`
- `duration?: number` (default `20`) — Seconds per revolution
- `radius?: number` (default `160`) — Orbit radius in px
- `reverse?: boolean` (default `false`)
- `path?: boolean` (default `true`) — Show the orbit ring
- `iconSize?: number` (default `32`) — Diameter of each orbiting item in px
- `speed?: number` (default `1`)
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The rotation stops; the items rest evenly spaced on the ring.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The orbit ring is aria-hidden; the orbiting children are read as-is.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "animate-orbit": "orbit calc(var(--duration) * 1s) linear infinite"
  }
 },
 "css": {
  "@keyframes orbit": {
   "0%": {
    "transform": "rotate(calc(var(--angle) * 1deg)) translateY(calc(var(--radius) * -1px)) rotate(calc(var(--angle) * -1deg))"
   },
   "100%": {
    "transform": "rotate(calc(var(--angle) * 1deg + 360deg)) translateY(calc(var(--radius) * -1px)) rotate(calc((var(--angle) * 1deg + 360deg) * -1))"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import {
  GaugeIcon,
  LayersIcon,
  MoonIcon,
  PaletteIcon,
  SparklesIcon,
} from "lucide-react";

import { OrbitingCircles } from "@/components/velora/orbiting-circles";

export default function OrbitingCirclesDemo() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center">
      <SparklesIcon className="size-7 text-primary" />
      <OrbitingCircles radius={80} iconSize={26} duration={18}>
        <LayersIcon className="size-4 text-muted-foreground" />
        <PaletteIcon className="size-4 text-muted-foreground" />
        <GaugeIcon className="size-4 text-muted-foreground" />
        <MoonIcon className="size-4 text-muted-foreground" />
      </OrbitingCircles>
    </div>
  );
}
```
