# GradientText (`gradient-text`)

A slow gradient flows through the letters on a seamless loop, clipped to the glyphs. The text stays real and selectable.

- **Category:** Text
- **Trigger:** timeline, looping. Reduced motion holds the gradient still.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/gradient-text
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `gradient-text.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { GradientText } from "@/components/gradient-text";

export default function Page() {
  return (
    <GradientText as="h1" text="Color in motion" colors={["#8b5cf6", "#d6498f", "#f59e0b"]} className="text-6xl font-bold" />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `text` | `string` | "Color in motion" | The text |
| `as` | `"h1" \| "h2" \| "h3" \| "p" \| "span"` | "h2" | Element to render |
| `colors` | `string[]` | violet, pink, amber | Gradient stops; the first repeats at the end so the loop is seamless |
| `speed` | `number` | `6` | Seconds per loop |
| `className` | `string` |  | Font and size |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
