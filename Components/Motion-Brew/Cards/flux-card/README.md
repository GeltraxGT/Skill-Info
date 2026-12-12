# FluxCard (`flux-card`)

A feature card on a pixelated gradient. The colour flows underneath but is drawn as a grid of small rounded squares, stepped into a few shades and dithered between them like an old screen. The pointer carries a negative magnetic field: squares near it shrink away and the colour is pushed outward, so a clear hole follows the pointer with a crowded, brighter rim around it, and a press sends a shock wave through the grid. In front, a frosted focus timer counts down inside a shield while notification pills drift in from the edges, hit the shield and get pushed back out; every bounce pulses the shield, ripples the grid where it hit and adds to the held back count. The pills flee the pointer too.

- **Category:** Cards
- **Trigger:** in view and timeline, plus hover and press. The loop runs only while the card is visible and the tab is open. Reduced motion keeps a still frame with the pills resting around the timer.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/flux-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `flux-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { FluxCard } from "@/components/flux-card";

export default function Features() {
  return (
    <FluxCard
      title="Keep the noise out"
      minutes={25}
      pings={[
        { label: "Maya: quick question?", icon: "message" },
        { label: "Standup in 5 min", icon: "calendar" },
      ]}
    />
  );
}
```

## Props

| Prop          | Type                               | Default             |                                               |
| ------------- | ---------------------------------- | ------------------- | --------------------------------------------- |
| `title`       | `ReactNode`                        | Keep the noise out  | Card title                                    |
| `description` | `ReactNode`                        | a short line        | Under the title                               |
| `label`       | `string`                           | `"Deep work"`       | Inside the timer                              |
| `minutes`     | `number`                           | `25`                | Length of the focus block                     |
| `pings`       | `FluxPing[]`                       | five samples        | `label` and `icon` (message, calendar, mail, bell, receipt), up to six |
| `colors`      | `[string, string, string, string]` | an ember ramp       | The main flow, deepest first                  |
| `accent`      | `string`                           | `"#5b5bff"`         | Dithered into the lower right                 |
| `pixel`       | `number`                           | `10`                | Square size in px, 6 to 24                    |
| `dither`      | `number`                           | `0.6`               | How much the shades mix, 0 to 1               |
| `field`       | `number`                           | `0.8`               | Strength of the repelling field, 0 to 1       |
| `radius`      | `number`                           | `110`               | Reach of the field in px                      |
| `speed`       | `number`                           | `0.6`               | Flow speed, 0 to 2                            |
| `className`   | `string`                           |                     | Placement and size                            |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
