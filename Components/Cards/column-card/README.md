# ColumnCard (`column-card`)

A tall white card with a small live pill, a headline, a short line of body text and a few big rounded columns standing in a soft gray stage over faint guide lines, each carrying its value inside at the top, with a dot legend and the total in a footer. When it scrolls into view the columns grow up from the floor one after another, springing a little past their height, while each value and the total count up from zero. Hover or focus a column and it lifts, the other columns and their legend entries dim, an ink tooltip floats above it with its share of the total and a sheen sweeps up the column; move away and it settles back.

- **Category:** Cards
- **Trigger:** in view, then hover, press and keys. Columns are buttons, so Tab focuses them like a hover. The focused column is announced in a polite live region, and reduced motion shows the final state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/column-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `column-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { ColumnCard } from "@/components/column-card";

const columns = [
  { label: "Out of range", value: 19 },
  { label: "In range", value: 148 },
];

export default function Page() {
  return (
    <ColumnCard
      title="Data that puts your health in motion"
      description="Every result finally lines up in one place."
      columns={columns}
    />
  );
}
```

## Props

| Prop           | Type                          | Default                                  |                                                         |
| -------------- | ----------------------------- | ---------------------------------------- | ------------------------------------------------------- |
| `title`        | `ReactNode`                   | `"Data that puts your health in motion"` | Headline                                                |
| `description`  | `ReactNode`                   | a short line                             | Body text under the headline                            |
| `columns`      | `{ label; value; color? }[]`  | Out of range 19, In range 148            | Columns left to right; colours default to violet, ink   |
| `eyebrow`      | `ReactNode`                   | `"Last 30 days"`                         | Small pill above the headline; `null` hides it          |
| `unit`         | `string`                      | `"readings"`                             | Word after the total in the footer                      |
| `columnHeight` | `number`                      | `220`                                    | Height of the tallest column in px                      |
| `className`    | `string`                      |                                          | Placement                                               |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
