# Group (`group`)

A component for visually grouping a series of controls.

- **Category:** Data Display
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/group.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`, `class-variance-authority`
- **Imports from this library:** `@coss/ui/components/separator`, `@coss/ui/lib/utils`
- **Exports:** `groupVariants`, `Group`, `GroupText`, `GroupSeparator`, `ButtonGroup`, `ButtonGroupText`, `ButtonGroupSeparator`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/group
```

Or copy `group.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-group-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-group-1.tsx)):

```tsx
import {
  ArchiveIcon,
  EditIcon,
  EllipsisIcon,
  FilesIcon,
  FilmIcon,
  ShareIcon,
  TrashIcon,
} from "lucide-react";
import { Button } from "@/registry/default/ui/button";
import { Group, GroupSeparator } from "@/registry/default/ui/group";
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuTrigger,
} from "@/registry/default/ui/menu";

export default function Particle() {
  return (
    <Group aria-label="File actions">
      <Button variant="outline">
        <FilesIcon aria-hidden="true" />
        Files
      </Button>
      <GroupSeparator />
      <Button variant="outline">
        <FilmIcon aria-hidden="true" />
        Media
      </Button>
      <GroupSeparator />
      <Menu>
        <MenuTrigger
          render={<Button aria-label="Menu" size="icon" variant="outline" />}
        >
          <EllipsisIcon className="size-4" />
        </MenuTrigger>
        <MenuPopup align="end">
          <MenuItem>
            <EditIcon aria-hidden="true" />
            Edit
          </MenuItem>
          <MenuItem>
            <ArchiveIcon aria-hidden="true" />
            Archive
```

22 upstream examples are in `examples/`: `p-group-1.tsx`, `p-group-10.tsx`, `p-group-11.tsx`, `p-group-12.tsx`, `p-group-13.tsx`, `p-group-14.tsx`, `p-group-15.tsx`, `p-group-16.tsx`, `p-group-17.tsx`, `p-group-18.tsx`, `p-group-19.tsx`, `p-group-2.tsx`, `p-group-20.tsx`, `p-group-22.tsx`, `p-group-23.tsx`, `p-group-3.tsx`, `p-group-4.tsx`, `p-group-5.tsx`, `p-group-6.tsx`, `p-group-7.tsx`, `p-group-8.tsx`, `p-group-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
