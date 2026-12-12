# Input Group (`input-group`)

A flexible component for grouping inputs with addons, buttons, and other elements.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/input-group.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `class-variance-authority`
- **Imports from this library:** `@coss/ui/components/input`, `@coss/ui/components/textarea`, `@coss/ui/lib/utils`
- **Exports:** `InputGroup`, `InputGroupAddon`, `InputGroupText`, `InputGroupInput`, `InputGroupTextarea`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/input-group
```

Or copy `input-group.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-input-group-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-input-group-1.tsx)):

```tsx
import { SearchIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/default/ui/input-group";

export default function Particle() {
  return (
    <InputGroup>
      <InputGroupInput aria-label="Search" placeholder="Search" type="search" />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
    </InputGroup>
  );
}
```

28 upstream examples are in `examples/`: `p-input-group-1.tsx`, `p-input-group-10.tsx`, `p-input-group-11.tsx`, `p-input-group-12.tsx`, `p-input-group-13.tsx`, `p-input-group-14.tsx`, `p-input-group-15.tsx`, `p-input-group-16.tsx`, `p-input-group-17.tsx`, `p-input-group-18.tsx`, `p-input-group-19.tsx`, `p-input-group-2.tsx`, `p-input-group-20.tsx`, `p-input-group-21.tsx`, `p-input-group-22.tsx`, `p-input-group-23.tsx`, `p-input-group-24.tsx`, `p-input-group-26.tsx`, `p-input-group-27.tsx`, `p-input-group-28.tsx`, `p-input-group-29.tsx`, `p-input-group-3.tsx`, `p-input-group-4.tsx`, `p-input-group-5.tsx`, `p-input-group-6.tsx`, `p-input-group-7.tsx`, `p-input-group-8.tsx`, `p-input-group-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
