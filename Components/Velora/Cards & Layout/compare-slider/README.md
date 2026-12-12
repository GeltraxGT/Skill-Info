# Compare Slider

Before/after wipe with a keyboard-accessible divider.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.2 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/compare-slider
- **Registry:** https://velora.colorlib.com/r/compare-slider.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/compare-slider.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/compare-slider
```

## Files

- `compare-slider.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### CompareSlider
- `before: React.ReactNode`
- `after: React.ReactNode`
- `initial?: number` (default `50`) — Starting divider position, 0–100
- `label?: string` (default `"Compare before and after"`) — Announced by the slider handle
- `className?: string`

## Accessibility

- Reduced motion: Nothing animates: the divider and clip jump straight to the slider value, so reduced-motion users see the same thing as everyone else.
- Keyboard: The handle is a native range input covering the panel. Tab focuses it (the panel shows a focus ring), and Arrow keys, Home, End, PageUp and PageDown move the divider.
- Screen readers: A native slider (0 to 100, position announced) named by the `label` prop, default "Compare before and after"; the visual divider is aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { CompareSlider } from "@/components/velora/compare-slider";

export default function CompareSliderDemo() {
  return (
    <CompareSlider
      className="max-w-sm"
      before={
        <div className="flex size-full items-center justify-center bg-neutral-900 text-sm text-white">
          Before
        </div>
      }
      after={
        <div className="flex size-full items-center justify-center bg-gradient-to-br from-brand-from to-brand-to text-sm text-white">
          After
        </div>
      }
    />
  );
}
```
