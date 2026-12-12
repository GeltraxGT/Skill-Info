# RollingCardStack (`rolling-card-stack`)

A deck of metric cards that rolls forward like a rolodex. The cards behind peek out above the front one, smaller and softer. On each advance the front card tips forward and rolls down out of view with a touch of blur, the next card glides into place, and the rolled card fades into the back of the stack. The new front card counts its number up and fills its segmented bar.

- **Category:** Cards
- **Trigger:** drag (plus wheel, arrow keys and an autoplay timeline that pauses on hover or focus). Only the front card is exposed to assistive tech, and each change is announced politely. Reduced motion swaps cards with a fade.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/rolling-card-stack
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `rolling-card-stack.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { RollingCardStack } from "@/components/rolling-card-stack";
import { TrendingUp, Users } from "lucide-react";

export default function Page() {
  return (
    <RollingCardStack
      interval={4000}
      cards={[
        { title: "Monthly revenue", value: 48290, prefix: "$", delta: "+12.4%", progress: 0.72, color: "#3d66d6", icon: TrendingUp },
        { title: "Active users", value: 12840, delta: "+8.1%", progress: 0.64, color: "#269a5a", icon: Users },
      ]}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `cards` | `{ title; value; prefix?; suffix?; decimals?; delta?; progress; caption?; color; icon? }[]` | five metrics | Cards in order |
| `interval` | `number` | `3600` | Milliseconds between automatic rolls; `0` turns autoplay off |
| `peek` | `number` | `2` | Cards peeking out behind the front one |
| `pills` | `number` | `10` | Pills in each card's bar |
| `onChange` | `(index: number) => void` | | Called with the new front card |
| `label` | `string` | `"Metrics"` | Accessible name |
| `className` | `string` | | Classes on the wrapper |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
