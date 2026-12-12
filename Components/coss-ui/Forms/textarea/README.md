# Textarea (`textarea`)

A native textarea element.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/textarea.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`
- **Imports from this library:** `@coss/ui/lib/utils`
- **Exports:** `TextareaProps`, `Textarea`, `FieldPrimitive`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/textarea
```

Or copy `textarea.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-textarea-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-textarea-1.tsx)):

```tsx
import { Textarea } from "@/registry/default/ui/textarea";

export default function Particle() {
  return <Textarea placeholder="Type your message here" />;
}
```

15 upstream examples are in `examples/`: `p-textarea-1.tsx`, `p-textarea-10.tsx`, `p-textarea-11.tsx`, `p-textarea-12.tsx`, `p-textarea-13.tsx`, `p-textarea-14.tsx`, `p-textarea-15.tsx`, `p-textarea-2.tsx`, `p-textarea-3.tsx`, `p-textarea-4.tsx`, `p-textarea-5.tsx`, `p-textarea-6.tsx`, `p-textarea-7.tsx`, `p-textarea-8.tsx`, `p-textarea-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
