# Animated Gradient Text

Brand gradient sweeping continuously through text.

- **Type:** component
- **Category:** Text
- **Size:** 0.3 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/animated-gradient-text
- **Registry:** https://velora.colorlib.com/r/animated-gradient-text.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/animated-gradient-text.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/animated-gradient-text
```

## Files

- `animated-gradient-text.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### AnimatedGradientText
- `children: React.ReactNode`
- …and every `React.HTMLAttributes<HTMLSpanElement>` prop

## Accessibility

- Reduced motion: The pan animation is off; the text keeps a fixed gradient (the brand-from to brand-via section).
- Keyboard: Decorative; nothing to operate.
- Screen readers: Children are read as normal text; the gradient is a background-clip effect and adds nothing to the accessible text.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "color-brand": "var(--brand)",
   "color-brand-from": "var(--brand-from)",
   "color-brand-via": "var(--brand-via)",
   "color-brand-to": "var(--brand-to)",
   "animate-gradient": "gradient 6s ease infinite"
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
  "@keyframes gradient": {
   "0%, 100%": {
    "background-position": "0% 50%"
   },
   "50%": {
    "background-position": "100% 50%"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { AnimatedGradientText } from "@/components/velora/animated-gradient-text";

export default function AnimatedGradientTextDemo() {
  return (
    <p className="text-3xl font-semibold">
      Ship <AnimatedGradientText>beautiful</AnimatedGradientText> pages
    </p>
  );
}
```
