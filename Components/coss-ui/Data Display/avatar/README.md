# Avatar (`avatar`)

An image element with a fallback for representing the user.

- **Category:** Data Display
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/avatar.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`
- **Imports from this library:** `@coss/ui/lib/utils`
- **Exports:** `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroupProps`, `AvatarGroup`, `AvatarGroupCount`, `AvatarPrimitive`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/avatar
```

Or copy `avatar.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-avatar-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-avatar-1.tsx)):

```tsx
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar";

export default function Particle() {
  return (
    <Avatar>
      <AvatarImage
        alt="Luke Tracy"
        src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
      />
      <AvatarFallback>LT</AvatarFallback>
    </Avatar>
  );
}
```

21 upstream examples are in `examples/`: `p-avatar-1.tsx`, `p-avatar-10.tsx`, `p-avatar-11.tsx`, `p-avatar-12.tsx`, `p-avatar-13.tsx`, `p-avatar-14.tsx`, `p-avatar-15.tsx`, `p-avatar-16.tsx`, `p-avatar-17.tsx`, `p-avatar-18.tsx`, `p-avatar-19.tsx`, `p-avatar-2.tsx`, `p-avatar-20.tsx`, `p-avatar-21.tsx`, `p-avatar-3.tsx`, `p-avatar-4.tsx`, `p-avatar-5.tsx`, `p-avatar-6.tsx`, `p-avatar-7.tsx`, `p-avatar-8.tsx`, `p-avatar-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
