# Glass Navbar

A modern, responsive glassmorphic navbar with smooth spring navigation pills, mobile menu drawer, and keyboard accessibility.

_Refined glass navigation with spring physics_

- **Category:** Navigation
- **Source:** https://easyui.site/components/glass-navbar
- **Registry:** https://easyui.site/r/glass-navbar.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/GlassNavbar.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-19
- **Badges:** Glassmorphism, Responsive, Spring Physics, Tailwind

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/glass-navbar
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/glass-navbar.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `glass-navbar.tsx` | `src/components/ui/GlassNavbar.tsx` | `components/ui/glass-navbar.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Subtle glassmorphic blur backdrop (bg-[#050505]/85 backdrop-blur-md)
- Dual layout modes: Floating pill or full-width sticky bar
- Shared layout spring animations for hover spotlight & active indicators
- Responsive mobile menu drawer with smooth Framer Motion spring transition
- Customizable brand logo, navigation items, badges, and CTA action slot
- Full keyboard navigation, Escape key dismiss, and aria-expanded accessibility

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `brand` | `React.ReactNode` | `<EasyUILogo />` | Brand / Logo element or text component |
| `brandHref` | `string` | `'/'` | Root link destination for the brand logo |
| `items` | `NavItem[]` | `Default items array` | Array of navigation links with label, href, badge, icon |
| `cta` | `React.ReactNode` | `<GetStartedButton />` | Right-hand side action slot / CTA button |
| `activeId` | `string` | `undefined` | Explicit active item identifier or label |
| `variant` | `'floating' \| 'full-width'` | `'floating'` | Visual style layout structure |
| `sticky` | `boolean` | `true` | Pins the navigation bar to the top of the viewport |
| `glass` | `boolean` | `true` | Enables backdrop-blur glassmorphism background |
| `onItemSelect` | `(item: NavItem) => void` | `undefined` | Callback fired when any nav item is selected |

## Accessibility

- Semantic <header> and <nav> elements with aria-label="Main Navigation"
- Keyboard focusable with restrained cyan focus-ring on :focus-visible
- Escape key dismisses the mobile navigation drawer
- aria-expanded and aria-current attributes on interactive items

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { GlassNavbar } from "@/components/ui/glass-navbar";
import { Sparkles } from "lucide-react";

export function Demo() {
  return (
    <GlassNavbar
      items={[
        { label: "Overview", href: "#overview" },
        { label: "Components", href: "#components", badge: "20+" },
        { label: "Pricing", href: "#pricing" },
      ]}
      cta={
        <button className="px-3.5 py-1.5 rounded-lg bg-[#FAFAFA] text-[#050505] text-xs font-medium hover:bg-white transition-colors">
          Get Started
        </button>
      }
    />
  );
}
```
