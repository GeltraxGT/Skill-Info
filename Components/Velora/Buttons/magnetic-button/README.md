# Magnetic Button

Leans toward the cursor and springs back on leave.

- **Type:** component
- **Category:** Buttons
- **Size:** 1.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/magnetic-button
- **Registry:** https://velora.colorlib.com/r/magnetic-button.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/magnetic-button.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/magnetic-button
```

## Files

- `magnetic-button.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### MagneticButton
- `children: React.ReactNode`
- `className?: string`
- `strength?: number` (default `14`) — How far the button is allowed to travel toward the cursor, in px
- …and every `Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "style" | "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd">` prop

## Accessibility

- Reduced motion: The button stays in place and does not follow the cursor.
- Keyboard: A native <button type="button"> by default: focusable, activates with Enter or Space, with a visible focus-visible outline. Blur resets any offset.
- Screen readers: Announced as a button named by its children; aria-label, other aria-* attributes and disabled are passed through for icon-only or disabled use.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { MagneticButton } from "@/components/velora/magnetic-button";

export default function MagneticButtonDemo() {
  return <MagneticButton>Hover me</MagneticButton>;
}
```
