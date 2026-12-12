# Loaders

Five tiny CSS loading indicators — dots, pulse, orbit, bars and spinner.

- **Type:** component
- **Category:** Loaders
- **Size:** 1.6 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/loaders
- **Registry:** https://velora.colorlib.com/r/loaders.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/loaders.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/loaders
```

## Files

- `loaders.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### DotsLoader
- `size?: LoaderSize` (default `"md"`) — Overall size: sm = 16px, md = 24px, lg = 32px
- `label?: string` (default `"Loading"`) — Text read by screen readers (visually hidden)
- …and every `React.HTMLAttributes<HTMLSpanElement>` prop

#### PulseLoader
- `size?: LoaderSize` (default `"md"`) — Overall size: sm = 16px, md = 24px, lg = 32px
- `label?: string` (default `"Loading"`) — Text read by screen readers (visually hidden)
- …and every `React.HTMLAttributes<HTMLSpanElement>` prop

#### OrbitLoader
- `size?: LoaderSize` (default `"md"`) — Overall size: sm = 16px, md = 24px, lg = 32px
- `label?: string` (default `"Loading"`) — Text read by screen readers (visually hidden)
- …and every `React.HTMLAttributes<HTMLSpanElement>` prop

#### BarsLoader
- `size?: LoaderSize` (default `"md"`) — Overall size: sm = 16px, md = 24px, lg = 32px
- `label?: string` (default `"Loading"`) — Text read by screen readers (visually hidden)
- …and every `React.HTMLAttributes<HTMLSpanElement>` prop

#### SpinnerLoader
- `size?: LoaderSize` (default `"md"`) — Overall size: sm = 16px, md = 24px, lg = 32px
- `label?: string` (default `"Loading"`) — Text read by screen readers (visually hidden)
- …and every `React.HTMLAttributes<HTMLSpanElement>` prop

## Accessibility

- Reduced motion: Bouncing, spinning and rippling stop; each loader holds its shape and fades gently in and out on a 2-second cycle instead.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Each loader is role="status" with a visually hidden label ("Loading" by default); pass aria-hidden when nearby text already says what is happening.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import {
  BarsLoader,
  DotsLoader,
  OrbitLoader,
  PulseLoader,
  SpinnerLoader,
} from "@/components/velora/loaders";

const loaders = [
  { name: "Dots", Loader: DotsLoader },
  { name: "Pulse", Loader: PulseLoader },
  { name: "Orbit", Loader: OrbitLoader },
  { name: "Bars", Loader: BarsLoader },
  { name: "Spinner", Loader: SpinnerLoader },
];

export default function LoadersDemo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-5">
      {loaders.map(({ name, Loader }) => (
        <div
          key={name}
          className="flex flex-col items-center gap-4 rounded-2xl border bg-card px-4 py-6"
        >
          <div className="flex h-10 items-center gap-4 text-brand">
            <Loader size="sm" />
            <Loader size="lg" />
          </div>
          <span className="text-xs font-medium text-muted-foreground">{name}</span>
        </div>
      ))}
    </div>
  );
}
```
