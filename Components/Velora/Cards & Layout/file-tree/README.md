# File Tree

Collapsible tree for documenting project structure.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.1 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/file-tree
- **Registry:** https://velora.colorlib.com/r/file-tree.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/file-tree.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/file-tree
```

## Files

- `file-tree.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### FileTree
- `tree: FileNode[]`
- `className?: string`

## Accessibility

- Reduced motion: The chevron snaps between closed and open instead of rotating. Child lists appear and disappear instantly for everyone.
- Keyboard: Each folder is a native button: Tab reaches it and Enter or Space toggles it. Files are plain text and not focusable, and there is no arrow-key tree navigation.
- Screen readers: Nested lists where folder buttons report aria-expanded (a disclosure pattern, not role=tree).

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { FileTree } from "@/components/velora/file-tree";

export default function FileTreeDemo() {
  return (
    <FileTree
      className="max-w-xs text-xs"
      tree={[
        {
          name: "components",
          children: [
            {
              name: "velora",
              children: [{ name: "marquee.tsx" }, { name: "dock.tsx" }],
            },
            { name: "ui", children: [{ name: "button.tsx" }] },
          ],
        },
      ]}
    />
  );
}
```
