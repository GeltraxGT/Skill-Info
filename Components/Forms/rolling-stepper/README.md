# RollingStepper (`rolling-stepper`)

A number stepper whose digits roll like an odometer. Each digit springs to its new value on its own, and pushing past the min or max shakes the stepper instead of doing nothing.

- **Category:** Forms
- **Trigger:** press. Arrow Up / Down also step the value when the number is focused.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/rolling-stepper
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `rolling-stepper.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { useState } from "react";
import { RollingStepper } from "@/components/rolling-stepper";

export default function Page() {
  const [seats, setSeats] = useState(4);
  return <RollingStepper value={seats} onValueChange={setSeats} min={1} max={50} label="Seats" />;
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `value` / `defaultValue` | `number` | `0` | Controlled or starting value |
| `onValueChange` | `(value: number) => void` | | Called after each step |
| `min` / `max` | `number` | `0` / `999` | Bounds |
| `step` | `number` | `1` | Amount per step |
| `spring` | `SpringOptions` | `{ stiffness: 280, damping: 26, mass: 0.8 }` | Digit roll |
| `label` | `string` | `"Quantity"` | Accessible name |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
