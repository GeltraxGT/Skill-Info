# Animated Tabs

A tabbed switcher with physical pill indicator sliding smoothly between active items with content cross-fades.

_Layout-spring sliding active pill indicator_

- **Category:** Navigation
- **Source:** https://easyui.site/components/animated-tabs
- **Registry:** https://easyui.site/r/animated-tabs.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/AnimatedTabs.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-10
- **Badges:** Layout Springs, Accessible, Keyboard Friendly

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/animated-tabs
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/animated-tabs.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `animated-tabs.tsx` | `src/components/ui/AnimatedTabs.tsx` | `components/ui/animated-tabs.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Shared layout active pill with spring easing
- Independent content animation cross-fade
- Badge count support for notifications

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `tabs` | `TabItem[]` | `[]` | Array of tabs with id, label, icon, content |
| `defaultTab` | `string` | `tabs[0].id` | Initial active tab ID |
| `onChange` | `(id: string) => void` | `undefined` | Tab change callback |

## Accessibility

- ARIA tablist, tab, and tabpanel roles
- Keyboard arrow navigation

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { AnimatedTabs } from "@/components/ui/animated-tabs";

export function Demo() {
  const tabs = [
    { id: 'overview', label: 'Overview', content: <div>Metrics Overview</div> },
    { id: 'analytics', label: 'Analytics', content: <div>Traffic Charts</div> },
    { id: 'settings', label: 'Settings', content: <div>Preferences</div> },
  ];
  return <AnimatedTabs tabs={tabs} defaultTab="overview" />;
}
```
