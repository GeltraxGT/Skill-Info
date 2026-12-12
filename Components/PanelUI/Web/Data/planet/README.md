# Planet (`planet`) — PanelUI Web

The world as dots on a globe you can turn, with markers pinned to it.

- **Category:** Data
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/planet/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `./land`
- **Exports:** `Planet`, `PlanetControls`, `PlanetControlsProps`, `PlanetGlobe`, `PlanetGlobeProps`, `PlanetHandle`, `PlanetList`, `PlanetListItem`, `PlanetListItemProps`, `PlanetListProps`, `PlanetMarker`, `PlanetMarkerColor`, `PlanetMarkerProps`, `PlanetProps`, `PlanetRotation`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/planet
```

Or from npm as `panelui-web/planet`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Planet } from "@/components/panelui/planet"
```

```tsx
<Planet defaultRotation={[60, 14]}>
  <Planet.Globe>
    <Planet.Marker lat={53.35} lng={-6.26} label="Dublin" />
    <Planet.Marker lat={-33.87} lng={151.21} label="Sydney" color="destructive" />
  </Planet.Globe>
  <Planet.Controls />
</Planet>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
