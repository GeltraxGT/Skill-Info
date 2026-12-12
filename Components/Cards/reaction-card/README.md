# ReactionCard (`reaction-card`)

A white post card with three reaction buttons, each with its own pop-up of choices in the spirit of a social feed. React opens a row of faces, Love a row of coloured hearts, and Boost a row of numbers to add. Hovering a button for a moment, or holding it on touch, springs the pop-up open with each choice rising in turn; the choice under the pointer swells and lifts with its name above it. Picking one closes the pop-up, pops the choice into the button with a small burst of copies flying out, and rolls the count. A quick press without opening the pop-up toggles the first choice, and Boost adds one each time with a +1 that floats up. The summary line above the buttons stacks the faces picked so far.

- **Category:** Cards
- **Trigger:** hover and press (long press on touch). With the keyboard, Arrow Up opens a pop-up, arrows move through it, Enter picks and Escape closes. Changes are announced in a polite live region, and reduced motion swaps the springs and bursts for fades.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/reaction-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `reaction-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { ReactionCard } from "@/components/reaction-card";

export default function Page() {
  return (
    <ReactionCard
      author="Maya Lindqvist"
      text="Shipped the new onboarding today."
      reactions={128}
      onChange={({ face, heart, boost }) => saveReactions(face, heart, boost)}
    />
  );
}
```

## Props

| Prop        | Type                               | Default            |                                    |
| ----------- | ---------------------------------- | ------------------ | ---------------------------------- |
| `author`    | `string`                           | `"Maya Lindqvist"` | Who posted                         |
| `avatar`    | `string`                           | a photo            | Their photo                        |
| `time`      | `string`                           | `"2h"`             | When they posted                   |
| `text`      | `string`                           | a short post       | The post itself                    |
| `faces`     | `{ key; emoji; label }[]`          | six faces          | Choices for the React button       |
| `hearts`    | `{ key; emoji; label }[]`          | six hearts         | Choices for the Love button        |
| `boosts`    | `{ key; emoji; label; amount }[]`  | +1 to +50          | Amounts for the Boost button       |
| `reactions` | `number`                           | `128`              | Reactions before yours             |
| `loves`     | `number`                           | `64`               | Loves before yours                 |
| `boosted`   | `number`                           | `320`              | Boost total before yours           |
| `onChange`  | `({ face, heart, boost }) => void` |                    | Called whenever any button changes |
| `className` | `string`                           |                    | Size and shape of the card         |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
