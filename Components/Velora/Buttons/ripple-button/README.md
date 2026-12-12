# Ripple Button

Expands a ripple from the exact point you pressed.

- **Type:** component
- **Category:** Buttons
- **Size:** 1.2 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/ripple-button
- **Registry:** https://velora.colorlib.com/r/ripple-button.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/ripple-button.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/ripple-button
```

## Files

- `ripple-button.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### RippleButton
- `duration?: number` (default `600`) — Milliseconds for a ripple to finish expanding
- `rippleColor?: string` (default `"currentColor"`) — Any CSS colour; defaults to a translucent version of the text colour
- `children: React.ReactNode`
- …and every `React.ButtonHTMLAttributes<HTMLButtonElement>` prop

## Accessibility

- Reduced motion: No ripple is created on click; the button keeps its hover background change only.
- Keyboard: A native <button>: Enter or Space activate it, with a visible focus-visible outline. Keyboard activation ripples from the centre.
- Screen readers: Announced as a button named by its text; the ripple layer is aria-hidden.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "animate-ripple": "ripple 600ms ease-out forwards"
  }
 },
 "css": {
  "@keyframes ripple": {
   "from": {
    "transform": "scale(0)",
    "opacity": "0.35"
   },
   "to": {
    "transform": "scale(1)",
    "opacity": "0"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { RippleButton } from "@/components/velora/ripple-button";

export default function RippleButtonDemo() {
  return <RippleButton>Click me</RippleButton>;
}
```
