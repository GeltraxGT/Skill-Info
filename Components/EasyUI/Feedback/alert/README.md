# Alert

An alert component that collapses smoothly in height and opacity on dismissal, with tone-aware icons, action slot, and accessibility roles.

_Smooth height collapse on dismissal with tone styling_

- **Category:** Feedback
- **Source:** https://easyui.site/components/alert
- **Registry:** https://easyui.site/r/alert.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/alert.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-11
- **Badges:** Height Collapse, Dismissible, Accessible Roles, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/alert
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/alert.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `alert.tsx` | `src/components/ui/alert.tsx` | `components/ui/alert.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Dismissing collapses height and fades out smoothly without sudden content jumps
- Supports 5 semantic tones: neutral, info, success, warning, and danger
- Automatic matching Lucide icons with custom icon or icon={false} override
- Action slot on the right for buttons, retry triggers, or secondary actions
- Proper accessibility: role="alert" for danger/warning and role="status" for neutral/info/success

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `tone` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'neutral'` | Color tone and severity semantic level |
| `icon` | `React.ReactNode \| false` | `undefined` | Custom icon element, or false to suppress icon |
| `dismissible` | `boolean` | `false` | Renders an interactive close button |
| `onDismiss` | `() => void` | `undefined` | Callback invoked after the exit collapse animation completes |
| `action` | `React.ReactNode` | `undefined` | Optional right-hand action element (e.g. action button) |
| `className` | `string` | `undefined` | Additional CSS classes for the alert container |

## Accessibility

- Applies role="alert" for high-priority warning/danger tones and role="status" for informative tones
- Dismiss button includes aria-label="Dismiss" and clear focus-visible rings
- High contrast color ratios in both light and dark themes

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

<Alert tone="danger" dismissible onDismiss={() => handleDismiss()}>
  <AlertTitle>Payment failed</AlertTitle>
  <AlertDescription>Your card was declined. Please try another card.</AlertDescription>
</Alert>

<Alert tone="success">
  <AlertTitle>Changes saved successfully</AlertTitle>
</Alert>
```
