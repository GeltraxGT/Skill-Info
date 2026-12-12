# ContourFeatureCard (`contour-feature-card`)

A product feature card: a browser window with a small dashboard rises in front of a live topographic map. The map is drifting noise traced into contour lines, with every fourth line a little heavier like the index lines on a real map. The pointer raises a soft hill, so the lines bend and crowd around it and light up near it; a press sends a wave out through the terrain, and while the pointer is away one rises on its own now and then. On the way in the card rises, the lines spread out from the centre and the window slides up, then tilts toward the pointer while its dashboard builds itself: the figures count, the chart draws its line and the tiles rise in.

- **Category:** Cards
- **Trigger:** hover and press (plus in view). The map is decorative and hidden from screen readers; the loop pauses when the card is off screen, and reduced motion draws one still frame and keeps the window flat.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/contour-feature-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `contour-feature-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { ContourFeatureCard } from "@/components/contour-feature-card";

export default function Page() {
  return <ContourFeatureCard lines={14} scale={1} />;
}
```

Pass `children` to put your own screen in the window.

## Props

| Prop        | Type        | Default       |                                                 |
| ----------- | ----------- | ------------- | ----------------------------------------------- |
| `color`     | `string`    | `"#242423"`   | Line colour                                     |
| `lines`     | `number`    | `14`          | Contour levels to trace; more is tighter        |
| `scale`     | `number`    | `1`           | Size of the hills and valleys                   |
| `speed`     | `number`    | `1`           | Drift speed                                     |
| `lift`      | `number`    | `1`           | How high the pointer's hill rises               |
| `children`  | `ReactNode` | a dashboard   | What the window shows                           |
| `className` | `string`    |               | Placement                                       |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
