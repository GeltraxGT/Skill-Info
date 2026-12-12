# DepthCarousel (`depth-carousel`)

A stack of cards receding into depth along a diagonal, each turned a little toward the viewer. It drifts slowly on its own; scroll, drag or the arrow keys glide it through the stack with momentum, and fast moves smear with a motion blur along the diagonal. Hovering a card pulls it up out of the stack, brings it forward and tilts it toward the cursor in perspective, while every other card sinks out of focus. The stack climbs up or down the frame, set by `direction`; changing it eases the whole stack across. Cards loop forever, fading in at the back and out at the front.

- **Category:** Galleries
- **Trigger:** hover, drag and scroll. The stage takes the arrow keys and announces the card in front once you steer with them. Reduced motion stops the drift, the blur and the tilt.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/depth-carousel
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `depth-carousel.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { DepthCarousel } from "@/components/depth-carousel";

const items = [
  { src: "/work/one.jpg", title: "Soft Signal" },
  { src: "/work/two.jpg", title: "Tide Lines" },
];

export default function Page() {
  return <DepthCarousel items={items} className="h-[560px]" />;
}
```

## Props

| Prop        | Type               | Default         |                                                           |
| ----------- | ------------------ | --------------- | --------------------------------------------------------- |
| `items`     | `{ src; title }[]` | twelve photos   | Cards in the stack                                        |
| `direction` | `"up" \| "down"`   | `"up"`          | Which way the stack climbs                                |
| `drift`     | `number`           | `0.18`          | Cards per second it drifts on its own; `0` holds it still |
| `blur`      | `number`           | `1`             | Strength of the motion blur, 0 to 2                       |
| `label`     | `string`           | `"Photo stack"` | Accessible name                                           |
| `className` | `string`           |                 | Size and shape of the stage                               |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
