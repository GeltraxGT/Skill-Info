# Tabs (`tabs`)

A component for toggling between related panels on the same page.

- **Category:** Navigation
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/tabs.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`
- **Imports from this library:** `@coss/ui/components/segmented-control`, `@coss/ui/lib/utils`
- **Exports:** `Tabs`, `TabsList`, `TabsTab`, `TabsPanel`, `TabsPrimitive`, `TabsTrigger`, `TabsContent`, `TabsSize`, `TabsVariant`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/tabs
```

Or copy `tabs.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-tabs-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-tabs-1.tsx)):

```tsx
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/registry/default/ui/tabs";

export default function Particle() {
  return (
    <Tabs defaultValue="tab-1">
      <TabsList>
        <TabsTab value="tab-1">Tab 1</TabsTab>
        <TabsTab value="tab-2">Tab 2</TabsTab>
        <TabsTab value="tab-3">Tab 3</TabsTab>
      </TabsList>
      <TabsPanel value="tab-1">
        <p className="p-4 text-center text-muted-foreground text-xs">
          Tab 1 content
        </p>
      </TabsPanel>
      <TabsPanel value="tab-2">
        <p className="p-4 text-center text-muted-foreground text-xs">
          Tab 2 content
        </p>
      </TabsPanel>
      <TabsPanel value="tab-3">
        <p className="p-4 text-center text-muted-foreground text-xs">
          Tab 3 content
        </p>
      </TabsPanel>
    </Tabs>
  );
}
```

15 upstream examples are in `examples/`: `p-tabs-1.tsx`, `p-tabs-10.tsx`, `p-tabs-11.tsx`, `p-tabs-12.tsx`, `p-tabs-13.tsx`, `p-tabs-14.tsx`, `p-tabs-15.tsx`, `p-tabs-2.tsx`, `p-tabs-3.tsx`, `p-tabs-4.tsx`, `p-tabs-5.tsx`, `p-tabs-6.tsx`, `p-tabs-7.tsx`, `p-tabs-8.tsx`, `p-tabs-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
