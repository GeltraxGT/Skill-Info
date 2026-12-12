# MagneticButton (`magnetic-button`)

A button that leans toward the cursor on a spring. The label leans a little further for a parallax pull, a soft spotlight follows the cursor, and a press squashes it to 0.96.

- **Category:** Buttons
- **Trigger:** magnetic cursor (mouse only). Touch and `prefers-reduced-motion` get a still button with press feedback.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/magnetic-button
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `magnetic-button.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";

export default function Page() {
  return (
    <MagneticButton size="lg" strength={0.35}>
      Get started <ArrowRight className="size-4" />
    </MagneticButton>
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `variant` | `"solid" \| "outline" \| "ghost"` | `"solid"` | Visual style |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Height and padding |
| `strength` | `number` | `0.3` | How far the button follows the cursor |
| `labelStrength` | `number` | `0.15` | Extra pull on the label |
| `spring` | `SpringOptions` | `{ stiffness: 400, damping: 25, mass: 0.6 }` | Pull and snap back |
| `spotlight` | `boolean` | `true` | Cursor spotlight on the surface |
| `href`          | `string`  |                       | Render as a link to this address instead of a button |
| `target`        | `string`  |                       | With `href`, like `"_blank"`                            |
| `rel`           | `string`  | `"noopener noreferrer"` for a new tab | With `href`                         |

All other `motion.button` props pass through. The ref goes to the `<button>`.

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
