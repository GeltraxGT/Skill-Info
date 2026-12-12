import { describe, it, expect } from "vitest";
import type { Spec } from "../../src/core/types";
import { specToJSX } from "../../src/codegen/index";

// =============================================================================
// Helpers
// =============================================================================

const simpleSpec: Spec = {
  root: "main",
  elements: {
    main: { type: "Card", props: { className: "p-4" }, children: ["title"] },
    title: { type: "Heading", props: { text: "Hello", level: 2 } },
  },
  state: {},
};

const emptySpec: Spec = {
  root: "main",
  elements: {
    main: { type: "Card", props: {}, children: [] },
  },
  state: {},
};

// =============================================================================
// specToJSX
// =============================================================================

describe("specToJSX", () => {
  it("generates valid JSX with 'use client' directive", () => {
    const code = specToJSX(simpleSpec);
    expect(code).toMatch(/^"use client"/);
  });

  it("generates useState hooks from spec state", () => {
    const specWithState: Spec = {
      root: "main",
      elements: {
        main: { type: "Card", props: {}, children: [] },
      },
      state: { count: 0, name: "test" },
    };
    const code = specToJSX(specWithState);
    expect(code).toContain('import { useState } from "react"');
    expect(code).toContain("const [count, setCount] = useState(0)");
    expect(code).toContain('const [name, setName] = useState("test")');
  });

  it("renders a simple component", () => {
    const code = specToJSX(simpleSpec);
    expect(code).toContain("export function GeneratedUI()");
    expect(code).toContain("<Card");
    expect(code).toContain("<h2>");
    expect(code).toContain("Hello");
    expect(code).toContain("</h2>");
  });

  it("handles nested children", () => {
    const nestedSpec: Spec = {
      root: "outer",
      elements: {
        outer: { type: "Card", props: {}, children: ["inner"] },
        inner: { type: "Card", props: {}, children: ["leaf"] },
        leaf: { type: "Button", props: { label: "Click" } },
      },
      state: {},
    };
    const code = specToJSX(nestedSpec);
    // Should have nested Card > Card > Button structure
    expect(code).toContain("<Card>");
    expect(code).toContain("</Card>");
    expect(code).toContain("<Button>");
    expect(code).toContain("Click");
  });

  it("generates correct imports", () => {
    const code = specToJSX(simpleSpec);
    expect(code).toContain('import { Card } from "@/registry/ui/card"');
    // Heading maps to <h2>, no import needed
    expect(code).not.toContain("Heading");
  });

  it("handles $state expressions", () => {
    const spec: Spec = {
      root: "main",
      elements: {
        main: {
          type: "Text",
          props: { content: { $state: "/message" } },
        },
      },
      state: { message: "hello" },
    };
    const code = specToJSX(spec);
    expect(code).toContain("{message}");
  });

  it("handles $bindState expressions", () => {
    const spec: Spec = {
      root: "main",
      elements: {
        main: {
          type: "Input",
          props: { value: { $bindState: "/query" } },
        },
      },
      state: { query: "" },
    };
    const code = specToJSX(spec);
    expect(code).toContain("value={query}");
    expect(code).toContain("onChange={(e) => setQuery(e.target.value)}");
  });

  it("handles $item expressions", () => {
    const spec: Spec = {
      root: "main",
      elements: {
        main: {
          type: "Card",
          props: {},
          children: ["item"],
        },
        item: {
          type: "Text",
          props: { content: { $item: "name" } },
          repeat: { source: "/items", itemKey: "id" },
        },
      },
      state: { items: [] },
    };
    const code = specToJSX(spec);
    expect(code).toContain("{item.name}");
    expect(code).toContain(".map(");
  });

  it("handles $template expressions", () => {
    const spec: Spec = {
      root: "main",
      elements: {
        main: {
          type: "Text",
          props: { content: { $template: "Hello ${/name}!" } },
        },
      },
      state: { name: "World" },
    };
    const code = specToJSX(spec);
    expect(code).toContain("{`Hello ${name}!`}");
  });

  it("handles visibility conditions", () => {
    const spec: Spec = {
      root: "main",
      elements: {
        main: {
          type: "Card",
          props: {},
          children: ["conditional"],
        },
        conditional: {
          type: "Text",
          props: { content: "Visible" },
          visible: { $state: "/show" },
        },
      },
      state: { show: true },
    };
    const code = specToJSX(spec);
    expect(code).toContain("show && (");
  });

  it("handles repeat bindings", () => {
    const spec: Spec = {
      root: "main",
      elements: {
        main: {
          type: "Card",
          props: {},
          children: ["listItem"],
        },
        listItem: {
          type: "Text",
          props: { content: { $item: "label" } },
          repeat: { source: "/items", itemKey: "id" },
        },
      },
      state: { items: [] },
    };
    const code = specToJSX(spec);
    expect(code).toContain("items.map((item) => (");
    expect(code).toContain("key={item.id}");
  });

  it("handles event handlers (on.click with setState)", () => {
    const spec: Spec = {
      root: "main",
      elements: {
        main: {
          type: "Button",
          props: { label: "Increment" },
          on: {
            press: {
              action: "setState",
              params: { path: "/count", value: 1 },
            },
          },
        },
      },
      state: { count: 0 },
    };
    const code = specToJSX(spec);
    expect(code).toContain("onClick");
    expect(code).toContain("setCount(1)");
  });

  it("handles custom component name option", () => {
    const code = specToJSX(simpleSpec, { componentName: "MyComponent" });
    expect(code).toContain("export function MyComponent()");
    expect(code).not.toContain("GeneratedUI");
  });

  it("handles custom import prefix option", () => {
    const code = specToJSX(simpleSpec, { importPrefix: "@/components/ui" });
    expect(code).toContain('from "@/components/ui/card"');
  });

  it("returns valid code for empty spec (just root element)", () => {
    const code = specToJSX(emptySpec);
    expect(code).toContain('"use client"');
    expect(code).toContain("export function GeneratedUI()");
    expect(code).toContain("<Card />");
  });

  it("handles Heading (HTML component) correctly", () => {
    const spec: Spec = {
      root: "main",
      elements: {
        main: { type: "Heading", props: { text: "Title", level: 1 } },
      },
      state: {},
    };
    const code = specToJSX(spec);
    expect(code).toContain("<h1>");
    expect(code).toContain("Title");
    expect(code).toContain("</h1>");
    // Should not import Heading
    expect(code).not.toContain("import");
    // Or more precisely, no component import line (only "use client")
  });

  it("handles Text (HTML component) correctly", () => {
    const spec: Spec = {
      root: "main",
      elements: {
        main: { type: "Text", props: { content: "Hello world" } },
      },
      state: {},
    };
    const code = specToJSX(spec);
    expect(code).toContain("<p>");
    expect(code).toContain("Hello world");
    expect(code).toContain("</p>");
  });
});
