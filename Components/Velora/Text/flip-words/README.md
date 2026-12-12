# Flip Words

Cycles words with a springy blur-flip transition.

- **Type:** component
- **Category:** Text
- **Size:** 0.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/flip-words
- **Registry:** https://velora.colorlib.com/r/flip-words.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/flip-words.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/flip-words
```

## Files

- `flip-words.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### FlipWords
- `words: string[]`
- `duration?: number` (default `2600`) — ms each word stays on screen
- `className?: string`

## Accessibility

- Reduced motion: The first word stays on screen and the words don't cycle. With motion allowed, cycling pauses while the pointer is over the word or focus is inside it.
- Keyboard: Decorative; nothing to operate.
- Screen readers: All words are exposed once, comma-separated, in an sr-only span; the rotating visual word is aria-hidden, so nothing is announced on change.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { FlipWords } from "@/components/velora/flip-words";

export default function FlipWordsDemo() {
  return (
    <p className="text-2xl font-semibold">
      Make it{" "}
      <FlipWords
        words={["modern", "animated", "accessible"]}
        className="text-primary"
      />
    </p>
  );
}
```
