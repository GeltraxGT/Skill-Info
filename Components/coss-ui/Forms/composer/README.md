# Composer (`composer`)

A composer for chat and AI assistant interfaces, with a growing input, persistent actions, and optional mentions or slash commands.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/composer.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`
- **Imports from this library:** `@coss/ui/components/scroll-area`, `@coss/ui/lib/composer-editor`, `@coss/ui/lib/utils`
- **Exports:** `ComposerProps`, `Composer`, `ComposerInput`, `ComposerToken`, `ComposerPopup`, `ComposerList`, `ComposerItem`, `ComposerStatus`, `ComposerActions`, `ComposerActionGroup`, `ComposerSubmit`, `ComposerChangeDetails`, `ComposerItemValue`, `ComposerPart`, `ComposerQuery`, `ComposerTokenPart`, `ComposerTrigger`, `ComposerValue`, `getComposerText`, `useComposerContext`, `useComposerFilter`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/composer
```

Or copy `composer.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-composer-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-composer-1.tsx)):

```tsx
"use client";

import {
  ArrowUpIcon,
  SparklesIcon,
  UserRoundIcon,
  UsersRoundIcon,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/registry/default/ui/button";
import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  type ComposerItemValue,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
  type ComposerTrigger,
  type ComposerValue,
  getComposerText,
} from "@/registry/default/ui/composer";

const people = [
  { id: "alex", label: "Alex Morgan", kind: "person" },
  { id: "sam", label: "Sam Rivera", kind: "person" },
];

const teams = [
  { id: "design", label: "Design team", kind: "team" },
  { id: "engineering", label: "Engineering team", kind: "team" },
];

const actions = [
  { id: "summarize", label: "Summarize", type: "action" as const },
  { id: "rewrite", label: "Rewrite", type: "action" as const },
];

const triggers: ComposerTrigger[] = [
  { character: "@", items: [...people, ...teams] },
  { character: "/", items: actions },
];

```

13 upstream examples are in `examples/`: `p-composer-1.tsx`, `p-composer-10.tsx`, `p-composer-11.tsx`, `p-composer-12.tsx`, `p-composer-13.tsx`, `p-composer-2.tsx`, `p-composer-3.tsx`, `p-composer-4.tsx`, `p-composer-5.tsx`, `p-composer-6.tsx`, `p-composer-7.tsx`, `p-composer-8.tsx`, `p-composer-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
