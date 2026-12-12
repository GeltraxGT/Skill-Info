# Noise Background

Drifting brand-gradient blobs under a static film-grain overlay; wraps its content.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 1.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/noise-background
- **Registry:** https://velora.colorlib.com/r/noise-background.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/noise-background.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/noise-background
```

## Files

- `noise-background.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### NoiseBackground
- `grain?: number` (default `0.35`) — Film-grain opacity, 0–1 (0 hides the grain)
- `speed?: number` (default `1`) — Drift speed multiplier
- `pauseOnHover?: boolean` (default `true`) — Pause the drift while hovered (focus inside always pauses it)
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The blobs never move; the gradient wash and grain render as a still backdrop.
- Keyboard: The wrapper is not focusable. The drift stops while focus is inside it (and while hovered, unless pauseOnHover is false); it also stops offscreen and in hidden tabs.
- Screen readers: The blob and grain layers are aria-hidden; only the children are announced.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { NoiseBackground } from "@/components/velora/noise-background";

export default function NoiseBackgroundDemo() {
  return (
    <NoiseBackground className="flex min-h-80 w-full items-center justify-center rounded-2xl border px-6">
      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Quiet software for loud ideas
        </h2>
        <p className="mt-3 text-foreground/75">A calm workspace for teams that ship.</p>
      </div>
    </NoiseBackground>
  );
}
```
