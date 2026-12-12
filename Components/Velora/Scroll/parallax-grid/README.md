# Parallax Grid

Gallery columns drifting at different rates for depth.

- **Type:** component
- **Category:** Scroll
- **Size:** 0.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/parallax-grid
- **Registry:** https://velora.colorlib.com/r/parallax-grid.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/parallax-grid.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/parallax-grid
```

## Files

- `parallax-grid.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### ParallaxGrid
- `children: React.ReactNode[]` — Each child becomes one tile; columns drift at different speeds
- `depth?: number` (default `90`) — Maximum vertical drift in px
- `className?: string`

## Accessibility

- Reduced motion: A CSS override pins every tile in its grid cell, so the columns do not drift.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Plain divs, one wrapper per child, with no list or grid semantics beyond what the children provide.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { ParallaxGrid } from "@/components/velora/parallax-grid";

export default function ParallaxGridDemo() {
  return (
    <ParallaxGrid className="w-full max-w-xs gap-2">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="h-14 rounded-lg bg-gradient-to-br from-brand-from/25 to-brand-to/25"
        />
      ))}
    </ParallaxGrid>
  );
}
```
