# Word Rotate

Swaps a single word on a quiet vertical roll.

- **Type:** component
- **Category:** Text
- **Size:** 0.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/word-rotate
- **Registry:** https://velora.colorlib.com/r/word-rotate.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/word-rotate.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/word-rotate
```

## Files

- `word-rotate.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### WordRotate
- `words: string[]`
- `interval?: number` (default `2.5`) — Seconds each word is held
- `className?: string`

## Accessibility

- Reduced motion: The first word stays on screen and the words don't rotate. With motion allowed, rotation pauses while the pointer is over the word, while focus is inside it, and while the tab is hidden.
- Keyboard: Decorative; nothing to operate.
- Screen readers: All words are exposed once, comma-separated, in an sr-only span; the rotating visual word is aria-hidden, so nothing is announced on change.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { WordRotate } from "@/components/velora/word-rotate";

export default function WordRotateDemo() {
  return (
    <p className="text-2xl font-semibold">
      Build{" "}
      <WordRotate
        words={["faster", "lighter", "calmer"]}
        className="text-brand"
      />
    </p>
  );
}
```
