# BlurAccordion (`blur-accordion`)

An accordion whose panels open on a spring and smear with a vertical motion blur while they move. The blur follows the speed of the height change, so it peaks mid-travel and clears as the panel settles. The plus folds into a minus, the open row picks up a soft tint, and the content rises out of a light blur.

- **Category:** Navigation
- **Trigger:** press (Enter or Space on a header). Arrow keys, Home and End move between headers; each header is a real button with `aria-expanded` and a labelled region. Reduced motion opens instantly with no blur.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/blur-accordion
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `blur-accordion.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { BlurAccordion } from "@/components/blur-accordion";

export default function Page() {
  return (
    <BlurAccordion
      items={[
        { id: "ship", title: "When does it ship?", content: "Orders leave within two working days." },
        { id: "returns", title: "Can I return it?", content: "Yes, within 30 days, no questions asked." },
      ]}
      blur={6}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `{ id: string; title: string; content: ReactNode }[]` | a short FAQ | Rows, top to bottom |
| `multiple` | `boolean` | `false` | Let several panels stay open at once |
| `defaultOpen` | `string[]` | the first item | Ids open on first render |
| `blur` | `number` | `6` | Strongest vertical blur mid-travel, px; `0` turns it off |
| `stiffness` | `number` | `380` | Spring stiffness for the height |
| `onOpenChange` | `(open: string[]) => void` | | Called with the open ids |
| `className` | `string` | | Classes on the shell |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
