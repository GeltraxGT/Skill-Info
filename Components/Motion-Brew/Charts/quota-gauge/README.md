# QuotaGauge (`quota-gauge`)

A white card for a plan's credit quota: a three quarter gauge made of radial ticks, like a speedometer, around a bolt. When it scrolls into view the ticks light up one by one up to the amount used, the lit ones growing a little longer and the tip glowing, while the credits count up on odometer wheels under the bolt. Hover the card and the bolt plays while the caption rolls from the share of the plan to what is left.

- **Category:** Charts
- **Trigger:** in view, then hover. The gauge has a text label with the amount, limit and percent, and reduced motion shows the final state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/quota-gauge
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `quota-gauge.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { QuotaGauge } from "@/components/quota-gauge";

export default function Page() {
  return <QuotaGauge value={2022} goal={2500} unit="credits used" />;
}
```

## Props

| Prop        | Type     | Default          |                       |
| ----------- | -------- | ---------------- | --------------------- |
| `value`     | `number` | `2022`           | Credits used so far   |
| `goal`      | `number` | `2500`           | The plan limit        |
| `unit`      | `string` | `"credits used"` | Unit after the amount |
| `ticks`     | `number` | `44`             | Ticks on the gauge    |
| `color`     | `string` | ink              | Colour of lit ticks   |
| `className` | `string` |                  | Placement             |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
