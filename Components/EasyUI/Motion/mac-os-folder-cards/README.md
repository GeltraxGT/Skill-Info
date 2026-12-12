# macOS Folder Cards

An authentic porcelain-white macOS Finder folder icon that unrolls interactive cards with fluid Apple spring physics.

_macOS folder icon with fluid spring card reveal_

- **Category:** Motion
- **Source:** https://easyui.site/components/mac-os-folder-cards
- **Registry:** https://easyui.site/r/mac-os-folder-cards.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/MacOSFolderCards.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-28
- **Badges:** macOS Folder, Spring Morphing, Expandable, Minimal

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/mac-os-folder-cards
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/mac-os-folder-cards.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `mac-os-folder-cards.tsx` | `src/components/ui/MacOSFolderCards.tsx` | `components/ui/mac-os-folder-cards.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Porcelain-white macOS folder silhouette with 3D flap hinge and cards peeking from pocket
- Interactive hover parallax lifts cards and tilts folder flap in 3D perspective
- Opens into a minimal, seamless card grid with Apple fluid spring easing
- Crisp pure white icons and EasyUI dark surface harmony

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `folderTitle` | `string` | `'Components'` | Title label of the folder icon |
| `folderCategory` | `string` | `'Pipeline'` | Category breadcrumb for expanded header |
| `items` | `MacOSFolderCardItem[]` | `demo items` | Cards rendered in the expanded grid |
| `defaultOpen` | `boolean` | `false` | Initial open/expanded state |

## Accessibility

- Uses aria-expanded state and keyboard activation (Enter/Space/Escape)
- Reduced motion replaces 3D transforms with clean opacity transitions

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { MacOSFolderCards } from "@/components/ui/macos-folder-cards";

export function Demo() {
  return (
    <MacOSFolderCards
      folderTitle="Components"
      folderCategory="Pipeline"
      items={[
        { id: '1', title: 'Registry Sync', description: 'Catalog reacts to source changes.', meta: '01' },
        { id: '2', title: 'SEO Audit', description: 'Metadata verified before release.', meta: '02' },
      ]}
    />
  );
}
```
