# UsageRing (`usage-ring`)

A white card for plan usage: a ring made of short segments around a big percent. When it scrolls into view the segments light up one after another, clockwise, while the percent and the caption's amount count up on odometer wheels. The library's PillTabs under the ring switch the resource (API, Storage, Seats): its white pill stretches across to the tab, the segments glide to the new share of the plan and the numbers roll to match. Its colour walks round the colour wheel as it fills, from cool indigo through violet and magenta to coral red at the limit, so the closer usage gets to the plan limit the warmer the ring turns. Hover the ring and the lit segments lift outward in a wave.

- **Category:** Charts
- **Trigger:** in view, then press and hover. The ring has a text label with the amount and percent, the tabs are real tabs, and reduced motion shows the final state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/usage-ring
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `usage-ring.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { UsageRing } from "@/components/usage-ring";

export default function Page() {
  return (
    <UsageRing
      metrics={[{ label: "API", value: 409, goal: 600, unit: "K calls" }]}
    />
  );
}
```

## Props

| Prop        | Type                             | Default             |                                              |
| ----------- | -------------------------------- | ------------------- | -------------------------------------------- |
| `title`     | `string`                         | `"Plan usage"`      | Title                                        |
| `metrics`   | `{ label; value; goal; unit }[]` | API, Storage, Seats | One resource per tab; goal is the plan limit |
| `segments`  | `number`                         | `20`                | Segments around the ring                     |
| `hues` | `[number, number]` | `[265, 385]` | Hues the ring walks between on the colour wheel, from empty to the limit |
| `className` | `string`                         |                     | Placement                                    |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
