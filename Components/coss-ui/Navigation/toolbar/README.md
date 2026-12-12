# Toolbar (`toolbar`)

A container for grouping a set of buttons and controls.

- **Category:** Navigation
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/toolbar.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`
- **Imports from this library:** `@coss/ui/lib/utils`
- **Exports:** `Toolbar`, `ToolbarButton`, `ToolbarLink`, `ToolbarInput`, `ToolbarGroup`, `ToolbarSeparator`, `ToolbarPrimitive`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/toolbar
```

Or copy `toolbar.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-toolbar-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-toolbar-1.tsx)):

```tsx
"use client";

import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  DollarSignIcon,
  PercentIcon,
} from "lucide-react";
import { Button } from "@/registry/default/ui/button";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from "@/registry/default/ui/toolbar";
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip";

const items = [
  { label: "Helvetica", value: "helvetica" },
  { label: "Arial", value: "arial" },
  { label: "Times New Roman", value: "times-new-roman" },
];

export default function Particle() {
  return (
    <TooltipProvider>
      <Toolbar>
        <ToggleGroup className="border-none p-0" defaultValue={["left"]}>
```

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
