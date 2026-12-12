# Lane Board (`lane-board`) — PanelUI Web

Lanes of cards that can be dragged within a lane and from one lane to another.

- **Category:** Layout and structure
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/lane-board/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `LaneBoard`, `LaneBoardAvatar`, `LaneBoardAvatarProps`, `LaneBoardCard`, `LaneBoardCode`, `LaneBoardCodeProps`, `LaneBoardColor`, `LaneBoardLane`, `LaneBoardMeta`, `LaneBoardMetaProps`, `LaneBoardMove`, `LaneBoardProps`, `LaneBoardRow`, `LaneBoardRowProps`, `LaneBoardSteps`, `LaneBoardStepsProps`, `LaneBoardTag`, `LaneBoardTagProps`, `LaneBoardTitle`, `LaneBoardTitleProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/lane-board
```

Or from npm as `panelui-web/lane-board`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Lane Board } from "@/components/panelui/lane-board"
```

```tsx
const [lanes, setLanes] = useState<LaneBoardLane<Change>[]>([
  { id: 'building', title: 'Building', cards: [{ id: 'REL-224', title: 'Faster search' }] },
  { id: 'shipped', title: 'Shipped', cards: [] },
])

<LaneBoard
  lanes={lanes}
  onLanesChange={setLanes}
  renderCard={(change) => (
    <>
      <LaneBoard.Title>{change.title}</LaneBoard.Title>
      <LaneBoard.Code>{change.id}</LaneBoard.Code>
    </>
  )}
/>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
