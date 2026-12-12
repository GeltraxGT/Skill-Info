# SlideCommit (`slide-commit`)

A slide-to-confirm pill for actions worth a deliberate gesture: paying, sending, deleting. An ink handle sits at the left with a row of chevrons that march toward the end, and the label in the track shimmers to show which way to go. Dragging the handle stretches a fill behind it and fades the label out as it travels; letting go early springs it back home with a small overshoot. Past the threshold the handle gives a little pulse to say it will commit, and on release it snaps to the end and turns into a spinner while "Committing..." rolls in beside it with a light sweeping through it. Then green floods back across the track from the handle, the track gives a small settle, the handle pops white and draws a check as two rings ripple out of it, and the label rolls in, centred in the space beside the handle. It resets itself after a moment, or on press.

- **Category:** Buttons
- **Trigger:** drag (plus keys). With the keyboard, Enter or Space commits and the arrow keys nudge the handle. Progress is announced in a polite live region, and reduced motion swaps the springs and the shimmer for plain moves.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/slide-commit
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `slide-commit.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { SlideCommit } from "@/components/slide-commit";

export default function Page() {
  return (
    <SlideCommit
      label="Slide to pay $48"
      doneLabel="Paid"
      onCommit={() => pay()}
    />
  );
}
```

## Props

| Prop           | Type                    | Default             |                                                                         |
| -------------- | ----------------------- | ------------------- | ----------------------------------------------------------------------- |
| `label`        | `string`                | `"Slide to commit"` | Label in the track                                                      |
| `pendingLabel` | `string`                | `\"Committing\"`    | Label while the action runs                                             |
| `doneLabel`    | `string`                | `"Committed"`       | Label once committed                                                    |
| `threshold`    | `number`                | `0.82`              | Share of the track the handle must pass, 0.5 to 0.95                    |
| `onCommit`     | `() => void \| Promise` |                     | Called on commit; a promise holds the spinner, a rejection springs back |
| `resetAfter`   | `number`                | `2.4`               | Seconds before it resets on its own; `0` waits for a press              |
| `className`    | `string`                |                     | Size and shape of the track                                             |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
