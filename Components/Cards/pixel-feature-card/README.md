# PixelFeatureCard (`pixel-feature-card`)

A product feature card: a phone with a small app screen stands in front of a field of dithered pixel clouds. The clouds are drifting noise drawn through an ordered dither as a grid of dots that grow and shrink in steps, every dot shimmers on its own beat, and an optional perspective floor of dots rolls toward you along the bottom. The pointer lights the pixels up around it, a press sends a ripple ring out through the field, and while the pointer is away a ripple rises on its own now and then. The phone floats in when the card scrolls into view and tilts toward the pointer, and the screen inside builds itself up: the score counts, bars grow and rows slide in. On the way in the card rises and the pixels spread out from the centre behind a bright edge.

- **Category:** Cards
- **Trigger:** hover and press (plus in view). The field is decorative and hidden from screen readers; the loop pauses when the card is off screen, and reduced motion draws one still frame and keeps the phone flat.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/pixel-feature-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `pixel-feature-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { PixelFeatureCard } from "@/components/pixel-feature-card";

export default function Page() {
  return <PixelFeatureCard color="#252528" cellSize={6} coverage={1.4} density={0.8} />;
}
```

Pass `children` to put your own screen in the phone.

## Props

| Prop        | Type                                 | Default        |                                                 |
| ----------- | ------------------------------------ | -------------- | ----------------------------------------------- |
| `color`     | `string`                             | `"#252528"`    | Pixel colour                                    |
| `cellSize`  | `number`                             | `6`            | Grid cell in px                                 |
| `shape`     | `"square" \| "circle" \| "diamond"`  | `"square"`     | Dot shape                                       |
| `speed`     | `number`                             | `1`            | Drift and shimmer speed                         |
| `coverage`  | `number`                             | `1.4`            | How much of the card the clouds cover           |
| `density`   | `number`                             | `0.8`            | How heavy the clouds are                        |
| `floor`     | `boolean`                            | `false`         | Draw the perspective floor along the bottom     |
| `children`  | `ReactNode`                          | a health app   | What the phone shows                            |
| `className` | `string`                             |                | Placement                                       |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
