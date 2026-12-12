# BillList (`bill-list`)

A white card of upcoming bills and subscriptions. When it scrolls into view the rows rise in one after another while the amount still to pay counts up. Each row shows an animated icon in a soft disc, when it is due (an amber chip with a breathing dot when it is close, and an Autopay tag where it applies) and its amount in a soft pill. Hover or focus a row and it tints, its icon plays and the amount gives way to a Pay button; press it and a spinner turns into a check, the row turns paid where it stands and the total counts down. If the payment does not go through, the row turns red where it stands: a Payment failed chip, a Retry button that shakes in, and the total stays put. In the sample list the second bill fails once, then goes through on Retry. A filter pill opens a small menu of All, each kind and Due soon; picking one reflows the list, rows gliding to their places and blurring in and out.

- **Category:** Cards
- **Trigger:** in view, then hover, press and keys. Rows show their Pay button on focus too, the menu works with the arrow keys and closes on Escape or a click outside, and reduced motion shows every state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/bill-list
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `bill-list.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { BillList } from "@/components/bill-list";

const bills = [
  { id: "internet", name: "Home internet", amount: 49, due: new Date("2026-11-16"), icon: "wifi", kind: "Bills" },
  { id: "backup", name: "Cloud backup", amount: 9.99, due: new Date("2026-11-25"), icon: "cloud", kind: "Subscriptions", autopay: true },
] as const;

export default function Page() {
  return <BillList title="Coming up" bills={[...bills]} onPay={(bill) => payBill(bill.id)} />;
}
```

## Props

| Prop        | Type                                                    | Default             |                                                  |
| ----------- | ------------------------------------------------------- | ------------------- | ------------------------------------------------ |
| `title`     | `string`                                                | `"Coming up"`       | Card title                                       |
| `bills`     | `{ id; name; amount; due; icon; kind; autopay?; paid? }[]` | five sample bills | The rows; `kind` feeds the filter menu           |
| `currency`  | `string`                                                | `"USD"`             | Currency code for the amounts                    |
| `soonDays`  | `number`                                                | `3`                 | Days ahead that count as due soon                |
| `onPay`     | `(bill) => void \| boolean \| Promise<void \| boolean>` |                     | Pays a bill; return `false` or throw to show the failed state with Retry |
| `className` | `string`                                                |                     | Placement                                        |

Icons: `wifi`, `power`, `phone`, `cloud`, `health`.

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
