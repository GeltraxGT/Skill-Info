# Glare Card

Sheet of light tracking the cursor, like a foil trading card.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 0.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/glare-card
- **Registry:** https://velora.colorlib.com/r/glare-card.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/glare-card.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/glare-card
```

## Files

- `glare-card.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### GlareCard
- `children: React.ReactNode`
- `className?: string`

## Accessibility

- Reduced motion: The glare still follows the cursor, since it is pointer-driven, but it appears and disappears without the fade.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The glare layer is aria-hidden and the children are read normally.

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
import { SparklesIcon } from "lucide-react";

import { GlareCard } from "@/components/velora/glare-card";

export default function GlareCardDemo() {
  return (
    <GlareCard className="w-full max-w-sm bg-linear-to-br from-brand-from/25 via-card to-card shadow-xl shadow-black/10">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold tracking-tight">Velora Pass</span>
        <SparklesIcon aria-hidden className="size-5 text-primary" />
      </div>
      <p className="mt-10 font-mono text-lg tracking-[0.2em]">•••• •••• 4821</p>
      <div className="mt-6 flex items-end justify-between text-xs">
        <div>
          <p className="text-muted-foreground">Member</p>
          <p className="mt-0.5 text-sm font-medium">Priya Raman</p>
        </div>
        <div className="text-right">
          <p className="text-muted-foreground">Valid thru</p>
          <p className="mt-0.5 text-sm font-medium tabular-nums">09/28</p>
        </div>
      </div>
    </GlareCard>
  );
}
```
