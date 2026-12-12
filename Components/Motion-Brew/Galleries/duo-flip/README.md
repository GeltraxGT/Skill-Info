# DuoFlip (`duo-flip`)

A gallery that turns its pictures over with a liquid fold. A fold line sweeps across the card: the incoming picture opens on one side, the outgoing one on the other. Right at the fold the page being turned lifts like liquid glass: it swells above and below the card in soft curves, blurs, splits its colours into a blue and pink fringe and casts a shadow on the page beside it. While it moves, a grainy frost runs as a gradient from the fold, strongest beside it and fading toward the far edge: the outgoing picture frosts as it leaves and the incoming one comes into focus as it settles. The card has thickness: a bevel round its edge, and a rim where the page lifts, like a sheet of glass. Half way across, the lift hands over from the outgoing page to the incoming one, and once the fold leaves the card its last edge wobbles and settles flat.

- **Category:** Galleries
- **Trigger:** press or drag (plus keys and a timer). Tap or click for the next picture, or drag sideways to move the fold by hand and let go to finish or undo it. The card is a focusable carousel region: Left and Right turn the pages, the steppers are labelled buttons and the current picture is announced politely. It turns on its own until hovered, focused, off screen or in a hidden tab. Reduced motion swaps pictures without movement, and without WebGL the pictures crossfade.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/duo-flip
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `duo-flip.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { DuoFlip, type DuoFlipImage } from "@/components/duo-flip";

const images: DuoFlipImage[] = [
  { src: "/work/poster.jpg", alt: "A blue poster with pink dots", label: "The rise of motion" },
  { src: "/work/still-life.jpg", alt: "Garlic resting on a mushroom", label: "Still life" },
  { src: "/work/forest.jpg", alt: "Sun through a forest", label: "Forest light" },
];

export default function Work() {
  return <DuoFlip images={images} flare={0.34} glass={1} />;
}
```

## Props

| Prop        | Type                 | Default             |                                                         |
| ----------- | -------------------- | ------------------- | ------------------------------------------------------- |
| `images`    | `DuoFlipImage[]`  | four sample photos  | `{ src, alt, label? }`, two or more                     |
| `aspect`    | `number`             | `1.5`               | Card width over height (600 by 400 at full width)       |
| `radius`    | `number`             | `24`                | Corner radius in px                                     |
| `flare`     | `number`             | `0.34`              | How far the turning page swells past the card, 0.1 to 0.5 of its height |
| `glass`     | `number`             | `1`                 | Blur and colour fringe at the fold, 0 to 2              |
| `blur`      | `number`             | `24`                | Frost while turning, in px; 0 turns it off              |
| `blurNear`  | `number`             | `0.65`              | Share of the frost right beside the fold, 0 to 1        |
| `blurFar`   | `number`             | `0.12`              | Share of the frost at the far edge, 0 to 1              |
| `noise`     | `number`             | `0.3`               | Grain in the frost, 0 (smooth) to 1                     |
| `thickness` | `number`             | `1`                 | How thick the card looks, its bevel and lifting rim, 0 to 2 |
| `duration`  | `number`             | `1.3`               | Seconds one turn takes                                  |
| `autoplay`  | `boolean`            | `true`              | Turn on its own                                         |
| `interval`  | `number`             | `3.4`               | Seconds between turns on its own                        |
| `onChange`  | `(index) => void`    |                     | After each turn                                         |
| `className` | `string`             |                     | Placement and size                                      |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
