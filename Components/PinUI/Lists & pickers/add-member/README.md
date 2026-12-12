# Add Member

Pick people for a project, and watch their faces fly into the stack.

- **Type:** component
- **Category:** Lists & pickers
- **Source:** https://pinui.xyz/components/add-member
- **Registry:** https://www.pinui.xyz/r/add-member.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/add-member.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `AddMember.tsx` | `components/pinui/AddMember.tsx` | `components/pinui/AddMember.tsx` |
| `add-member.css` | `components/pinui/add-member.css` | `components/pinui/add-member.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { AddMember } from "@/components/pinui/AddMember";

export default function AddMemberDemo() {
  return <AddMember />;
}
```
