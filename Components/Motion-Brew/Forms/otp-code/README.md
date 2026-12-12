# OtpCode (`otp-code`)

A white card that asks for a one time code sent to an email address or a phone. When it scrolls into view it rises out of a soft blur, its icon pops, the title and line follow and the code boxes drop in one after another. The code boxes sit in two groups (3 and 3 for six digits) with a small gap between them. Each digit pops into its box, the box waiting for the next digit shows a blinking caret, and filled boxes turn white with a stroke. There is no confirm button: the last digit starts the check, the boxes ripple in a wave while a spinner says it is checking, and then either the boxes turn green for a beat and the card glides into a confirmation (a green badge springs in with its shield drawing a check while rings ripple out, You're verified rises in, a grouped panel shows the verified address with the time and a Verified chip and a Remember this device switch, and Continue sits below), or they shake red, a message slides in, and the digits drop away from the right so the next try can start. A resend line counts down and then turns into a button whose icon spins when pressed.

- **Category:** Forms
- **Trigger:** type (plus paste, focus and a timeline). It is one real input underneath with `autocomplete="one-time-code"`, so paste, SMS code autofill, backspace and arrow keys all work, and the result is announced politely. Reduced motion keeps every state without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/otp-code
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `otp-code.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { OtpCode } from "@/components/otp-code";

export default function Verify() {
  return (
    <OtpCode
      length={6}
      channel="email"
      destination={user.email}
      verify={async (code) => (await api.verifyCode(code)).ok}
      onVerified={() => router.push("/app")}
      onResend={() => api.sendCode()}
    />
  );
}
```

## Props

| Prop              | Type                                         | Default             |                                                   |
| ----------------- | -------------------------------------------- | ------------------- | ------------------------------------------------- |
| `length`          | `number`                                     | `6`                 | Digits, 3 to 8                                    |
| `channel`         | `"email" \| "phone"`                         | `"email"`           | Changes the icon and the copy                     |
| `destination`     | `string`                                     | a sample address    | Where the code went                               |
| `maskDestination` | `boolean`                                    | `true`              | Shows jo•••@lumen.app or +1 ••• ••• 0182          |
| `split`           | `boolean`                                    | `true`              | Two groups of boxes (from 4 digits)               |
| `mask`            | `boolean`                                    | `false`             | Dots instead of digits                            |
| `resendAfter`     | `number`                                     | `30`                | Seconds before a new code can be sent             |
| `verify`          | `(code) => boolean \| Promise<boolean>`      | every code passes   | Return true when the code is right                |
| `onVerified`      | `(code) => void`                             |                     | Called once a code passes                         |
| `onResend`        | `() => void \| Promise<void>`                |                     | Called by Resend code                             |
| `onContinue`      | `() => void`                                 |                     | The confirmation's main button                    |
| `continueLabel`   | `string`                                     | `"Continue"`        | Its label                                         |
| `onRememberDevice` | `(remember) => void`                        |                     | The confirmation's Remember this device switch    |
| `autoFocus`       | `boolean`                                    | `false`             | Focus the boxes when the card scrolls into view; for a page that is only this step |
| `className`       | `string`                                     |                     | Placement and width                               |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
