# Testimonial marquee

Two rows of review cards scrolling in opposite directions, with faded edges and pause on hover or focus.

- **Type:** block
- **Category:** Testimonial Sections
- **Source:** https://velora.colorlib.com/blocks/testimonial-sections#testimonials-marquee
- **Registry:** https://velora.colorlib.com/r/testimonials-marquee.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/testimonials-marquee.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/testimonials-marquee
```

## Files

- `testimonials-marquee.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`, `marquee`
- shadcn/ui primitives / helpers: `utils`, `avatar`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { TestimonialsMarquee } from "@/components/blocks/testimonials-marquee";

export default function TestimonialsMarqueeDemo() {
  return <TestimonialsMarquee />;
}
```
