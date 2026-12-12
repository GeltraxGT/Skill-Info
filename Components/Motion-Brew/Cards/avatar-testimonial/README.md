# AvatarTestimonial (`avatar-testimonial`)

A testimonial card driven by a row of avatars. The quote reveals word by word, each word rising out of a soft blur, and blurs away before the next one comes in, while the card's height glides to fit. The name and role roll in, the stars pop in one after another, and the active avatar wears a ring that fills as time runs down to the next testimonial. The other avatars sit back in gray and come back to color on hover.

- **Category:** Cards
- **Trigger:** press (plus an autoplay timeline that pauses while the card is hovered or focused). The avatars are real tabs with arrow key support, the quote is the tab panel, and the full quote is always available to screen readers. Reduced motion swaps quotes with a fade.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/avatar-testimonial
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `avatar-testimonial.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { AvatarTestimonial } from "@/components/avatar-testimonial";

export default function Page() {
  return (
    <AvatarTestimonial
      interval={7000}
      items={[
        { quote: "It made our product feel alive.", name: "Ana Silva", role: "Head of design, Acme", avatar: "/ana.jpg" },
        { quote: "Shipped in an afternoon.", name: "Leo Park", role: "Engineer, Acme", rating: 4 },
      ]}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `{ quote; name; role; avatar?; color?; rating? }[]` | three testimonials | One testimonial per avatar |
| `interval` | `number` | `6500` | Milliseconds each one stays; `0` turns autoplay off |
| `stars` | `boolean` | `true` | Show the star rating |
| `onChange` | `(index: number) => void` | | Called when the testimonial changes |
| `className` | `string` | | Classes on the card |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
