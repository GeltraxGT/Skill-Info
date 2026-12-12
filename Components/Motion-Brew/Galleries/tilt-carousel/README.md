# TiltCarousel (`tilt-carousel`)

A row of photo cards that moves on by itself: the one in the middle faces you square on and every card beside it turns away in 3D, shrinking, dimming and softening a little more the further out it sits. It starts gliding on its own and loops round forever, pausing while the pointer rests on it. Drag or flick the row and it follows your hand, then settles on the nearest card with a spring; clicking any card on the left steps one card left, on the right one card right, and the arrow keys step through it too.

- **Category:** Galleries
- **Trigger:** drag (plus press and keys). The row is a carousel region that takes the arrow keys, and reduced motion swaps the springs for plain moves and does not move on by itself.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/tilt-carousel
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `tilt-carousel.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { TiltCarousel } from "@/components/tilt-carousel";

const items = [
  { src: "/work/one.jpg", title: "Soft Signal" },
  { src: "/work/two.jpg", title: "Tide Lines" },
];

export default function Page() {
  return <TiltCarousel items={items} />;
}
```

## Props

| Prop            | Type               | Default            |                                                              |
| --------------- | ------------------ | ------------------ | ------------------------------------------------------------ |
| `items`         | `{ src; title }[]` | twelve photos      | Cards in the row                                             |
| `cardWidth`     | `number`           | `220`              | Card width in px; height follows at 4 by 5                   |
| `tilt`          | `number`           | `40`               | How far the side cards turn away, in degrees                 |
| `perspective`   | `number`           | `900`              | Perspective of the stage in px; lower is more dramatic       |
| `inactiveScale` | `number`           | `0.86`             | Size of the cards beside the middle one, 0.5 to 1            |
| `speed`         | `number`           | `1`                | How quickly the row glides and settles; `2` is twice as fast |
| `autoplay`      | `boolean`          | `true`             | Move on by itself, pausing while the pointer is over it      |
| `delay`         | `number`           | `3`                | Seconds each card stays with autoplay on                     |
| `label`         | `string`           | `"Photo carousel"` | Accessible name                                              |
| `className`     | `string`           |                    | Size and placement                                           |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
