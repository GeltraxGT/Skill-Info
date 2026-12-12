# AmountSlider (`amount-slider`)

A white card for picking an amount. The big amount rolls its digits like an odometer as you drag, and a soft gray row works out the monthly payment as you go. Grab the white grip thumb and it swells while its grip lines spread; drag past either end and it stretches like rubber, then springs back. Press anywhere on the track and the thumb glides there on a spring. The ink button's arrow slides through on hover.

- **Category:** Forms
- **Trigger:** drag (plus press and keys). The slider is a real `role="slider"`: arrows step by one step, Page Up and Down by a tenth of the range, Home and End jump to the ends, and screen readers hear the formatted amount. Reduced motion swaps the rolls and springs for plain changes.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/amount-slider
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `amount-slider.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { AmountSlider } from "@/components/amount-slider";

export default function Page() {
  return (
    <AmountSlider
      min={5000}
      max={500000}
      step={1000}
      defaultValue={75000}
      onSubmit={(amount) => startApplication(amount)}
    />
  );
}
```

## Props

| Prop           | Type                      | Default                    |                                          |
| -------------- | ------------------------- | -------------------------- | ---------------------------------------- |
| `label`        | `string`                  | `"How much do you need?"`  | Label above the amount                   |
| `min`          | `number`                  | `5000`                     | Lowest amount                            |
| `max`          | `number`                  | `500000`                   | Highest amount                           |
| `step`         | `number`                  | `1000`                     | Amounts snap to this step                |
| `defaultValue` | `number`                  | `75000`                    | Starting amount                          |
| `currency`     | `string`                  | `"USD"`                    | ISO currency code                        |
| `rate`         | `number`                  | `7.5`                      | Yearly rate in percent, for the estimate |
| `months`       | `number`                  | `60`                       | Term in months, for the estimate         |
| `cta`          | `string`                  | `"Continue"`               | Button label                             |
| `onChange`     | `(value) => void`         |                            | Called as the amount changes             |
| `onSubmit`     | `(value) => void`         |                            | Called when the button is pressed        |
| `className`    | `string`                  |                            | Placement                                |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
