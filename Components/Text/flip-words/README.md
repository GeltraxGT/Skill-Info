# FlipWords (`flip-words`)

One word in a sentence flips to the next on a loop. The outgoing word tips away while the incoming one flips up letter by letter in 3D, and the sentence reflows smoothly as the width changes.

- **Category:** Text
- **Trigger:** timeline, looping. Screen readers hear the whole list once. Reduced motion swaps words without motion.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/flip-words
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `flip-words.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { FlipWords } from "@/components/flip-words";

export default function Page() {
  return (
    <FlipWords before="Build" words={["playful", "precise", "fearless"]} after="interfaces" className="text-4xl font-semibold" />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `before` | `string` | "Build" | Text before the changing word |
| `words` | `string[]` | `["playful", "precise", "fearless"]` | Words to cycle through |
| `after` | `string` | "interfaces" | Text after the changing word |
| `interval` | `number` | `2400` | Milliseconds each word stays |
| `wordClassName` | `string` | violet | Classes for the changing word |
| `className` | `string` |  | Font, size and color |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
