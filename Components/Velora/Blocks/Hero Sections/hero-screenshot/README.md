# Product screenshot hero

Centered headline above a dashboard in a browser frame with a border beam and a logo row.

- **Type:** block
- **Category:** Hero Sections
- **Source:** https://velora.colorlib.com/blocks/hero-sections#hero-screenshot
- **Registry:** https://velora.colorlib.com/r/hero-screenshot.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/hero-screenshot.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/hero-screenshot
```

## Files

- `hero-screenshot.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`, `border-beam`, `browser-mockup`, `logo-cloud`
- shadcn/ui primitives / helpers: `utils`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { HeroScreenshot } from "@/components/blocks/hero-screenshot";

export default function HeroScreenshotDemo() {
  return <HeroScreenshot />;
}
```
