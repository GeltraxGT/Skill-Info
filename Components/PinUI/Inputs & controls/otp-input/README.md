# Egg OTP

A one-time-code field made of eggs that crack on a wrong code.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/otp-input
- **Registry:** https://www.pinui.xyz/r/otp-input.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/otp-input.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `OtpInput.tsx` | `components/pinui/OtpInput.tsx` | `components/pinui/OtpInput.tsx` |
| `otp-input.css` | `components/pinui/otp-input.css` | `components/pinui/otp-input.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { OtpInput } from "@/components/pinui/OtpInput";

export default function OtpInputDemo() {
  return <OtpInput />;
}
```
