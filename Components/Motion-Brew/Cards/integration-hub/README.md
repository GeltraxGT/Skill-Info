# IntegrationHub (`integration-hub`)

A ring of app tiles wired into one hub in the middle. When it scrolls into view the hub pops in, the curved wires grow out from it one by one, clockwise, and each tile springs in from the hub's side just as its wire reaches it. Then small dots (or packets with a fading trail) flow along every wire into the hub, which gives off a soft pulse as they land. Hover a tile or its wire (or focus a tile) and it lifts, its wire turns solid ink, its packets speed up and grow, the other wires dim, and the app's name shows in a pill under the hub.

- **Category:** Cards
- **Trigger:** hover (plus in view). Tiles are buttons with their app names, so Tab moves around the ring like a hover. The loop pauses when the card is off screen, and reduced motion skips the entrance and keeps the packets still.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/integration-hub
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `integration-hub.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { IntegrationHub } from "@/components/integration-hub";
import { Calendar, Mail, MessageSquare } from "lucide-react";

const apps = [
  { label: "Mail", icon: Mail },
  { label: "Calendar", icon: Calendar },
  { label: "Chat", icon: MessageSquare },
  { label: "Billing", icon: <img src="/logos/billing.svg" alt="" className="size-6" /> },
];

export default function Page() {
  return <IntegrationHub apps={apps} label="Acme workspace" />;
}
```

## Props

| Prop        | Type                                   | Default            |                                                        |
| ----------- | -------------------------------------- | ------------------ | ------------------------------------------------------ |
| `apps`      | `{ label; icon: LucideIcon \| ReactNode }[]` | fourteen apps | Tiles around the ring, clockwise from the top          |
| `hub`       | `ReactNode`                            | an orbit mark      | What sits in the hub, like your logo                   |
| `label`     | `string`                               | `"Your workspace"` | Name of the hub for screen readers                     |
| `speed`     | `number`                               | `1`                | Packet speed                                           |
| `trail`     | `number`                               | `1`                | Dots in each packet, head included                     |
| `className` | `string`                               |                    | Placement                                              |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
