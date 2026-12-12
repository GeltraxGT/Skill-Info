# Font Picker (`font-picker`) — Toolcraft UI/Controls

Toolcraft UI control: Font Picker, from the starter kit's component templates.

- **Category:** UI/Controls
- **Library:** `@pixel-point/toolcraft@0.0.26` templates (MIT, Pixel Point)
- **Source:** https://www.npmjs.com/package/@pixel-point/toolcraft (tarball path `templates/ui/components/controls/font-picker`)
- **Fetched:** 2026-12-12 from the npm tarball
- **npm dependencies:** `, () => {
  it(`, `@phosphor-icons/react`, `node:child_process`, `node:url`, `vitest`
- **Internal imports:** `../../../lib/utils`, `../../control-layout`, `../../primitives`, `../../primitives/browser-transport`, `../color`, `../control-types`, `../select`, `../use-measured-element-width`, `./font-catalog`, `./font-catalog.json`, `./font-picker-control`, `./font-picker-footer` …
- **Exports:** `FONT_PICKER_FILTER_OPTIONS`, `FontPicker`, `FontPickerControl`, `FontPickerControlProps`, `FontPickerFontCatalogEntry`, `FontPickerFontCategory`, `FontPickerFontFilterValue`, `FontPickerFooterControl`, `FontPickerInputValue`, `FontPickerLetterSpacingPreset`, `FontPickerLineHeightPreset`, `FontPickerList` …

## Install

Part of the Toolcraft starter templates. Scaffold an app with the upstream CLI (documented as text; not run by the pull script):

```bash
npx @pixel-point/toolcraft create my-tool
```

Or copy this folder into a React + Tailwind project and resolve the internal imports against the sibling UI folders and `../../_shared/` (hooks, lib/utils, styles).

## Usage

```tsx
import { /* Font Picker exports — see metadata.json */ } from "@/toolcraft/ui/components/controls/font-picker";
```

Exact exports are listed above and in `metadata.json`; the source in this folder is the reference.

## License

MIT, from `@pixel-point/toolcraft`. See the `LICENSE-Toolcraft.md` at the
library root. Files here are exact copies from the published tarball.
