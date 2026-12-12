# Aurora Background

Velora's signature drifting aurora gradient backdrop.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 0.6 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/aurora-background
- **Registry:** https://velora.colorlib.com/r/aurora-background.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/aurora-background.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/aurora-background
```

## Files

- `aurora-background.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### AuroraBackground
- `intensity?: "subtle" | "medium" | "vivid"` (default `"medium"`) — Overall opacity of the aurora blobs
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The drift animation is off; the three blurred colour blobs rest at their default positions, so the glow is unchanged but static.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; the wrapper is aria-hidden and ignored by assistive tech.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "color-brand": "var(--brand)",
   "color-brand-from": "var(--brand-from)",
   "color-brand-via": "var(--brand-via)",
   "color-brand-to": "var(--brand-to)",
   "animate-aurora-1": "aurora-1 14s ease-in-out infinite alternate",
   "animate-aurora-2": "aurora-2 18s ease-in-out infinite alternate",
   "animate-aurora-3": "aurora-3 22s ease-in-out infinite alternate"
  },
  "light": {
   "brand": "oklch(0.546 0.245 263)",
   "brand-from": "oklch(0.546 0.245 263)",
   "brand-via": "oklch(0.623 0.214 260)",
   "brand-to": "oklch(0.685 0.169 237)"
  },
  "dark": {
   "brand": "oklch(0.623 0.214 260)",
   "brand-from": "oklch(0.623 0.214 260)",
   "brand-via": "oklch(0.707 0.165 255)",
   "brand-to": "oklch(0.746 0.16 233)"
  }
 },
 "css": {
  "@keyframes aurora-1": {
   "0%": {
    "transform": "translate(-10%, -12%) scale(1)"
   },
   "50%": {
    "transform": "translate(12%, 8%) scale(1.25)"
   },
   "100%": {
    "transform": "translate(-6%, 14%) scale(0.95)"
   }
  },
  "@keyframes aurora-2": {
   "0%": {
    "transform": "translate(12%, 10%) scale(1.1)"
   },
   "50%": {
    "transform": "translate(-14%, -6%) scale(0.9)"
   },
   "100%": {
    "transform": "translate(8%, -12%) scale(1.2)"
   }
  },
  "@keyframes aurora-3": {
   "0%": {
    "transform": "translate(0%, 16%) scale(0.95)"
   },
   "50%": {
    "transform": "translate(10%, -10%) scale(1.15)"
   },
   "100%": {
    "transform": "translate(-12%, 4%) scale(1)"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { AuroraBackground } from "@/components/velora/aurora-background";

export default function AuroraBackgroundDemo() {
  return (
    <div className="relative flex min-h-80 w-full items-center justify-center overflow-hidden rounded-xl border bg-background">
      <AuroraBackground intensity="vivid" />
      <div className="relative px-6 text-center">
        <p className="text-sm font-medium text-foreground/70">Spring release</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Northern lights for your hero
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-foreground/70 text-balance">
          A slow, drifting gradient that sits behind any headline.
        </p>
      </div>
    </div>
  );
}
```
