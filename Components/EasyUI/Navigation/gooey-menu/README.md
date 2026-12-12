# Gooey Menu

A tactile liquid dropdown menu with organic SVG metaball fusion filter and spring-driven extrusion animation.

_Liquid gooey spring dropdown menu with SVG filter physics_

- **Category:** Navigation
- **Source:** https://easyui.site/components/gooey-menu
- **Registry:** https://easyui.site/r/gooey-menu.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/GooeyMenu.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-31
- **Badges:** SVG Filter, Framer Motion, Metaball, Spring Physics

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/gooey-menu
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/gooey-menu.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `gooey-menu.tsx` | `src/components/ui/GooeyMenu.tsx` | `components/ui/gooey-menu.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Real-time SVG color-matrix metaball fusion filter creates organic liquid stretch and tear dynamics
- Choreographed staggered dropdown items with fast exit transitions
- Complete keyboard accessibility (Arrow keys, Enter, Space, Escape) and ARIA listbox semantics
- Click-outside listener and controlled/uncontrolled state support
- Optional custom triggers: the panel animates from the measured button dimensions and corner shape without resizing the button
- Start, center, and end panel alignment with RTL support and independent IDs for multiple instances
- Respects prefers-reduced-motion: disables spring movement, stagger, and the blur filter

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `string[]` | `['Home', 'About', 'Projects', 'Contact', 'Book a call', 'Follow us']` | Array of option labels |
| `value` | `string` | `undefined` | Controlled active selected option |
| `defaultValue` | `string` | `options[0]` | Default selected option if uncontrolled |
| `open` | `boolean` | `undefined` | Controlled open dropdown state |
| `defaultOpen` | `boolean` | `false` | Initial open dropdown state if uncontrolled |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback fired when open state changes |
| `onSelect` | `(option: string, index: number) => void` | `undefined` | Callback fired on option selection |
| `width` | `number` | `306` | Pixel width of the dropdown panel and default pill; custom triggers keep their own size |
| `trigger` | `ReactNode` | `undefined` | Optional non-interactive content inside the trigger button, such as an avatar. Do not pass a nested button or link. |
| `triggerLabel` | `string` | `"Toggle menu" for custom triggers` | Accessible name for the trigger and its options |
| `triggerClassName` | `string` | `undefined` | Classes for the trigger button, including dimensions and border radius |
| `triggerStyle` | `CSSProperties` | `undefined` | Inline trigger styles; size and corner radii are measured automatically |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Logical alignment of the panel relative to the trigger. Start and end follow the inherited text direction. |
| `optionClassName` | `string \| ((option: string, index: number) => string \| undefined)` | `undefined` | Additional classes for all options or individual actions, such as a red logout option |
| `className` | `string` | `undefined` | Custom CSS class overrides |

## Accessibility

- role="listbox" with role="option" and aria-selected for assistive technologies
- Full keyboard navigation: ArrowUp, ArrowDown, Enter, Space, and Escape
- Keyboard opening focuses the listbox; Escape and selection return focus to the trigger
- Closed options are inert and hidden from assistive technology while the exit animation finishes
- Give avatar or icon triggers an accessible name with triggerLabel
- prefers-reduced-motion disables the goo filter, springs, and item stagger

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { GooeyMenu } from "@/components/ui/gooey-menu";

export function Demo() {
  return (
    <GooeyMenu
      options={["Dashboard", "Analytics", "Settings", "Billing", "Logout"]}
      onSelect={(opt) => console.log("Selected:", opt)}
    />
  );
}

export function ProfileMenu() {
  return (
    <GooeyMenu
      width={232}
      options={["Profile", "Settings", "Privacy and Security", "Notifications", "Log out"]}
      optionClassName={(option) => option === "Log out" ? "text-red-400 hover:text-red-300" : undefined}
      triggerLabel="Open profile menu"
      triggerStyle={{ width: 44, height: 44, borderRadius: "50%", padding: 0 }}
      trigger={
        <span aria-hidden="true" className="flex h-full w-full items-center justify-center rounded-full bg-black text-sm font-medium text-white">
          SM
        </span>
      }
      onSelect={(option) => console.log("Profile action:", option)}
    />
  );
}
```
