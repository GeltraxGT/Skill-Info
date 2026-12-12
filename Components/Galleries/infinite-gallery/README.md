# InfiniteGallery (`infinite-gallery`)

An endless wall of work you can move in any direction and never reach the edge of. Cards wrap around seamlessly, so there is no visible reset. Drag to pan with momentum, scroll the wheel or trackpad to glide, or leave it alone and it drifts slowly. Cards shrink a touch while the wall moves fast, cards near the edges sit slightly smaller than the center for depth, and each image shifts inside its frame for parallax. While you drag or flick, the cards stretch like rubber along the direction of travel and smear with a matching motion blur, then snap back with a little overshoot. Hovering a card breaks its image into big pixels that resolve back to sharp in a few quick steps, zooms it in and slides up a title pill on that card only. On first view the wall blooms in from the center outward: each card rises, scales up and fades in while its image resolves out of pixels. Built for portfolios, case studies and agency sites.

- **Category:** Galleries
- **Trigger:** drag (plus wheel, trackpad and touch). Each item is announced once to screen readers (repeats are hidden), cards with links are real links, and the focused gallery pans with the arrow keys. Reduced motion turns off drift, momentum and the depth effects.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/infinite-gallery
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `infinite-gallery.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { InfiniteGallery } from "@/components/infinite-gallery";

export default function Page() {
  return (
    <InfiniteGallery
      className="h-screen"
      items={[
        { src: "/work/northwind.jpg", title: "Northwind", alt: "Northwind brand book spread", href: "/work/northwind" },
        { src: "/work/tidal-poster.jpg", video: "/work/tidal.mp4", title: "Tidal", href: "/work/tidal" },
        { src: "/work/kiln.jpg", title: "Kiln", href: "/work/kiln" },
      ]}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `{ src; video?; title; alt?; href? }[]` | sample photos | Cards to tile endlessly |
| `cardWidth` | `number` | `220` | Card width, px |
| `cardHeight` | `number` | `280` | Card height, px |
| `gap` | `number` | `20` | Space between cards, px |
| `stagger` | `boolean` | `true` | Offset every other column |
| `drift` | `number` | `24` | Idle drift speed, px/s; `0` stops it |
| `momentum` | `number` | `0.6` | How far a flick carries, 0 to 1 |
| `depth` | `number` | `0.35` | Edge cards sit smaller than the center, 0 to 1 |
| `parallax` | `number` | `0.5` | Image shift inside each frame, 0 to 1 |
| `wheel` | `boolean` | `true` | Wheel and trackpad pan the gallery while hovered |
| `stretch` | `number` | `0.6` | Rubbery stretch along the direction of travel, 0 to 1 |
| `blur` | `number` | `6` | Strongest directional motion blur while moving, px |
| `intro` | `boolean` | `true` | Bloom in from the center on first view |
| `pixelate` | `boolean` | `true` | Pixel resolve on hover |
| `pixelSize` | `number` | `12` | Starting pixel size for the resolve, px |
| `showTitles` | `boolean` | `true` | Title pill on hover |
| `newTab` | `boolean` | `false` | Open links in a new tab |
| `label` | `string` | `"Project gallery"` | Accessible name |
| `className` | `string` | | Size of the gallery |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
