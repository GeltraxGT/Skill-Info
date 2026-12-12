# LiquidMetalCard (`liquid-metal-card`)

A white image card that melts into a second picture under a flood of black liquid metal. The moment the pointer comes onto it, the metal pours in from the corner nearest the pointer: rivulets run ahead toward the middle, each led by a heavy bead riding its tip, then the pool surges after them and slows as it thickens, its front bulging unevenly. It is lit like polished black chrome, shaded round its edges with a hot highlight on top and a cool rim light below, and while it moves its surface ripples and the reflections slide across it. A beat behind the metal front the second picture surfaces from inside it, settling in from a slight zoom, so the change always arrives through the metal. Leaving drains it back into the same corner: the picture sinks, the rivulets pull in, then the pool. A press or tap pours from the nearest corner too, and Enter and Space from the bottom right. The title under the image rolls to the second picture's name while it shows.

- **Category:** Cards
- **Trigger:** hover (or press). The picture is a button, so a tap, Enter or Space floods and drains it too, and reduced motion swaps the metal for a crossfade.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/liquid-metal-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `liquid-metal-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { LiquidMetalCard } from "@/components/liquid-metal-card";

export default function Page() {
  return (
    <LiquidMetalCard
      src="/work/day.jpg"
      revealSrc="/work/night.jpg"
      title="Daylight"
      revealTitle="Golden hour"
    />
  );
}
```

## Props

| Prop          | Type     | Default         |                                                              |
| ------------- | -------- | --------------- | ------------------------------------------------------------ |
| `src`         | `string` | a photo         | The picture on show                                          |
| `revealSrc`   | `string` | a photo         | The picture the goo reveals                                  |
| `title`       | `string` | `"Daylight"`    | Title for the first picture                                  |
| `revealTitle` | `string` | `"Golden hour"` | Title while the second picture shows                         |
| `subtitle`    | `string` | a short hint    | Line under the title                                         |
| `tendrils`    | `number` | `9`             | Rivulets that run ahead of the metal, up to 16               |
| `speed`       | `number` | `2`             | Speed of the pour and the drain; `1` is the slow, heavy pour |
| `className`   | `string` |                 | Size and shape of the card                                   |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
