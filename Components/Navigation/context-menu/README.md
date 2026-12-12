# ContextMenu (`context-menu`)

Wraps any content and opens a white menu at the pointer when it is right clicked, springing out of that corner while its rows rise in. A soft gray pill glides between rows and each row's animated icon plays while it is hovered. Rows can show a shortcut, open a submenu that slides out beside them, roll to a done state in place (Copy link becomes Link copied with a check), or ask twice before a destructive action (Delete rolls to Click again to delete on a red wash). After a choice a small ink pill confirms what happened.

- **Category:** Navigation
- **Trigger:** right click (plus long press and keys). Touch opens it on a long press and the keyboard on Shift F10 or the Menu key. It is a real `role="menu"`: the arrow keys move through rows, Right and Left open and close the submenu, Enter picks, and Escape or a click outside closes it and returns focus. Reduced motion keeps the states without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/context-menu
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `context-menu.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { ContextMenu } from "@/components/context-menu";
import { CopyIcon } from "@/icons/copy";
import { DeleteIcon } from "@/icons/delete";

export default function FileRow({ file }) {
  return (
    <ContextMenu
      label={`${file.name}, right click for actions`}
      items={[
        { id: "copy", label: "Duplicate", icon: CopyIcon, shortcut: "⌘D", onSelect: () => duplicate(file) },
        { separator: true },
        {
          id: "delete",
          label: "Delete",
          icon: DeleteIcon,
          danger: true,
          confirm: "Click again to delete",
          feedback: "Moved to trash",
          onSelect: () => remove(file),
        },
      ]}
    >
      <FileCard file={file} />
    </ContextMenu>
  );
}
```

## Props

| Prop        | Type                 | Default             |                                                                                 |
| ----------- | -------------------- | ------------------- | ------------------------------------------------------------------------------- |
| `items`     | `ContextMenuItem[]`  | file actions        | Rows: `{ id, label, icon?, shortcut?, items?, danger?, confirm?, done?, feedback?, onSelect? }` or `{ separator: true }` |
| `children`  | `ReactNode`          | a file card         | The area that opens the menu                                                    |
| `label`     | `string`             | `"File, right click for actions"` | Accessible name for the area                                      |
| `className` | `string`             |                     | Placement                                                                       |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
