# Stateful Button

Button that morphs through loading, success and error states while a Promise settles.

- **Type:** component
- **Category:** Buttons
- **Size:** 2.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/stateful-button
- **Registry:** https://velora.colorlib.com/r/stateful-button.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/stateful-button.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/stateful-button
```

## Files

- `stateful-button.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### StatefulButton
- `onClick?: (event: React.MouseEvent<HTMLButtonElement>) => unknown` — Click handler; return a Promise to show loading, then success or error
- `resetAfter?: number` (default `2000`) — Milliseconds the success or error state stays before returning to idle
- `successText?: string` (default `"Done"`) — Shown beside the check and announced when the promise resolves
- `errorText?: string` (default `"Failed"`) — Shown beside the cross and announced when the promise rejects
- …and every `Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick">` prop

## Accessibility

- Reduced motion: The pill no longer shrinks to a circle, the spinner stands still and the labels swap instantly; colour changes remain.
- Keyboard: A native button with a visible focus ring. While pending it uses aria-disabled rather than disabled, so focus stays put and repeat presses are ignored.
- Screen readers: The accessible name stays the button's own label in every state; aria-busy is set while pending and a polite status region announces the success or error text.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
"use client";

import { StatefulButton } from "@/components/velora/stateful-button";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function StatefulButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <StatefulButton onClick={() => wait(1500)} successText="Published">
        Publish post
      </StatefulButton>
      <StatefulButton
        onClick={() => wait(1500)}
        successText="Copied"
        className="text-brand-foreground [--surface:var(--color-brand)]"
      >
        Copy invite link
      </StatefulButton>
    </div>
  );
}
```
