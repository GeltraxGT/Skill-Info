# TiltCard (`tilt-card`)

A card that tilts in 3D toward the cursor on a spring, lifts slightly, and catches a glare highlight that slides opposite the tilt.

- **Category:** Cards
- **Trigger:** hover (mouse only). Touch and `prefers-reduced-motion` get a flat card.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/tilt-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `tilt-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { TiltCard } from "@/components/tilt-card";

export default function Page() {
  return (
    <TiltCard maxTilt={14} className="w-72 p-6">
      <h3 className="font-semibold">Pro plan</h3>
      <p className="text-sm text-zinc-500">Everything, unlimited.</p>
    </TiltCard>
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `maxTilt` | `number` | `12` | Largest tilt per axis, degrees |
| `hoverScale` | `number` | `1.03` | Scale while hovered |
| `glare` | `boolean` | `true` | Moving glare highlight |
| `glareOpacity` | `number` | `0.35` | Peak glare opacity |
| `perspective` | `number` | `800` | Camera distance, px |
| `spring` | `SpringOptions` | `{ stiffness: 260, damping: 22, mass: 0.7 }` | Tilt and settle |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
