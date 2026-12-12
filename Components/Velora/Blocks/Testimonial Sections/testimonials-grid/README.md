# Testimonial grid

Masonry wall of social posts and quote cards, led by a wide case-study quote with a headline metric.

- **Type:** block
- **Category:** Testimonial Sections
- **Source:** https://velora.colorlib.com/blocks/testimonial-sections#testimonials-grid
- **Registry:** https://velora.colorlib.com/r/testimonials-grid.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/testimonials-grid.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/testimonials-grid
```

## Files

- `testimonials-grid.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`, `text-highlighter`, `tweet-card`
- shadcn/ui primitives / helpers: `utils`, `avatar`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { TestimonialsGrid } from "@/components/blocks/testimonials-grid";

export default function TestimonialsGridDemo() {
  return <TestimonialsGrid />;
}
```
