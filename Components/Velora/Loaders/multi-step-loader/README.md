# Multi Step Loader

Full-screen overlay that ticks through a list of steps, keeping the active one centred.

- **Type:** component
- **Category:** Loaders
- **Size:** 3.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/multi-step-loader
- **Registry:** https://velora.colorlib.com/r/multi-step-loader.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/multi-step-loader.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/multi-step-loader
```

## Files

- `multi-step-loader.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### MultiStepLoader
- `loading: boolean` — Show the overlay
- `steps: LoaderStep[]` — Steps, in order
- `current?: number` — Active step index (steps.length = all done); omit to auto-advance
- `duration?: number` (default `1600`) — Milliseconds per step when auto-advancing
- `loop?: boolean` (default `false`) — Start again after the last step instead of finishing
- `title?: string` — Visible heading, also the dialog's accessible name
- `onComplete?: () => void` — Called one `duration` after every auto-advanced step is done
- `onClose?: () => void` — Renders a close button and lets Escape dismiss the overlay
- …and every `Omit<React.DialogHTMLAttributes<HTMLDialogElement>, "title" | "open" | "onClose">` prop

## Accessibility

- Reduced motion: The list jumps to the active step instead of scrolling, the spinner stands still and the overlay appears without a fade; steps still advance on schedule.
- Keyboard: Built on a modal <dialog>: focus moves into it on open, Tab stays inside, and focus returns to the trigger on close. With onClose, Escape and a Close button dismiss it; a looping loader pauses while hovered or while its Close button has focus.
- Screen readers: A polite live region announces each change ("Step 2 of 5: Installing dependencies"); the steps are an ordered list with aria-current="step" on the active one and completed steps marked done.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
"use client";

import { useState } from "react";

import { MultiStepLoader } from "@/components/velora/multi-step-loader";

const steps = [
  { text: "Creating your workspace" },
  { text: "Inviting your team" },
  { text: "Importing projects" },
  { text: "Setting up permissions" },
  { text: "Applying your theme" },
  { text: "Almost there" },
];

export default function MultiStepLoaderDemo() {
  const [loading, setLoading] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setLoading(true)}
        className="h-10 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Show loader
      </button>
      <MultiStepLoader
        loading={loading}
        steps={steps}
        duration={1400}
        loop
        onClose={() => setLoading(false)}
      />
    </>
  );
}
```
