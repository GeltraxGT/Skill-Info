# SearchModal (`search-modal`)

A search field with a card that drops down once it is used. The empty field rolls through example searches, and Tab takes the one showing. A segmented scope control slides a white pill between All and your groups, with live counts while you type. With nothing typed the card offers Jump back in, a grid of soft tinted cards, and Shortcuts as small pills. As you type, the best match rises in as a featured Top result card and the rest follow as a quiet list tagged with their groups, matches highlighted. The active entry shows an Open hint, Enter opens it, and the card's height glides to fit. Set `modal` to open it over the page with Cmd or Ctrl K.

- **Category:** Forms
- **Trigger:** type and press (plus keys and in view). Arrow keys move, Enter opens, Alt with the side arrows changes scope, ⌘ plus a shortcut's letter runs it, and Escape clears, then folds the card (or closes the modal). It uses the combobox pattern. Reduced motion keeps every state without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/search-modal
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `search-modal.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { SearchModal } from "@/components/search-modal";

export default function Header() {
  return (
    <SearchModal
      modal
      items={items}
      groups={["Products", "Shops", "Keywords"]}
      defaultScope="All"
      onSelect={(item) => router.push(`/go/${item.id}`)}
    />
  );
}
```

## Props

| Prop            | Type                              | Default                 |                                                   |
| --------------- | --------------------------------- | ----------------------- | ------------------------------------------------- |
| `items`         | `SearchModalItem[]`                    | sample shop data        | `id`, `title`, `group`, `meta`, `tint`            |
| `groups`        | `string[]`                        | four groups             | The scopes, after All                             |
| `defaultScope`  | `string`                          | `"All"`                 | The scope at first                                |
| `recent`        | `string[]`                        | four ids                | Jump back in cards before typing, up to four      |
| `actions`       | `SearchModalAction[]`             | four shortcuts          | `id`, `label`, `icon`, `key` (for ⌘ plus key)     |
| `placeholder`   | `string`                          | a short hint            | Shown when there are no `examples`                |
| `examples`      | `string[]`                        | five sample searches    | Rolled through as Search for "kettle"; Tab fills it |
| `modal`         | `boolean`                         | `false`                 | Open over the page with Cmd or Ctrl K             |
| `defaultOpen`   | `boolean`                         | `false`                 | With `modal`                                      |
| `onSelect`      | `(item) => void`                  |                         | An item or an action was opened                   |
| `className`     | `string`                          |                         |                                                   |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
