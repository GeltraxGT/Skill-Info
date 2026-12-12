# Browser Mockup

Browser window frame for product screenshots.

- **Type:** component
- **Category:** Mockups
- **Size:** 0.5 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/browser-mockup
- **Registry:** https://velora.colorlib.com/r/browser-mockup.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/browser-mockup.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/browser-mockup
```

## Files

- `browser-mockup.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### BrowserMockup
- `url?: string` (default `"velora.dev"`)
- `children: React.ReactNode`
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: Static; no animation.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The URL text is read as plain text, then the children; the window dots are empty.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { BrowserMockup } from "@/components/velora/browser-mockup";

export default function BrowserMockupDemo() {
  return (
    <BrowserMockup url="velora.dev" className="w-full max-w-md">
      <div className="flex h-40 items-center justify-center bg-gradient-to-br from-brand-from/20 via-brand-via/15 to-brand-to/20">
        <p className="text-sm text-muted-foreground">Your product here</p>
      </div>
    </BrowserMockup>
  );
}
```
