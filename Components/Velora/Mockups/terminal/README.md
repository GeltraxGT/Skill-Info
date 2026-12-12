# Terminal

A terminal window that types its lines in view.

- **Type:** component
- **Category:** Mockups
- **Size:** 1.4 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/terminal
- **Registry:** https://velora.colorlib.com/r/terminal.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/terminal.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/terminal
```

## Files

- `terminal.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Terminal
- `lines: string[]` — Lines to type. Prefix with "$ " to render a prompt-colored command.
- `title?: string` (default `"bash"`)
- `speed?: number` (default `18`) — ms per character
- `className?: string`

## Accessibility

- Reduced motion: All lines render in full immediately with no typing effect and no blinking cursor.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The full lines are always available as visually hidden text; the typed visual layer is aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { Terminal } from "@/components/velora/terminal";

export default function TerminalDemo() {
  return (
    <Terminal
      className="max-w-md"
      lines={[
        "$ npx shadcn@latest add velora/marquee",
        "✔ Checking registry…",
        "✔ Installing dependencies…",
        "✔ Created components/velora/marquee.tsx",
      ]}
    />
  );
}
```
