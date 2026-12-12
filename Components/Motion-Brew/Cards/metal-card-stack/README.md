# MetalCardStack (`metal-card-stack`)

A stack of metal payment cards that feel like the real thing: brushed metal with a fine grain, bevelled edges that catch the light, a visible card edge underneath, an embossed number and a light sheen that slides across the surface as the front card tilts toward the pointer. Grab the front card and it follows your hand, leaning into the drag. Throw it any way, left, right, up or down, and it flies off that way and tucks in at the back of the stack. Click the front card (or press Enter) and it turns over in 3D to show its back: the magnetic stripe, the signature panel with the security code and the small print; click again to turn it back. A short drag springs back. The rest of the stack slides up or down a step each time, smaller and dimmer the deeper it sits. The arrow keys do the same. On a narrow screen the stack scales down to fit, and on touch the page still scrolls over it: swipe or flick sideways to throw the card, tap to turn it over.

- **Category:** Cards
- **Trigger:** drag (plus hover and keys). Every arrow key sends the front card to the back, flying off that way; Enter or Space turns the front card over. The front card is announced in a polite live region, and reduced motion swaps the throws for quick moves.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/metal-card-stack
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `metal-card-stack.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { MetalCardStack } from "@/components/metal-card-stack";

const cards = [
  {
    holder: "Alex Morgan",
    last4: "4821",
    expiry: "08/29",
    finish: "graphite",
    tier: "Reserve",
  },
  {
    holder: "Alex Morgan",
    last4: "1937",
    expiry: "11/28",
    finish: "gold",
    tier: "Private",
  },
];

export default function Page() {
  return <MetalCardStack cards={cards} onChange={(card) => setActive(card)} />;
}
```

## Props

| Prop        | Type                                         | Default    |                                                                                 |
| ----------- | -------------------------------------------- | ---------- | ------------------------------------------------------------------------------- |
| `cards`     | `{ holder; last4; expiry; finish; tier? }[]` | four cards | Cards in the stack, front first; finish is graphite, gold, titanium or obsidian |
| `width`     | `number`                                     | `320`      | Card width in px; height follows the real card ratio                            |
| `onChange`  | `(card, index) => void`                      |            | Called with the card now at the front                                           |
| `className` | `string`                                     |            | Placement                                                                       |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
