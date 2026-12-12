# GlobeCard (`globe-card`)

A feature card, for a team or about page or anywhere else, with a dotted 3D globe rising from its bottom edge over a soft colored glow. People sit in cities around the world; arcs draw between them with a small glowing comet at the head, and each landing pops that person's avatar with a ripple. The globe turns slowly, leans toward the cursor on hover and spins and tips under a drag with momentum. When the card scrolls into view, the title and body rise out of a soft blur, followed by a gray ghost button whose arrow slides through on hover.

- **Category:** Cards
- **Trigger:** drag (plus hover and in view). Rendering pauses while the card is off screen, and everything is disposed on unmount. The globe is decorative; the text stays real content. Reduced motion shows a still globe with its arcs already drawn.
- **Engine:** Motion + Three.js
- **npm packages:** clsx, lucide-react, motion, tailwind-merge, three
- **Source:** https://motion-brew.com/components/globe-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `globe-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge three
```

## Usage

```tsx
import { GlobeCard } from "@/components/globe-card";

const team = [
  { name: "Ava Chen", city: "San Francisco", lat: 37.8, lon: -122.4 },
  { name: "Tom Becker", city: "Berlin", lat: 52.5, lon: 13.4 },
  { name: "Kenji Sato", city: "Tokyo", lat: 35.7, lon: 139.7 },
];

export default function Page() {
  return (
    <GlobeCard
      title="Global team"
      subtitle="We are designers, engineers and writers spread across ten countries."
      cta="Meet the team"
      href="/team"
      members={team}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `title` | `string` | `"Global team"` | Card title |
| `subtitle` | `string` | a short line | Line under the title |
| `cta` | `string` | `"Meet the team"` | Button label |
| `href` | `string` | | Where the button goes |
| `members` | `{ name; city; lat; lon; color? }[]` | ten people | Teammates and where they are |
| `arcs` | `number` | `6` | Arcs in flight at once |
| `turn` | `number` | `70` | Seconds per full turn; `0` holds still |
| `onCta` | `() => void` | | Button handler when there is no `href` |
| `className` | `string` | | Size and shape of the card |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
