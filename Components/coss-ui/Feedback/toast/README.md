# Toast (`toast`)

A temporary notification that appears on screen to inform users.

- **Category:** Feedback
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/toast.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`, `lucide-react`
- **Imports from this library:** `@coss/ui/components/button`, `@coss/ui/lib/utils`
- **Exports:** `toastManager`, `anchoredToastManager`, `ToastPosition`, `ToastProviderProps`, `ToastProvider`, `AnchoredToastProviderProps`, `AnchoredToastProvider`, `ToastPrimitive`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/toast
```

Or copy `toast.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-toast-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-toast-1.tsx)):

```tsx
"use client";

import { Button } from "@/registry/default/ui/button";
import { toastManager } from "@/registry/default/ui/toast";

export default function Particle() {
  return (
    <Button
      onClick={() => {
        toastManager.add({
          description: "Monday, January 3rd at 6:00pm",
          title: "Event has been created",
        });
      }}
      variant="outline"
    >
      Default Toast
    </Button>
  );
}
```

13 upstream examples are in `examples/`: `p-toast-1.tsx`, `p-toast-10.tsx`, `p-toast-11.tsx`, `p-toast-12.tsx`, `p-toast-13.tsx`, `p-toast-2.tsx`, `p-toast-3.tsx`, `p-toast-4.tsx`, `p-toast-5.tsx`, `p-toast-6.tsx`, `p-toast-7.tsx`, `p-toast-8.tsx`, `p-toast-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
