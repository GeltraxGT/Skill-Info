# Sparkles Text

Twinkling stars orbiting your headline.

- **Type:** component
- **Category:** Text
- **Size:** 1.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/sparkles-text
- **Registry:** https://velora.colorlib.com/r/sparkles-text.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/sparkles-text.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/sparkles-text
```

## Files

- `sparkles-text.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### SparklesText
- `children: React.ReactNode`
- `count?: number` (default `9`) — Number of sparkles
- …and every `React.HTMLAttributes<HTMLSpanElement>` prop

## Accessibility

- Reduced motion: No sparkles render; only the plain text is shown.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Children are read normally; each sparkle SVG is aria-hidden.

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
import { SparklesText } from "@/components/velora/sparkles-text";

export default function SparklesTextDemo() {
  return (
    <SparklesText className="text-3xl font-semibold">
      Magic moments
    </SparklesText>
  );
}
```
