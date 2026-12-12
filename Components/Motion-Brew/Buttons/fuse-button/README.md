# FuseButton (`fuse-button`)

An action button whose done state carries an undo on a burning fuse. Press it and a ghost Undo button appears inside it, while its own outline burns back around the edge with embers drifting off the burning end. Undo before the fuse runs out to roll back; let it burn and the action sticks, shown by a brief "Archived" with a check.

- **Category:** Buttons
- **Trigger:** press, then a timed undo. The fuse keeps burning on hover and only stops, rewinding, when Undo is pressed. Focus moves to Undo, and Escape undoes too. Both states share one size, and only transform and opacity animate. Reduced motion keeps the fuse but drops the embers.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/fuse-button
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `fuse-button.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { Trash2 } from "lucide-react";
import { FuseButton } from "@/components/fuse-button";

export default function Page() {
  return (
    <FuseButton
      icon={<Trash2 className="size-4" />}
      doneLabel="Deleted"
      radius={22}
      onCommit={() => hideRow(id)}
      onUndo={() => showRow(id)}
    >
      Delete
    </FuseButton>
  );
}
```

With `commitOn="press"` (the default), apply the change optimistically in `onCommit` and reverse it in `onUndo`. With `commitOn="fuse"`, `onCommit` only fires once the fuse runs out.

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `children` | `ReactNode` | `"Archive"` | Action label |
| `icon` | `ReactNode` | archive icon | Icon before the label, `null` for none |
| `doneLabel` | `ReactNode` | `"Archived"` | Shown with a check once the fuse runs out |
| `undoLabel` | `ReactNode` | `"Undo"` | Undo button label |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Height and padding |
| `radius` | `number` | fully rounded | Corner radius, px |
| `textColor` | `string` | near-black | Any CSS color |
| `background` | `string` | white | Any CSS color |
| `fuseColor` | `string` | `"#f5a524"` | Fuse and embers |
| `duration` | `number` | `4000` | Undo window, ms |
| `fuseThickness` | `number` | `2.5` | Fuse stroke, px |
| `crossfade` | `number` | `320` | State swap length, ms |
| `commitOn` | `"press" \| "fuse"` | `"press"` | When `onCommit` fires |
| `afterFuse` | `"reset" \| "stay"` | `"reset"` | Back to the action, or stay done |
| `resetAfter` | `number` | `1600` | Done state length before a reset, ms |
| `pauseOnHover` | `boolean` | `false` | Pause the fuse under the pointer |
| `onCommit` | `() => void` | | The action applies |
| `onUndo` | `() => void` | | Undo pressed in time |
| `disabled` | `boolean` | | Disables the action |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
