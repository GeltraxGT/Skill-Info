# PrismCarousel (`prism-carousel`)

An endless loop of cards, images or metrics, circling slowly through a soft stage that fills its container, with a liquid glass lens at each edge. The lenses are frosted strips that blur and over saturate whatever passes beneath them, so a card's colours bloom as it slides into the glass. They behave like a magnetic field: as a card nears an edge the lens swells out to meet it. Inside the glass a card pivots on its inner edge so its outer top and bottom corners flare out, stretched toward the edge, and it eases back to its perfect flat shape before it comes out, on both sides. An optional flip turns each card over in a half turn as it leaves the right glass and enters the left. Hover slows the drift to a crawl; drag, scroll, keys or the dots take over and it drifts on again a couple of seconds later.

- **Category:** Galleries
- **Trigger:** drag (plus press, wheel and keys). The stage is a focusable carousel region: Left and Right step through the cards, the dots are labelled buttons, and the current card is announced politely. Reduced motion keeps the layout without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/prism-carousel
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `prism-carousel.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { PrismCarousel, type PrismCard } from "@/components/prism-carousel";

// Image cards; it loops endlessly, so even a few fill the row.
const cards: PrismCard[] = [
  { label: "Bloom", caption: "Flowers in every colour", image: "/art/bloom.jpg" },
  { label: "Night garden", caption: "Glowing mushroom dreams", image: "/art/night-garden.jpg" },
  { label: "Coffee run", caption: "With the cat, of course", image: "/art/coffee-run.jpg" },
];

export default function Overview() {
  return <PrismCarousel cards={cards} speed={80} saturation={2.9} />;
}
```

## Props

| Prop           | Type          | Default            |                                                        |
| -------------- | ------------- | ------------------ | ------------------------------------------------------ |
| `cards`        | `PrismCard[]` | six metric samples | `{ label, caption?, image? }`, or a metric card with `value`, `suffix?`, `decimals?`, `hues?` |
| `defaultIndex` | `number`      | `1`                | Card in the middle first                               |
| `flip`         | `boolean`     | `false`            | Half turn leaving the right glass and entering the left |
| `autoplay`     | `boolean`     | `true`             | Circle slowly on its own, resting after a touch        |
| `speed`        | `number`      | `80`               | Drift speed in px per second                           |
| `blur`         | `number`      | `26`               | Blur of the edge glass in px                           |
| `saturation`   | `number`      | `2.9`              | How much the glass saturates what passes under it      |
| `className`    | `string`      |                    | Placement and size                                     |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
