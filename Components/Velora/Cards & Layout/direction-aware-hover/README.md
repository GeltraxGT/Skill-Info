# Direction Aware Hover

Overlay enters from the edge the cursor actually crossed.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.3 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/direction-aware-hover
- **Registry:** https://velora.colorlib.com/r/direction-aware-hover.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/direction-aware-hover.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/direction-aware-hover
```

## Files

- `direction-aware-hover.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### DirectionAwareHover
- `children: React.ReactNode`
- `overlay: React.ReactNode` — Slides in from whichever edge the cursor crossed
- `className?: string`

## Accessibility

- Reduced motion: The overlay appears and disappears instantly instead of sliding in from the entry edge.
- Keyboard: The card is focusable (tabIndex 0); keyboard focus on it or on anything inside reveals the overlay, and moving focus out hides it. On touch, a tap toggles the overlay.
- Screen readers: The overlay is only moved off-canvas, not hidden, so both the base content and the overlay text are read regardless of state.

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
import { DirectionAwareHover } from "@/components/velora/direction-aware-hover";

export default function DirectionAwareHoverDemo() {
  return (
    <DirectionAwareHover
      className="size-44"
      overlay={<span className="font-medium">Enters from your edge</span>}
    >
      <div className="flex size-full items-center justify-center bg-muted">
        <span className="text-sm text-muted-foreground">Hover me</span>
      </div>
    </DirectionAwareHover>
  );
}
```
