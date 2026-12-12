# Vanish Input

Search field whose placeholder cycles while empty.

- **Type:** component
- **Category:** Forms
- **Size:** 1.6 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/vanish-input
- **Registry:** https://velora.colorlib.com/r/vanish-input.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/vanish-input.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/vanish-input
```

## Files

- `vanish-input.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### VanishInput
- `placeholders: string[]` — Cycled through while the field is empty
- `interval?: number` (default `3`) — Seconds each placeholder is held
- `label?: string` (default `"Search"`) — Accessible name for the input
- `onSubmit?: (value: string) => void`
- `className?: string`

## Accessibility

- Reduced motion: The placeholder does not cycle: it stays on the first entry, with no slide or fade.
- Keyboard: A native form: the input is focusable, Enter submits, and focus stays in the input after submitting. The placeholder stops cycling while the field is hovered or focused.
- Screen readers: The input is named by the `label` prop (default "Search"); the rotating placeholder is aria-hidden and the icon button is named "Submit".

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { VanishInput } from "@/components/velora/vanish-input";

export default function VanishInputDemo() {
  return (
    <VanishInput
      className="max-w-xs"
      placeholders={[
        "Search components…",
        "Try 'border beam'",
        "Try 'bento grid'",
      ]}
    />
  );
}
```
