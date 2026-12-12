# AddCard (`add-card`)

An empty state for payments: a white card that asks for a first payment card. Above the copy, a dark card floats over a dashed slot, tipped and waiting. Hovering it tilts it toward the cursor with a glare that follows, and the plus in the button turns on hover. Pressing the button types the card in: the last four digits roll in one by one, the name and expiry fill, then the card drops into its slot with a bounce, the dashes fade, a check pops on the card and the button turns green and rolls to its done label.

- **Category:** Cards
- **Trigger:** press (plus hover and in view). Changes are announced in a polite live region, and reduced motion swaps the movement for fades.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/add-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `add-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { AddCard } from "@/components/add-card";

export default function Page() {
  return <AddCard onAdd={() => openCardForm()} />;
}
```

## Props

| Prop        | Type                    | Default                 |                                                                                      |
| ----------- | ----------------------- | ----------------------- | ------------------------------------------------------------------------------------ |
| `title`     | `string`                | `"Add your first card"` | Card title                                                                           |
| `subtitle`  | `string`                | a short line            | Line under the title                                                                 |
| `cta`       | `string`                | `"Add card"`            | Button label                                                                         |
| `doneLabel` | `string`                | `"Card added"`          | Button label once the card is in                                                     |
| `note`      | `string`                | a short line            | Small line under the button; empty hides it                                          |
| `last4`     | `string`                | `"4242"`                | Last four digits shown once added                                                    |
| `holder`    | `string`                | `"Alex Morgan"`         | Name shown once added                                                                |
| `expiry`    | `string`                | `"08/29"`               | Expiry shown once added                                                              |
| `onAdd`     | `() => void \| Promise` |                         | Called on press; a promise holds the card until it settles, a rejection puts it back |
| `className` | `string`                |                         | Size and shape of the card                                                           |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
