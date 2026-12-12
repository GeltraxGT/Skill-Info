# TabBar (`tab-bar`)

A white, fully rounded mobile bottom navigation in three styles. **Pill:** the active tab grows into a soft gray capsule that shows its label and glides between tabs. **Labels:** icons over labels, the active one in ink on a soft disc with a small dot gliding beneath it. **Action:** four icon-only tabs around a raised ink button with a white plus in the middle that springs and turns its plus when pressed. Every tap bounces the tab's icon in with a little wiggle, plays its animation, dips the tab and sends a soft ripple out from under it, and badges pop in.

- **Category:** Navigation
- **Trigger:** press (plus keys and in view). It is a `nav` with `aria-current` on the active tab, and the left and right arrows move between tabs. Reduced motion keeps every state without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/tab-bar
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `tab-bar.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { TabBar } from "@/components/tab-bar";

export default function AppShell() {
  return (
    <TabBar
      variant="pill"
      tabs={[
        { id: "home", label: "Home", icon: "home" },
        { id: "search", label: "Search", icon: "search" },
        { id: "inbox", label: "Inbox", icon: "chat", badge: 2 },
        { id: "profile", label: "Profile", icon: "profile" },
      ]}
      onChange={(id) => router.push(`/${id}`)}
    />
  );
}
```

## Props

| Prop            | Type                                  | Default        |                                                    |
| --------------- | ------------------------------------- | -------------- | -------------------------------------------------- |
| `tabs`          | `TabItem[]`                           | five samples   | `id`, `label`, `icon`, `badge`; four for the action style |
| `variant`       | `"pill" \| "labels" \| "action"`      | `"pill"`       |                                                    |
| `value`         | `string`                              |                | The selected tab, when you control it             |
| `defaultValue`  | `string`                              | the first tab  |                                                    |
| `onChange`      | `(id) => void`                        |                |                                                    |
| `actionLabel`   | `string`                              | `"Create"`     | The middle button's name (action style)            |
| `onAction`      | `() => void`                          |                | The middle button                                  |
| `className`     | `string`                              |                |                                                    |

Icons: `home`, `search`, `analytics`, `history`, `profile`, `bell`, `chat`, `explore`, `settings`.

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
