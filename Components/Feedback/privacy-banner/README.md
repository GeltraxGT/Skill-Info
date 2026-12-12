# PrivacyBanner (`privacy-banner`)

A white cookie consent card. It rises in from below while its outline cookie rolls in and settles; hover the cookie and its chips hop and a bite is taken out of it. Three actions sit at the bottom: Customize, Reject all and an ink Accept all whose arrow slides through on hover. Customize grows the card on a spring to show a switch for each kind of cookie, with essential always on, and its button rolls to Save choices. Any choice turns the whole card into a short confirmation: a check draws itself, a line says what is on, and Change opens the settings again.

- **Category:** Feedback
- **Trigger:** press (plus hover and in view). The switches are real `role="switch"` buttons and the confirmation is a status line. Reduced motion keeps the states without movement.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/privacy-banner
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `privacy-banner.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { PrivacyBanner } from "@/components/privacy-banner";

export default function Consent() {
  return (
    <div className="fixed bottom-6 left-6 z-50">
      <PrivacyBanner
        onAccept={(c) => saveConsent(c)}
        onReject={(c) => saveConsent(c)}
        onSave={(c) => saveConsent(c)}
      />
    </div>
  );
}
```

## Props

| Prop          | Type                                            | Default                          |                                         |
| ------------- | ----------------------------------------------- | -------------------------------- | --------------------------------------- |
| `title`       | `string`                                        | `"Cookies, your call"`           | Card title                              |
| `description` | `ReactNode`                                     | a short line                     | Body text                               |
| `kinds`       | `{ id; label; description; required? }[]`       | essential, analytics, marketing  | Rows under Customize                    |
| `onAccept`    | `(choices) => void`                             |                                  | Called with every kind on               |
| `onReject`    | `(choices) => void`                             |                                  | Called with only the required kinds on  |
| `onSave`      | `(choices) => void`                             |                                  | Called with the switches as set         |
| `className`   | `string`                                        |                                  | Placement                               |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
