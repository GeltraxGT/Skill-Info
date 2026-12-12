# ReceiptButton (`receipt-button`)

A pay button that turns into a receipt printer. Press it and a success fill sweeps across, a check draws itself and "Paid" rises in, then a receipt feeds up from behind the button line by line and is torn off with a ripped edge.

- **Category:** Buttons
- **Trigger:** press, then a timeline. Clicking the torn receipt (or waiting `resetAfter`) resets it. Reduced motion jumps straight to the printed receipt.
- **Engine:** GSAP
- **npm packages:** @gsap/react, clsx, gsap, tailwind-merge
- **Source:** https://motion-brew.com/components/receipt-button
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `receipt-button.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap tailwind-merge
```

## Usage

```tsx
import { ReceiptButton } from "@/components/receipt-button";

export default function Page() {
  return (
    <ReceiptButton
      currency="€"
      merchant="CORNER BAKERY"
      items={[
        { qty: 2, name: "Sourdough", price: 4.5 },
        { qty: 1, name: "Rye loaf", price: 5.2 },
      ]}
      onPay={() => charge()}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `ReceiptItem[]` | 3 café items | `{ qty, name, price }` rows; the total is their sum |
| `currency` | `string` | `"$"` | Currency symbol |
| `merchant` | `string` | `"NORTH ROAST"` | Shop name |
| `tagline` | `string` | `"Coffee bar"` | Line under the shop name |
| `orderId` | `string` | `"1042"` | Order number; also seeds the barcode |
| `footer` | `string` | `"Thank you, come again"` | Last line |
| `label` | `ReactNode` | `Pay {total}` | Button label before paying |
| `paidLabel` | `string` | `"Paid"` | Label once paid |
| `processing` | `number` | `1200` | Processing fill length, ms |
| `feedSpeed` | `number` | `0.09` | Seconds per printed line |
| `color` | `string` | `"#141414"` | Button color before paying |
| `successColor` | `string` | `"#2f8a4f"` | Fill and paid color |
| `resetAfter` | `number \| null` | `3200` | Reset delay after the tear, ms; `null` keeps the receipt |
| `onPay` | `() => void` | | Payment started |
| `onComplete` | `() => void` | | Receipt torn off |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
