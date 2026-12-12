# Sticky Banner

Dismissible announcement bar pinned above the header.

- **Type:** component
- **Category:** Navigation
- **Size:** 1.2 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/sticky-banner
- **Registry:** https://velora.colorlib.com/r/sticky-banner.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/sticky-banner.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/sticky-banner
```

## Files

- `sticky-banner.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### StickyBanner
- `dismissible?: boolean` (default `true`) — Hide the dismiss button for banners that must stay put
- `onDismiss?: () => void` — Called after the banner is dismissed; focus has already moved to the next focusable element
- `children: React.ReactNode`
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: Nothing animates, so reduced-motion users see the same banner.
- Keyboard: The dismiss button is a native button with a visible focus outline. Dismissing moves focus to the next focusable element after the banner.
- Screen readers: The dismiss button is named "Dismiss announcement"; the banner itself is a plain div with no landmark role.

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
import { StickyBanner } from "@/components/velora/sticky-banner";

export default function StickyBannerDemo() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-lg border">
      <StickyBanner className="static">
        <span className="text-sm">Velora 0.4 is out — 64 components</span>
      </StickyBanner>
      <div className="h-20 bg-muted/40" />
    </div>
  );
}
```
