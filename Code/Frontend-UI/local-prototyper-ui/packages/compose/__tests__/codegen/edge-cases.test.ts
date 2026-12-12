import { describe, it, expect } from "vitest";
import { specToJSX, type CodegenOptions } from "../../src/codegen";
import type { Spec } from "../../src/core/types";

describe("specToJSX", () => {
  it("generates valid component for empty spec", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: { type: "Text", props: { content: "Hello" }, children: [] },
      },
    };
    const code = specToJSX(spec);
    expect(code).toContain('"use client"');
    expect(code).toContain("export function GeneratedUI()");
    expect(code).toContain("return (");
    expect(code).toContain("Hello");
  });

  it("respects custom component name", () => {
    const spec: Spec = {
      root: "r",
      elements: { r: { type: "Text", props: { content: "x" }, children: [] } },
    };
    const code = specToJSX(spec, { componentName: "MyComponent" });
    expect(code).toContain("export function MyComponent()");
  });

  it("generates useState for state", () => {
    const spec: Spec = {
      root: "r",
      elements: { r: { type: "Text", props: { content: "x" }, children: [] } },
      state: { count: 0, name: "Alice" },
    };
    const code = specToJSX(spec);
    expect(code).toContain('import { useState } from "react"');
    expect(code).toContain("const [count, setCount] = useState(0)");
    expect(code).toContain('const [name, setName] = useState("Alice")');
  });

  it("generates imports for known components", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: { type: "Button", props: { label: "Click" }, children: [] },
      },
    };
    const code = specToJSX(spec);
    expect(code).toContain('import { Button } from "@/registry/ui/button"');
    expect(code).toContain("Click");
  });

  it("renders Heading as h-tag", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Heading",
          props: { text: "Title", level: 1 },
          children: [],
        },
      },
    };
    const code = specToJSX(spec);
    expect(code).toContain("<h1>");
    expect(code).toContain("Title");
    expect(code).toContain("</h1>");
    // Should NOT import Heading (it's HTML)
    expect(code).not.toContain("import { Heading }");
  });

  it("renders Text as p-tag", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: { type: "Text", props: { content: "Body text" }, children: [] },
      },
    };
    const code = specToJSX(spec);
    expect(code).toContain("<p>");
    expect(code).toContain("Body text");
  });

  it("renders children recursively", () => {
    const spec: Spec = {
      root: "card",
      elements: {
        card: { type: "Card", props: {}, children: ["title", "content"] },
        title: { type: "CardTitle", props: {}, children: [] },
        content: { type: "CardContent", props: {}, children: [] },
      },
    };
    const code = specToJSX(spec);
    expect(code).toContain("<Card>");
    expect(code).toContain("<CardTitle />");
    expect(code).toContain("<CardContent />");
    expect(code).toContain("</Card>");
    // Card components should all come from the same import
    expect(code).toContain(
      'import { Card, CardContent, CardTitle } from "@/registry/ui/card"',
    );
  });

  it("handles $state expressions", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Text",
          props: { content: { $state: "/user/name" } as any },
          children: [],
        },
      },
      state: { user: { name: "Alice" } },
    };
    const code = specToJSX(spec);
    expect(code).toContain("{userName}");
  });

  it("handles $bindState for inputs", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Input",
          props: { value: { $bindState: "/search" } as any },
          children: [],
        },
      },
      state: { search: "" },
    };
    const code = specToJSX(spec);
    expect(code).toContain("value={search}");
    expect(code).toContain("onChange={(e) => setSearch(e.target.value)}");
  });

  it("handles $bindState for checkbox (checked/onCheckedChange)", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Checkbox",
          props: { checked: { $bindState: "/agreed" } as any },
          children: [],
        },
      },
      state: { agreed: false },
    };
    const code = specToJSX(spec);
    expect(code).toContain("checked={agreed}");
    expect(code).toContain("onCheckedChange={setAgreed}");
  });

  it("handles $template expressions", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Text",
          props: { content: { $template: "Hello ${/name}!" } as any },
          children: [],
        },
      },
      state: { name: "World" },
    };
    const code = specToJSX(spec);
    expect(code).toContain("{`Hello ${name}!`}");
  });

  it("renders visibility conditions", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Text",
          props: { content: "conditional" },
          children: [],
          visible: { $state: "/show", eq: true } as any,
        },
      },
      state: { show: true },
    };
    const code = specToJSX(spec);
    expect(code).toContain("show === true");
    expect(code).toContain("&&");
  });

  it("renders hidden elements as comments", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Text",
          props: { content: "hidden" },
          children: [],
          visible: false,
        },
      },
    };
    const code = specToJSX(spec);
    expect(code).toContain("hidden");
    expect(code).not.toContain("<p>");
  });

  it("renders repeat binding with map", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Text",
          props: { content: { $item: "name" } as any },
          children: [],
          repeat: { source: "/items", itemKey: "id" },
        },
      },
      state: { items: [{ id: "1", name: "A" }] },
    };
    const code = specToJSX(spec);
    expect(code).toContain("{items.map((item) => (");
    expect(code).toContain("key={item.id}");
    expect(code).toContain("{item.name}");
  });

  it("renders onClick from press event", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Button",
          props: { label: "Go" },
          children: [],
          on: {
            press: {
              action: "setState",
              params: { path: "/clicked", value: true },
            },
          },
        },
      },
      state: { clicked: false },
    };
    const code = specToJSX(spec);
    expect(code).toContain("onClick");
    expect(code).toContain("setClicked(true)");
  });

  it("renders toggleState action", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Button",
          props: { label: "Toggle" },
          children: [],
          on: {
            press: { action: "toggleState", params: { path: "/open" } },
          },
        },
      },
      state: { open: false },
    };
    const code = specToJSX(spec);
    expect(code).toContain("setOpen((prev) => !prev)");
  });

  it("handles string escaping in props", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: {
          type: "Text",
          props: { content: 'He said "hello"' },
          children: [],
        },
      },
    };
    const code = specToJSX(spec);
    expect(code).toContain('He said "hello"');
  });

  it("handles custom import prefix", () => {
    const spec: Spec = {
      root: "r",
      elements: { r: { type: "Button", props: { label: "x" }, children: [] } },
    };
    const code = specToJSX(spec, { importPrefix: "@/components/ui" });
    expect(code).toContain('from "@/components/ui/button"');
  });

  it("handles missing element gracefully", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: { type: "Card", props: {}, children: ["missing"] },
      },
    };
    const code = specToJSX(spec);
    expect(code).toContain("missing element: missing");
  });

  it("renders single-element spec", () => {
    const spec: Spec = {
      root: "r",
      elements: {
        r: { type: "Separator", props: {}, children: [] },
      },
    };
    const code = specToJSX(spec);
    expect(code).toContain("<Separator />");
  });

  it("renders compound card components from same import", () => {
    const spec: Spec = {
      root: "c",
      elements: {
        c: { type: "Card", props: {}, children: ["ch", "cf"] },
        ch: { type: "CardHeader", props: {}, children: [] },
        cf: { type: "CardFooter", props: {}, children: [] },
      },
    };
    const code = specToJSX(spec);
    // All should import from "card"
    const cardImport = code.match(/import \{.*\} from ".*\/card"/);
    expect(cardImport).toBeTruthy();
    expect(cardImport![0]).toContain("Card");
    expect(cardImport![0]).toContain("CardHeader");
    expect(cardImport![0]).toContain("CardFooter");
  });
});
