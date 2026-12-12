---
title: Compose — AI-Powered Interface Generation
description: Machine-readable reference for compose, the system that lets AI models generate live interactive UIs using Prototyper UI components via streaming JSON patches.
---

# Compose — AI-Powered Interface Generation

Compose enables AI models to generate live, interactive UIs using Prototyper UI components via streaming JSON patches (RFC 6902).

## Quick Start

1. Install: `npm install @prototyperco/compose`
2. Import: `import { Renderer } from "@prototyperco/compose/react"`
3. Render: `<Renderer spec={spec} registry={prototyperComponents} />`

```tsx
import { Renderer, prototyperComponents } from "@prototyperco/compose";

<Renderer spec={spec} registry={prototyperComponents} />;
```

## Available Components (20)

| Name       | Props                                                                                 | Events                      |
| ---------- | ------------------------------------------------------------------------------------- | --------------------------- |
| Accordion  | items[]{title,value}, type?, collapsible?                                             | —                           |
| Alert      | title, description?, variant?                                                         | —                           |
| Avatar     | src?, fallback, alt?, size?                                                           | —                           |
| Badge      | text, variant?                                                                        | —                           |
| Button     | label, variant?, size?, disabled?, isPending?                                         | press                       |
| Card       | title?, description?, variant?, interactive?, className?                              | —                           |
| Checkbox   | label?, checked?, disabled?, checks?, validateOn?                                     | change                      |
| Dialog     | title, description?, openPath, side?                                                  | —                           |
| Heading    | text, level?                                                                          | —                           |
| Input      | label?, name?, placeholder?, type?, disabled?, readOnly?, value?                      | change, focus, blur, submit |
| Progress   | value, label?, color?, size?                                                          | —                           |
| RadioGroup | label?, options[]{label,value}, value?, orientation?, disabled?, checks?, validateOn? | change                      |
| Select     | label?, placeholder?, options[]{label,value}, value?, disabled?, checks?, validateOn? | change, blur                |
| Separator  | orientation?, decorative?                                                             | —                           |
| Slider     | label?, min?, max?, step?, value?, disabled?, checks?, validateOn?                    | change, blur                |
| Switch     | label?, checked?, disabled?, size?, checks?, validateOn?                              | change                      |
| Tabs       | tabs[]{label,value}, value?, variant?                                                 | change                      |
| Text       | content, variant?                                                                     | —                           |
| Textarea   | label?, placeholder?, value?, rows?, disabled?                                        | change, blur, focus         |
| Tooltip    | content                                                                               | —                           |

### Variant Quick Reference

- **Button variant**: default, destructive, outline, secondary, ghost, link, primary-soft, destructive-soft, success, warning
- **Button size**: default, xs, sm, lg, icon
- **Card variant**: default, secondary, tertiary, elevated, transparent
- **Alert variant**: default, destructive, success, warning, info
- **Badge variant**: default, secondary, destructive, outline
- **Text variant**: body, lead, muted, small
- **Tabs variant**: default, line
- **Progress color**: default, success, warning, destructive, info
- **Progress size**: sm, md, lg, xl
- **Switch size**: sm, md, lg
- **Avatar size**: sm, default, lg

## Spec Format

The canonical spec is a flat JSON object with three top-level keys:

```json
{
  "root": "main",
  "elements": {
    "main": {
      "type": "Card",
      "props": { "title": "Hello" },
      "children": ["greeting"]
    },
    "greeting": {
      "type": "Text",
      "props": { "content": "Welcome to Compose" }
    }
  },
  "state": {}
}
```

### Element Shape

Each element in `elements` has:

- `type` — component name from the catalog
- `props` — component props (may contain dynamic expressions)
- `children?` — array of element keys (flat references, NOT nested objects)
- `visible?` — visibility condition for conditional rendering
- `on?` — event-to-action bindings (`{ "press": { "action": "setState", "params": { "path": "/count", "value": 1 } } }`)
- `repeat?` — `{ "source": "/items", "itemKey": "id" }` for list rendering
- `watch?` — state paths to watch with action bindings fired on change

### Dynamic Expressions

Props can contain dynamic expressions instead of literal values:

- `{ "$state": "/path" }` — read value from state
- `{ "$bindState": "/path" }` — two-way binding to state
- `{ "$item": "field" }` — read field from current repeat item
- `{ "$bindItem": "field" }` — two-way binding to repeat item field
- `{ "$index": true }` — current repeat index (zero-based)
- `{ "$cond": condition, "$then": value, "$else": value }` — conditional value
- `{ "$template": "Hello ${/name}!" }` — string interpolation from state
- `{ "$computed": "functionName", "args": {} }` — call registered computed function

### Visibility Conditions

- `true` / `false` — always/never visible
- `{ "$state": "/path", "eq": "value" }` — state equality check
- `{ "$state": "/path", "not": true }` — state is falsy
- `{ "$state": "/path", "gt": 5 }` — comparison operators: eq, neq, gt, gte, lt, lte
- `{ "$and": [cond1, cond2] }` — all conditions must be true
- `{ "$or": [cond1, cond2] }` — at least one must be true
- `[cond1, cond2]` — implicit AND (shorthand)

### Built-in Actions

- `setState` — `{ "path": "/statePath", "value": newValue }`
- `pushState` — `{ "path": "/arrayPath", "value": { ... } }`
- `removeState` — `{ "path": "/arrayPath", "index": N }`

### Streaming Format (JSONL)

LLMs stream specs as RFC 6902 JSON Patch operations (one per line):

```
{"op":"add","path":"/root","value":"main"}
{"op":"add","path":"/elements/main","value":{"type":"Card","props":{"title":"Dashboard"},"children":["heading"]}}
{"op":"add","path":"/elements/heading","value":{"type":"Heading","props":{"text":"Welcome"}}}
{"op":"add","path":"/state/count","value":0}
```

Patches are applied incrementally so the UI renders progressively as the stream arrives.

## Key Endpoints

- `/compose/catalog.json` — Component catalog with full prop schemas (JSON)
- `/compose/prompt.txt` — Pre-built system prompt for AI model integration
- `/compose/tokens.css` — Prototyper UI design tokens (CSS)

## React API

### `<Renderer>`

The primary component for rendering a spec:

```tsx
import { Renderer, prototyperComponents } from "@prototyperco/compose";

<Renderer
  spec={spec} // Spec object
  registry={prototyperComponents} // Component registry
  actionHandlers={{ custom: handler }} // Optional custom action handlers
  computedFunctions={{ fn: impl }} // Optional computed functions
  store={customStore} // Optional custom state store
/>;
```

### `useUIStream`

Hook for streaming specs from an LLM endpoint:

```tsx
import { useUIStream } from "@prototyperco/compose/react";

const { spec, isStreaming, error, start } = useUIStream({
  url: "/api/generate-ui",
  onComplete: (finalSpec) => {
    /* ... */
  },
});
```

### `useChatStream`

Hook for chat-based UI generation with conversation history:

```tsx
import { useChatStream } from "@prototyperco/compose/react";

const { messages, spec, isStreaming, send } = useChatStream({
  url: "/api/chat",
});
```

### `<ComposeDevTools>`

Development inspector for debugging specs and state:

```tsx
import { ComposeDevTools } from "@prototyperco/compose/react";

<ComposeDevTools spec={spec} store={store} />;
```

### `specToJSX`

Convert a spec to standalone JSX code:

```tsx
import { specToJSX } from "@prototyperco/compose";

const jsxCode = specToJSX(spec, {
  /* CodegenOptions */
});
```

## Catalog Builder API

Define custom component catalogs:

```tsx
import { defineComponent, defineCatalog } from "@prototyperco/compose/catalog";
import { z } from "zod";

const MyButton = defineComponent({
  description: "A button",
  props: z.object({ label: z.string() }),
  events: ["press"],
  example: { label: "Click" },
});

const catalog = defineCatalog({ Button: MyButton });
```

## Prompt Generation

Build system prompts from a catalog:

```tsx
import { buildSystemPrompt } from "@prototyperco/compose/catalog";

const prompt = buildSystemPrompt(catalog);
```

## Playground

Interactive playground for testing compose specs: https://prototyper-ui.com/compose/playground

## Related Machine Endpoints

- Machine index: https://prototyper-ui.com/machine.txt
- Components: https://prototyper-ui.com/llms-components.txt
- Full docs: https://prototyper-ui.com/llms-full.txt
