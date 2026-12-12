# Code Snippet Deck

An interactive multi-runtime developer code snippet deck with runtime switching (cURL, TypeScript, Python, Go, Rust), live dynamic parameter customizations, and line highlighting.

_Multi-language code runner snippet deck with live variable tuning_

- **Category:** Buttons
- **Source:** https://easyui.site/components/code-snippet-deck
- **Registry:** https://easyui.site/r/code-snippet-deck.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/CodeSnippetDeck.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-19
- **Badges:** Code Runner, Multi-Runtime, Live Customizer

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/code-snippet-deck
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/code-snippet-deck.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `code-snippet-deck.tsx` | `src/components/ui/CodeSnippetDeck.tsx` | `components/ui/code-snippet-deck.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Seamless multi-runtime tab switching (cURL, TypeScript, Python, Go, Rust)
- Dynamic parameter tuning drawer that updates generated code in real time
- Configurable line numbers and selective line highlighting
- macOS terminal-inspired window header with traffic dots and copy system
- Zero layout shift spring transition on tab changes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `snippets` | `SnippetItem[]` | `[]` | Collection of language snippets and generator functions |
| `parameters` | `SnippetParameter[]` | `[]` | Configurable runtime variables (checkboxes, dropdowns, inputs) |
| `defaultLanguage` | `string` | `snippets[0]?.language` | Initially selected language key |
| `showLineNumbers` | `boolean` | `true` | Whether to display code line numbering |
| `showWindowBar` | `boolean` | `true` | Whether to render macOS window bar header |
| `className` | `string` | `undefined` | Custom CSS container classes |

## Accessibility

- Semantic region container with ARIA code viewer roles
- Accessible tablist and tab roles with keyboard navigation
- High contrast accessible code text styling

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { CodeSnippetDeck } from "@/components/ui/code-snippet-deck";

const snippets = [
  {
    language: "typescript",
    label: "TypeScript",
    filename: "client.ts",
    highlightLines: [4, 5],
    code: (p: any) => `import { EasyClient } from "@easyui/sdk";

const client = new EasyClient({
  apiKey: "${p.apiKey || "sk_live_9981"}",
  streaming: ${p.stream ? "true" : "false"},
});

const response = await client.completions.create({
  model: "easy-4o",
  prompt: "Generate modern dark UI",
});`,
  },
  {
    language: "curl",
    label: "cURL",
    filename: "request.sh",
    code: (p: any) => `curl https://api.easyui.dev/v1/completions \
  -H "Authorization: Bearer ${p.apiKey || "sk_live_9981"}" \
  -H "Content-Type: application/json" \
  -d '{"model": "easy-4o", "stream": ${p.stream ? "true" : "false"}}'`,
  },
];

const parameters = [
  { id: "stream", label: "Stream response", type: "boolean" as const, defaultValue: true },
  { id: "apiKey", label: "API Key", type: "text" as const, defaultValue: "sk_live_demo" },
];

export function Demo() {
  return <CodeSnippetDeck snippets={snippets} parameters={parameters} />;
}
```
