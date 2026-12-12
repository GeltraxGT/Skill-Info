# Flickering Grid

Grid of squares fading in and out on staggered timers.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 0.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/flickering-grid
- **Registry:** https://velora.colorlib.com/r/flickering-grid.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/flickering-grid.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/flickering-grid
```

## Files

- `flickering-grid.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### FlickeringGrid
- `squareSize?: number` (default `4`) — Square size in px
- `gap?: number` (default `6`) — Gap between squares in px
- `columns?: number` (default `40`) — Number of columns and rows to render
- `rows?: number` (default `20`)
- `className?: string`

## Accessibility

- Reduced motion: The flicker stops and every square rests at a fixed opacity halfway between --flicker-min and --flicker-max (about 0.27 by default), leaving an even, dim dot pattern.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative: the grid is aria-hidden and ignores pointer events.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "animate-flicker": "flicker 3s steps(1, end) infinite"
  }
 },
 "css": {
  "@keyframes flicker": {
   "0%, 100%": {
    "opacity": "var(--flicker-max, 0.45)"
   },
   "50%": {
    "opacity": "var(--flicker-min, 0.08)"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { FlickeringGrid } from "@/components/velora/flickering-grid";

export default function FlickeringGridDemo() {
  return (
    <div className="flex h-full min-h-64 w-full items-center justify-center overflow-hidden rounded-lg relative bg-neutral-950 text-white/70">
      <FlickeringGrid columns={44} rows={16} />
      <p className="relative text-xl font-semibold text-white">
        Flickering Grid
      </p>
    </div>
  );
}
```
