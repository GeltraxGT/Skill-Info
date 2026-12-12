# LiquidTabs (`liquid-tabs`)

Icon tabs over a white panel, where the chosen tab is a white bump that grows out of the panel's top edge, joined to it by soft inward curves so the tab and the panel read as one piece. Choose another tab and the bump flows there like liquid: its leading edge shoots ahead on a quick spring while the trailing edge follows on a slower one, so the shape stretches into a long blob, its top sags and its curves widen, then it snaps back into a round tab under the new icon, whose animated icon plays. The content slides in from the side you moved toward through a blur while the panel eases to the new height. The demo is a profile settings screen: a profile with an avatar and a status picker, notification switches, security with your signed in devices that you can sign out, and usage with a rolling number and growing bars.

- **Category:** Navigation
- **Trigger:** press (plus hover, keys and in view). A real `role="tablist"` with roving focus: the arrow keys, Home and End move between tabs, and the panel is labelled by its tab. Reduced motion jumps the bump and swaps content without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/liquid-tabs
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `liquid-tabs.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { LiquidTabs } from "@/components/liquid-tabs";
import { Bell, Shield, User } from "lucide-react";

export default function AccountSettings() {
  return (
    <LiquidTabs
      stretch={0.6}
      tabs={[
        { id: "profile", label: "Profile", icon: User, content: <Profile /> },
        { id: "notifications", label: "Notifications", icon: Bell, content: <Notifications /> },
        { id: "security", label: "Security", icon: Shield, content: <Security /> },
      ]}
    />
  );
}
```

## Props

| Prop            | Type                                    | Default         |                                                    |
| --------------- | --------------------------------------- | --------------- | -------------------------------------------------- |
| `tabs`          | `{ id; label; icon; content }[]`        | four demo tabs  | Icon is any component taking `className` (animated icons also take `active`) |
| `defaultValue`  | `string`                                | the first tab   | Tab chosen first                                   |
| `value`         | `string`                                |                 | Controlled tab id                                  |
| `onValueChange` | `(id) => void`                          |                 | Called when the tab changes                        |
| `stretch`       | `number`                                | `0.6`           | 0 is firm, 1 is very stretchy                      |
| `className`     | `string`                                |                 | Placement and width                                |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
