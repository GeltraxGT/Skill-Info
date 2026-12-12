# Sign Up

A comprehensive registration card with live password strength metrics, password confirmation matching, terms validation, and social onboarding.

_Multi-step capable user registration with strength telemetry_

- **Category:** Auth
- **Source:** https://easyui.site/components/sign-up
- **Registry:** https://easyui.site/r/sign-up.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SignUp.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-19
- **Badges:** Registration, Forms, Password Strength, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/sign-up
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/sign-up.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `sign-up.tsx` | `src/components/ui/SignUp.tsx` | `components/ui/sign-up.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |
| `button.tsx` | `src/components/ui/Button.tsx` | `components/ui/button.tsx` | registry:ui |
| `form.tsx` | `src/components/ui/Form.tsx` | `components/ui/form.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Integrated live 4-tier password strength indicator bar
- Password confirmation matching validation
- Interactive eye icons for show/hide password visibility
- Terms of service and privacy agreement checkbox validation
- Customizable social onboarding SSO buttons (GitHub & Google)
- Submitting state with monochrome button spinner
- Responsive layout with atmospheric glow and dark slate tokens

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | `'Create an account'` | Primary card title text |
| `description` | `string` | `'Join EasyUI to access components and templates'` | Subtitle description below the title |
| `logo` | `React.ReactNode` | `<SparklesIcon />` | Brand badge or logo displayed at the top |
| `error` | `string \| null` | `null` | Server-side registration error banner message |
| `isLoading` | `boolean` | `false` | Submitting state displaying loader on submit button |
| `onSubmit` | `(data: SignUpFormData) => void` | `undefined` | Form submission callback with name, email, password, confirmPassword, agreeToTerms |
| `onSignInClick` | `() => void` | `undefined` | Callback for switching to login view |
| `showSocialSignUp` | `boolean` | `true` | Toggles GitHub and Google SSO buttons |
| `requireConfirmPassword` | `boolean` | `true` | Includes confirmation password field and checks match |
| `termsText` | `React.ReactNode` | `Default Terms & Privacy links` | Custom agreement label text or JSX |

## Accessibility

- Accessible input labels with required indicators and autocomplete values (name, email, new-password)
- Role="alert" for validation errors with smooth Framer Motion spring entrances
- Keyboard navigable form submission and checkbox selection
- Sky-400 focus ring on all focusable controls

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { SignUp } from "@/components/ui/sign-up";

export function Demo() {
  const handleSignUp = async (data: any) => {
    console.log("Registering account:", data);
  };

  return (
    <div className="py-8 flex justify-center">
      <SignUp
        onSubmit={handleSignUp}
        onSignInClick={() => alert("Redirect to sign in")}
      />
    </div>
  );
}
```
