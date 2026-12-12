# Text Highlighter

Marker-pen sweep that draws in when the phrase scrolls into view.

- **Type:** component
- **Category:** Text
- **Size:** 0.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/text-highlighter
- **Registry:** https://velora.colorlib.com/r/text-highlighter.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/text-highlighter.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/text-highlighter
```

## Files

- `text-highlighter.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### TextHighlighter
- `children: React.ReactNode`
- `color?: string` (default `"color-mix(in oklch, var(--brand) 30%, transparent)"`) — Any CSS colour; defaults to a translucent brand wash
- `duration?: number` (default `0.7`) — Seconds for the sweep
- `className?: string`

## Accessibility

- Reduced motion: The marker wash appears instantly at full width once the phrase scrolls into view, with no sweep.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The text is read normally; the highlight bar is aria-hidden and the emphasis is visual only (no <mark> or <strong> semantics).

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
import { TextHighlighter } from "@/components/velora/text-highlighter";

export default function TextHighlighterDemo() {
  return (
    <p className="max-w-xs text-center text-lg">
      Every component ships <TextHighlighter>its own receipts</TextHighlighter>.
    </p>
  );
}
```
