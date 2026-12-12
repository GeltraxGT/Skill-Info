# PillTabs (`pill-tabs`)

Tabs on a tinted track with a white pill that slides to the active tab. It moves like a rubber band: the leading edge darts ahead, the trailing edge holds back and then follows on a looser spring, so the pill stretches long and thins, then settles with just a hint of give. A horizontal motion blur, scaled by its speed, smears it mid-travel and clears at rest. The rounded ends never distort, because the pill is two caps and a flat middle that scales.

- **Category:** Navigation
- **Trigger:** press. It is an ARIA tab list: Arrow keys, Home and End move between tabs with roving focus. Reduced motion jumps the pill with no stretch or blur.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/pill-tabs
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `pill-tabs.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { useState } from "react";
import { PillTabs } from "@/components/pill-tabs";

export default function Page() {
  const [tab, setTab] = useState("all");
  return (
    <PillTabs
      value={tab}
      onValueChange={setTab}
      tabs={[
        { id: "all", label: "All" },
        { id: "unread", label: "Unread", badge: 12 },
        { id: "archived", label: "Archived" },
      ]}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `tabs` | `PillTab[]` | inbox, mentions, saved | `{ id, label, badge? }` left to right |
| `defaultValue` | `string` | first tab | Active tab when uncontrolled |
| `value` | `string` | | Active tab when controlled |
| `onValueChange` | `(id) => void` | | New tab picked |
| `stretch` | `number` | `0.45` | How rubbery the slide is, 0 (rigid) to 1 (very stretchy) |
| `blur` | `number` | `7.5` | Strongest horizontal blur mid-flight, px; `0` turns it off |
| `label` | `string` | `"Sections"` | Accessible name for the tab list |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
