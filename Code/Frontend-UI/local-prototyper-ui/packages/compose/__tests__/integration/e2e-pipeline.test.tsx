import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { z } from "zod";

// Core imports
import {
  createStreamCompiler,
  createStateStore,
  evaluateVisibility,
  resolveElementProps,
  getSpecStats,
  validateSpec,
  autoFixSpec,
  collectUsedComponents,
  collectStatePaths,
  collectActions,
  findElements,
  findOrphanedElements,
  getAncestors,
  createMixedStreamParser,
  actionBinding,
  visibility,
} from "../../src/core";
import type {
  Spec,
  ActionBinding as ActionBindingType,
  JsonPatch,
} from "../../src/core";

// React imports
import { Renderer } from "../../src/react/renderer";
import type {
  ComponentRegistry,
  ComponentRenderProps,
} from "../../src/react/renderer";

// Catalog imports
import {
  defineCatalog,
  defineComponent,
  defineAction,
  buildSystemPrompt,
  buildUserPrompt,
  createSpecBuilder,
} from "../../src/catalog";

// Codegen imports
import { specToJSX } from "../../src/codegen";

// Server imports
import { createStreamUIHandler } from "../../src/server/handler";

// =============================================================================
// Shared test component registry
// =============================================================================

const TestText = ({ props }: ComponentRenderProps) => (
  <span data-testid={(props.testId as string) ?? "text"}>
    {props.content as string}
  </span>
);

const TestButton = ({ props, emit }: ComponentRenderProps) => (
  <button
    data-testid={(props.testId as string) ?? "button"}
    onClick={(e) => emit("click", e.nativeEvent)}
  >
    {props.label as string}
  </button>
);

const TestContainer = ({ props, children }: ComponentRenderProps) => (
  <div data-testid={(props.testId as string) ?? "container"}>{children}</div>
);

const testRegistry: ComponentRegistry = {
  Text: TestText,
  Button: TestButton,
  Container: TestContainer,
  Card: TestContainer,
};

// =============================================================================
// Shared catalog
// =============================================================================

function createTestCatalog() {
  return defineCatalog({
    components: {
      Text: defineComponent({
        description: "Displays text content",
        props: z.object({
          content: z.string().optional(),
          testId: z.string().optional(),
        }),
      }),
      Button: defineComponent({
        description: "A clickable button",
        props: z.object({
          label: z.string(),
          variant: z.enum(["primary", "secondary"]).optional(),
          testId: z.string().optional(),
        }),
        events: ["click"],
      }),
      Container: defineComponent({
        description: "A layout container",
        props: z.object({
          testId: z.string().optional(),
        }),
        slots: ["children"],
      }),
      Card: defineComponent({
        description: "A card container",
        props: z.object({
          title: z.string().optional(),
          testId: z.string().optional(),
        }),
        slots: ["children"],
      }),
    },
    actions: {
      submitForm: defineAction({
        description: "Submit form data",
        params: z.object({
          formId: z.string().optional(),
        }),
      }),
    },
  });
}

// =============================================================================
// Helper: build JSONL patches as a chunk string
// =============================================================================

function patchChunk(patches: JsonPatch[]): string {
  return patches.map((p) => JSON.stringify(p)).join("\n") + "\n";
}

// =============================================================================
// Test 1: Full streaming pipeline: compiler -> Renderer -> DOM
// =============================================================================

describe("E2E Pipeline", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("1. full streaming pipeline: compiler -> Renderer -> DOM", () => {
    // Step 1: Stream JSONL patches through the compiler
    const compiler = createStreamCompiler();

    const patches: JsonPatch[] = [
      { op: "add", path: "/root", value: "card" },
      {
        op: "add",
        path: "/elements/card",
        value: {
          type: "Card",
          props: { testId: "card" },
          children: ["txt", "btn"],
        },
      },
      {
        op: "add",
        path: "/elements/txt",
        value: { type: "Text", props: { content: "Hello", testId: "txt" } },
      },
      {
        op: "add",
        path: "/elements/btn",
        value: {
          type: "Button",
          props: { label: "Click", testId: "btn" },
          on: {
            click: { action: "setState", params: { path: "/count", value: 1 } },
          },
        },
      },
      { op: "add", path: "/state", value: { count: 0 } },
    ];

    const spec = compiler.push(patchChunk(patches));
    expect(spec).not.toBeNull();

    // Step 2: Validate the spec structure
    const stats = getSpecStats(spec!);
    expect(stats.elementCount).toBe(3);
    expect(stats.componentTypes).toBe(3);

    // Step 3: Render to DOM via Renderer
    render(<Renderer spec={spec!} registry={testRegistry} />);
    expect(screen.getByTestId("card")).toBeTruthy();
    expect(screen.getByTestId("txt")).toHaveTextContent("Hello");
    expect(screen.getByTestId("btn")).toHaveTextContent("Click");
  });

  // ===========================================================================
  // Test 2: Multi-action + state: press fires two actions, both state changes applied
  // ===========================================================================

  it("2. multi-action + state: two actions both execute on click", () => {
    const order: string[] = [];
    const handler1 = vi.fn(() => {
      order.push("first");
      return Promise.resolve();
    });
    const handler2 = vi.fn(() => {
      order.push("second");
      return Promise.resolve();
    });

    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Container",
          props: { testId: "wrapper" },
          children: ["btn"],
        },
        btn: {
          type: "Button",
          props: { label: "Go", testId: "btn" },
          on: {
            click: [{ action: "first" }, { action: "second" }],
          },
        },
      },
      state: { count: 0 },
    };

    // Modules: core/types, react/renderer, core/actions
    render(
      <Renderer
        spec={spec}
        registry={testRegistry}
        handlers={{ first: handler1, second: handler2 }}
      />,
    );

    fireEvent.click(screen.getByTestId("btn"));
    expect(handler1).toHaveBeenCalledTimes(1);
    expect(handler2).toHaveBeenCalledTimes(1);
    expect(order).toEqual(["first", "second"]);

    // Also verify via analysis that we can detect these actions in the spec
    const actions = collectActions(spec);
    expect(actions.has("first")).toBe(true);
    expect(actions.has("second")).toBe(true);
  });

  // ===========================================================================
  // Test 3: Watch + cascading state
  // ===========================================================================

  it("3. watch + cascading state: changing path A triggers watch that updates path B", async () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Container",
          props: { testId: "wrapper" },
          children: ["btn", "txt"],
          // Watch /source; when it changes, set /derived
          watch: {
            "/source": {
              action: "setState",
              params: { path: "/derived", value: "cascaded" },
            },
          },
        },
        btn: {
          type: "Button",
          props: { label: "Trigger", testId: "btn" },
          on: {
            click: {
              action: "setState",
              params: { path: "/source", value: "changed" },
            },
          },
        },
        txt: {
          type: "Text",
          props: { content: { $state: "/derived" }, testId: "txt" },
        },
      },
      state: { source: "initial", derived: "none" },
    };

    // Verify analysis detects watch
    const stats = getSpecStats(spec);
    expect(stats.hasWatch).toBe(true);

    // Render and trigger state change
    render(<Renderer spec={spec} registry={testRegistry} />);

    // Initially shows "none"
    expect(screen.getByTestId("txt")).toHaveTextContent("none");

    // Click triggers setState on /source, which the watch should cascade to /derived
    await act(async () => {
      fireEvent.click(screen.getByTestId("btn"));
      // Allow microtask for watch to fire
      await new Promise((r) => setTimeout(r, 50));
    });

    expect(screen.getByTestId("txt")).toHaveTextContent("cascaded");
  });

  // ===========================================================================
  // Test 4: Visibility + $state expression: toggle state shows/hides element
  // ===========================================================================

  it("4. visibility + $state expression: toggle shows/hides element", async () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Container",
          props: { testId: "wrapper" },
          children: ["toggle", "conditional"],
        },
        toggle: {
          type: "Button",
          props: { label: "Toggle", testId: "toggle" },
          on: {
            click: { action: "toggleState", params: { path: "/visible" } },
          },
        },
        conditional: {
          type: "Text",
          props: { content: "I am visible", testId: "conditionalText" },
          visible: { $state: "/visible" },
        },
      },
      state: { visible: false },
    };

    // Verify analysis detects visibility
    const stats = getSpecStats(spec);
    expect(stats.hasVisibility).toBe(true);

    // Also test evaluateVisibility directly (core module)
    expect(
      evaluateVisibility(
        { $state: "/visible" },
        { stateModel: { visible: false } },
      ),
    ).toBe(false);
    expect(
      evaluateVisibility(
        { $state: "/visible" },
        { stateModel: { visible: true } },
      ),
    ).toBe(true);

    render(<Renderer spec={spec} registry={testRegistry} />);

    // Initially hidden
    expect(screen.queryByTestId("conditionalText")).toBeNull();

    // Click toggles /visible to true
    await act(async () => {
      fireEvent.click(screen.getByTestId("toggle"));
      await new Promise((r) => setTimeout(r, 10));
    });

    expect(screen.getByTestId("conditionalText")).toHaveTextContent(
      "I am visible",
    );
  });

  // ===========================================================================
  // Test 5: Repeat + item binding: array state -> rendered list -> add item
  // ===========================================================================

  it("5. repeat + item binding: array state renders list, add item updates DOM", async () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Container",
          props: { testId: "wrapper" },
          children: ["list", "addBtn"],
        },
        list: {
          type: "Container",
          props: { testId: "list" },
          repeat: { source: "/items", itemKey: "id" },
          children: ["item"],
        },
        item: {
          type: "Text",
          props: { content: { $item: "name" }, testId: { $item: "id" } },
        },
        addBtn: {
          type: "Button",
          props: { label: "Add", testId: "add" },
          on: {
            click: {
              action: "pushState",
              params: { path: "/items", value: { id: "c", name: "Charlie" } },
            },
          },
        },
      },
      state: {
        items: [
          { id: "a", name: "Alice" },
          { id: "b", name: "Bob" },
        ],
      },
    };

    // Verify analysis detects repeat
    const stats = getSpecStats(spec);
    expect(stats.hasRepeat).toBe(true);

    // Verify state paths are collected
    const paths = collectStatePaths(spec);
    expect(paths.has("/items")).toBe(true);

    render(<Renderer spec={spec} registry={testRegistry} />);

    // Initial items rendered
    expect(screen.getByTestId("a")).toHaveTextContent("Alice");
    expect(screen.getByTestId("b")).toHaveTextContent("Bob");

    // Add an item
    await act(async () => {
      fireEvent.click(screen.getByTestId("add"));
      await new Promise((r) => setTimeout(r, 10));
    });

    expect(screen.getByTestId("c")).toHaveTextContent("Charlie");
  });

  // ===========================================================================
  // Test 6: Codegen roundtrip: spec -> specToJSX -> verify output
  // ===========================================================================

  it("6. codegen roundtrip: spec -> specToJSX -> verify output contains components", () => {
    const catalog = createTestCatalog();
    const builder = createSpecBuilder(catalog);

    const cardEl = builder.element(
      "card",
      "Card",
      { title: "Form" },
      {
        children: ["btn"],
      },
    );
    const btnEl = builder.element(
      "btn",
      "Button",
      { label: "Submit" },
      {
        on: {
          click: {
            action: "setState",
            params: { path: "/submitted", value: true },
          },
        },
      },
    );

    const spec = builder.spec(
      "card",
      {
        [cardEl.key]: cardEl.element,
        [btnEl.key]: btnEl.element,
      },
      { submitted: false },
    );

    // Validate
    const validation = catalog.validate(spec);
    expect(validation.valid).toBe(true);

    // Generate JSX
    const jsx = specToJSX(spec);

    // Verify output includes component names and structure
    expect(jsx).toContain("Card");
    expect(jsx).toContain("Button");
    expect(jsx).toContain("Submit");
    expect(jsx).toContain("useState");
    expect(jsx).toContain("setSubmitted");

    // Stats should match
    const stats = getSpecStats(spec);
    expect(stats.elementCount).toBe(2);
    expect(stats.componentTypes).toBe(2);
  });

  // ===========================================================================
  // Test 7: Analysis accuracy: getSpecStats counts match manual inspection
  // ===========================================================================

  it("7. analysis accuracy: getSpecStats counts match manual inspection", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Container",
          props: {},
          children: ["a", "b"],
        },
        a: {
          type: "Button",
          props: { label: "A" },
          on: {
            click: { action: "setState", params: { path: "/x", value: 1 } },
          },
          visible: { $state: "/show" },
        },
        b: {
          type: "Text",
          props: { content: { $state: "/message" } },
          repeat: { source: "/items" },
          children: ["c"],
          watch: {
            "/trigger": { action: "notify" },
          },
        },
        c: {
          type: "Text",
          props: { content: "nested" },
        },
        orphan: {
          type: "Button",
          props: { label: "Orphan" },
        },
      },
      state: { show: true, message: "hi", items: [], trigger: "" },
    };

    const stats = getSpecStats(spec);
    // 5 elements total (including orphan)
    expect(stats.elementCount).toBe(5);
    // Container, Button, Text = 3 types (reachable tree only for componentTypes)
    expect(stats.componentTypes).toBe(3);
    // maxDepth: root(0) -> a/b(1) -> c(2)
    expect(stats.maxDepth).toBe(2);
    expect(stats.hasRepeat).toBe(true);
    expect(stats.hasWatch).toBe(true);
    expect(stats.hasVisibility).toBe(true);

    // Cross-check with dedicated helpers
    const components = collectUsedComponents(spec);
    expect(components.size).toBe(3); // only reachable
    expect(components.has("Container")).toBe(true);

    const actions = collectActions(spec);
    expect(actions.has("setState")).toBe(true);
    expect(actions.has("notify")).toBe(true);

    const paths = collectStatePaths(spec);
    expect(paths.has("/show")).toBe(true);
    expect(paths.has("/message")).toBe(true);
    expect(paths.has("/items")).toBe(true);
    expect(paths.has("/trigger")).toBe(true);
    // /x is a string value inside params, not a $state expression — collectStatePaths won't find it
    // but the action "setState" IS collected by collectActions

    const orphans = findOrphanedElements(spec);
    expect(orphans).toContain("orphan");

    const ancestors = getAncestors(spec, "c");
    expect(ancestors).toEqual(["root", "b"]);

    const buttons = findElements(spec, (el) => el.type === "Button");
    // Only reachable Button (a), orphan is not traversed
    expect(buttons.length).toBe(1);
    expect(buttons[0]!.key).toBe("a");
  });

  // ===========================================================================
  // Test 8: Validation + auto-fix: broken spec -> validateSpec -> autoFixSpec -> clean
  // ===========================================================================

  it("8. validation + auto-fix: broken spec fixed automatically", () => {
    const brokenSpec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Container",
          props: {
            testId: "root",
            // Misplaced keys inside props
            visible: { $state: "/show" },
            on: { click: { action: "doSomething" } },
          },
          children: ["exists", "ghost"],
        },
        exists: {
          type: "Text",
          props: { content: "I exist" },
        },
        // "ghost" is referenced but not defined
      },
    };

    // Step 1: Validate — should find issues
    const result = validateSpec(brokenSpec);
    expect(result.valid).toBe(false);
    expect(result.issues.some((i) => i.code === "missing-child")).toBe(true);
    expect(result.issues.some((i) => i.code === "misplaced-visible")).toBe(
      true,
    );
    expect(result.issues.some((i) => i.code === "misplaced-on")).toBe(true);

    // Step 2: Auto-fix
    const { spec: fixed, fixes } = autoFixSpec(brokenSpec);
    expect(fixes.length).toBeGreaterThan(0);
    expect(fixes.some((f) => f.includes("visible"))).toBe(true);
    expect(fixes.some((f) => f.includes("ghost"))).toBe(true);

    // Step 3: Re-validate — should be clean
    const revalidated = validateSpec(fixed);
    expect(revalidated.valid).toBe(true);

    // Step 4: Verify autofix moved visible to element level and removed dead child
    expect(fixed.elements.root.visible).toEqual({ $state: "/show" });
    expect(fixed.elements.root.on).toEqual({
      click: { action: "doSomething" },
    });
    expect(fixed.elements.root.children).toEqual(["exists"]);
    expect(
      (fixed.elements.root.props as Record<string, unknown>).visible,
    ).toBeUndefined();
    expect(
      (fixed.elements.root.props as Record<string, unknown>).on,
    ).toBeUndefined();

    // Step 5: Render the fixed spec (with state so visibility evaluates to true)
    const fixedWithState: Spec = { ...fixed, state: { show: true } };
    render(<Renderer spec={fixedWithState} registry={testRegistry} />);
    expect(screen.getByText("I exist")).toBeTruthy();
  });

  // ===========================================================================
  // Test 9: Streaming simulator roundtrip: spec -> patches -> compiler -> same spec
  // ===========================================================================

  it("9. streaming roundtrip: build spec, convert to patches, recompile to same structure", () => {
    const original: Spec = {
      root: "main",
      elements: {
        main: {
          type: "Container",
          props: { testId: "main" },
          children: ["title", "action"],
        },
        title: {
          type: "Text",
          props: { content: "Title" },
        },
        action: {
          type: "Button",
          props: { label: "Act" },
          on: { click: { action: "submitForm" } },
        },
      },
      state: { formData: "" },
    };

    // Convert spec to a series of add patches (simulating what an LLM would output)
    const patches: JsonPatch[] = [
      { op: "add", path: "/root", value: original.root },
      { op: "add", path: "/state", value: original.state },
    ];
    for (const [key, element] of Object.entries(original.elements)) {
      patches.push({ op: "add", path: `/elements/${key}`, value: element });
    }

    // Feed through compiler
    const compiler = createStreamCompiler();
    const result = compiler.push(patchChunk(patches));
    expect(result).not.toBeNull();

    // Verify reconstructed spec matches
    expect(result!.root).toBe(original.root);
    expect(Object.keys(result!.elements).sort()).toEqual(
      Object.keys(original.elements).sort(),
    );
    for (const [key, element] of Object.entries(original.elements)) {
      expect(result!.elements[key]!.type).toBe(element.type);
      expect(result!.elements[key]!.props).toEqual(element.props);
    }

    // Validate reconstructed spec
    const validation = validateSpec(result!);
    expect(validation.valid).toBe(true);

    // Analyze matches
    const stats = getSpecStats(result!);
    expect(stats.elementCount).toBe(3);
  });

  // ===========================================================================
  // Test 10: Mixed stream: text + JSONL interleaved -> parser captures both
  // ===========================================================================

  it("10. mixed stream: text + JSONL interleaved correctly parsed", () => {
    const textChunks: string[] = [];
    const patchList: JsonPatch[] = [];

    const parser = createMixedStreamParser({
      onText: (text) => textChunks.push(text),
      onPatch: (patch) => patchList.push(patch),
    });

    // Simulate mixed content from an LLM
    const stream = [
      "Here's a login form for you:\n",
      "```spec\n",
      '{"op":"add","path":"/root","value":"card"}\n',
      '{"op":"add","path":"/elements/card","value":{"type":"Card","props":{"title":"Login"}}}\n',
      "```\n",
      "I've created a card component for you.\n",
    ];

    for (const chunk of stream) {
      parser.push(chunk);
    }
    parser.flush();

    // Verify text was captured (non-patch lines)
    expect(textChunks.some((t) => t.includes("login form"))).toBe(true);
    expect(textChunks.some((t) => t.includes("card component"))).toBe(true);

    // Verify patches were extracted
    expect(patchList.length).toBe(2);
    expect(patchList[0]!.op).toBe("add");
    expect(patchList[0]!.path).toBe("/root");

    // Feed patches through compiler to verify they work end-to-end
    const compiler = createStreamCompiler();
    for (const patch of patchList) {
      compiler.push(JSON.stringify(patch) + "\n");
    }
    const spec = compiler.getSpec();
    expect(spec).not.toBeNull();
    expect(spec!.root).toBe("card");
    expect(spec!.elements.card.type).toBe("Card");
  });

  // ===========================================================================
  // Test 11: StreamUI renders all built-in component types without error
  // ===========================================================================

  it("11. renderer handles all test component types without error", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Container",
          props: { testId: "root" },
          children: ["text", "button", "card"],
        },
        text: {
          type: "Text",
          props: { content: "Hello", testId: "text" },
        },
        button: {
          type: "Button",
          props: { label: "Click me", testId: "button" },
          on: {
            click: {
              action: "setState",
              params: { path: "/clicked", value: true },
            },
          },
        },
        card: {
          type: "Card",
          props: { testId: "card" },
          children: ["nested"],
        },
        nested: {
          type: "Text",
          props: { content: "Nested", testId: "nested" },
        },
      },
      state: { clicked: false },
    };

    // Validate before rendering
    const validation = validateSpec(spec);
    expect(validation.valid).toBe(true);

    // Render
    render(<Renderer spec={spec} registry={testRegistry} />);
    expect(screen.getByTestId("root")).toBeTruthy();
    expect(screen.getByTestId("text")).toHaveTextContent("Hello");
    expect(screen.getByTestId("button")).toHaveTextContent("Click me");
    expect(screen.getByTestId("card")).toBeTruthy();
    expect(screen.getByTestId("nested")).toHaveTextContent("Nested");

    // Stats
    const stats = getSpecStats(spec);
    expect(stats.elementCount).toBe(5);
    expect(stats.componentTypes).toBe(4); // Container, Text, Button, Card (Card is a distinct type in the spec)
  });

  // ===========================================================================
  // Test 12: Error boundary with unknown component
  // ===========================================================================

  it("12. error boundary: unknown component renders null without crashing", () => {
    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Container",
          props: { testId: "root" },
          children: ["known", "unknown"],
        },
        known: {
          type: "Text",
          props: { content: "I work", testId: "known" },
        },
        unknown: {
          type: "NonExistentWidget",
          props: { foo: "bar" },
        },
      },
    };

    // Suppress console.warn for the unknown component
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    // Should not throw
    render(<Renderer spec={spec} registry={testRegistry} />);

    // Known component still renders
    expect(screen.getByTestId("known")).toHaveTextContent("I work");

    // validateSpec detects this with a catalog
    const catalog = createTestCatalog();
    const validation = validateSpec(spec, catalog);
    expect(validation.issues.some((i) => i.code === "unknown-component")).toBe(
      true,
    );

    warnSpy.mockRestore();
  });

  // ===========================================================================
  // Test 13: Server handler request validation pipeline (mock fetch)
  // ===========================================================================

  it("13. server handler validates request body and returns proper errors", async () => {
    const originalFetch = globalThis.fetch;
    const mockFetch = vi.fn();
    globalThis.fetch = mockFetch;

    try {
      const handler = createStreamUIHandler({
        provider: "anthropic",
        apiKey: "test-key",
      });

      // Missing body
      const req1 = new Request("http://localhost/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "not json",
      });
      const res1 = await handler(req1);
      expect(res1.status).toBe(400);

      // Missing prompt
      const req2 = new Request("http://localhost/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const res2 = await handler(req2);
      expect(res2.status).toBe(400);
      const body2 = (await res2.json()) as { error: string };
      expect(body2.error).toContain("prompt");

      // Empty prompt
      const req3 = new Request("http://localhost/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: "   " }),
      });
      const res3 = await handler(req3);
      expect(res3.status).toBe(400);

      // Test with missing API key
      const handlerNoKey = createStreamUIHandler({
        provider: "anthropic",
      });
      // Clear env
      const origKey = process.env.ANTHROPIC_API_KEY;
      delete process.env.ANTHROPIC_API_KEY;

      const req4 = new Request("http://localhost/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: "Build a form" }),
      });
      const res4 = await handlerNoKey(req4);
      expect(res4.status).toBe(401);

      if (origKey) process.env.ANTHROPIC_API_KEY = origKey;
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  // ===========================================================================
  // Test 14: Prompt generation consistency: catalog prompt includes all components
  // ===========================================================================

  it("14. prompt generation: system prompt includes all catalog components and actions", () => {
    const catalog = createTestCatalog();

    // Build system prompt (catalog + prompt module)
    const systemPrompt = buildSystemPrompt(catalog, { mode: "generate" });

    // All component names should appear
    for (const name of catalog.componentNames()) {
      expect(systemPrompt).toContain(name);
    }

    // All action names should appear
    for (const name of catalog.actionNames()) {
      expect(systemPrompt).toContain(name);
    }

    // Should contain key structural elements
    expect(systemPrompt).toContain("JSONL");
    expect(systemPrompt).toContain("AVAILABLE COMPONENTS");

    // Build user prompt with a current spec for refinement
    const existingSpec: Spec = {
      root: "card",
      elements: {
        card: { type: "Card", props: { title: "Test" } },
      },
    };

    const userPrompt = buildUserPrompt("Add a button", {
      currentSpec: existingSpec,
    });
    expect(userPrompt).toContain("Add a button");
    expect(userPrompt).toContain("Test"); // existing spec content

    // Validate spec against the catalog
    const validation = catalog.validate(existingSpec);
    expect(validation.valid).toBe(true);
  });

  // ===========================================================================
  // Test 15: Backward compat: single ActionBinding (non-array) still works
  // ===========================================================================

  it("15. backward compat: single ActionBinding (non-array) renders and executes", () => {
    const handler = vi.fn();

    const spec: Spec = {
      root: "root",
      elements: {
        root: {
          type: "Container",
          props: { testId: "root" },
          children: ["btn"],
        },
        btn: {
          type: "Button",
          props: { label: "Solo", testId: "btn" },
          on: {
            click: { action: "doStuff", params: { key: "val" } },
          },
        },
      },
    };

    // Verify type assignability
    const binding: ActionBindingType = {
      action: "doStuff",
      params: { key: "val" },
    };
    const on: Record<string, ActionBindingType | ActionBindingType[]> = {
      click: binding,
    };
    expect(on.click).toBe(binding);

    // Render and execute
    render(
      <Renderer
        spec={spec}
        registry={testRegistry}
        handlers={{ doStuff: handler }}
      />,
    );

    fireEvent.click(screen.getByTestId("btn"));
    expect(handler).toHaveBeenCalledTimes(1);

    // Codegen should also work
    const jsx = specToJSX(spec);
    expect(jsx).toContain("onClick");

    // Validate
    const result = validateSpec(spec);
    expect(result.valid).toBe(true);

    // Analysis
    const actions = collectActions(spec);
    expect(actions.has("doStuff")).toBe(true);
  });
});
