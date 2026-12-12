# AccountMenu (`account-menu`)

A profile pill that morphs into a full account card. Press the pill (avatar with a status dot, name and a chevron) and its outline grows into the card while the avatar and name fly into the header. In the header band a status picker glides a white pill between Online, Focus, Away and Hidden, the avatar's dot changes colour with a pop and a ring pulses out of it, and the line under the name rolls to match. Quick tiles lift and play their icons, a workspace switcher flies its check to the chosen workspace, a storage meter fills with a spring, and Log out asks twice with a red wash that counts down. Escape or the chevron folds it back into the pill.

- **Category:** Navigation
- **Trigger:** press (plus hover and keys). Arrow keys move through the rows, Escape folds the card and focus returns to the pill. Reduced motion keeps every state without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/account-menu
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `account-menu.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { AccountMenu } from "@/components/account-menu";

export default function TopBar() {
  return (
    <AccountMenu
      name={user.name}
      handle={user.handle}
      avatar={user.avatar}
      workspaces={workspaces}
      onWorkspaceChange={(id) => switchWorkspace(id)}
      onSignOut={signOut}
    />
  );
}
```

## Props

| Prop                | Type                                         | Default             |                                         |
| ------------------- | -------------------------------------------- | ------------------- | --------------------------------------- |
| `name`              | `string`                                     | `"Jordan Lee"`      |                                         |
| `handle`            | `string`                                     | `"@jordan"`         | Under the name                          |
| `avatar`            | `string`                                     | a sample photo      |                                         |
| `defaultOpen`       | `boolean`                                    | `false`             | Start as the card                       |
| `defaultStatus`     | `"online" \| "focus" \| "away" \| "hidden"` | `"online"`          |                                         |
| `onStatusChange`    | `(status) => void`                           |                     |                                         |
| `workspaces`        | `AccountWorkspace[]`                         | two samples         | `id`, `name`, `plan`, `color`           |
| `defaultWorkspace`  | `string`                                     | the first           |                                         |
| `onWorkspaceChange` | `(id) => void`                               |                     |                                         |
| `storage`           | `[used, total] \| null`                      | `[6.4, 10]`         | GB; `null` hides the meter              |
| `onUpgrade`         | `() => void`                                 |                     |                                         |
| `onProfile`, `onSettings`, `onShortcuts`, `onNewWorkspace` | `() => void` |              | The tiles and the new workspace row     |
| `onSignOut`         | `() => void`                                 |                     | Called on the second press              |
| `className`         | `string`                                     |                     |                                         |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
