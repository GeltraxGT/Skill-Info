# @prototyperco/compose

Streaming UI engine for AI-generated interfaces powered by [Prototyper UI](https://prototyper-ui.com). Renders component trees from structured JSON, with real-time streaming from LLM providers.

## Installation

```bash
npm install @prototyperco/compose
```

## Quick Start

### Server (API Route)

```typescript
import { createComposeHandler } from "@prototyperco/compose/server";

export const POST = createComposeHandler({
  provider: "anthropic",
});
```

### Client (React)

```tsx
import { Compose } from "@prototyperco/compose/react";

export default function Page() {
  return <Compose endpoint="/api/stream-ui" />;
}
```

## Features

- Real-time streaming from Anthropic and OpenAI
- Component catalog with props validation
- JSON patch-based incremental updates
- Code generation from rendered UI
- Vercel AI SDK integration

## Documentation

Full documentation at [prototyper-ui.com/docs](https://prototyper-ui.com/docs).

## License

MIT
