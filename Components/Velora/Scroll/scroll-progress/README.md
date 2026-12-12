# Scroll Progress

Gradient page-progress bar pinned to the top.

- **Type:** component
- **Category:** Scroll
- **Size:** 0.5 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/scroll-progress
- **Registry:** https://velora.colorlib.com/r/scroll-progress.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/scroll-progress.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/scroll-progress
```

## Files

- `scroll-progress.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### ScrollProgress
- `className?: string`
- `container?: React.RefObject<HTMLElement | null>` — Track this scroll box instead of the window

## Accessibility

- Reduced motion: The bar follows the scroll position directly, with no spring easing or overshoot.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; aria-hidden.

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
"use client";

import { useRef } from "react";

import { ScrollProgress } from "@/components/velora/scroll-progress";

export default function ScrollProgressDemo() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={container}
      className="relative h-72 w-full max-w-md overflow-y-auto rounded-xl border"
    >
      {/* On a real page, drop `container` and the default fixed position. */}
      <ScrollProgress container={container} className="sticky" />
      <div className="space-y-4 p-6">
        <p className="font-semibold">Scroll this box</p>
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i} className="text-sm text-muted-foreground">
            Paragraph {i + 1}. The bar above fills as you read, easing on a
            spring so it never jitters.
          </p>
        ))}
      </div>
    </div>
  );
}
```
