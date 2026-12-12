# PixelBlast (`pixel-blast`)

A background of dithered pixel clouds. A few soft clouds wander the whole area on slow looping paths, drawn as a grid of dots that grow and shrink in steps through an ordered dither, every dot shimmering on its own beat, with an optional perspective floor of dots rolling toward you along the bottom. The pointer lights the pixels up around it, a press sends a ripple ring out through the field, and while the pointer is away a ripple rises on its own now and then. On the way in the pixels spread out from the centre behind a bright edge. Anything you pass as children sits on top.

- **Category:** Backgrounds
- **Trigger:** hover and press (plus in view). The field is decorative and hidden from screen readers; the loop pauses when it is off screen, and reduced motion draws one still frame.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/pixel-blast
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `pixel-blast.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { PixelBlast } from "@/components/pixel-blast";

export default function Hero() {
  return (
    <PixelBlast className="h-[480px] rounded-3xl bg-white" coverage={1.4} density={0.8}>
      <div className="relative grid h-full place-items-center">
        <h1 className="text-[32px] font-medium tracking-tight">Ship faster</h1>
      </div>
    </PixelBlast>
  );
}
```

## Props

| Prop          | Type        | Default     |                                                  |
| ------------- | ----------- | ----------- | ------------------------------------------------ |
| `color`       | `string`    | `"#252528"` | Pixel colour                                     |
| `cellSize`    | `number`    | `6`         | Grid cell in px                                  |
| `shape`       | `"square" \| "circle" \| "diamond"` | `"square"` | Dot shape                   |
| `speed`       | `number`    | `1`         | Drift and shimmer speed                          |
| `coverage`    | `number`    | `1.4`       | How much of the area the clouds cover            |
| `density`     | `number`    | `0.8`       | How heavy the clouds are                         |
| `floor`       | `boolean`   | `false`     | Draw the perspective floor along the bottom      |
| `interactive` | `boolean`   | `true`      | Light up under the pointer and ripple on press   |
| `children`    | `ReactNode` |             | Content laid over the field                      |
| `className`   | `string`    |             | Size and placement; it fills its width           |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
