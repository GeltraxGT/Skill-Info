# Retro Grid

Perspective grid scrolling forever toward the horizon.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 0.7 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/retro-grid
- **Registry:** https://velora.colorlib.com/r/retro-grid.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/retro-grid.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/retro-grid
```

## Files

- `retro-grid.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### RetroGrid
- `angle?: number` (default `55`) — Perspective angle of the grid plane
- `cellSize?: number` (default `56`)
- `opacity?: number` (default `0.4`)
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The scroll animation is off; the perspective grid plane shows as a still grid under the top and bottom fades.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; the wrapper is aria-hidden.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "animate-retro-grid": "retro-grid 18s linear infinite"
  }
 },
 "css": {
  "@keyframes retro-grid": {
   "from": {
    "transform": "translateY(-50%)"
   },
   "to": {
    "transform": "translateY(0)"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { RetroGrid } from "@/components/velora/retro-grid";

export default function RetroGridDemo() {
  return (
    <div className="relative flex min-h-80 w-full items-center justify-center overflow-hidden rounded-xl border bg-radial from-brand-from/20 to-background to-70%">
      <RetroGrid opacity={1} cellSize={48} />
      <div className="relative px-6 text-center">
        <p className="text-sm font-medium text-primary">Launch week · Day 3</p>
        <h2 className="mt-2 text-4xl font-semibold tracking-tight text-balance">
          Back to the grid
        </h2>
      </div>
    </div>
  );
}
```
