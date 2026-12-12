# HighlightText (`highlight-text`)

A marker sweeps behind chosen phrases one after another as the paragraph scrolls into view, with a slight hand-held skew. The text stays plain and readable.

- **Category:** Text
- **Trigger:** in view, once. Reduced motion shows the highlights already drawn.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/highlight-text
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `highlight-text.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { HighlightText } from "@/components/highlight-text";

export default function Page() {
  return (
    <HighlightText text="Good motion is quiet. It guides the eye and gets out of the way." highlights={["guides the eye"]} color="#fde68a" className="text-2xl" />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `text` | `string` | a line about motion | The paragraph |
| `highlights` | `string[]` | two phrases | Phrases to highlight, in reading order; each must appear in `text` |
| `color` | `string` | soft yellow | Marker color |
| `duration` | `number` | `0.6` | Seconds each sweep takes |
| `className` | `string` |  | Font, size and color |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
