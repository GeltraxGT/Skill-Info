# Sticky Pages

A pure static full-page sticky stacking scroll component where pages slide up and stack cleanly one over another without any tilting or distortion, before releasing smoothly into natural page scrolling.

_Static sticky full-page stacking scroll sections with clean physical shadows and natural release_

- **Category:** Motion
- **Source:** https://easyui.site/components/sticky-pages
- **Registry:** https://easyui.site/r/sticky-pages.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/StickyPages.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-20
- **Badges:** CSS Sticky, Stacking, Scroll, New

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/sticky-pages
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/sticky-pages.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `sticky-pages.tsx` | `src/components/ui/StickyPages.tsx` | `components/ui/sticky-pages.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: none
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Pure static stacking: zero tilting, zero rotation, zero transform distortion
- Native browser scrolling: zero scroll hijacking or wheel locking, built on native CSS position: sticky
- Stacking depth: each page slides up directly over the previous one with elevated top shadows and rounded borders
- Natural release: once the final page finishes stacking, the container seamlessly transitions back into normal document flow
- Dual composition support: pass a structured pages data array or arbitrary <StickyPage> child components
- Configurable top offset, stack offset, page height, rounded corners, and drop shadows
- Full prefers-reduced-motion compliance maintaining standard clean sticky reading

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `pages` | `StickyPageItem[]` | `` | Array of page data objects (title, subtitle, description, badge, content, bg) |
| `pageHeight` | `string` | `'100vh'` | CSS height of each sticky page (e.g. 100vh, 85vh, 600px) |
| `topOffset` | `number` | `0` | Distance from top of viewport in pixels when a page locks into sticky position |
| `stackOffset` | `number` | `0` | Progressive pixel offset between stacked cards (0 for clean cover, 24 for visible deck header tabs) |
| `rounded` | `boolean` | `true` | Whether pages have rounded top corners (rounded-t-3xl) as they stack over one another |
| `shadow` | `boolean` | `true` | Whether pages cast an elevated top drop shadow over the preceding page |
| `border` | `boolean` | `true` | Whether pages have a subtle top highlight border |
| `className` | `string` | `` | Additional CSS classes for outer container |
| `children` | `ReactNode` | `` | Optional <StickyPage> elements for JSX composition mode |

## Accessibility

- Maintains standard keyboard Tab order and native browser scroll behavior without wheel trapping
- Accessible for screen readers with semantic document structure

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { StickyPages, StickyPage } from "@/components/ui/sticky-pages";

export function StickyPagesDemo() {
  return (
    <div className="w-full bg-slate-950">
      {/* Intro content */}
      <div className="h-96 flex items-center justify-center">
        <p className="text-slate-400">Scroll down to see the sticky pages stack</p>
      </div>

      {/* Sticky Stacking Pages */}
      <StickyPages>
        <StickyPage className="bg-slate-900 flex items-center justify-center">
          <h2 className="text-4xl font-bold text-white">01. Architected for Speed</h2>
        </StickyPage>

        <StickyPage className="bg-indigo-950 flex items-center justify-center">
          <h2 className="text-4xl font-bold text-white">02. Modern Aesthetic System</h2>
        </StickyPage>

        <StickyPage className="bg-sky-950 flex items-center justify-center">
          <h2 className="text-4xl font-bold text-white">03. Production Grade Components</h2>
        </StickyPage>
      </StickyPages>

      {/* Subsequent normal page content */}
      <div className="h-96 flex items-center justify-center bg-black">
        <p className="text-slate-400">Normal scroll resumes seamlessly here.</p>
      </div>
    </div>
  );
}
```
