# BlurText (`blur-text`)

Words (or letters) rise out of a blur one after another as the text scrolls into view, settling sharp and in place.

- **Category:** Text
- **Trigger:** in view, once (or on mount with `trigger="mount"`). Screen readers get the plain sentence. Reduced motion shows the text at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/blur-text
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `blur-text.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { BlurText } from "@/components/blur-text";

export default function Page() {
  return (
    <BlurText as="h1" text="Every word drifts out of the blur and settles into sharp focus" className="text-5xl font-semibold tracking-tight" />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `text` | `string` | "Every word drifts out of the blur and settles into sharp focus" | The text to reveal |
| `as` | `"h1" \| "h2" \| "h3" \| "p" \| "span"` | "p" | Element to render |
| `by` | `"word" \| "letter"` | "word" | Animate each word or each letter |
| `stagger` | `number` | `0.08` | Seconds between pieces |
| `duration` | `number` | `0.7` | Seconds each piece takes |
| `blur` | `number` | `12` | Starting blur, px |
| `direction` | `"up" \| "down"` | "up" | Pieces rise or drop into place |
| `delay` | `number` | `0` | Seconds to wait before starting |
| `trigger` | `"inView" \| "mount"` | `"inView"` | Start in view or right away |
| `className` | `string` |  | Font, size and color |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
