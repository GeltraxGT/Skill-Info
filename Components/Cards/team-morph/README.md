# TeamMorph (`team-morph`)

A presence pill that morphs into a team card. At rest it shows an overlapping stack of avatars, a "+n" chip, who is online with a soft pulse, and an avatar-sized arrow button; hovering lifts the pill, ripples the stack in a small wave, deepens the arrow's tint and sends its chevron out and back in. Pressing morphs the pill itself into a card: the shell flows from pill to rounded card while each stacked avatar flies to its row in the list, into a calm list grouped under Online and Away, and names and roles cascade in. Close, Escape or a click outside morphs it back.

- **Category:** Cards
- **Trigger:** press, then hover. Focus moves to the close button when it opens and back to the pill when it closes. Reduced motion swaps states without the morph.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/team-morph
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `team-morph.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { TeamMorph } from "@/components/team-morph";

export default function Page() {
  return (
    <TeamMorph
      team="Platform squad"
      members={[
        { name: "Ana Ruiz", role: "Tech lead" },
        { name: "Ben Ito", role: "Backend", awayFor: 20 },
        { name: "Chloe Fox", role: "Frontend" },
      ]}
      onInvite={() => openInvite()}
    />
  );
}
```

## Props

| Prop          | Type           | Default         |                                                                    |
| ------------- | -------------- | --------------- | ------------------------------------------------------------------ |
| `team`        | `string`       | `"Design team"` | Team name                                                          |
| `members`     | `TeamMember[]` | five teammates  | `{ name, role, color?, awayFor? }`; leave `awayFor` out for online |
| `stack`       | `number`       | `3`             | Avatars in the collapsed stack                                     |
| `defaultOpen` | `boolean`      | `false`         | Start expanded                                                     |
| `onInvite`    | `() => void`   |                 | Shows an Invite button at the bottom of the card                   |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
