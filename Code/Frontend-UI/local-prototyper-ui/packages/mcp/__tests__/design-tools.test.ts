import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { SessionStore } from "../src/session/store.js";
import { generateThemeCSS } from "../src/theme/generate.js";
import { parseNaturalLanguage } from "../src/theme/parse-natural-language.js";
import { resolvePreset } from "../src/theme/presets.js";
import type { Spec, ThemeParams, JsonPatch } from "../src/session/types.js";
import { DEFAULT_THEME, DEFAULT_SPEC } from "../src/session/types.js";
import {
  requireBridgeSessionId,
  resolveSession,
  toPascalCase,
  toKebabCase,
  applyPatches,
  specToJSX,
  collectElementTypes,
  generateComponentCode,
} from "../src/tools/design-helpers.js";
import { _setStore } from "../src/session/shared.js";

// ---------------------------------------------------------------------------
// Setup: temp dir + store for each test, wired into the shared singleton
// ---------------------------------------------------------------------------

let tmpDir: string;
let store: SessionStore;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "design-tools-test-"));
  store = new SessionStore(tmpDir);
  _setStore(store);
});

afterEach(() => {
  _setStore(null);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// Test helper: a richer spec for testing
// ---------------------------------------------------------------------------

const loginSpec: Spec = {
  root: "card",
  elements: {
    card: {
      type: "Card",
      props: { className: "p-6 max-w-md mx-auto" },
      children: ["heading", "emailField", "passwordField", "submitBtn"],
    },
    heading: {
      type: "Heading",
      props: { level: 2, children: "Log In" },
    },
    emailField: {
      type: "TextField",
      props: { label: "Email", type: "email", placeholder: "you@example.com" },
    },
    passwordField: {
      type: "TextField",
      props: { label: "Password", type: "password" },
    },
    submitBtn: {
      type: "Button",
      props: { children: "Sign In", variant: "primary" },
    },
  },
};

// ============================================================================
// design_create
// ============================================================================

describe("design_create", () => {
  it("creates a session with name and returns id + previewUrl", () => {
    const session = store.create("Login Page");
    expect(session.id).toBeTruthy();
    expect(session.name).toBe("Login Page");
    expect(session.revision).toBe(0);

    const previewUrl = `http://localhost:4321/?session=${session.id}`;
    expect(previewUrl).toContain(session.id);
  });

  it("creates a session with custom spec", () => {
    const session = store.create("Login", loginSpec);
    expect(session.spec).toEqual(loginSpec);
    expect(Object.keys(session.spec.elements)).toHaveLength(5);
  });

  it("creates a session with custom theme", () => {
    const theme: ThemeParams = {
      hue: 200,
      chroma: 0.15,
      grayChroma: 0.008,
      radius: 12,
      font: "Inter",
    };
    const session = store.create("Themed", undefined, theme);
    expect(session.theme).toEqual(theme);
  });

  it("creates a session with description", () => {
    const session = store.create("Login Page");
    session.description = "A login form with email and password";
    store.persist(session);

    const retrieved = store.get(session.id)!;
    expect(retrieved.description).toBe("A login form with email and password");
  });

  it("sets new session as active automatically", () => {
    const session = store.create("Active Test");
    expect(store.getActive()?.id).toBe(session.id);
  });
});

// ============================================================================
// design_update
// ============================================================================

describe("design_update", () => {
  it("replaces the full spec", () => {
    const session = store.create("Update Test");
    const newSpec: Spec = {
      root: "box",
      elements: {
        box: { type: "Box", props: { className: "flex gap-4" } },
      },
    };
    const updated = store.updateSpec(session.id, newSpec);
    expect(updated.spec).toEqual(newSpec);
    expect(updated.revision).toBe(1);
  });

  it("applies JSON patches: add element", () => {
    const session = store.create("Patch Add", loginSpec);

    const patches: JsonPatch[] = [
      {
        op: "add",
        path: "/elements/forgotLink",
        value: {
          type: "Link",
          props: { children: "Forgot password?", href: "/reset" },
        },
      },
    ];

    const { spec, warnings } = applyPatches(session.spec, patches);
    expect(spec.elements.forgotLink).toBeDefined();
    expect(spec.elements.forgotLink.type).toBe("Link");
    expect(warnings).toHaveLength(0);

    store.updateSpec(session.id, spec, patches);
    const updated = store.get(session.id)!;
    expect(updated.revision).toBe(1);
    expect(updated.spec.elements.forgotLink).toBeDefined();
  });

  it("applies JSON patches: remove element", () => {
    const session = store.create("Patch Remove", loginSpec);

    const patches: JsonPatch[] = [
      { op: "remove", path: "/elements/passwordField" },
    ];

    const { spec } = applyPatches(session.spec, patches);
    expect(spec.elements.passwordField).toBeUndefined();
    expect(Object.keys(spec.elements)).toHaveLength(4);
  });

  it("applies JSON patches: replace prop", () => {
    const session = store.create("Patch Replace Prop", loginSpec);

    const patches: JsonPatch[] = [
      {
        op: "replace",
        path: "/elements/heading/props/children",
        value: "Welcome Back",
      },
    ];

    const { spec } = applyPatches(session.spec, patches);
    expect(spec.elements.heading.props.children).toBe("Welcome Back");
  });

  it("returns warning for unsupported path", () => {
    const session = store.create("Patch Warning", loginSpec);

    const patches: JsonPatch[] = [
      {
        op: "add",
        path: "/elements/heading/props/style/color",
        value: "red",
      },
    ];

    const { warnings } = applyPatches(session.spec, patches);
    expect(warnings.length).toBeGreaterThan(0);
  });

  it("falls back to active session when no sessionId provided", () => {
    const s1 = store.create("First");
    store.create("Second"); // becomes active
    store.setActive(s1.id);

    const active = resolveSession();
    expect(active.id).toBe(s1.id);
  });

  it("throws when no active session and no sessionId", () => {
    // Fresh store, no sessions
    expect(() => resolveSession()).toThrow(
      "No active session. Create one with design_create first.",
    );
  });

  it("requireBridgeSessionId rejects missing ids", () => {
    expect(() => requireBridgeSessionId(undefined, "design_get")).toThrow(
      "Bridge-backed design_get requires an explicit sessionId. Call design_create first and pass the returned sessionId.",
    );
  });

  it("requireBridgeSessionId passes through explicit ids", () => {
    expect(requireBridgeSessionId("sess-123", "design_get")).toBe("sess-123");
  });

  it("applies patches to children array", () => {
    const session = store.create("Patch Children", loginSpec);
    const patches: JsonPatch[] = [
      {
        op: "replace",
        path: "/elements/card/children",
        value: ["heading", "submitBtn"],
      },
    ];
    const { spec } = applyPatches(session.spec, patches);
    expect(spec.elements.card.children).toEqual(["heading", "submitBtn"]);
  });

  it("applies patches to /root", () => {
    const session = store.create("Patch Root", loginSpec);
    const patches: JsonPatch[] = [
      { op: "replace", path: "/root", value: "heading" },
    ];
    const { spec } = applyPatches(session.spec, patches);
    expect(spec.root).toBe("heading");
  });
});

// ============================================================================
// design_theme
// ============================================================================

describe("design_theme", () => {
  it('NL "warm sunset colors" sets correct hue', () => {
    const parsed = parseNaturalLanguage("warm sunset colors");
    // "warm" matches first with hue 40 (or "sunset" with 30)
    expect(parsed.hue).toBeDefined();
    expect(parsed.hue! >= 20 && parsed.hue! <= 50).toBe(true);
  });

  it("explicit params override NL-parsed values", () => {
    const session = store.create("Theme Override");

    // Start with current session theme
    let theme: ThemeParams = { ...session.theme };

    // Parse NL
    const parsed = parseNaturalLanguage("blue rounded");
    if (parsed.hue !== undefined) theme.hue = parsed.hue;
    if (parsed.radius !== undefined) theme.radius = parsed.radius;

    // Explicit override
    const explicitHue = 100;
    theme.hue = explicitHue;

    expect(theme.hue).toBe(100); // explicit wins over NL blue (240)
  });

  it('preset "vibrant" applies preset values', () => {
    const preset = resolvePreset("vibrant");
    expect(preset).toBeDefined();
    expect(preset!.hue).toBe(290);
    expect(preset!.chroma).toBe(0.2);
    expect(preset!.radius).toBe(12);
  });

  it("generates CSS from theme params", () => {
    const css = generateThemeCSS(DEFAULT_THEME);
    expect(css).toContain(":root {");
    expect(css).toContain(".dark {");
    expect(css).toContain("--primary:");
    expect(css).toContain("--background:");
  });

  it("updates theme on session and generates CSS", () => {
    const session = store.create("Theme CSS");
    const theme: ThemeParams = {
      hue: 200,
      chroma: 0.15,
      grayChroma: 0.01,
      radius: 8,
    };

    store.updateTheme(session.id, theme);
    const css = generateThemeCSS(theme);
    const updated = store.get(session.id)!;
    updated.themeCSS = css;
    store.persist(updated);

    const final = store.get(session.id)!;
    expect(final.themeCSS).toContain(":root {");
    expect(final.theme.hue).toBe(200);
  });

  it("NL + preset detection uses preset as base", () => {
    const parsed = parseNaturalLanguage("vibrant preset");
    expect(parsed.preset).toBe("vibrant");

    const preset = resolvePreset(parsed.preset!);
    expect(preset).toBeDefined();
    expect(preset!.hue).toBe(290);
  });
});

// ============================================================================
// design_get
// ============================================================================

describe("design_get", () => {
  it("summary level returns expected fields", () => {
    const session = store.create("Get Summary", loginSpec);
    const resolved = resolveSession(session.id);

    const summary = {
      id: resolved.id,
      name: resolved.name,
      revision: resolved.revision,
      componentCount: Object.keys(resolved.spec.elements).length,
      elementNames: Object.keys(resolved.spec.elements),
      theme: resolved.theme,
    };

    expect(summary.id).toBe(session.id);
    expect(summary.name).toBe("Get Summary");
    expect(summary.componentCount).toBe(5);
    expect(summary.elementNames).toContain("card");
    expect(summary.elementNames).toContain("submitBtn");
    expect(summary.theme).toEqual(DEFAULT_THEME);
  });

  it("full level includes spec and themeCSS", () => {
    const session = store.create("Get Full", loginSpec);
    const resolved = resolveSession(session.id);

    expect(resolved.spec).toEqual(loginSpec);
    expect(resolved.themeCSS).toBeDefined();
    // themeCSS is empty by default since store.create doesn't generate it
    expect(typeof resolved.themeCSS).toBe("string");
  });

  it("spec-only returns just the spec", () => {
    const session = store.create("Spec Only", loginSpec);
    const resolved = resolveSession(session.id);

    const result = { spec: resolved.spec };
    expect(result.spec).toEqual(loginSpec);
    expect(result).not.toHaveProperty("theme");
  });

  it("theme-only returns theme and themeCSS", () => {
    const session = store.create("Theme Only");
    const resolved = resolveSession(session.id);

    const result = {
      theme: resolved.theme,
      themeCSS: resolved.themeCSS,
    };
    expect(result.theme).toEqual(DEFAULT_THEME);
    expect(typeof result.themeCSS).toBe("string");
  });
});

// ============================================================================
// design_export
// ============================================================================

describe("design_export", () => {
  it("generates valid React component code", () => {
    store.create("Login Form", loginSpec);
    const session = resolveSession();

    const code = generateComponentCode(
      session.spec,
      "LoginForm",
      "@/components/proto",
    );

    expect(code).toContain('"use client"');
    expect(code).toContain("export function LoginForm()");
    expect(code).toContain("return (");
  });

  it("includes imports for all element types", () => {
    store.create("Login Imports", loginSpec);
    const session = resolveSession();

    const code = generateComponentCode(
      session.spec,
      "LoginForm",
      "@/components/proto",
    );

    expect(code).toContain('import { Card } from "@/components/proto/card"');
    expect(code).toContain(
      'import { Heading } from "@/components/proto/heading"',
    );
    expect(code).toContain(
      'import { TextField } from "@/components/proto/text-field"',
    );
    expect(code).toContain(
      'import { Button } from "@/components/proto/button"',
    );
  });

  it("uses custom component name", () => {
    store.create("My Auth Page", loginSpec);
    const session = resolveSession();

    const code = generateComponentCode(
      session.spec,
      "AuthPage",
      "@/components/proto",
    );

    expect(code).toContain("export function AuthPage()");
  });

  it("includeTheme generates CSS", () => {
    store.create("Theme Export", loginSpec);
    const session = resolveSession();

    const themeCSS = generateThemeCSS(session.theme);
    expect(themeCSS).toContain(":root {");
    expect(themeCSS).toContain(".dark {");
  });

  it("collects unique element types from spec", () => {
    const types = collectElementTypes(loginSpec);
    expect(types).toContain("Card");
    expect(types).toContain("Heading");
    expect(types).toContain("TextField");
    expect(types).toContain("Button");
    expect(types).toHaveLength(4);
  });
});

// ============================================================================
// design_list
// ============================================================================

describe("design_list", () => {
  it("returns all sessions with metadata", () => {
    const s1 = store.create("First");
    const s2 = store.create("Second");

    const sessions = store.list();
    expect(sessions).toHaveLength(2);

    const names = sessions.map((s) => s.name).sort();
    expect(names).toEqual(["First", "Second"]);

    // Check active
    const active = store.getActive();
    expect(active?.id).toBe(s2.id); // last created is active

    // Verify metadata
    for (const s of sessions) {
      expect(s.id).toBeTruthy();
      expect(s.revision).toBe(0);
      expect(s.createdAt).toBeTruthy();
      expect(s.updatedAt).toBeTruthy();
      expect(Object.keys(s.spec.elements).length).toBeGreaterThan(0);
    }
  });

  it("returns empty when no sessions", () => {
    const sessions = store.list();
    expect(sessions).toEqual([]);
    expect(store.getActive()).toBeUndefined();
  });
});

// ============================================================================
// design_close
// ============================================================================

describe("design_close", () => {
  it("removes session from store", () => {
    const session = store.create("Close Me");
    expect(store.get(session.id)).toBeDefined();

    store.close(session.id);
    expect(store.get(session.id)).toBeUndefined();
  });

  it("with exportFirst returns code before closing", () => {
    const session = store.create("Export Before Close", loginSpec);

    // Generate export
    const name = toPascalCase(session.name);
    const code = generateComponentCode(
      session.spec,
      name,
      "@/components/proto",
    );
    const themeCSS = generateThemeCSS(session.theme);

    expect(code).toContain("export function ExportBeforeClose()");
    expect(themeCSS).toContain(":root {");

    // Now close
    store.close(session.id);
    expect(store.get(session.id)).toBeUndefined();
  });

  it("clears active pointer when closing active session", () => {
    const session = store.create("Active Close");
    expect(store.getActive()?.id).toBe(session.id);

    store.close(session.id);
    expect(store.getActive()).toBeUndefined();
  });
});

// ============================================================================
// Lifecycle integration test
// ============================================================================

describe("lifecycle", () => {
  it("create -> update -> theme -> get -> export -> close", () => {
    // 1. Create
    const session = store.create("Full Lifecycle", loginSpec);
    expect(session.revision).toBe(0);
    expect(Object.keys(session.spec.elements)).toHaveLength(5);

    // 2. Update with patches
    const patches: JsonPatch[] = [
      {
        op: "add",
        path: "/elements/forgotLink",
        value: {
          type: "Link",
          props: { children: "Forgot password?", href: "/reset" },
        },
      },
      {
        op: "replace",
        path: "/elements/heading/props/children",
        value: "Welcome Back",
      },
    ];
    const { spec: patched } = applyPatches(session.spec, patches);
    store.updateSpec(session.id, patched, patches);

    const afterUpdate = store.get(session.id)!;
    expect(afterUpdate.revision).toBe(1);
    expect(Object.keys(afterUpdate.spec.elements)).toHaveLength(6);
    expect(afterUpdate.spec.elements.heading.props.children).toBe(
      "Welcome Back",
    );
    expect(afterUpdate.spec.elements.forgotLink).toBeDefined();

    // 3. Theme
    const theme: ThemeParams = {
      hue: 200,
      chroma: 0.15,
      grayChroma: 0.01,
      radius: 8,
    };
    store.updateTheme(session.id, theme);
    const css = generateThemeCSS(theme);
    const afterTheme = store.get(session.id)!;
    afterTheme.themeCSS = css;
    store.persist(afterTheme);

    expect(afterTheme.revision).toBe(2);
    expect(afterTheme.theme.hue).toBe(200);
    expect(afterTheme.themeCSS).toContain(":root {");

    // 4. Get
    const resolved = resolveSession(session.id);
    expect(resolved.name).toBe("Full Lifecycle");
    expect(resolved.revision).toBe(2);

    // 5. Export
    const code = generateComponentCode(
      resolved.spec,
      "FullLifecycle",
      "@/components/proto",
    );
    expect(code).toContain("export function FullLifecycle()");
    expect(code).toContain("import { Link }");

    // 6. Close
    store.close(session.id);
    expect(store.get(session.id)).toBeUndefined();
  });

  it("active session fallback works across operations", () => {
    // Create sets active
    const session = store.create("Fallback Test", loginSpec);
    expect(store.getActive()?.id).toBe(session.id);

    // resolveSession() without id falls back to active
    const resolved = resolveSession();
    expect(resolved.id).toBe(session.id);

    // Update without explicit id uses active
    const patches: JsonPatch[] = [
      {
        op: "replace",
        path: "/elements/heading/props/children",
        value: "Updated via fallback",
      },
    ];
    const { spec: patched } = applyPatches(resolved.spec, patches);
    store.updateSpec(resolved.id, patched, patches);

    const updated = resolveSession();
    expect(updated.spec.elements.heading.props.children).toBe(
      "Updated via fallback",
    );
  });

  it("missing session returns error for explicit id", () => {
    expect(() => resolveSession("nonexistent-uuid")).toThrow(
      "Session not found: nonexistent-uuid",
    );
  });
});

// ============================================================================
// Helper unit tests
// ============================================================================

describe("design-helpers", () => {
  describe("toPascalCase", () => {
    it('converts "Login Page" to "LoginPage"', () => {
      expect(toPascalCase("Login Page")).toBe("LoginPage");
    });
    it('converts "my-form" to "MyForm"', () => {
      expect(toPascalCase("my-form")).toBe("MyForm");
    });
    it('converts "hello_world" to "HelloWorld"', () => {
      expect(toPascalCase("hello_world")).toBe("HelloWorld");
    });
    it("handles single word", () => {
      expect(toPascalCase("button")).toBe("Button");
    });
  });

  describe("toKebabCase", () => {
    it('converts "Card" to "card"', () => {
      expect(toKebabCase("Card")).toBe("card");
    });
    it('converts "NumberField" to "number-field"', () => {
      expect(toKebabCase("NumberField")).toBe("number-field");
    });
    it('converts "TextField" to "text-field"', () => {
      expect(toKebabCase("TextField")).toBe("text-field");
    });
  });

  describe("specToJSX", () => {
    it("renders a simple element with text children", () => {
      const spec: Spec = {
        root: "heading",
        elements: {
          heading: {
            type: "Heading",
            props: { level: 2, children: "Hello" },
          },
        },
      };
      const jsx = specToJSX(spec);
      expect(jsx).toContain("<Heading");
      expect(jsx).toContain("Hello");
      expect(jsx).toContain("</Heading>");
    });

    it("renders self-closing element with no children", () => {
      const spec: Spec = {
        root: "divider",
        elements: {
          divider: { type: "Separator", props: {} },
        },
      };
      const jsx = specToJSX(spec);
      expect(jsx).toContain("<Separator />");
    });

    it("renders nested elements", () => {
      const spec: Spec = {
        root: "card",
        elements: {
          card: {
            type: "Card",
            props: { className: "p-4" },
            children: ["title"],
          },
          title: {
            type: "Heading",
            props: { children: "Title" },
          },
        },
      };
      const jsx = specToJSX(spec);
      expect(jsx).toContain("<Card");
      expect(jsx).toContain("<Heading");
      expect(jsx).toContain("</Card>");
    });
  });

  describe("applyPatches", () => {
    it("handles state patches", () => {
      const spec: Spec = {
        root: "box",
        elements: { box: { type: "Box", props: {} } },
        state: { count: 0 },
      };

      const { spec: patched } = applyPatches(spec, [
        { op: "replace", path: "/state/count", value: 5 },
      ]);
      expect(patched.state!.count).toBe(5);
    });

    it("handles adding state when none exists", () => {
      const spec: Spec = {
        root: "box",
        elements: { box: { type: "Box", props: {} } },
      };

      const { spec: patched } = applyPatches(spec, [
        { op: "add", path: "/state/isOpen", value: true },
      ]);
      expect(patched.state!.isOpen).toBe(true);
    });

    it("handles element type change", () => {
      const spec: Spec = {
        root: "btn",
        elements: { btn: { type: "Button", props: { children: "Click" } } },
      };

      const { spec: patched } = applyPatches(spec, [
        { op: "replace", path: "/elements/btn/type", value: "Link" },
      ]);
      expect(patched.elements.btn.type).toBe("Link");
    });

    it("warns about missing element on prop patch", () => {
      const spec: Spec = {
        root: "box",
        elements: { box: { type: "Box", props: {} } },
      };

      const { warnings } = applyPatches(spec, [
        {
          op: "replace",
          path: "/elements/missing/props/foo",
          value: "bar",
        },
      ]);
      expect(warnings).toHaveLength(1);
      expect(warnings[0]).toContain("Element not found");
    });

    it("does not mutate the original spec", () => {
      const spec: Spec = {
        root: "box",
        elements: {
          box: { type: "Box", props: { className: "original" } },
        },
      };

      const { spec: patched } = applyPatches(spec, [
        {
          op: "replace",
          path: "/elements/box/props/className",
          value: "modified",
        },
      ]);

      expect(spec.elements.box.props.className).toBe("original");
      expect(patched.elements.box.props.className).toBe("modified");
    });
  });

  describe("collectElementTypes", () => {
    it("returns unique sorted types", () => {
      const spec: Spec = {
        root: "card",
        elements: {
          card: { type: "Card", props: {}, children: ["a", "b"] },
          a: { type: "Button", props: {} },
          b: { type: "Button", props: {} },
        },
      };
      const types = collectElementTypes(spec);
      expect(types).toEqual(["Button", "Card"]);
    });
  });
});
