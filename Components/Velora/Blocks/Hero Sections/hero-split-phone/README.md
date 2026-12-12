# Phone split hero

App launch hero with an email capture on the left and an app screen in an iPhone frame.

- **Type:** block
- **Category:** Hero Sections
- **Source:** https://velora.colorlib.com/blocks/hero-sections#hero-split-phone
- **Registry:** https://velora.colorlib.com/r/hero-split-phone.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/hero-split-phone.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/hero-split-phone
```

## Files

- `hero-split-phone.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`, `iphone-mockup`, `ripple`
- shadcn/ui primitives / helpers: `utils`, `button`, `input`, `label`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { HeroSplitPhone } from "@/components/blocks/hero-split-phone";

export default function HeroSplitPhoneDemo() {
  return <HeroSplitPhone />;
}
```
