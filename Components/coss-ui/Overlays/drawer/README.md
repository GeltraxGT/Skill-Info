# Drawer (`drawer`)

A panel that slides in from the edge of the screen with swipe gestures, snap points, and nested drawer support.

- **Category:** Overlays
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/drawer.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`, `lucide-react`
- **Imports from this library:** `@coss/ui/components/button`, `@coss/ui/components/scroll-area`, `@coss/ui/lib/utils`
- **Exports:** `DrawerCreateHandle`, `Drawer`, `DrawerPortal`, `DrawerTrigger`, `DrawerClose`, `DrawerSwipeArea`, `DrawerBackdrop`, `DrawerViewport`, `DrawerPopup`, `DrawerHeader`, `DrawerFooter`, `DrawerTitle`, `DrawerDescription`, `DrawerPanel`, `DrawerBar`, `DrawerContent`, `DrawerMenu`, `DrawerMenuItem`, `DrawerMenuSeparator`, `DrawerMenuGroup`, `DrawerMenuGroupLabel`, `DrawerMenuTrigger`, `DrawerMenuCheckboxItem`, `DrawerMenuRadioGroup`, `DrawerMenuRadioItem`, `DrawerPrimitive`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/drawer
```

Or copy `drawer.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-drawer-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-drawer-1.tsx)):

```tsx
import { Button } from "@/registry/default/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/default/ui/drawer";

export default function Particle() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open drawer
      </DrawerTrigger>
      <DrawerPopup showBar>
        <DrawerHeader className="text-center">
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>
            This is the description of the drawer.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter
          className="justify-center sm:justify-center"
          variant="bare"
        >
          <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}
```

15 upstream examples are in `examples/`: `p-drawer-1.tsx`, `p-drawer-10.tsx`, `p-drawer-11.tsx`, `p-drawer-12.tsx`, `p-drawer-13.tsx`, `p-drawer-14.tsx`, `p-drawer-15.tsx`, `p-drawer-2.tsx`, `p-drawer-3.tsx`, `p-drawer-4.tsx`, `p-drawer-5.tsx`, `p-drawer-6.tsx`, `p-drawer-7.tsx`, `p-drawer-8.tsx`, `p-drawer-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
