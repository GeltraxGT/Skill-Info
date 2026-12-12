# Moving Border

A light laps the button's border via offset-path.

- **Type:** component
- **Category:** Buttons
- **Size:** 1.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/moving-border
- **Registry:** https://velora.colorlib.com/r/moving-border.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/moving-border.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/moving-border
```

## Files

- `moving-border.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### MovingBorder
- `duration?: number` (default `4`) — Seconds for one lap of the border
- `size?: number` (default `90`) — Length of the travelling light, in px
- `radius?: number` (default `12`) — Corner radius of the border path, in px
- `children: React.ReactNode`
- …and every `React.ButtonHTMLAttributes<HTMLButtonElement>` prop

## Accessibility

- Reduced motion: The travelling light is replaced by a static glow on the top-left and bottom-right corners of the border.
- Keyboard: A native <button>: Enter or Space activate it, with a visible focus-visible outline.
- Screen readers: Announced as a button named by its text; the light layer is aria-hidden.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "color-brand": "var(--brand)",
   "color-brand-from": "var(--brand-from)",
   "color-brand-via": "var(--brand-via)",
   "color-brand-to": "var(--brand-to)",
   "animate-moving-border": "moving-border var(--mb-duration, 4s) linear infinite"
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
  "@keyframes moving-border": {
   "from": {
    "offset-distance": "0%"
   },
   "to": {
    "offset-distance": "100%"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { MovingBorder } from "@/components/velora/moving-border";

export default function MovingBorderDemo() {
  return <MovingBorder>Deploy</MovingBorder>;
}
```
