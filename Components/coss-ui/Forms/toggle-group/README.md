# Toggle Group (`toggle-group`)

Provides a shared state to a series of toggle buttons.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/toggle-group.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`, `class-variance-authority`
- **Imports from this library:** `@coss/ui/components/separator`, `@coss/ui/components/toggle`, `@coss/ui/lib/utils`
- **Exports:** `ToggleGroupContext`, `ToggleGroup`, `ToggleGroupItem`, `ToggleGroupSeparator`, `ToggleGroupPrimitive`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/toggle-group
```

Or copy `toggle-group.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-toggle-group-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-toggle-group-1.tsx)):

```tsx
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group";

export default function Particle() {
  return (
    <ToggleGroup defaultValue={["bold"]}>
      <ToggleGroupItem aria-label="Toggle bold" value="bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Toggle italic" value="italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Toggle underline" value="underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
```

9 upstream examples are in `examples/`: `p-toggle-group-1.tsx`, `p-toggle-group-2.tsx`, `p-toggle-group-3.tsx`, `p-toggle-group-4.tsx`, `p-toggle-group-5.tsx`, `p-toggle-group-6.tsx`, `p-toggle-group-7.tsx`, `p-toggle-group-8.tsx`, `p-toggle-group-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
