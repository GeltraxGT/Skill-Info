# Particle Delete

Premium physics-driven particle dissolution delete animation that rasterizes components into thousands of authentic tiny pixels and disperses them smoothly before state removal.

_Physics-driven pixel particle dissolution delete animation_

- **Category:** Motion
- **Source:** https://easyui.site/components/particle-delete
- **Registry:** https://easyui.site/r/particle-delete.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/ParticleDelete.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** HTML5 Canvas, Spring Physics, High-DPI, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/particle-delete
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/particle-delete.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `particle-delete.tsx` | `src/components/ui/ParticleDelete.tsx` | `components/ui/particle-delete.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Authentic pixel capture inherits real component colors and typography
- Hardware-accelerated 60 FPS Canvas rendering with zero DOM overhead
- Configurable physics: duration, explosion force, drag, and dissolution spread
- Full accessibility support with automatic prefers-reduced-motion fallback
- Available as direct utility particleDelete(), hook useParticleDelete(), or <ParticleDeleteContainer /> wrapper

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `onDelete` | `() => void` | `` | Callback invoked after the particle dissolution finishes to remove state |
| `options.duration` | `number` | `850` | Animation duration in milliseconds |
| `options.force` | `number` | `1.0` | Outward velocity multiplier for particle dispersion |
| `options.particleSize` | `number` | `1.5` | Visual diameter of individual particles in pixels |
| `options.dissolvePattern` | `'center-first' \| 'edges-first' \| 'uniform' \| 'random'` | `'center-first'` | Dissolution spread delay algorithm |
| `options.sampleStep` | `number` | `2 (desktop) / 3 (mobile)` | Pixel sampling step interval |

## Accessibility

- Automatically honors prefers-reduced-motion: reduce with immediate subtle fade exit
- Delete trigger buttons maintain clear ARIA labels and keyboard focus ring states
- Canvas overlay is marked with aria-hidden="true" and pointer-events: none

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { ParticleDeleteContainer, useParticleDelete, particleDelete } from "@/components/ui/particle-delete";
import { Trash2 } from "lucide-react";

export function Demo() {
  const [items, setItems] = useState([
    { id: '1', name: 'Database Snapshot #409' },
    { id: '2', name: 'Redis Cache Layer' }
  ]);

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <ParticleDeleteContainer
          key={item.id}
          onDelete={() => handleDelete(item.id)}
          className="p-4 rounded-xl bg-[#0D0D0D] border border-[#222222] flex items-center justify-between"
        >
          {({ isDeleting, handleDelete: triggerDelete }) => (
            <>
              <span className="text-sm font-medium text-white">{item.name}</span>
              <button
                type="button"
                onClick={triggerDelete}
                disabled={isDeleting}
                className="p-2 rounded-lg bg-[#141414] hover:bg-rose-950/40 text-[#888888] hover:text-rose-400 border border-[#262626] transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          )}
        </ParticleDeleteContainer>
      ))}
    </div>
  );
}
```
