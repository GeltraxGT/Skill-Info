# GradientCard (`gradient-card`)

A metric card on a live mesh gradient. Soft colour blobs drift on their own under a fine grain, and one of them leans toward the pointer. The colours follow the value: bright and playful when younger than the reference, warm orange around it, and a deep mix of reds when older. A glass chip in the corner shows the reference. The number is set in a dot matrix, and when it changes each dot springs on or off, so digits morph into each other. At the bottom a frosted glass panel holds a thermostat style dial: the rim of a wheel of ticks turns under a fixed needle, with a round minus and plus button either side. Drag or flick the dial and it turns with momentum, the ticks near the needle grow, the number and caption follow, and the gradient blends to the new colours, then it springs onto the nearest whole step. When it scrolls into view the card rises in and the dial turns up to the value while the number counts with it.

- **Category:** Cards
- **Trigger:** drag (plus hover, wheel, keys and in view). The dial is a real `role="slider"` and the round buttons step it by one: arrows step by one, Page Up and Down by five, Home and End jump to the ends, and screen readers hear the value with its caption. Reduced motion keeps the gradient still and swaps glides for jumps.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/gradient-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `gradient-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { GradientCard } from "@/components/gradient-card";

export default function Page() {
  return (
    <GradientCard
      label="Body age"
      value={25}
      reference={27.5}
      onChange={(age) => save(age)}
    />
  );
}
```

## Props

| Prop        | Type                               | Default                       |                                                     |
| ----------- | ---------------------------------- | ----------------------------- | --------------------------------------------------- |
| `label`     | `string`                           | `"Body age"`                  | Label at the top                                    |
| `value`     | `number`                           | `25`                          | Starting value                                      |
| `reference` | `number`                           | `27.5`                        | What the caption compares against                   |
| `min`       | `number`                           | `18`                          | Lowest value on the dial                           |
| `max`       | `number`                           | `90`                          | Highest value on the dial                          |
| `caption`   | `(value, gap) => string`           | "2.5 years ahead of the clock" | Caption for the value; gap is value minus reference |
| `palette`   | `{ young; even; old }`, four colours each | bright, warm, deep reds | Colours below, at and above the reference; the card blends between them |
| `speed`     | `number`                           | `1`                           | Drift speed of the gradient                         |
| `onChange`  | `(value) => void`                  |                               | Called when the value settles on a new step         |
| `className` | `string`                           |                               | Placement                                           |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
