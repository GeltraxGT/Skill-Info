# DecayCard (`decay-card`)

A full-bleed image card with its text laid over the picture. When the pointer comes onto it, the picture decays from the inside out: a hole opens right where the pointer entered and eats outward, its rim torn and eroded, with chunks bitten out just past the edge and fine specks sprayed beyond it, spreading until it has eaten the whole card and a second picture shows through, easing in from a slight zoom. While it spreads the rim keeps crawling and the hole drifts after the pointer. Leaving lets the first picture grow back over the hole until it is whole again. The card also sits in 3D: it leans toward the pointer and lifts a touch, a soft glare slides across it and the text drifts against the lean for depth. The text stays crisp on top.

- **Category:** Cards
- **Trigger:** hover. The text stays real content over the picture, the canvas carries the title as its label, and the loop rests whenever the picture is whole. Reduced motion shows the plain picture.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/decay-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `decay-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { DecayCard } from "@/components/decay-card";

export default function Page() {
  return (
    <DecayCard
      src="/work/coast.jpg"
      revealSrc="/work/coast-night.jpg"
      tag="Field notes"
      title="Nothing stays"
      subtitle="Hover the picture and watch it rot away from the inside."
    />
  );
}
```

## Props

| Prop        | Type      | Default           |                                                                                         |
| ----------- | --------- | ----------------- | --------------------------------------------------------------------------------------- |
| `src`       | `string`  | a photo           | The picture                                                                             |
| `revealSrc` | `string`  | a photo           | The picture the decay reveals underneath                                                |
| `tag`       | `string`  | `"Field notes"`   | Small label in the top corner                                                           |
| `title`     | `string`  | `"Nothing stays"` | Title over the picture                                                                  |
| `subtitle`  | `string`  | a short line      | Line under the title                                                                    |
| `depth`     | `number`  | `1.6`             | How far the decay eats, as a share of the card; above about 1.5 it takes the whole card |
| `speed`     | `number`  | `1`               | Speed of the decay and the mending                                                      |
| `tilt`      | `number`  | `8`              | How far the card leans toward the pointer, in degrees; `0` keeps it flat                |
| `glare`     | `boolean` | `true`            | A soft glare that follows the pointer                                                   |
| `className` | `string`  |                   | Size and shape of the card                                                              |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
