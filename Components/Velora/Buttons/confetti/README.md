# Confetti

Dependency-free confetti burst, fired from anywhere.

- **Type:** component
- **Category:** Buttons
- **Size:** 1.6 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/confetti
- **Registry:** https://velora.colorlib.com/r/confetti.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/confetti.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/confetti
```

## Files

- `confetti.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### ConfettiButton
- `children: React.ReactNode`
- …and every `React.ButtonHTMLAttributes<HTMLButtonElement>` prop

## Accessibility

- Reduced motion: confettiBurst does nothing, so clicking shows no burst; the button's own onClick still runs.
- Keyboard: Native <button>: reachable with Tab, Enter or Space fires it (the burst starts from the button's centre), and focus-visible shows a 2px outline in the ring colour.
- Screen readers: Named by its children; the temporary burst canvas is decorative and not exposed.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { ConfettiButton } from "@/components/velora/confetti";

export default function ConfettiDemo() {
  return <ConfettiButton>🎉 Click me</ConfettiButton>;
}
```
