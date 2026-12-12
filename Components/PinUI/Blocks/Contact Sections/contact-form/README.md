# Contact Form

Contact block. Black tiles, a reaching hand and a real form.

- **Type:** block
- **Category:** Contact Sections
- **Source:** https://pinui.xyz/blocx/contact-form
- **Registry:** https://www.pinui.xyz/r/blocx/contact-form.json
- **License:** MIT (see `../../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/blocx/contact-form.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `ContactForm.tsx` | `components/blocx/ContactForm.tsx` | `components/blocx/ContactForm.tsx` |
| `contact-form.css` | `components/blocx/contact-form.css` | `components/blocx/contact-form.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { ContactForm } from "@/components/blocx/ContactForm";

export default function ContactFormDemo() {
  return <ContactForm />;
}
```
