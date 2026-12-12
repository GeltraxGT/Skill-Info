# Tracing Beam

Gradient line that draws itself down long-form content.

- **Type:** component
- **Category:** Scroll
- **Size:** 0.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/tracing-beam
- **Registry:** https://velora.colorlib.com/r/tracing-beam.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/tracing-beam.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/tracing-beam
```

## Files

- `tracing-beam.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### TracingBeam
- `children: React.ReactNode`
- `className?: string`

## Accessibility

- Reduced motion: The beam is drawn at full length from the start instead of following your scroll.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The beam is aria-hidden; children render unchanged.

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
import { TracingBeam } from "@/components/velora/tracing-beam";

export default function TracingBeamDemo() {
  return (
    <TracingBeam className="max-w-xs pl-6">
      <div className="space-y-2">
        <div className="h-2 w-full rounded bg-muted-foreground/25" />
        <div className="h-2 w-4/5 rounded bg-muted-foreground/25" />
        <div className="h-2 w-3/5 rounded bg-muted-foreground/25" />
        <p className="pt-2 text-xs text-muted-foreground">
          The beam draws as you read.
        </p>
      </div>
    </TracingBeam>
  );
}
```
