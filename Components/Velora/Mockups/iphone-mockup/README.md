# iPhone Mockup

iPhone frame with dynamic island — pure CSS.

- **Type:** component
- **Category:** Mockups
- **Size:** 0.6 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/iphone-mockup
- **Registry:** https://velora.colorlib.com/r/iphone-mockup.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/iphone-mockup.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/iphone-mockup
```

## Files

- `iphone-mockup.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### IphoneMockup
- `children: React.ReactNode`
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: Static; no animation.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The frame parts are empty elements; only the children are read.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { IphoneMockup } from "@/components/velora/iphone-mockup";

export default function IphoneMockupDemo() {
  return (
    <IphoneMockup className="w-44">
      <div className="flex size-full items-center justify-center bg-gradient-to-b from-brand-from/25 to-brand-to/25 pt-10">
        <p className="text-xs text-muted-foreground">Your app here</p>
      </div>
    </IphoneMockup>
  );
}
```
