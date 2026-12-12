# WaveText (`wave-text`)

A heading whose words warp like liquid when you touch them. Each word carries its own SVG filter, where fractal noise drives a displacement map that bends the glyphs into flowing bands. Hovering a word ramps the warp up and keeps the noise drifting so it flows; leaving eases it back to crisp type. The filter is only attached while a word is warping, so idle text costs nothing.

- **Category:** Text
- **Trigger:** hover (a tap ripples a word once on touch). It stays a real heading for screen readers. Reduced motion leaves the type still.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/wave-text
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `wave-text.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { WaveText } from "@/components/wave-text";

export default function Page() {
  return (
    <WaveText
      as="h1"
      text="Bend the rules"
      strength={32}
      className="font-[family-name:Silkscreen] text-7xl font-bold uppercase leading-[0.95] tracking-tight"
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `text` | `string` | `"Bend the rules"` | Heading text; each word warps on its own |
| `as` | `"h1" \| "h2" \| "h3" \| "p" \| "div"` | `"h2"` | Element to render |
| `strength` | `number` | `40` | Peak displacement, px |
| `speed` | `number` | `1.8` | Seconds per full drift of the wave while hovered |
| `className` | `string` | | Font, size and color |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
