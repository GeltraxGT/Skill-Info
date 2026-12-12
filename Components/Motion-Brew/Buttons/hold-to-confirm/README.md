# HoldToConfirm (`hold-to-confirm`)

A button you hold to confirm. It fills left to right while held, springs back if you let go early, and morphs into a confirmed state when the hold completes: the label lifts away, a check draws itself and the confirmed label rises in, at the same size.

- **Category:** Buttons
- **Trigger:** press and hold (pointer, or Space / Enter). Good for destructive actions.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/hold-to-confirm
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `hold-to-confirm.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { HoldToConfirm } from "@/components/hold-to-confirm";

export default function Page() {
  return <HoldToConfirm duration={1200} onConfirm={() => deleteProject()} />;
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `children` | `ReactNode` | `"Hold to delete"` | Label before and during the hold |
| `icon` | `ReactNode` | trash icon | Icon before the label, `null` for none |
| `confirmedLabel` | `ReactNode` | `"Deleted"` | Label after completion |
| `duration` | `number` | `1200` | Hold length, ms |
| `resetAfter` | `number` | `1600` | Confirmed state length, ms |
| `onConfirm` | `() => void` | | Called once on completion |
| `fillClassName` | `string` | neutral | Fill color class (near-black, near-white in dark) |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
