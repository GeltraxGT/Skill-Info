# Login

A production-ready authentication card built with the EasyUI form system, featuring password show/hide, remember me, validation states, and social logins.

_Refined authentication card with validation & social SSO_

- **Category:** Auth
- **Source:** https://easyui.site/components/login
- **Registry:** https://easyui.site/r/login.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/Login.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-19
- **Badges:** Authentication, Forms, Responsive, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/login
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/login.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `login.tsx` | `src/components/ui/Login.tsx` | `components/ui/login.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |
| `button.tsx` | `src/components/ui/Button.tsx` | `components/ui/button.tsx` | registry:ui |
| `form.tsx` | `src/components/ui/Form.tsx` | `components/ui/form.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Built with EasyUI Form & Button architecture
- Interactive password visibility toggle with Lucide icons
- Form validation for required fields & email regex format
- Spring-animated error banners and inline field alerts
- Configurable social SSO buttons (GitHub & Google)
- Remember me checkbox and "Forgot password?" callback hooks
- Responsive mobile/desktop dimensions with atmospheric glow header

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | `'Welcome back'` | Primary card title text |
| `description` | `string` | `'Sign in to access your EasyUI workspace'` | Subtitle description below the title |
| `logo` | `React.ReactNode` | `<SparklesIcon />` | Brand badge or logo displayed at the top |
| `error` | `string \| null` | `null` | Server-side or authentication error banner message |
| `isLoading` | `boolean` | `false` | Submitting state displaying loader on submit button |
| `onSubmit` | `(data: LoginFormData) => void` | `undefined` | Form submission callback with email, password, rememberMe |
| `onForgotPassword` | `() => void` | `undefined` | Callback when forgot password link is clicked |
| `onSignUpClick` | `() => void` | `undefined` | Callback for secondary sign up switch action |
| `showSocialLogins` | `boolean` | `true` | Toggles GitHub and Google SSO buttons |
| `onSocialLogin` | `(provider: 'github' \| 'google' \| 'apple') => void` | `undefined` | Callback when social login button is pressed |

## Accessibility

- Accessible input labels and autocomplete attributes (email, current-password)
- ARIA alert role on dynamic validation and server error banners
- Proper form submission handling with Enter key activation
- Sky-400 focus ring on all interactive elements

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Login } from "@/components/ui/login";

export function Demo() {
  const handleLogin = async (data: { email: string; password: string; rememberMe: boolean }) => {
    console.log("Authenticating:", data);
  };

  return (
    <div className="py-8 flex justify-center">
      <Login
        onSubmit={handleLogin}
        onForgotPassword={() => alert("Redirect to forgot password")}
        onSignUpClick={() => alert("Redirect to sign up")}
      />
    </div>
  );
}
```
