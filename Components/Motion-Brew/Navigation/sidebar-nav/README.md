# SidebarNav (`sidebar-nav`)

A white app sidebar that folds between a full rail of icons and labels and a slim rail of icons only. The card glides to its new width while the icons hold still on their own line: labels blur out on the way in and come back one after another on the way out, section titles shrink to short hairlines, and count badges become dots on their icons. On the slim rail one dark tooltip slides from row to row under the pointer. The fold button glides from the end of the brand row to just under the logo, so it stays in reach on the slim rail, and the logo's pinwheel turns a quarter when you point at it. A soft gray pill glides to the chosen page while a lighter one follows the pointer, and every icon plays its own animation as its row is hovered. Groups open into a threaded list where a short ink tick slides to the chosen child.

- **Category:** Navigation
- **Trigger:** press and hover (plus keys and in view). Rows are buttons with `aria-current="page"`, groups use `aria-expanded`, the fold button reports its state, and the arrow keys move through the rows. Reduced motion keeps every state without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/sidebar-nav
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `sidebar-nav.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { SidebarNav } from "@/components/sidebar-nav";

export default function Shell({ children }: { children: React.ReactNode }) {
  const [page, setPage] = React.useState("home");
  return (
    <div className="flex h-dvh gap-4 bg-zinc-50 p-4">
      <SidebarNav
        value={page}
        onNavigate={setPage}
        sections={[
          {
            label: "Workspace",
            items: [
              { id: "home", label: "Home", icon: "home" },
              { id: "messages", label: "Messages", icon: "messages", badge: 4 },
              {
                id: "projects",
                label: "Projects",
                icon: "projects",
                children: [
                  { id: "website", label: "Website refresh" },
                  { id: "mobile", label: "Mobile app" },
                ],
              },
            ],
          },
        ]}
      />
      <main className="flex-1">{children}</main>
    </div>
  );
}
```

**On phones.** SidebarNav is made for web and SaaS apps. On a phone width screen (under 640px) it turns into a bottom bar: the same pages, each an icon over a label, in a row that swipes sideways, with the chosen page in a soft gray pill. Set `mobile="sidebar"` to keep the sidebar, or `mobile="bar"` to always show the bar. Want a different phone layout? Ask your AI agent to change it through the MCP.

## Props

| Prop                | Type                                         | Default                 |                                                                     |
| ------------------- | -------------------------------------------- | ----------------------- | ------------------------------------------------------------------- |
| `brand`             | `string`                                     | `"Lumen"`               | Wordmark beside the logo                                            |
| `logo`              | `ReactNode`                                  | a pinwheel mark         | Logo mark, about 28px; it stays on the slim rail                    |
| `sections`          | `{ label?; items }[]`                        | Workspace, Automation   | Each item is `{ id; label; icon; badge?; tag?; children? }`; icon is home, search, messages, projects, analytics, calendar, agents, workflows, integrations, apps, explore, team or bell |
| `value`             | `string`                                     |                         | Controlled page id                                                  |
| `defaultValue`      | `string`                                     | `"home"`                | Starting page id                                                    |
| `onNavigate`        | `(id) => void`                               |                         | Called with the page or child id                                    |
| `defaultOpen`       | `string[]`                                   | `["projects"]`          | Groups open at the start                                            |
| `collapsed`         | `boolean`                                    |                         | Controlled slim rail                                                |
| `defaultCollapsed`  | `boolean`                                    | `false`                 | Start on the slim rail                                              |
| `onCollapsedChange` | `(collapsed) => void`                        |                         | Called when the rail folds or opens                                 |
| `user`              | `{ name; email?; avatar? }`                  | Jordan Lee              | The account row at the bottom                                       |
| `onSettings`        | `() => void`                                 |                         | Called by the settings button                                       |
| `mobile`            | `"auto" \| "bar" \| "sidebar"`             | `"auto"`                | On a phone width screen, a bottom bar that swipes; `"bar"` or `"sidebar"` to force one |
| `className`         | `string`                                     |                         | Placement and height; it fills its parent's height by default       |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
