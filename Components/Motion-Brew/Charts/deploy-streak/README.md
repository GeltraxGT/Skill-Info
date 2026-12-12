# DeployStreak (`deploy-streak`)

A white card for a team's shipping streak: a title with an animated flame, a big count of days in a row with a deploy and a grid of dots, one per day. When it scrolls into view the dots pop in as a diagonal wave, days that shipped filling in green, while the count runs up on odometer wheels, and today's dot breathes a soft ring. Hover a dot and it lifts and names the day in a small ink tooltip, Shipped or No deploy; hover the card and the flame plays.

- **Category:** Charts
- **Trigger:** in view, then hover. The grid has an accessible summary of the streak, and reduced motion shows the final state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/deploy-streak
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `deploy-streak.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { DeployStreak } from "@/components/deploy-streak";

export default function Page() {
  return <DeployStreak title="Deploys" days={last70Days} />;
}
```

## Props

| Prop        | Type        | Default     |                                                                          |
| ----------- | ----------- | ----------- | ------------------------------------------------------------------------ |
| `title`     | `string`    | `"Deploys"` | Title                                                                    |
| `days`      | `boolean[]` | 70 days     | One per day, oldest first; true is a day that shipped. The last is today |
| `columns`   | `number`    | `14`        | Days per row                                                             |
| `color`     | `string`    | `"#269a5a"` | Colour of days that shipped                                              |
| `today`     | `Date`      | today       | Date of the last day, for the tooltips                                   |
| `className` | `string`    |             | Placement                                                                |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
