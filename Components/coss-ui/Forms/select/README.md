# Select (`select`)

A common form component for choosing a predefined value in a dropdown menu.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/select.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`, `class-variance-authority`, `lucide-react`
- **Imports from this library:** `@coss/ui/lib/utils`
- **Exports:** `Select`, `selectTriggerVariants`, `selectTriggerIconClassName`, `SelectButtonProps`, `SelectButton`, `SelectTrigger`, `SelectValue`, `SelectPopup`, `SelectItem`, `SelectSeparator`, `SelectGroup`, `SelectLabel`, `SelectGroupLabel`, `SelectPrimitive`, `SelectContent`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/select
```

Or copy `select.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-select-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-select-1.tsx)):

```tsx
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select";

const items = [
  { label: "Next.js", value: "next" },
  { label: "Vite", value: "vite" },
  { label: "Astro", value: "astro" },
];

export default function Particle() {
  return (
    <Select defaultValue="next" items={items}>
      <SelectTrigger aria-label="Select framework">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {items.map(({ label, value }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
}
```

24 upstream examples are in `examples/`: `p-select-1.tsx`, `p-select-10.tsx`, `p-select-11.tsx`, `p-select-12.tsx`, `p-select-13.tsx`, `p-select-14.tsx`, `p-select-15.tsx`, `p-select-16.tsx`, `p-select-17.tsx`, `p-select-18.tsx`, `p-select-19.tsx`, `p-select-2.tsx`, `p-select-20.tsx`, `p-select-21.tsx`, `p-select-22.tsx`, `p-select-23.tsx`, `p-select-24.tsx`, `p-select-3.tsx`, `p-select-4.tsx`, `p-select-5.tsx`, `p-select-6.tsx`, `p-select-7.tsx`, `p-select-8.tsx`, `p-select-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
