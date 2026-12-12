# Sign-up card

Centered sign-up card over a grid and light beams, with live password rules, terms and social sign-up.

- **Type:** block
- **Category:** Login & Sign-up
- **Source:** https://velora.colorlib.com/blocks/auth-sections#auth-signup-card
- **Registry:** https://velora.colorlib.com/r/auth-signup-card.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/auth-signup-card.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/auth-signup-card
```

## Files

- `auth-signup-card.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `background-beams`, `grid-pattern`
- shadcn/ui primitives / helpers: `utils`, `button`, `input`, `label`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { AuthSignupCard } from "@/components/blocks/auth-signup-card";

export default function AuthSignupCardDemo() {
  return <AuthSignupCard />;
}
```
