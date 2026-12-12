# BackspaceText (`backspace-text`)

Types a word, holds, backspaces it letter by letter and types the next, on a loop, with a blinking caret. New letters pop in with a tiny rise.

- **Category:** Text
- **Trigger:** timeline, looping. Screen readers get the full list once. Reduced motion shows the first word, still.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/backspace-text
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `backspace-text.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { BackspaceText } from "@/components/backspace-text";

export default function Page() {
  return (
    <BackspaceText before="We design for" words={["people.", "speed.", "delight."]} className="text-4xl font-semibold" />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `before` | `string` | "We design for" | Fixed text before the typed word |
| `words` | `string[]` | `["people.", "speed.", "delight."]` | Words to type in turn |
| `typeSpeed` | `number` | `75` | Milliseconds per typed letter |
| `deleteSpeed` | `number` | `40` | Milliseconds per deleted letter |
| `pause` | `number` | `1400` | Milliseconds a finished word stays |
| `wordClassName` | `string` | violet | Classes for the typed word |
| `className` | `string` |  | Font, size and color |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
