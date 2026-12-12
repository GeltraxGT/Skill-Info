# Spotlight Card

A radial glow that follows the cursor across the card.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 0.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/spotlight-card
- **Registry:** https://velora.colorlib.com/r/spotlight-card.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/spotlight-card.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/spotlight-card
```

## Files

- `spotlight-card.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### SpotlightCard
- `children: React.ReactNode`
- `radius?: number` (default `320`) — Radius of the spotlight in px
- `color?: string` (default `"color-mix(in oklab, var(--brand) 14%, transparent)"`) — Any CSS color for the glow
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: Unchanged: the radial glow still fades in on hover and follows the pointer, as a color highlight with no element movement.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The glow layer is aria-hidden; only the children are read.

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
import { SpotlightCard } from "@/components/velora/spotlight-card";

export default function SpotlightCardDemo() {
  return (
    <SpotlightCard className="w-full max-w-sm p-8">
      <h3 className="font-semibold">Move your cursor here</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        The glow follows the pointer across the card surface.
      </p>
    </SpotlightCard>
  );
}
```
