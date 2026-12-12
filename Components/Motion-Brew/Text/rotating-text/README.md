# RotatingText (`rotating-text`)

Text set on a circle spins slowly around a center badge. Hovering speeds the spin up and turns the arrow; leaving eases the spin back down without restarting.

- **Category:** Text
- **Trigger:** hover. It is one labelled image for screen readers. Reduced motion keeps the ring still.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/rotating-text
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `rotating-text.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { RotatingText } from "@/components/rotating-text";

export default function Page() {
  return (
    <RotatingText text="Scroll to explore • " size={160} />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `text` | `string` | "Scroll to explore • " | Text on the ring; repeats to fill the circle |
| `size` | `number` | `160` | Diameter, px |
| `duration` | `number` | `14` | Seconds per turn at rest |
| `boost` | `number` | `4` | How much faster it spins on hover |
| `label` | `string` | the ring text | Accessible label |
| `className` | `string` |  | Color |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
