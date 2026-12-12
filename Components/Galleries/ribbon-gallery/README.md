# RibbonGallery (`ribbon-gallery`)

An endless ribbon of cards wrapped on the inside of a curved screen and tilted across the frame, 20 degrees by default. Cards near the edges swing toward you while the center sits back, and every card bends smoothly with the curve. Drag or flick to spin it, scroll to glide, or let it drift. The ribbon ripples gently like fabric even at rest, speed swells the ripple, and smears it with a motion blur along its length, both settling as it slows. Hovering a card brings it fully into focus, its ripple settling flat, while the rest of the ribbon fades back. On first view it sweeps in from the side.

- **Category:** Galleries
- **Trigger:** drag (plus wheel, trackpad and touch). Each item is announced once to screen readers (repeats are hidden), cards with links are real links, and the focused ribbon moves with the arrow keys. Reduced motion keeps it still, with no ripple, blur, drift or intro.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/ribbon-gallery
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `ribbon-gallery.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { RibbonGallery } from "@/components/ribbon-gallery";

export default function Page() {
  return (
    <RibbonGallery
      className="h-screen bg-black"
      items={[
        { src: "/work/liquid.jpg", title: "Liquid Echo", href: "/work/liquid" },
        { src: "/work/mirage.jpg", title: "Blue Mirage", href: "/work/mirage" },
        { src: "/work/bloom.jpg", title: "Neon Bloom", href: "/work/bloom" },
      ]}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `{ src; title; alt?; href? }[]` | sample photos | Cards on the ribbon, repeated to loop |
| `angle` | `number` | `20` | Tilt across the frame, degrees; `0` is horizontal |
| `curve` | `number` | `0.45` | Curvature, 0 (flat) to 1 (tight) |
| `cardWidth` | `number` | `230` | Card width, px |
| `cardHeight` | `number` | `290` | Card height, px |
| `gap` | `number` | `14` | Space between cards, px |
| `drift` | `number` | `30` | Idle drift, px/s; `0` stops it |
| `momentum` | `number` | `0.65` | How far a flick carries, 0 to 1 |
| `wave` | `number` | `1` | Ripple strength, 0 to 2; always gently on, stronger while moving |
| `blur` | `number` | `9.5` | Strongest motion blur along the ribbon, px |
| `intro` | `boolean` | `true` | Sweep in on first view |
| `wheel` | `boolean` | `true` | Wheel and trackpad move it while hovered |
| `dim` | `number` | `0.75` | How far other cards fade back while one is hovered, 0 to 1 |
| `dimColor` | `string` | light gray | Color the other cards fade toward; match your background |
| `label` | `string` | `"Project ribbon"` | Accessible name |
| `className` | `string` | | Size and background |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
