# SpatialGallery (`spatial-gallery`)

A WebGL media tunnel that turns a list of images and videos into an endless space you travel through. Small planes line the wall of a true circular tunnel, with a hollow core that keeps the middle an open circle, and they recycle in both directions, so the journey never ends. In Funnel facing they lean into the wall so you see each image at an angle, each with its own roll; Front turns them all toward you. The canvas is transparent, so it sits on any page. Spiral mode bends the ring into a corkscrew that turns as it travels, so scrolling makes the whole tunnel twist past you. Auto move drifts on its own and stacks on top of the wheel, the page's own scrolling, dragging and the arrow keys. A hovered plane grows and names itself, and a hovered video loads and plays only then, so many video planes cost one decoder. Built for portfolios, showreels and studio landing pages.

- **Category:** Backgrounds
- **Trigger:** scroll, drag and hover (plus a timeline). Drags have a threshold so they never fire a link. Rounded corners, cropping and the fade are drawn in the shader. It pauses off screen and in a hidden tab, survives a lost WebGL context, and under reduced motion it stays put until you move it. A visually hidden list carries every item's alt text and link for search engines and screen readers.
- **Engine:** Motion + GSAP
- **npm packages:** clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/spatial-gallery
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `spatial-gallery.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { SpatialGallery } from "@/components/spatial-gallery";

export default function Work() {
  return (
    <SpatialGallery
      className="h-dvh"
      items={[
        { src: "/work/one.jpg", alt: "Brand film for Lumen", href: "/work/lumen" },
        { src: "/work/reel.mp4", type: "video", poster: "/work/reel.jpg", alt: "2026 reel" },
      ]}
    >
      <h1 className="absolute inset-0 grid place-items-center text-[48px] font-semibold">Selected work</h1>
    </SpatialGallery>
  );
}
```

## Props

| Prop               | Type                            | Default        |                                                        |
| ------------------ | ------------------------------- | -------------- | ------------------------------------------------------ |
| `items`            | `SpatialItem[]`                 | 14 samples     | `src`, `type` (image or video), `poster`, `alt`, `href` |
| `count`            | `number`                        | `124`          | Planes in the tunnel, 8 to 160                         |
| `radius`           | `number`                        | `4.1`          | Tunnel radius                                          |
| `core`             | `number`                        | `0.8`          | Hollow core, 0 to 0.95                                 |
| `spacing`          | `number`                        | `0.2`          | Depth between planes                                   |
| `size`             | `number`                        | `0.95`         | Plane size                                             |
| `roll`             | `number`                        | `0`            | Each plane's own tilt, 0 to 1                          |
| `facing`           | `"front" \| "funnel"`           | `"funnel"`     |                                                        |
| `funnel`           | `number`                        | `0.78`         | How far Funnel leans into the wall, 0 to 1             |
| `spiral`           | `boolean`                       | `true`         | Corkscrew that turns as it travels                     |
| `twist`            | `number`                        | `0.3`          | Corkscrew strength, 0 to 1                             |
| `autoMove`         | `boolean`                       | `true`         | Drift on its own, on top of input                      |
| `speed`            | `number`                        | `0.8`          | Auto move speed; negative goes backward                |
| `scrollSpeed`      | `number`                        | `2.1`          | How far the wheel or page scroll carries you           |
| `captureScroll`    | `boolean`                       | `true`         | Scrolling over it travels instead of scrolling the page |
| `followPageScroll` | `boolean`                       | `true`         | Travel as the page scrolls past                        |
| `drag`             | `boolean`                       | `true`         | Drag to travel                                         |
| `parallax`         | `number`                        | `0.5`          | Lean with the pointer, 0 to 1                          |
| `corner`           | `number`                        | `0.22`         | Corner radius as a share of the plane height           |
| `fog`              | `number`                        | `0.8`          | Fade out with distance (to transparent)                |
| `caption`          | `boolean`                       | `true`         | Name the hovered item                                  |
| `linkTarget`       | `"_self" \| "_blank"`           | `"_self"`      |                                                        |
| `children`         | `ReactNode`                     |                | Anything on top, like a heading                        |
| `className`        | `string`                        |                | Size it; default height 560px                          |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
