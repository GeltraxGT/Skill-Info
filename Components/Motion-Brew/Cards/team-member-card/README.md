# TeamMemberCard (`team-member-card`)

A white card for a person on the team. When it scrolls into view the card rises in, the photo sharpens out of a soft blur and settles from a slight zoom, and the name and role follow. White dithered pixels burn up from the bottom of the photo like fire, rising in flickering tongues that thin into finer specks as they climb, the same look as PixelBlast, and die down to a softer glow while the card is hovered so the face shows more clearly. At rest it shows the photo, name, role and Connect; hover the card (or move keyboard focus into it, or tap it on touch) and the details slide out from under the header on a soft spring, the location with live local time, the bio and the social links rising in one after another out of a blur, then fold away again on leave. Over the photo it tilts toward the pointer with a soft shine and a little zoom. Connect rolls to Connected as its icon swaps. The social links at the bottom are round buttons whose animated icons play on hover while a small ink label pops above them.

- **Category:** Cards
- **Trigger:** hover and press (plus in view). The social links are real links with labels, Connect is a toggle button, and reduced motion keeps the states without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/team-member-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `team-member-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { TeamMemberCard } from "@/components/team-member-card";

export default function Team() {
  return (
    <TeamMemberCard
      name="Maya Lindqvist"
      role="Head of Design"
      photo="/team/maya.jpg"
      location="Stockholm"
      timeZone="Europe/Stockholm"
      socials={[
        { kind: "linkedin", href: "https://linkedin.com/in/maya" },
        { kind: "email", href: "mailto:maya@example.com" },
      ]}
    />
  );
}
```

## Props

| Prop               | Type                                | Default                              |                                                       |
| ------------------ | ----------------------------------- | ------------------------------------ | ----------------------------------------------------- |
| `name`             | `string`                            | `"Maya Lindqvist"`                   | Name                                                  |
| `role`             | `string`                            | `"Head of Design"`                   | Title                                                 |
| `photo`            | `string`                            | a portrait                           | Photo URL                                             |
| `location`         | `string`                            | `"Stockholm"`                        | City shown with the local time                        |
| `timeZone`         | `string`                            | `"Europe/Stockholm"`                 | IANA time zone for the live local time                |
| `bio`              | `string`                            | a short line                         | One or two lines about them                           |
| `socials`          | `{ kind; href; label? }[]`          | X, LinkedIn, GitHub, Dribbble, email | Links; kind is x, linkedin, github, dribbble or email |
| `pixels`           | `boolean`                           | `true`                               | Pixels burning up the photo, dying down on hover      |
| `pixelColor`       | `string`                            | `"#ffffff"`                          | Colour of the pixels                                  |
| `pixelSize`        | `number`                            | `6`                                  | Pixel grid cell in px                                 |
| `pixelShape`       | `"square" \| "circle" \| "diamond"` | `"square"`                           | Pixel shape                                           |
| `pixelSpeed`       | `number`                            | `1`                                  | Drift and shimmer speed                               |
| `pixelArea`        | `number`                            | `1`                                  | How high the flames reach                             |
| `pixelDensity`     | `number`                            | `0.85`                               | How heavy the flames are                              |
| `pixelOpacity`     | `number`                            | `1`                                  | Overall strength of the pixels                        |
| `pixelHover`       | `number`                            | `0.6`                                | How much of the field stays while hovered             |
| `defaultConnected` | `boolean`                           | `false`                              | Start as connected                                    |
| `onConnect`        | `(connected) => void`               |                                      | Called when Connect is toggled                        |
| `className`        | `string`                            |                                      | Placement                                             |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
