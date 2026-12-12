# Alternating screenshot rows

Two alternating rows of copy with a checklist beside a browser-framed dashboard mock, sides swapped.

- **Type:** block
- **Category:** Feature Sections
- **Source:** https://velora.colorlib.com/blocks/feature-sections#features-split-screenshot
- **Registry:** https://velora.colorlib.com/r/features-split-screenshot.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/features-split-screenshot.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/features-split-screenshot
```

## Files

- `features-split-screenshot.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`, `border-beam`, `browser-mockup`
- shadcn/ui primitives / helpers: `utils`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { FeaturesSplitScreenshot } from "@/components/blocks/features-split-screenshot";

export default function FeaturesSplitScreenshotDemo() {
  return <FeaturesSplitScreenshot />;
}
```
