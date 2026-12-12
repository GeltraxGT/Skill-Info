# Stepper

Progress indicator for multi-step forms and checkouts.

- **Type:** component
- **Category:** Forms
- **Size:** 1.4 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/stepper
- **Registry:** https://velora.colorlib.com/r/stepper.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/stepper.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/stepper
```

## Files

- `stepper.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Stepper
- `steps: string[]`
- `current: number` — Zero-based index of the step in progress
- `onStepClick?: (index: number) => void` — Make completed steps clickable; other markers render as plain text
- `className?: string`

## Accessibility

- Reduced motion: The progress bar jumps to its new fill instead of animating. Marker colors still change with a short color transition.
- Keyboard: With `onStepClick`, completed steps are buttons that Tab reaches and Enter or Space activates. Otherwise markers are plain text and not focusable.
- Screen readers: An ordered list where each marker is named like "Step 1: Account, complete" and the current step's item has aria-current="step".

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
import { Stepper } from "@/components/velora/stepper";

export default function StepperDemo() {
  return (
    <Stepper
      className="max-w-xs"
      steps={["Account", "Plan", "Done"]}
      current={1}
    />
  );
}
```
