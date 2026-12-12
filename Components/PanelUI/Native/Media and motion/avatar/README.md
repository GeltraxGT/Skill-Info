# Avatar (`avatar`) — PanelUI Native

User image with an initials fallback, a badge overlay, and a stack for a group of them.

- **Category:** Media and motion
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/avatar/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `tailwind-variants`
- **Internal imports:** `../../primitives/refs`, `../../primitives/text`, `../../utils/cn`, `./avatar-group`, `./avatar-source`
- **Exports:** `AVATAR_GROUP_OVERLAP_RATIO`, `AVATAR_SIZE_POINTS`, `Avatar`, `AvatarBadgeProps`, `AvatarGroupCount`, `AvatarGroupProps`, `AvatarProps`, `AvatarSizeName`, `avatarGroupCount`, `avatarGroupOverlap`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Avatar } from 'panelui-native';
```

```tsx
<Avatar />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
