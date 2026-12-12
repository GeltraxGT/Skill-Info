# RoadmapCard (`roadmap-card`)

A white card that walks through the phases of a product roadmap like stories. A row of bars across the top has one per phase: past ones full, the current one filling over the time each phase is shown, the rest empty. Click any bar to jump to its phase, and the small Playing chip pauses and resumes it. A big two digit phase number rolls like an odometer beside the title, the title and body blur across in the direction of travel, and a short list of milestones follows with each check drawing in.

- **Category:** Cards
- **Trigger:** press (plus keys and in view). The arrow keys step through, the bars are labelled buttons, the chip pauses the motion, the position is announced, and reduced motion swaps the moves for plain changes.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/roadmap-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `roadmap-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { RoadmapCard } from "@/components/roadmap-card";

export default function Page() {
  return (
    <RoadmapCard
      phases={[
        {
          title: "Discovery",
          body: "Talk to customers.",
          focus: ["Twelve customer calls"],
        },
      ]}
    />
  );
}
```

## Props

| Prop           | Type                        | Default                           |                                                 |
| -------------- | --------------------------- | --------------------------------- | ----------------------------------------------- |
| `label`        | `string`                    | `"Product roadmap"`               | Small label at the top                          |
| `phases`       | `{ title; body; focus? }[]` | Discovery to General availability | The phases; focus is a short list of milestones |
| `defaultPhase` | `number`                    | `2`                               | Phase shown first                               |
| `autoplay`     | `number`                    | `5`                               | Seconds per phase on its own; `0` turns it off  |
| `onChange`     | `(index) => void`           |                                   | Called when the phase changes                   |
| `className`    | `string`                    |                                   | Placement                                       |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
