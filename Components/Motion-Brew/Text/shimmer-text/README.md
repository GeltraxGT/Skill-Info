# ShimmerText (`shimmer-text`)

A bright band sweeps across muted text on a loop, the thinking sheen used for AI and loading states. The text stays real.

- **Category:** Text
- **Trigger:** timeline, looping. Reduced motion shows it plain.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/shimmer-text
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `shimmer-text.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { ShimmerText } from "@/components/shimmer-text";

export default function Page() {
  return (
    <ShimmerText text="Thinking…" className="text-lg font-medium" />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `text` | `string` | "Thinking…" | The text |
| `as` | `"p" \| "span" \| "h3"` | "span" | Element to render |
| `duration` | `number` | `1.8` | Seconds per sweep |
| `spread` | `number` | `14` | Width of the bright band, percent of the text |
| `className` | `string` |  | Font and size |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
