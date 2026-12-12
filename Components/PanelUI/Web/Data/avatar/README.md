# Avatar (`avatar`) — PanelUI Web

A person or a team as a picture, or their initials in a colour of their own, with a badge and a group that opens up.

- **Category:** Data
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/avatar/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Avatar`, `AvatarBadge`, `AvatarBadgeProps`, `AvatarColor`, `AvatarGroup`, `AvatarGroupProps`, `AvatarProps`, `AvatarShape`, `AvatarSize`, `AvatarStatus`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/avatar
```

Or from npm as `panelui-web/avatar`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Avatar } from "@/components/panelui/avatar"
```

```tsx
<Avatar src="/photos/khalid.jpg" name="Khalid Abdi" />

<Avatar name="Kofi Mensah" size="lg">
  <Avatar.Badge status="online" />
</Avatar>

<Avatar.Group max={4} label="Read by">
  {people.map((person) => (
    <Avatar key={person.id} src={person.photo} name={person.name} />
  ))}
</Avatar.Group>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
