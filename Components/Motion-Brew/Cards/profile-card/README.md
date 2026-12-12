# ProfileCard (`profile-card`)

A white profile card for a creator. Its cover is a soft aurora of pastel colour that drifts on its own and, on hover, flows toward the pointer like liquid. When the card scrolls into view it rises in, the avatar pops over the cover with a breathing online dot, the name with its verified badge (a blue scalloped seal whose check draws in), the role, the bio and the skill chips follow one after another, and the stats count up. Press "+3" and more skills spring open. Follow morphs into Following with a check and the follower count ticks up; the round buttons play their icons on hover and the bookmark fills with a pop when saved.

- **Category:** Cards
- **Trigger:** in view, then hover, press and keys. Every control is a button with its state announced (Follow and Save are toggles, the skills chip is expandable), and reduced motion keeps everything still and shows every state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/profile-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `profile-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { ProfileCard } from "@/components/profile-card";

export default function Page() {
  return (
    <ProfileCard
      name="Lena Hartmann"
      role="Brand and motion designer"
      location="Lisbon"
      avatar="/people/lena.jpg"
      skills={["Motion", "Branding", "3D", "Prototyping"]}
      stats={[
        { label: "Followers", value: 12480 },
        { label: "Projects", value: 86 },
        { label: "Rating", value: 4.9, decimals: 1 },
      ]}
      onFollowChange={(on) => setFollowing(on)}
    />
  );
}
```

## Props

| Prop               | Type                                      | Default                     |                                                         |
| ------------------ | ----------------------------------------- | --------------------------- | ------------------------------------------------------- |
| `name`             | `string`                                  | `"Lena Hartmann"`           | Name, with an optional verified badge                   |
| `role`             | `string`                                  | `"Brand and motion designer"` | Role under the name                                   |
| `location`         | `string \| null`                          | `"Lisbon"`                  | Place with a pin; `null` hides it                       |
| `bio`              | `string`                                  | a short bio                 | One or two lines about them                             |
| `avatar`           | `string`                                  | a sample portrait           | Portrait URL                                            |
| `verified`         | `boolean`                                 | `true`                      | Shows the verified badge                                |
| `status`           | `string \| null`                          | `"Available"`               | Pill on the cover; `null` hides it                      |
| `skills`           | `string[]`                                | six skills                  | First three show; the rest open from a "+n" chip        |
| `stats`            | `{ label; value; decimals?; compact? }[]` | followers, projects, rating | Three numbers; the first ticks up on Follow             |
| `cover`            | `[string, string, string]`                | peach, lilac, sky           | Pastel colours for the cover's aurora                   |
| `defaultFollowing` | `boolean`                                 | `false`                     | Following at first                                      |
| `onFollowChange`   | `(following) => void`                     |                             | Called when Follow is pressed                           |
| `onMessage`        | `() => void`                              |                             | Called when Message is pressed                          |
| `onSaveChange`     | `(saved) => void`                         |                             | Called when the bookmark is pressed                     |
| `className`        | `string`                                  |                             | Placement                                               |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
