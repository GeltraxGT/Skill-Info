# LiquidCard (`liquid-card`)

A tall card with a huge icon bleeding off its right edge, used as a glass container. The empty part is a soft tint and a coloured liquid fills it to the value, glowing. When the card scrolls into view the liquid pours in from empty and settles with a little spring while the number counts up. Its surface rolls with two offset waves and bubbles rise through it. Move the pointer quickly and the liquid sloshes, tilting against the motion before it wobbles level again. Drag up or down on the icon to set the level and the number follows. Hover the card and a soft glow in the liquid's colour follows the pointer while a thin line of the same colour runs round its outline, all kept inside the card. A blurred copy of the icon, liquid and all, glows softly behind it, and a faint glow of the colour rises from the card's bottom edge, gentler on the white card than the dark one, with a touch of cool blue light from the bottom left corner. Four icons ship: a bolt (battery), a cloud (storage), a shield (security) and a drop (hydration), and LiquidCarousel lays them side by side in a row you drag or swipe left and right. Each card stands alone, so copy just the one you need.

- **Category:** Cards
- **Trigger:** drag (plus hover, keys and in view). The icon is a `role="slider"` when interactive, and the Up and Down keys step it by 5. In the carousel, drag the row or use the Left and Right keys. Reduced motion shows the level still, with no waves or bubbles.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/liquid-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `liquid-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { LiquidCard, LiquidCarousel } from "@/components/liquid-card";

export default function Status() {
  return (
    <div className="flex gap-4">
      <LiquidCard icon="bolt" value={85} />
      <LiquidCard
        icon="cloud"
        value={62}
        message={["Room to grow,", "38 GB free"]}
      />
      <LiquidCard icon="shield" theme="dark" />
    </div>
  );
}
```

## Props

| Prop          | Type                                      | Default   |                                |
| ------------- | ----------------------------------------- | --------- | ------------------------------ |
| `icon`        | `"bolt" \| "cloud" \| "shield" \| "drop"` | `"bolt"`  | Which icon holds the liquid    |
| `value`       | `number`                                  | per icon  | Fill level, 0 to 100           |
| `label`       | `string`                                  | per icon  | Small label at the top         |
| `caption`     | `string`                                  | per icon  | Word under the number          |
| `message`     | `[string, string]`                        | per icon  | Two line message at the bottom |
| `color`       | `string`                                  | per icon  | Liquid colour                  |
| `theme`       | `"light" \| "dark"`                       | `"light"` | White card or dark             |
| `interactive` | `boolean`                                 | `true`    | Let people drag the level      |
| `onChange`    | `(value) => void`                         |           | Called when the level is set   |
| `className`   | `string`                                  |           | Placement                      |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
