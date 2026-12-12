# Breadcrumb

A navigation trail with a gliding hover pill, smooth expansion for collapsed trails with automatic focus transfer, and light/dark theme adaptation.

_Gliding hover pill with animated trail expansion_

- **Category:** Navigation
- **Source:** https://easyui.site/components/breadcrumb
- **Registry:** https://easyui.site/r/breadcrumb.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/breadcrumb.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-11
- **Badges:** Spring Hover, Smart Collapse, Focus Transfer, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/breadcrumb
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/breadcrumb.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `breadcrumb.tsx` | `src/components/ui/breadcrumb.tsx` | `components/ui/breadcrumb.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Hover pill smoothly glides between links using Framer Motion layoutId
- Long trails collapse the middle items into an ellipsis trigger button
- Clicking ellipsis animates hidden crumbs in while focus transfers to the first revealed crumb
- Supports chevron or slash separator styles and custom router link components (Next.js Link or <a>)
- Full accessibility with aria-label="Breadcrumb", aria-current="page", and keyboard navigation

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `BreadcrumbItem[]` | `undefined` | Array of breadcrumb items with label, href, and optional icon |
| `separator` | `'chevron' \| 'slash'` | `'chevron'` | Separator style between breadcrumb items |
| `maxItems` | `number` | `4` | Collapse the middle items when length exceeds this number |
| `as` | `React.ElementType` | `'a'` | Custom link component (e.g. Next.js Link) |
| `className` | `string` | `undefined` | Additional CSS classes for the nav container |

## Accessibility

- Uses semantic <nav aria-label="Breadcrumb"> and <ol> list structure
- Marks the current terminal page with aria-current="page"
- Focus automatically transfers to the first newly revealed item upon expanding
- Full keyboard focus indicators and focus rings for accessibility

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import Link from "next/link";
import { Home } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";

<Breadcrumb
  as={Link}
  items={[
    { label: "Home", href: "/", icon: <Home className="size-4" /> },
    { label: "Projects", href: "/projects" },
    { label: "EasyUI", href: "/projects/easyui" },
    { label: "Components", href: "/projects/easyui/components" },
    { label: "Breadcrumb" }, // Current page (no href needed)
  ]}
/>
```
