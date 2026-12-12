# OrbitCard (`orbit-card`)

A feature card for a community, a network or a user count. Avatars and small app chips circle a center mark on three faint rings that turn at their own speeds, rising from the bottom of the card. Every few seconds someone joins: a spark leaves the center, lands on a member with a pop, a ripple spreads from the mark and the count in the title rolls up by one like an odometer. Hover slows the rings and pulls nearby people gently toward the cursor; hovering a person stops the rings and shows their name and role. Drag spins the whole system, and it keeps spinning with momentum when let go. The title, body and a gray ghost button rise out of a soft blur when the card scrolls into view.

- **Category:** Cards
- **Trigger:** drag (plus hover and in view). The loop rests while the card is off screen. The rings are decorative; the title keeps an accessible label with the full count. Reduced motion shows a still system and a still count.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/orbit-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `orbit-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { OrbitCard } from "@/components/orbit-card";

export default function Page() {
  return (
    <OrbitCard
      count={24816}
      label="creators"
      cta="Join the community"
      href="/join"
    />
  );
}
```

## Props

| Prop        | Type                        | Default                |                                                   |
| ----------- | --------------------------- | ---------------------- | ------------------------------------------------- |
| `count`     | `number`                    | `24816`                | The number in the title; rolls up by one per join |
| `label`     | `string`                    | `"creators"`           | Words after the number                            |
| `subtitle`  | `string`                    | a short line           | Line under the title                              |
| `cta`       | `string`                    | `"Join the community"` | Button label                                      |
| `href`      | `string`                    |                        | Where the button goes                             |
| `members`   | `{ name; role; avatar? }[]` | six people             | People on the rings, up to six                    |
| `logo`      | `ReactNode`                 | a four-point star      | The center mark                                   |
| `speed`     | `number`                    | `1`                    | Ring speed multiplier; `0` holds still            |
| `joinEvery` | `number`                    | `2.6`                  | Seconds between joins; `0` turns joining off      |
| `onCta`     | `() => void`                |                        | Button handler when there is no `href`            |
| `className` | `string`                    |                        | Size and shape of the card                        |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
