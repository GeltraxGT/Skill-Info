# Profile Card

A premium dark social profile card with a painted blue cover-art panel, action row, and a detail panel with avatar, verified name, bio, follower stats, and outbound website link.

_Dark social profile card with painted blue cover art_

- **Category:** Motion
- **Source:** https://easyui.site/components/profile-card
- **Registry:** https://easyui.site/r/profile-card.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/ProfileCard.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-31
- **Badges:** Spring Tap, Tailwind, Painted Artwork, Responsive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/profile-card
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/profile-card.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `profile-card.tsx` | `src/components/ui/ProfileCard.tsx` | `components/ui/profile-card.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Painted blue cover-art surface built from layered radial / linear gradients — no image assets required
- Spring-tap response on the primary action button (0.97 scale) via framer-motion
- Avatar and outbound link are keyboard-focusable with visible focus rings
- Outbound link uses rel="noreferrer noopener" for safe new-tab behaviour
- Responsive: cover height, padding, avatar size, and type scale all collapse cleanly under 600px
- Decorative artwork and icons are aria-hidden; the section semantics are conveyed by the visible name and labels
- Respects prefers-reduced-motion: spring tap is skipped entirely on the action button

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | `'Suraj'` | Display name shown in the detail panel header |
| `username` | `string` | `'@surajmaurya_m'` | Handle rendered as the small caption under the name |
| `description` | `string` | `'Building EasyUI. Engineer.'` | Biographical text shown under the name |
| `followers` | `string` | `'200K'` | Pre-formatted follower count |
| `posts` | `string` | `'72'` | Pre-formatted post count |
| `website` | `string` | `'easyui.site'` | Website domain — link href is auto-prefixed with https:// |
| `actionLabel` | `string` | `'Follow'` | Label for the primary action button |
| `onAction` | `() => void` | `undefined` | Click handler for the primary action button |
| `className` | `string` | `undefined` | Additional Tailwind classes merged into the card root |

## Accessibility

- Semantic <article> root with heading hierarchy (h2 for the name)
- Native <button> and <a> for the interactive controls — no <div onClick>
- All decorative artwork and icons are aria-hidden; the card content is conveyed by the visible labels
- Visible focus rings on the action button, secondary button, and outbound link (focus-visible)
- Outbound link announces "(opens in a new tab)" via aria-label
- prefers-reduced-motion fallback: spring tap on the action button is disabled

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { ProfileCard } from "@/components/ui/profile-card";

export function Demo() {
  return (
    <div className="w-full max-w-md mx-auto">
      <ProfileCard
        name="Suraj"
        username="@surajmaurya_m"
        description="Building EasyUI. Engineer."
        followers="200K"
        posts="72"
        website="easyui.site"
        onAction={() => console.log('Follow clicked')}
      />
    </div>
  );
}
```
