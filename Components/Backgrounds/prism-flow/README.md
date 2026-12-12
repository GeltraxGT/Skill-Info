# PrismFlow (`prism-flow`)

A dark background crossed by a soft band of light that bends and drifts like a ribbon caught in slow air. Its edges split into colour the way light does through a prism: a bright core fades out through your four colours on either side, under a wide glow, with a fainter echo band trailing behind. The light leans toward the pointer and settles back when it leaves, and fine film grain keeps the gradients smooth. Put anything on top.

- **Category:** Backgrounds
- **Trigger:** hover (plus a timeline). It pauses off screen and in a hidden tab, and reduced motion holds one still frame. Without WebGL it falls back to a still CSS gradient.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/prism-flow
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `prism-flow.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { PrismFlow } from "@/components/prism-flow";

export default function Hero() {
  return (
    <PrismFlow className="h-dvh">
      <h1 className="absolute inset-0 grid place-items-center text-[48px] font-semibold text-white">
        Light, bent
      </h1>
    </PrismFlow>
  );
}
```

## Props

| Prop          | Type                               | Default                 |                                               |
| ------------- | ---------------------------------- | ----------------------- | --------------------------------------------- |
| `colors`      | `[string, string, string, string]` | an ember ramp           | Edge to edge across the band                |
| `background`  | `string`                           | `"#050507"`             | What the light sits on                        |
| `speed`       | `number`                           | `2.7`                   | Drift speed, 0 to 5                           |
| `width`       | `number`                           | `2.75`                  | Band width, 0.2 to 5                          |
| `spread`      | `number`                           | `1.45`                  | How far the colours fan out, 0 to 4           |
| `warp`        | `number`                           | `1`                     | How much the band curls, 0 to 2.5               |
| `intensity`   | `number`                           | `2.25`                  | Brightness, 0.2 to 4                          |
| `grain`       | `number`                           | `1.75`                  | Film grain, 0 to 2.5                            |
| `echo`        | `boolean`                          | `true`                  | The fainter trailing band                     |
| `interactive` | `boolean`                          | `true`                  | Lean toward the pointer                       |
| `children`    | `ReactNode`                        |                         | On top                                        |
| `className`   | `string`                           |                         | Size it; minimum height 320px                 |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
