# Segmented Control (`segmented-control`)

A visual pattern for presenting related choices, navigation destinations, filters, or content views.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/segmented-control.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`
- **Imports from this library:** `@coss/ui/lib/utils`
- **Exports:** `SegmentedControlSize`, `segmentedControlItemSizeClassNames`, `segmentedControlItemLayoutClassName`, `segmentedControlIndicatorSurfaceClassName`, `SegmentedControl`, `SegmentedControlItem`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/segmented-control
```

Or copy `segmented-control.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-navigation-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-navigation-1.tsx)):

```tsx
"use client";

import { useState } from "react";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/default/ui/segmented-control";

const links = [
  { href: "#overview", label: "Overview" },
  { href: "#activity", label: "Activity" },
  { href: "#settings", label: "Settings" },
];

export default function Particle() {
  const [current, setCurrent] = useState("#overview");

  return (
    <SegmentedControl aria-label="Project sections" render={<nav />}>
      {links.map((link) => (
        <SegmentedControlItem
          key={link.href}
          render={
            // biome-ignore lint/a11y/useAnchorContent: SegmentedControlItem supplies the link content through the render prop.
            <a
              aria-current={link.href === current ? "page" : undefined}
              href={link.href}
              onClick={() => setCurrent(link.href)}
            />
          }
        >
          {link.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}
```

3 upstream examples are in `examples/`: `p-navigation-1.tsx`, `p-navigation-2.tsx`, `p-navigation-3.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
