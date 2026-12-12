# OTP Input

An accessible one-time-passcode input made of auto-advancing digit boxes, each with a spring-driven pop animation on entry, built with Framer Motion and Tailwind CSS.

_Auto-advancing digit boxes with pop feedback_

- **Category:** Forms
- **Source:** https://easyui.site/components/otp-input
- **Registry:** https://easyui.site/r/otp-input.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/OtpInput.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-09T12:15:29.957Z
- **Badges:** Motion, Tailwind, Forms

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/otp-input
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/otp-input.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `otp-input.tsx` | `src/components/ui/OtpInput.tsx` | `components/ui/otp-input.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Auto-advances focus to the next box as each digit is entered
- Backspace clears the current digit or steps back into the previous box
- Full-code paste support, distributing pasted digits across all boxes
- Per-digit spring pop animation on entry for tactile feedback
- Works as a controlled or uncontrolled component

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `length` | `number` | `6` | Number of digit boxes to render |
| `value` | `string` | `undefined` | Controlled value; omit to let the component manage its own state |
| `onChange` | `(value: string) => void` | `undefined` | Called with the joined code whenever any digit changes |
| `onComplete` | `(value: string) => void` | `undefined` | Called once with the full code when every box is filled |
| `autoFocus` | `boolean` | `false` | Focuses the first box on mount |
| `disabled` | `boolean` | `false` | Disables all digit boxes |
| `className` | `string` | `undefined` | Classes applied to the wrapping group element |
| `boxClassName` | `string` | `undefined` | Classes applied to each individual digit box |

## Accessibility

- Wrapping element uses role="group" with an aria-label describing the field
- Each digit box has its own aria-label (e.g. "Digit 3 of 6") for screen readers
- Full keyboard support: typing advances focus, Backspace clears/steps back, Left/Right arrows move between boxes
- autoComplete="one-time-code" on the first box enables SMS autofill on supporting platforms

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { OTPInput } from "@/components/ui/otp-input";

export function Demo() {
  return (
    <OTPInput
      length={6}
      autoFocus
      onComplete={(code) => console.log("Submitted code:", code)}
    />
  );
}
```
