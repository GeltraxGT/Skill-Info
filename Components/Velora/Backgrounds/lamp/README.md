# Lamp

A glowing lamp-line header that expands into view.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 0.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/lamp
- **Registry:** https://velora.colorlib.com/r/lamp.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/lamp.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/lamp
```

## Files

- `lamp.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Lamp
- `children: React.ReactNode`
- `className?: string`

## Accessibility

- Reduced motion: The cones and lamp line appear at full width and opacity when scrolled into view, with no expansion.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Every lamp layer is aria-hidden; only the children are exposed, as normal content.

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
import { Lamp } from "@/components/velora/lamp";

export default function LampDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl border bg-background">
      {/* The mask fades the light cones out at the sides and bottom, so the
          glow reads as a beam at any width instead of a solid block. */}
      <Lamp className="py-10 [&>div:first-child]:min-h-52 [&>div:first-child]:mask-[radial-gradient(ellipse_70%_75%_at_50%_25%,black_45%,transparent)]">
        <h2 className="text-3xl font-semibold tracking-tight text-balance">
          Lit from above
        </h2>
        <p className="mt-2 max-w-xs text-sm text-muted-foreground text-balance">
          A glowing lamp line that opens as the section scrolls in.
        </p>
      </Lamp>
    </div>
  );
}
```
