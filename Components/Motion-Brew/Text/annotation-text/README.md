# AnnotationText (`annotation-text`)

Hand-drawn pen marks draw themselves around words when they scroll into view: an underline, a circle, a box or a strike-through, each with a slightly wobbly stroke so it reads as drawn, not ruled. Chain several with `delay`.

- **Category:** Text
- **Trigger:** in view, once. The marks are decorative; the words stay plain text. Reduced motion shows the marks already drawn.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/annotation-text
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `annotation-text.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { AnnotationText } from "@/components/annotation-text";

export default function Page() {
  return (
    <p className="text-3xl font-semibold">
      Ship <AnnotationText type="circle">faster</AnnotationText>, sleep{" "}
      <AnnotationText type="underline" delay={0.8}>better</AnnotationText>
    </p>
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `children` | `ReactNode` |  | The annotated words |
| `type` | `"underline" \| "circle" \| "box" \| "strike"` | "underline" | Mark to draw |
| `color` | `string` | "#e5484d" | Pen color |
| `strokeWidth` | `number` | `2.5` | Stroke width, px |
| `delay` | `number` | `0` | Seconds before drawing, for chaining marks |
| `duration` | `number` | `0.7` | Seconds the stroke takes |
| `className` | `string` |  | Classes on the wrapper |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
