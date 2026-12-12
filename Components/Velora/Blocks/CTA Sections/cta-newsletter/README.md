# Newsletter sign-up

Newsletter card over a glowing dot grid with a labelled email field, subscriber avatars and a privacy note.

- **Type:** block
- **Category:** CTA Sections
- **Source:** https://velora.colorlib.com/blocks/cta-sections#cta-newsletter
- **Registry:** https://velora.colorlib.com/r/cta-newsletter.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/cta-newsletter.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/cta-newsletter
```

## Files

- `cta-newsletter.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `avatar-circles`, `dotted-glow-background`
- shadcn/ui primitives / helpers: `utils`, `button`, `input`, `label`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { CtaNewsletter } from "@/components/blocks/cta-newsletter";

export default function CtaNewsletterDemo() {
  return <CtaNewsletter />;
}
```
