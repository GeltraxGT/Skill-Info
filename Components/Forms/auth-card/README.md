# AuthCard (`auth-card`)

One white card for signing in and signing up. Sign in asks for email and password, with a forgot password link, a Get started button, and Google, Apple and GitHub below. The line at the bottom switches modes, and the card changes in place instead of swapping pages: a name field grows in above the email, the forgot link folds away, a password strength meter fills in under the password, and the title, the button and the bottom line roll to their new words while the logo turns once. Email and password keep what was typed. Fields are full pills. They wake on focus: the surface turns white, a soft ring grows and the field's animated icon plays; once a field holds text and you move on it stays pure white with a thin stroke, so filled fields read as done. A valid email earns a green check, while a malformed one (judged once typing pauses) gets a faint red edge with one light shimmer gliding round it and a red alert where the check would be, whose tooltip (on hover or focus) asks for a full email address, the eye shows or hides the password, and fields that need fixing shake and explain why. Get started presses in; while it works a light sweeps across it, an arc spins and three dots wave after the words; when done it turns green with a soft ripple, and the lock pops open for sign in or a check lands for sign up. Social buttons lift, wiggle their logo and show a spinner while they work.

- **Category:** Forms
- **Trigger:** press and type (plus focus, hover and in view). A real form with labels, `aria-invalid` and described errors, an announced status, and the right `autocomplete` values for password managers. Reduced motion keeps every state without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/auth-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `auth-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { AuthCard } from "@/components/auth-card";

export default function Login() {
  return (
    <AuthCard
      onSubmit={async ({ mode, email, password, name }) => {
        if (mode === "signup") await api.signUp({ name, email, password });
        else await api.signIn({ email, password });
      }}
      onSocial={(provider) => signInWith(provider)}
      onForgotPassword={(email) => router.push(`/reset?email=${email}`)}
    />
  );
}
```

## Props

| Prop               | Type                                         | Default      |                                                         |
| ------------------ | -------------------------------------------- | ------------ | ------------------------------------------------------- |
| `defaultMode`      | `"signin" \| "signup"`                       | `"signin"`   | Mode shown first                                        |
| `mode`             | `"signin" \| "signup"`                       |              | Controlled mode                                         |
| `onModeChange`     | `(mode) => void`                             |              | Called when the bottom line switches modes              |
| `onSubmit`         | `({ mode, email, password, name? }) => void \| Promise<void>` | | Called once the fields pass; a promise keeps the button spinning, a throw shows its message |
| `onSocial`         | `(provider) => void \| Promise<void>`        |              | Google, Apple or GitHub                                 |
| `onForgotPassword` | `(email) => void`                            |              | Called by the forgot password link                      |
| `logo`             | `ReactNode`                                  | a gray mark  | Your logo at the top of the card                        |
| `className`        | `string`                                     |              | Placement and width                                     |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
