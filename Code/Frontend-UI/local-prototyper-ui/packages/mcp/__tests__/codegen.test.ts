import { describe, it, expect } from "vitest";
import { specToReact } from "../src/codegen/spec-to-react.js";
import type { Spec } from "../src/session/types.js";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeSpec(root: string, elements: Spec["elements"]): Spec {
  return { root, elements };
}

// ---------------------------------------------------------------------------
// Basic generation
// ---------------------------------------------------------------------------

describe("specToReact", () => {
  it("generates a valid component from a simple Button spec", () => {
    const spec = makeSpec("btn", {
      btn: { type: "Button", props: { label: "Click me", variant: "default" } },
    });
    const code = specToReact(spec);
    expect(code).toContain("export function GeneratedUI()");
    expect(code).toContain("<Button");
    expect(code).toContain("Click me");
    expect(code).toContain('variant="default"');
    expect(code).toContain('"use client"');
  });

  it("uses custom component name", () => {
    const spec = makeSpec("btn", {
      btn: { type: "Button", props: { label: "Go" } },
    });
    const code = specToReact(spec, { componentName: "MyButton" });
    expect(code).toContain("export function MyButton()");
  });

  it("generates empty component for empty spec", () => {
    const spec: Spec = { root: "", elements: {} };
    const code = specToReact(spec);
    expect(code).toContain("export function GeneratedUI()");
    expect(code).toContain("return null;");
    expect(code).not.toContain("import");
  });

  // ---------------------------------------------------------------------------
  // Button
  // ---------------------------------------------------------------------------

  it("maps Button label prop to children text", () => {
    const spec = makeSpec("b", {
      b: { type: "Button", props: { label: "Submit" } },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Button>Submit</Button>");
  });

  it("passes through Button variant prop", () => {
    const spec = makeSpec("b", {
      b: { type: "Button", props: { label: "Go", variant: "outline" } },
    });
    const code = specToReact(spec);
    expect(code).toContain('variant="outline"');
    expect(code).toContain(">Go</Button>");
  });

  // ---------------------------------------------------------------------------
  // Heading
  // ---------------------------------------------------------------------------

  it("generates correct heading tag for level 2", () => {
    const spec = makeSpec("h", {
      h: { type: "Heading", props: { text: "Hello", level: 2 } },
    });
    const code = specToReact(spec);
    expect(code).toContain("<h2>Hello</h2>");
    // Heading renders as plain HTML — no component import
    expect(code).not.toContain("import { Heading");
  });

  it("defaults heading to h1 when no level given", () => {
    const spec = makeSpec("h", {
      h: { type: "Heading", props: { text: "Title" } },
    });
    const code = specToReact(spec);
    expect(code).toContain("<h1>Title</h1>");
  });

  it("handles heading with children prop instead of text", () => {
    const spec = makeSpec("h", {
      h: { type: "Heading", props: { children: "Alt", level: 3 } },
    });
    const code = specToReact(spec);
    expect(code).toContain("<h3>Alt</h3>");
  });

  // ---------------------------------------------------------------------------
  // Card compound pattern
  // ---------------------------------------------------------------------------

  it("generates Card with title → CardHeader + CardTitle pattern", () => {
    const spec = makeSpec("c", {
      c: {
        type: "Card",
        props: { title: "Welcome" },
        children: ["btn"],
      },
      btn: { type: "Button", props: { label: "OK" } },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Card>");
    expect(code).toContain("<CardHeader>");
    expect(code).toContain("<CardTitle>Welcome</CardTitle>");
    expect(code).toContain("</CardHeader>");
    expect(code).toContain("<CardContent>");
    expect(code).toContain("<Button>OK</Button>");
    expect(code).toContain("</CardContent>");
    expect(code).toContain("</Card>");
  });

  it("generates Card with title and description", () => {
    const spec = makeSpec("c", {
      c: {
        type: "Card",
        props: { title: "Hello", description: "World" },
      },
    });
    const code = specToReact(spec);
    expect(code).toContain("<CardTitle>Hello</CardTitle>");
    expect(code).toContain("<CardDescription>World</CardDescription>");
  });

  it("generates Card without header when no title/description", () => {
    const spec = makeSpec("c", {
      c: { type: "Card", props: {}, children: ["btn"] },
      btn: { type: "Button", props: { label: "Go" } },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Card>");
    expect(code).not.toContain("<CardHeader>");
    expect(code).toContain("<CardContent>");
  });

  // ---------------------------------------------------------------------------
  // Input with Field/Label
  // ---------------------------------------------------------------------------

  it("wraps Input with label in Field + FieldLabel", () => {
    const spec = makeSpec("i", {
      i: {
        type: "Input",
        props: { label: "Email", placeholder: "you@example.com" },
      },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Field>");
    expect(code).toContain("<FieldLabel>Email</FieldLabel>");
    expect(code).toContain('<Input placeholder="you@example.com" />');
    expect(code).toContain("</Field>");
  });

  it("renders Input without Field when no label", () => {
    const spec = makeSpec("i", {
      i: { type: "Input", props: { placeholder: "Search..." } },
    });
    const code = specToReact(spec);
    expect(code).not.toContain("<Field>");
    expect(code).toContain('<Input placeholder="Search..." />');
  });

  // ---------------------------------------------------------------------------
  // Badge
  // ---------------------------------------------------------------------------

  it("maps Badge text to children", () => {
    const spec = makeSpec("b", {
      b: { type: "Badge", props: { text: "New", variant: "default" } },
    });
    const code = specToReact(spec);
    expect(code).toContain('variant="default"');
    expect(code).toContain(">New</Badge>");
  });

  // ---------------------------------------------------------------------------
  // Text
  // ---------------------------------------------------------------------------

  it("renders Text as <p> with content as children", () => {
    const spec = makeSpec("t", {
      t: { type: "Text", props: { content: "Hello world" } },
    });
    const code = specToReact(spec);
    expect(code).toContain("<p>Hello world</p>");
    expect(code).not.toContain("import");
  });

  // ---------------------------------------------------------------------------
  // Alert
  // ---------------------------------------------------------------------------

  it("generates Alert with title and description", () => {
    const spec = makeSpec("a", {
      a: {
        type: "Alert",
        props: { title: "Warning", description: "Be careful" },
      },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Alert>");
    expect(code).toContain("<AlertTitle>Warning</AlertTitle>");
    expect(code).toContain("<AlertDescription>Be careful</AlertDescription>");
  });

  // ---------------------------------------------------------------------------
  // Separator
  // ---------------------------------------------------------------------------

  it("renders Separator as self-closing", () => {
    const spec = makeSpec("s", {
      s: { type: "Separator", props: {} },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Separator />");
  });

  // ---------------------------------------------------------------------------
  // Avatar
  // ---------------------------------------------------------------------------

  it("generates Avatar with image and fallback", () => {
    const spec = makeSpec("a", {
      a: { type: "Avatar", props: { src: "/photo.jpg", fallback: "AB" } },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Avatar>");
    expect(code).toContain('<AvatarImage src="/photo.jpg" />');
    expect(code).toContain("<AvatarFallback>AB</AvatarFallback>");
  });

  // ---------------------------------------------------------------------------
  // Tabs
  // ---------------------------------------------------------------------------

  it("generates Tabs with trigger items", () => {
    const spec = makeSpec("t", {
      t: {
        type: "Tabs",
        props: {
          tabs: [
            { label: "Tab 1", value: "t1" },
            { label: "Tab 2", value: "t2" },
          ],
        },
      },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Tabs");
    expect(code).toContain("<TabsList>");
    expect(code).toContain('<TabsTrigger value="t1">Tab 1</TabsTrigger>');
    expect(code).toContain('<TabsTrigger value="t2">Tab 2</TabsTrigger>');
  });

  // ---------------------------------------------------------------------------
  // Select
  // ---------------------------------------------------------------------------

  it("generates Select with options", () => {
    const spec = makeSpec("s", {
      s: {
        type: "Select",
        props: {
          placeholder: "Pick one",
          options: [
            { label: "Alpha", value: "a" },
            { label: "Beta", value: "b" },
          ],
        },
      },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Select>");
    expect(code).toContain("<SelectTrigger");
    expect(code).toContain("<SelectValue />");
    expect(code).toContain("<SelectContent>");
    expect(code).toContain('<SelectItem value="a">Alpha</SelectItem>');
    expect(code).toContain('<SelectItem value="b">Beta</SelectItem>');
  });

  // ---------------------------------------------------------------------------
  // Switch
  // ---------------------------------------------------------------------------

  it("wraps Switch with label in Field", () => {
    const spec = makeSpec("s", {
      s: { type: "Switch", props: { label: "Dark mode" } },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Field>");
    expect(code).toContain("<FieldLabel>Dark mode</FieldLabel>");
    expect(code).toContain("<Switch />");
  });

  // ---------------------------------------------------------------------------
  // Progress
  // ---------------------------------------------------------------------------

  it("renders Progress with value prop", () => {
    const spec = makeSpec("p", {
      p: { type: "Progress", props: { value: 42 } },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Progress value={42} />");
  });

  // ---------------------------------------------------------------------------
  // Layout primitives
  // ---------------------------------------------------------------------------

  it("renders Flex as div with flex className", () => {
    const spec = makeSpec("f", {
      f: { type: "Flex", props: { gap: 4 }, children: ["a", "b"] },
      a: { type: "Button", props: { label: "A" } },
      b: { type: "Button", props: { label: "B" } },
    });
    const code = specToReact(spec);
    expect(code).toContain('className="flex gap-4"');
    expect(code).toContain("<Button>A</Button>");
    expect(code).toContain("<Button>B</Button>");
  });

  it("renders Stack as flex-col div", () => {
    const spec = makeSpec("s", {
      s: { type: "Stack", props: { gap: 2 }, children: ["a"] },
      a: { type: "Button", props: { label: "X" } },
    });
    const code = specToReact(spec);
    expect(code).toContain('className="flex flex-col gap-2"');
  });

  it("renders Grid with cols", () => {
    const spec = makeSpec("g", {
      g: { type: "Grid", props: { cols: 3, gap: 4 }, children: ["a"] },
      a: { type: "Button", props: { label: "X" } },
    });
    const code = specToReact(spec);
    expect(code).toContain('className="grid gap-4 grid-cols-3"');
  });

  // ---------------------------------------------------------------------------
  // Import collection
  // ---------------------------------------------------------------------------

  it("collects imports without duplicates", () => {
    const spec = makeSpec("root", {
      root: { type: "Flex", props: {}, children: ["b1", "b2"] },
      b1: { type: "Button", props: { label: "A" } },
      b2: { type: "Button", props: { label: "B" } },
    });
    const code = specToReact(spec);
    // Should only have one Button import line
    const importLines = code.split("\n").filter((l) => l.startsWith("import"));
    const buttonImports = importLines.filter((l) => l.includes("Button"));
    expect(buttonImports).toHaveLength(1);
  });

  it("collects imports from multiple component types", () => {
    const spec = makeSpec("root", {
      root: { type: "Stack", props: {}, children: ["btn", "badge"] },
      btn: { type: "Button", props: { label: "Go" } },
      badge: { type: "Badge", props: { text: "New" } },
    });
    const code = specToReact(spec);
    expect(code).toContain("import { Badge }");
    expect(code).toContain("import { Button }");
  });

  it("does not import for Text and Heading (they render as HTML)", () => {
    const spec = makeSpec("root", {
      root: { type: "Stack", props: {}, children: ["h", "t"] },
      h: { type: "Heading", props: { text: "Title", level: 1 } },
      t: { type: "Text", props: { content: "Body" } },
    });
    const code = specToReact(spec);
    expect(code).not.toContain("import { Heading");
    expect(code).not.toContain("import { Text");
  });

  // ---------------------------------------------------------------------------
  // Nested elements → correct indentation
  // ---------------------------------------------------------------------------

  it("produces correctly nested indentation", () => {
    const spec = makeSpec("card", {
      card: {
        type: "Card",
        props: { title: "Outer" },
        children: ["inner"],
      },
      inner: {
        type: "Card",
        props: { title: "Inner" },
        children: ["btn"],
      },
      btn: { type: "Button", props: { label: "Deep" } },
    });
    const code = specToReact(spec);
    // The inner card should be more indented than the outer
    const lines = code.split("\n");
    const outerCardLine = lines.find(
      (l) => l.trimStart().startsWith("<Card>") && l.includes("<Card>"),
    );
    const innerCardLine = lines.find(
      (l) => l.includes("<Card>") && l !== outerCardLine,
    );
    if (outerCardLine && innerCardLine) {
      const outerIndent =
        outerCardLine.length - outerCardLine.trimStart().length;
      const innerIndent =
        innerCardLine.length - innerCardLine.trimStart().length;
      expect(innerIndent).toBeGreaterThan(outerIndent);
    }
  });

  // ---------------------------------------------------------------------------
  // Import styles
  // ---------------------------------------------------------------------------

  it("generates registry-style imports by default", () => {
    const spec = makeSpec("b", {
      b: { type: "Button", props: { label: "Go" } },
    });
    const code = specToReact(spec);
    expect(code).toContain('from "@/registry/ui/button"');
  });

  it("generates package-style imports when requested", () => {
    const spec = makeSpec("b", {
      b: { type: "Button", props: { label: "Go" } },
    });
    const code = specToReact(spec, { importStyle: "package" });
    expect(code).toContain('from "@prototyperco/ui"');
  });

  it("uses custom import prefix", () => {
    const spec = makeSpec("b", {
      b: { type: "Button", props: { label: "Go" } },
    });
    const code = specToReact(spec, { importPrefix: "@/components/ui" });
    expect(code).toContain('from "@/components/ui/button"');
  });

  // ---------------------------------------------------------------------------
  // Unknown component fallback
  // ---------------------------------------------------------------------------

  it("handles unknown component types with generic rendering", () => {
    const spec = makeSpec("w", {
      w: { type: "CustomWidget", props: { color: "red" } },
    });
    const code = specToReact(spec);
    expect(code).toContain('<CustomWidget color="red" />');
    expect(code).toContain("import { CustomWidget }");
  });

  // ---------------------------------------------------------------------------
  // Missing element reference
  // ---------------------------------------------------------------------------

  it("skips missing child element references gracefully", () => {
    const spec = makeSpec("root", {
      root: { type: "Flex", props: {}, children: ["exists", "ghost"] },
      exists: { type: "Button", props: { label: "Here" } },
    });
    const code = specToReact(spec);
    expect(code).toContain("<Button>Here</Button>");
    // Should not crash, just skip the missing element
    expect(code).not.toContain("ghost");
  });
});
