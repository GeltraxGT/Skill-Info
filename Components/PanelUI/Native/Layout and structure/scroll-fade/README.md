# ScrollFade (`scroll-fade`) — PanelUI Native

Fades the edges of a scroll container.

- **Category:** Layout and structure
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/scroll-fade/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `expo-linear-gradient`, `react-native`, `react-native-reanimated`, `uniwind`
- **Internal imports:** none
- **Exports:** `ScrollFade`, `ScrollFadeProps`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { ScrollFade } from 'panelui-native';
```

```tsx
<ScrollFade size={40}>
  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
    <Item.Group orientation="horizontal">
      {categories.map((category) => (
        <Item key={category.id} orientation="vertical" variant="outline" size="sm" className="w-44">
          <Item.Media variant="icon"><PackageIcon size={16} /></Item.Media>
          <Item.Content>
            <Item.Title>{category.name}</Item.Title>
            <Item.Description>{category.summary}</Item.Description>
          </Item.Content>
        </Item>
      ))}
    </Item.Group>
  </ScrollView>
</ScrollFade>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
