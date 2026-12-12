# BinaryText (`binary-text`)

The text scrambles into 0s and 1s, then decodes left to right back into the real characters. It plays when it first scrolls into view and again on every hover or focus. A monospace face keeps widths steady while it churns.

- **Category:** Text
- **Trigger:** hover and focus, plus once in view. Screen readers only get the real text. Reduced motion shows it plain.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/binary-text
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `binary-text.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { BinaryText } from "@/components/binary-text";

export default function Page() {
  return (
    <BinaryText text="Access granted" className="text-3xl font-semibold" />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `text` | `string` | "Access granted" | The text to decode |
| `duration` | `number` | `1.1` | Seconds for the full decode |
| `charset` | `string` | "01" | Characters used while scrambling |
| `as` | `"h1" \| "h2" \| "h3" \| "p" \| "span"` | "p" | Element to render |
| `className` | `string` |  | Size and color; it is monospace by default |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
