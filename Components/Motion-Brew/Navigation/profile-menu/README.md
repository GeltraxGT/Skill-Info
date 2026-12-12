# ProfileMenu (`profile-menu`)

A white profile menu card for a workspace app. When it scrolls into view the card rises in and its rows follow one after another. A soft gray pill glides between rows under the pointer, and every row's animated icon plays while its row is hovered: the house, the opening folder, the people, the envelope, the card and the pulse line each have their own move. Thin lines run edge to edge between the groups. In the Appearance switch a white pill slides to the choice while the sun's rays turn, the moon tips, or the screen lights up, and the card itself fades to dark for Dark or follows the device for System, live. Log out steps its arrow out through the door.

- **Category:** Navigation
- **Trigger:** hover and press (plus keys and in view). It is a real `role="menu"`: the arrow keys move through the rows, and the appearance switch is a radio group. Reduced motion keeps the states without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/profile-menu
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `profile-menu.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { ProfileMenu } from "@/components/profile-menu";

export default function Account() {
  return (
    <ProfileMenu
      name="Jordan Lee"
      email="jordan@lumen.app"
      avatar="/me.jpg"
      groups={[
        [
          { label: "Dashboard", icon: "home", onSelect: () => go("/") },
          { label: "Projects", icon: "folder", onSelect: () => go("/projects") },
        ],
        [{ label: "Inbox", icon: "mail", badge: 3, onSelect: () => go("/inbox") }],
      ]}
      onThemeChange={setTheme}
      onSignOut={signOut}
    />
  );
}
```

## Props

| Prop            | Type                                       | Default                |                                                        |
| --------------- | ------------------------------------------ | ---------------------- | ------------------------------------------------------ |
| `name`          | `string`                                   | `"Jordan Lee"`         | Shown in the header                                    |
| `email`         | `string`                                   | `"jordan@lumen.app"`   | Under the name                                         |
| `avatar`        | `string`                                   | a portrait             | Avatar image                                           |
| `groups`        | `{ label; icon; badge?; onSelect? }[][]`   | two groups of three    | Rows split by a thin line; icon is home, folder, users, mail, card, activity, palette, heart, pin, bell or clock |
| `theme`         | `"light" \| "dark" \| "system"`            |                        | Controlled theme; the card turns dark for Dark and follows the device for System (class based `dark:` styles) |
| `defaultTheme`  | same                                       | `"light"`              | Starting theme                                         |
| `onThemeChange` | `(theme) => void`                          |                        | Called when the theme changes                          |
| `onSignOut`     | `() => void`                               |                        | Called on Log out                                      |
| `className`     | `string`                                   |                        | Placement                                              |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
