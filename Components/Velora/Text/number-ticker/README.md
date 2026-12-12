# Number Ticker

Springs a number up when it enters the viewport.

- **Type:** component
- **Category:** Text
- **Size:** 0.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/number-ticker
- **Registry:** https://velora.colorlib.com/r/number-ticker.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/number-ticker.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/number-ticker
```

## Files

- `number-ticker.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### NumberTicker
- `value: number`
- `startValue?: number` (default `0`)
- `delay?: number` (default `0`) — Seconds to wait after entering the viewport
- `decimalPlaces?: number` (default `0`)
- `prefix?: string` (default `""`)
- `suffix?: string` (default `""`)
- …and every `React.HTMLAttributes<HTMLSpanElement>` prop

## Accessibility

- Reduced motion: The final value appears at once when the element scrolls into view, with no count-up.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The final formatted value is always in an sr-only span; the animating digits are aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { NumberTicker } from "@/components/velora/number-ticker";

export default function NumberTickerDemo() {
  return (
    <p className="text-5xl font-semibold tracking-tight">
      <NumberTicker value={12480} suffix="+" />
    </p>
  );
}
```
