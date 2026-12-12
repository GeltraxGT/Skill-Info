# Typewriter

Types, holds and deletes through a list of words.

- **Type:** component
- **Category:** Text
- **Size:** 1.3 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/typewriter
- **Registry:** https://velora.colorlib.com/r/typewriter.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/typewriter.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/typewriter
```

## Files

- `typewriter.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Typewriter
- `words: string[]`
- `typeSpeed?: number` (default `70`) — ms per typed character
- `deleteSpeed?: number` (default `40`) — ms per deleted character
- `holdTime?: number` (default `1800`) — ms to hold a completed word
- `loop?: boolean` (default `true`)
- `cursor?: boolean` (default `true`)
- …and every `React.HTMLAttributes<HTMLSpanElement>` prop

## Accessibility

- Reduced motion: The first word shows as static text with no typing, deleting or cursor. With motion allowed, typing pauses while the pointer is over the text or focus is inside it.
- Keyboard: Decorative; nothing to operate.
- Screen readers: All words are exposed once, comma-separated, in an sr-only span; the typed text and cursor are aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { AnimatedGradientText } from "@/components/velora/animated-gradient-text";
import { Typewriter } from "@/components/velora/typewriter";

export default function TypewriterDemo() {
  return (
    <p className="text-2xl font-semibold">
      Build it{" "}
      <AnimatedGradientText>
        <Typewriter words={["faster.", "smoother.", "free."]} />
      </AnimatedGradientText>
    </p>
  );
}
```
