# Container Scroll

Screenshot panel that rotates flat as it scrolls into view.

- **Type:** component
- **Category:** Scroll
- **Size:** 0.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/container-scroll
- **Registry:** https://velora.colorlib.com/r/container-scroll.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/container-scroll.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/container-scroll
```

## Files

- `container-scroll.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### ContainerScroll
- `header?: React.ReactNode` — Headline area above the panel
- `children: React.ReactNode`
- `className?: string`

## Accessibility

- Reduced motion: A CSS override keeps the panel flat and the header in place: no 26° tilt, no scale, no scroll offset.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Plain wrapper divs; the header and children pass through unchanged.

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
import { ContainerScroll } from "@/components/velora/container-scroll";

export default function ContainerScrollDemo() {
  return (
    <ContainerScroll className="w-full max-w-xs">
      <div className="flex h-28 items-center justify-center bg-gradient-to-br from-brand-from/20 to-brand-to/20 text-sm text-muted-foreground">
        Your screenshot
      </div>
    </ContainerScroll>
  );
}
```
