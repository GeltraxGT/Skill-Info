# Split login page

Login form with password reveal, remember-me and social sign-in beside an aurora testimonial panel.

- **Type:** block
- **Category:** Login & Sign-up
- **Source:** https://velora.colorlib.com/blocks/auth-sections#auth-login-split
- **Registry:** https://velora.colorlib.com/r/auth-login-split.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/auth-login-split.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/auth-login-split
```

## Files

- `auth-login-split.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `aurora-background`, `grid-pattern`
- shadcn/ui primitives / helpers: `utils`, `button`, `input`, `label`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { AuthLoginSplit } from "@/components/blocks/auth-login-split";

export default function AuthLoginSplitDemo() {
  return <AuthLoginSplit />;
}
```
