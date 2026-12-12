# Rainbow Button

CTA cycling the brand ramp, with a matching glow beneath.

- **Type:** component
- **Category:** Buttons
- **Size:** 0.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/rainbow-button
- **Registry:** https://velora.colorlib.com/r/rainbow-button.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/rainbow-button.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/rainbow-button
```

## Files

- `rainbow-button.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### RainbowButton
- `speed?: number` (default `4`) — Seconds for one full colour cycle
- `children: React.ReactNode`
- …and every `React.ButtonHTMLAttributes<HTMLButtonElement>` prop

## Accessibility

- Reduced motion: The colour cycle and glow freeze, leaving a static brand gradient with a still glow beneath; the hover glow and press scale remain.
- Keyboard: A native <button>: focusable, activates with Enter or Space, with a visible focus-visible outline.
- Screen readers: Announced as a button named by its text content.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "color-brand": "var(--brand)",
   "color-brand-from": "var(--brand-from)",
   "color-brand-via": "var(--brand-via)",
   "color-brand-to": "var(--brand-to)",
   "animate-rainbow": "rainbow var(--rainbow-duration, 4s) linear infinite"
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
  "@keyframes rainbow": {
   "from": {
    "background-position": "0% 50%"
   },
   "to": {
    "background-position": "200% 50%"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { RainbowButton } from "@/components/velora/rainbow-button";

export default function RainbowButtonDemo() {
  return <RainbowButton>Get started</RainbowButton>;
}
```
