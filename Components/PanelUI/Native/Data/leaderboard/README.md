# Leaderboard (`leaderboard`) — PanelUI Native

Entries ranked by a value, with the top three on a podium.

- **Category:** Data
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/leaderboard/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `react-native-reanimated`, `tailwind-variants`, `uniwind`
- **Internal imports:** `../../icons`, `../../primitives/refs`, `../../primitives/text`, `../../utils/cn`, `../avatar`, `./leaderboard-rank`
- **Exports:** `Leaderboard`, `LeaderboardEntry`, `LeaderboardPodium`, `LeaderboardProps`, `rankEntries`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Leaderboard } from 'panelui-native';
```

```tsx
<Leaderboard
  data={[
    { id: 'maya', name: 'Maya Chen', value: 84210, change: 2 },
    { id: 'omar', name: 'Omar Haddad', value: 79655 },
    { id: 'lena', name: 'Lena Brandt', value: 71038, change: -1 },
    { id: 'sam', name: 'Sam Okafor', value: 66402, change: 1 },
    { id: 'ines', name: 'Inès Moreau', value: 61987, change: -2 },
  ]}
  unit="steps"
/>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
