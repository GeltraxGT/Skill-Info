# GravityTagPile (`gravity-tag-pile`)

Tags drop into the card, bounce, spin and pile up under real physics. Grab any tag to drag it and throw it, sweep the cursor through the pile to nudge tags aside, and click a tag for a little pop or to follow its link. Tags squash on hard landings and wobble back, and an optional reset button drops them again. Great for skills, services, disciplines and brand values. The pile is transparent, so it sits right on your card's background. It ships five solid tag palettes (Studio, Pastel, Candy, Mono, Earth), optional dotted or grid backgrounds, and three entrances (random, sequence, together).

- **Category:** Backgrounds
- **Trigger:** drag (plus click and cursor push). Every tag is a real button or link, so keyboard and screen reader users get the plain list. Physics runs only while the pile is on screen. Reduced motion settles the pile instantly.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/gravity-tag-pile
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `gravity-tag-pile.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { GravityTagPile } from "@/components/gravity-tag-pile";

export default function Page() {
  return (
    <GravityTagPile
      theme="candy"
      entrance="sequence"
      tags={[
        "Branding",
        "Web design",
        { label: "Motion", href: "/motion" },
        { label: "Ana", image: "/ana.jpg", color: "#111", textColor: "#fff" },
      ]}
      className="h-[480px]"
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `tags` | `(string \| { label; color?; textColor?; image?; href? })[]` | design skills | Tags, as labels or objects |
| `theme` | `"studio" \| "pastel" \| "candy" \| "mono" \| "earth"` | `"studio"` | Solid tag palette |
| `pattern` | `"none" \| "dots" \| "grid"` | `"none"` | Background pattern |
| `entrance` | `"random" \| "sequence" \| "together"` | `"random"` | How tags arrive |
| `gravity` | `number` | `2200` | Downward pull, px/s² |
| `bounce` | `number` | `0.3` | Bounciness, 0 to 1 |
| `friction` | `number` | `0.6` | Grip, 0 to 1 |
| `throwStrength` | `number` | `1` | Speed kept on release |
| `squash` | `number` | `0.6` | Squash on impact, 0 to 1 |
| `cursorPush` | `boolean` | `true` | Cursor nudges tags it brushes |
| `border` | `boolean` | `true` | Hairline border on each tag |
| `shadow` | `boolean` | `true` | Drop shadow under each tag |
| `imageSize` | `number` | `26` | Image size, px |
| `title` | `string` | | Optional heading behind the pile |
| `description` | `string` | | Optional line under the heading |
| `titleClassName` | `string` | | Heading typography |
| `descriptionClassName` | `string` | | Description typography |
| `tagClassName` | `string` | | Classes for every tag (padding, font, size) |
| `showReset` | `boolean` | `false` | Show a drop-again button in the corner |
| `onTagClick` | `(tag, index) => void` | | Called on click, not on drag |
| `className` | `string` | | Size and shape of the box |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
