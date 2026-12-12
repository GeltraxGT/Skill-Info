# Dependency Trace

An interactive SVG node graph that maps and dynamically traces relationship connections with directional bezier curves.

_Interactive SVG node relationship & dependency tracer_

- **Category:** Motion
- **Source:** https://easyui.site/components/dependency-trace
- **Registry:** https://easyui.site/r/dependency-trace.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DependencyTrace.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** SVG, Framer Motion, Graph Visualization, Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/dependency-trace
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/dependency-trace.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `dependency-trace.tsx` | `src/components/ui/DependencyTrace.tsx` | `components/ui/dependency-trace.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Interactive bezier curve paths with animated glow pulses on hover
- Automatic dimming of unrelated network branches and nodes
- Configurable node placement or radial auto-layout geometry
- Accessible region landmark with hover & click selection telemetry

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `nodes` | `TraceNode[]` | `` | Array of graph nodes (id, label, type, x, y) |
| `connections` | `TraceConnection[]` | `` | Array of directional or undirected link connections (from, to, label) |
| `onNodeSelect` | `(id: string) => void` | `undefined` | Node click event callback |
| `onNodeHover` | `(id: string \| null) => void` | `undefined` | Hover event callback |
| `nodeSize` | `number` | `36` | Node diameter in pixels |

## Accessibility

- Semantic role="region" and descriptive aria-label
- Full contrast ratio compliance across connected and dimmed states
- Keyboard and touch-friendly target radius

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DependencyTrace } from "@/components/ui/dependency-trace";

export function Demo() {
  return (
    <DependencyTrace
      nodes={[
        { id: 'gateway', label: 'Gateway' },
        { id: 'auth', label: 'Auth Svc' },
        { id: 'database', label: 'Postgres' },
        { id: 'cache', label: 'Redis' },
        { id: 'queue', label: 'Kafka' },
      ]}
      connections={[
        { from: 'gateway', to: 'auth' },
        { from: 'auth', to: 'database' },
        { from: 'auth', to: 'cache' },
        { from: 'gateway', to: 'queue' },
      ]}
    />
  );
}
```
