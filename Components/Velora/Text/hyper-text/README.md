# Hyper Text

Scrambles through letters and resolves into the real text.

- **Type:** component
- **Category:** Text
- **Size:** 1.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/hyper-text
- **Registry:** https://velora.colorlib.com/r/hyper-text.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/hyper-text.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/hyper-text
```

## Files

- `hyper-text.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### HyperText
- `children: string`
- `frame?: number` (default `40`) — Milliseconds between scramble frames
- `onHover?: boolean` (default `false`) — Scramble on hover instead of on mount
- `className?: string`

## Accessibility

- Reduced motion: No scramble runs, on mount or on hover; the text renders as-is.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The real text is in an sr-only span and the scrambling visual copy is aria-hidden, so assistive tech never reads random letters.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { HyperText } from "@/components/velora/hyper-text";

export default function HyperTextDemo() {
  return <HyperText className="text-2xl font-semibold">VELORA UI</HyperText>;
}
```
