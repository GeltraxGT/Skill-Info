# PricingCard (`pricing-card`)

One plan as a white card resting in a soft grey shell, like a print in a mount, with a label strip along the top of the shell. Hover or focus the card and the shell warms with a slowly drifting pastel gradient, the card lifts, the strip rolls up from below to a quiet "Recommended for you" with a sparkle, the plan icon plays and the button turns ink; leaving lets it all settle back. A small Yearly switch sits beside the price: flip it and the knob slides, a saving note pops in, the price rolls like an odometer and the billing line blurs to match. Each feature's icon plays when you point at its row. When the card scrolls into view the shell rises in, the white card settles into it, the plan icon plays once and the features follow in a short cascade.

- **Category:** Cards
- **Trigger:** hover (plus press and in view). The card is focusable (focus lights it like hover), the billing control is a labelled switch and the plan has a real button. Reduced motion keeps every state without movement.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/pricing-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `pricing-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { PricingCard, type PricingPlan } from "@/components/pricing-card";
import { ZapIcon } from "@/icons/zap";
import { FolderOpenIcon } from "@/icons/folder-open";

const plan: PricingPlan = {
  name: "Personal",
  label: "Ideal for solo makers",
  blurb: "Everything you need to ship your own projects.",
  monthly: 12,
  yearly: 9,
  cta: "Get started",
  footnote: "14 day free trial, no card needed",
  icon: ZapIcon,
  features: [{ title: "Unlimited projects", detail: "Start as many as you like.", icon: FolderOpenIcon }],
};

export default function Pricing() {
  return <PricingCard plan={plan} onSelect={(billing) => checkout(billing)} />;
}
```

## Props

| Prop             | Type                       | Default                 |                                                 |
| ---------------- | -------------------------- | ----------------------- | ----------------------------------------------- |
| `plan`           | `PricingPlan`              | a Personal plan         | `{ name, label, blurb, monthly, yearly, features, cta, footnote?, icon? }`; a feature is `{ title, detail?, icon? }` |
| `defaultBilling` | `"monthly" \| "yearly"`    | `"monthly"`             | Billing shown first                             |
| `note`           | `string`                   | `"Recommended for you"` | What the strip rolls to on hover                |
| `onSelect`       | `(billing) => void`        |                         | Called by the button                            |
| `className`      | `string`                   |                         | Placement                                       |

Icons take any component with `className`, `strokeWidth` and `active`, like the animated icons in `src/icons/`.

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
