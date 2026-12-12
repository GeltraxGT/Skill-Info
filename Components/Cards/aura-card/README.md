# AuraCard (`aura-card`)

A feature card on a live two colour gradient: a main pool flows in the lower left and a second colour drifts in from the lower right, blending into it under a moving film grain (on the colour only) while the top stays clear for the title and copy. The pool leans toward the pointer, soft rings ripple out from it, and a press anywhere on the card sends a wave through the colour. Four settings shape it: grain, noise (how much the flow warps), speed and ripple. In front, two glass keycaps press ⌘ and K, and a frosted command palette plays a loop: a command types itself, matching results blur in with the typed letters in bold, a highlight glides down the rows as the arrow key flashes, and Enter runs the chosen row: its icon plays, the return key turns into a green check and the gradient ripples out from the row. Pointing at the palette pauses the loop so you can move the highlight yourself and click a row to run it.

- **Category:** Cards
- **Trigger:** in view and timeline, plus hover and press. The gradient is drawn on one requestAnimationFrame loop that runs only while the card is on screen and the tab is visible, and each command is announced politely. Reduced motion keeps a still frame of the gradient and the first command.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/aura-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `aura-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { AuraCard } from "@/components/aura-card";

export default function Features() {
  return (
    <AuraCard
      title="Everything, one keystroke away"
      scenes={[
        {
          query: "billing",
          results: [
            { label: "Open billing settings", icon: "card", hint: "G B" },
            { label: "Billing history", icon: "history" },
            { label: "Download invoices", icon: "download" },
          ],
        },
      ]}
      grain={1}
      noise={0.5}
      speed={0.6}
      ripple={0.5}
    />
  );
}
```

## Props

| Prop          | Type                                          | Default                              |                                                |
| ------------- | --------------------------------------------- | ------------------------------------ | ---------------------------------------------- |
| `title`       | `ReactNode`                                   | `"Everything, one keystroke away"`   | Card title                                     |
| `description` | `ReactNode`                                   | a line of copy                       | Under the title                                |
| `scenes`      | `{ query; results; pick? }[]`                 | billing, deploy, invite              | Each result is `{ label; icon; hint? }`; icon is card, history, download, deploy, undo, file, invite, team or mail; pick is the row the loop runs |
| `keys`        | `[string, string]`                            | `["⌘", "K"]`                         | The two keycaps and the shortcut in the search row |
| `colors`      | `[string, string, string, string]`            | blue to periwinkle                   | The main pool, deepest first                   |
| `accent`      | `string`                                      | `"#ff86c8"`                          | The second pool, blending in from the lower right |
| `grain`       | `number`                                      | `1`                                  | Film grain on the gradient, 0 to 3             |
| `noise`       | `number`                                      | `0.5`                                | How much the flow warps, 0 to 1                |
| `speed`       | `number`                                      | `0.6`                                | Flow speed, 0 (still) to 2                     |
| `ripple`      | `number`                                      | `0.5`                                | Strength of the rings and press waves, 0 to 1  |
| `className`   | `string`                                      |                                      | Placement and size                             |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
