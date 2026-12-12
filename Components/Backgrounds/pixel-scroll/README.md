# PixelScroll (`pixel-scroll`)

A scroll-driven pixel transition. A tall track scrolls past a sticky stage, and as it does a grid of pixels flips from state A to state B. Colors mode goes from one color to another, with optional accent pixels flickering in the moving band; two-layer mode goes from image A to image B. Direction sets where the flip starts, pattern breaks up the front, intensity sets how much the pattern wins over the direction, easing shapes the timing and End At sets how far through the scroll the transition finishes. Pixels that have settled fill their gaps, so the result is seamless; the grid only shows along the moving front.

- **Category:** Backgrounds
- **Trigger:** scroll. Scrolling is the user's own input, so it runs under reduced motion too. The canvas is hidden from screen readers; pass `label` to describe the visual, or put real content in `children`.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/pixel-scroll
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `pixel-scroll.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { PixelScroll } from "@/components/pixel-scroll";

export default function Page() {
  return (
    <PixelScroll
      mode="layers"
      layerA="/before.jpg"
      layerB="/after.jpg"
      direction="center-out"
      pattern="spiral"
      length={3}
      label="The studio, before and after"
    >
      <h2 className="grid h-full place-items-center text-6xl font-semibold text-white mix-blend-difference">
        Keep scrolling
      </h2>
    </PixelScroll>
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `mode` | `"colors" \| "layers"` | `"colors"` | Color to color, or image to image |
| `from` | `string` | `"#f5f5f5"` | Start color (colors mode) |
| `to` | `string` | `"#242423"` | End color (colors mode) |
| `layerA` | `string` | | Start image (layers mode) |
| `layerB` | `string` | | End image (layers mode) |
| `pixelSize` | `number` | `16` | Pixel size, px |
| `gap` | `number` | `0` | Gap between pixels along the moving front, px |
| `startAt` | `number` | `0.08` | How much already shows before scrolling, 0 to 0.5 |
| `endAt` | `number` | `0.8` | How far through the scroll the transition finishes, 0.1 to 1 |
| `direction` | `"top-bottom" \| "bottom-top" \| "left-right" \| "right-left" \| "center-out" \| "center-in"` | `"bottom-top"` | Where the flip starts |
| `pattern` | `"random" \| "checker" \| "diagonal" \| "wave" \| "spiral" \| "radial"` | `"random"` | How the front is broken up |
| `intensity` | `number` | `0.45` | How strongly the pattern shifts timing, 0 to 1 |
| `easing` | `"linear" \| "ease-in" \| "ease-out" \| "ease-in-out" \| "expo-out"` | `"ease-in-out"` | Timing curve |
| `accentShare` | `number` | `0.25` | Share of moving pixels that flash an accent, 0 to 1 |
| `accents` | `string[]` | four colors | Up to four accent colors |
| `length` | `number` | `3` | Scroll length in screens (or container heights) |
| `container` | `RefObject<HTMLElement>` | | Scroll inside this element instead of the page |
| `children` | `ReactNode` | | Content laid over the stage |
| `label` | `string` | | Describes the visual for screen readers |
| `className` | `string` | | Classes on the track |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
