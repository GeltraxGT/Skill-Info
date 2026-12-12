# Package Box

A pure CSS 3D cardboard package box featuring interactive tape-splitting physics, flap-folding choreography, and an animated packing slip that rises out and turns to face the viewer.

_Interactive 3D package box with flap folding and rising document motion_

- **Category:** Motion
- **Source:** https://easyui.site/components/package-box
- **Registry:** https://easyui.site/r/package-box.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/PackageBox.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-15
- **Badges:** 3D Physics, Motion, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/package-box
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/package-box.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `package-box.tsx` | `src/components/ui/PackageBox.tsx` | `components/ui/package-box.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Pure CSS 3D cardboard box geometry with authentic grain texture and lighting gradients
- Choreographed master timeline: seam tape cut, sequential flap folding, and smooth paper rise
- Responsive stage scaling that fluidly adapts to any container width via ResizeObserver
- Customizable packing slip with itemization, totals, shipping info, and tactile rubber stamp
- Configurable color tokens for cardboard, tape, paper, typography, and stamp accent
- Full accessibility support with aria-controls, Esc dismiss, and prefers-reduced-motion adaptation

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Controlled open state of the package box |
| `defaultOpen` | `boolean` | `false` | Initial open state for uncontrolled usage |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Callback triggered when open state changes |
| `children` | `ReactNode` | `undefined` | Custom React elements to render inside the rising document paper |
| `slip` | `PackageSlip` | `DEFAULT_SLIP` | Structured metadata for the default shipping invoice / packing slip |
| `maxWidth` | `number` | `460` | Maximum width in px; the 3D scene scales down responsively |
| `colors` | `PackageBoxColors` | `undefined` | Color overrides for box cardboard, tape, paper, ink, and accent stamp |
| `label` | `ReactNode \| false` | `undefined` | Custom shipping label or false to hide |
| `symbols` | `ReactNode \| false` | `undefined` | Custom fragile/handling symbols or false to hide |
| `tape` | `boolean` | `true` | Whether packing tape across top and seam is rendered |
| `hint` | `boolean` | `true` | Whether to show the accessible toggle button below the box |
| `openLabel` | `string` | `'Click to open'` | Accessible label when closed |
| `closeLabel` | `string` | `'Close'` | Accessible label when open |
| `reserveSpace` | `boolean` | `false` | Whether to preserve full open height while closed to avoid layout shifts |
| `className` | `string` | `''` | Optional CSS class names for outer wrapper |
| `paperClassName` | `string` | `''` | Optional CSS class names for the document paper |

## Accessibility

- Accessible button controller with aria-expanded and aria-controls bindings
- Document element labeled with role="document" and inert attribute while sealed inside
- Keyboard support with Escape key listener to close active package
- Respects prefers-reduced-motion by skipping animation durations and instant state resolution

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { PackageBox } from "@/components/ui/package-box";

export function Demo() {
  return (
    <PackageBox
      colors={{ box: "#b07b4a", tape: "#d3c3aa" }}
      slip={{
        title: "Thank you, Ana.",
        subtitle: "Your order is packed and on its way.",
        recipient: "Ana Rivera",
        items: [
          { name: "Oak desk lamp", qty: 1, price: "$89.00" },
          { name: "Linen pouch", qty: 2, price: "$36.00" },
        ],
        total: "$125.00",
        stamp: "Packed",
      }}
    />
  );
}
```
