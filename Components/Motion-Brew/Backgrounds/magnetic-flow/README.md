# MagneticFlow (`magnetic-flow`)

A stack of cards that follows the leader like a snake, then bursts open like the sun. The front card follows the pointer and every card behind chases the one ahead, so the stack slithers and leans with its speed. Click and the cards fly out into rays around the center; click again, or wait, and they fold back and flow on.

- **Category:** Backgrounds
- **Trigger:** hover, then press. With no pointer the stack floats gently at the center. Enter or Space bursts and folds. Reduced motion keeps a still stack and a plain burst.
- **Engine:** GSAP
- **npm packages:** @gsap/react, clsx, gsap, tailwind-merge
- **Source:** https://motion-brew.com/components/magnetic-flow
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `magnetic-flow.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap tailwind-merge
```

## Usage

```tsx
import { MagneticFlow } from "@/components/magnetic-flow";

export default function Page() {
  return <MagneticFlow className="h-[480px] w-full" cardSize={150} follow={0.2} />;
}
```

Pass your own faces with `cards`, back to front; the last one leads.

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `cards` | `ReactNode[]` | 8 sample photos | Card faces, back to front |
| `cardSize` | `number` | `140` | Card edge, px |
| `follow` | `number` | `0.16` | How tightly each card chases the one ahead, 0 to 1 |
| `spacing` | `number` | `7` | Stack offset at rest, px |
| `burstRadius` | `number` | `150` | Ray distance from center, px; shrinks to fit |
| `burstHold` | `number \| null` | `2400` | Fold back after this many ms; `null` waits for a click |
| `autoplay` | `boolean` | `true` | Float gently at the center when no pointer is over it |
| `onBurst` | `() => void` | | Cards burst open |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
