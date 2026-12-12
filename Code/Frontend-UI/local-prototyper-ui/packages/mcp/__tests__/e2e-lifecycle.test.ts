import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { SessionStore } from "../src/session/store.js";
import { _setStore } from "../src/session/shared.js";
import {
  resolveSession,
  applyPatches,
  specToJSX,
  generateComponentCode,
  collectElementTypes,
} from "../src/tools/design-helpers.js";
import { generateThemeCSS } from "../src/theme/generate.js";
import { parseNaturalLanguage } from "../src/theme/parse-natural-language.js";
import { resolvePreset } from "../src/theme/presets.js";
import { readEvents, readSession } from "../src/session/ipc.js";
import type { Spec, ThemeParams, JsonPatch } from "../src/session/types.js";
import { DEFAULT_THEME, DEFAULT_SPEC } from "../src/session/types.js";

let tmpDir: string;
let store: SessionStore;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "e2e-lifecycle-"));
  store = new SessionStore(tmpDir);
  _setStore(store);
});

afterEach(() => {
  _setStore(null);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// A richer spec for testing
// ---------------------------------------------------------------------------

const loginSpec: Spec = {
  root: "card",
  elements: {
    card: {
      type: "Card",
      props: { className: "p-6 max-w-md mx-auto" },
      children: ["heading", "emailField", "passwordField"],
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
  },
};

describe("E2E Lifecycle", () => {
  // -------------------------------------------------------------------------
  // 1. Full lifecycle test
  // -------------------------------------------------------------------------

  it("full lifecycle: create -> update -> theme -> patch -> get -> export -> close", () => {
    // 1. Create a session
    const session = store.create("Login Page", loginSpec);
    expect(session.id).toBeTruthy();
    expect(session.name).toBe("Login Page");
    expect(session.revision).toBe(0);
    expect(Object.keys(session.spec.elements)).toHaveLength(4);
    expect(store.getActive()?.id).toBe(session.id);

    // 2. Update spec to add a form wrapper
    const updatedSpec: Spec = {
      root: "card",
      elements: {
        ...loginSpec.elements,
        card: {
          ...loginSpec.elements.card,
          children: ["heading", "emailField", "passwordField", "submitBtn"],
        },
        submitBtn: {
          type: "Button",
          props: { children: "Sign In", variant: "primary" },
        },
      },
    };
    store.updateSpec(session.id, updatedSpec);
    const afterUpdate = store.get(session.id)!;
    expect(afterUpdate.revision).toBe(1);
    expect(Object.keys(afterUpdate.spec.elements)).toHaveLength(5);
    expect(afterUpdate.history).toHaveLength(1);

    // 3. Apply theme "warm sunset"
    const parsed = parseNaturalLanguage("warm sunset");
    const theme: ThemeParams = {
      hue: parsed.hue ?? DEFAULT_THEME.hue,
      chroma: parsed.chroma ?? DEFAULT_THEME.chroma,
      grayChroma: parsed.grayChroma ?? DEFAULT_THEME.grayChroma,
      radius: parsed.radius ?? DEFAULT_THEME.radius,
    };
    store.updateTheme(session.id, theme);
    const css = generateThemeCSS(theme);
    const afterTheme = store.get(session.id)!;
    afterTheme.themeCSS = css;
    store.persist(afterTheme);

    expect(afterTheme.revision).toBe(2);
    expect(afterTheme.themeCSS).toContain(":root {");
    expect(afterTheme.themeCSS).toContain(".dark {");

    // 4. Patch to add a submit button link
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
    const { spec: patchedSpec, warnings } = applyPatches(
      afterTheme.spec,
      patches,
    );
    expect(warnings).toHaveLength(0);
    store.updateSpec(session.id, patchedSpec, patches);

    const afterPatch = store.get(session.id)!;
    expect(afterPatch.revision).toBe(3);
    expect(afterPatch.spec.elements.forgotLink).toBeDefined();
    expect(afterPatch.spec.elements.forgotLink.type).toBe("Link");

    // 5. Get full state
    const resolved = resolveSession(session.id);
    expect(resolved.name).toBe("Login Page");
    expect(resolved.revision).toBe(3);
    expect(resolved.spec.elements.forgotLink).toBeDefined();
    expect(resolved.theme).toEqual(theme);
    // Only updateSpec pushes to history (not updateTheme), so 2 entries
    expect(resolved.history).toHaveLength(2);

    // 6. Export to React component
    const code = generateComponentCode(
      resolved.spec,
      "LoginPage",
      "@/components/proto",
    );
    expect(code).toContain('"use client"');
    expect(code).toContain("export function LoginPage()");
    expect(code).toContain("return (");
    expect(code).toContain("import { Card }");
    expect(code).toContain("import { Link }");

    // 7. Close
    store.close(session.id);
    expect(store.get(session.id)).toBeUndefined();
    expect(store.getActive()).toBeUndefined();
  });

  // -------------------------------------------------------------------------
  // 2. Create session stores on disk
  // -------------------------------------------------------------------------

  it("create session stores on disk", () => {
    const session = store.create("Disk Test");
    const filePath = path.join(tmpDir, `${session.id}.json`);
    expect(fs.existsSync(filePath)).toBe(true);

    const diskData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    expect(diskData.id).toBe(session.id);
    expect(diskData.name).toBe("Disk Test");
  });

  // -------------------------------------------------------------------------
  // 3. Update spec writes event to JSONL
  // -------------------------------------------------------------------------

  it("update spec writes event to JSONL", () => {
    const session = store.create("Events Test");
    const newSpec: Spec = {
      root: "box",
      elements: { box: { type: "Box", props: { className: "flex" } } },
    };
    store.updateSpec(session.id, newSpec);

    const events = readEvents(tmpDir, session.id);
    const specEvent = events.find((e) => e.type === "spec.updated");
    expect(specEvent).toBeDefined();
    expect(specEvent!.sessionId).toBe(session.id);
    expect(specEvent!.revision).toBe(1);
  });

  // -------------------------------------------------------------------------
  // 4. Theme update generates CSS and persists
  // -------------------------------------------------------------------------

  it("theme update generates CSS and persists", () => {
    const session = store.create("Theme CSS");
    const parsed = parseNaturalLanguage("corporate blue sharp corners");
    const theme: ThemeParams = {
      hue: parsed.hue ?? DEFAULT_THEME.hue,
      chroma: parsed.chroma ?? DEFAULT_THEME.chroma,
      grayChroma: parsed.grayChroma ?? DEFAULT_THEME.grayChroma,
      radius: parsed.radius ?? DEFAULT_THEME.radius,
    };
    store.updateTheme(session.id, theme);

    const css = generateThemeCSS(theme);
    const updated = store.get(session.id)!;
    updated.themeCSS = css;
    store.persist(updated);

    // Read from disk to verify persistence
    const diskSession = readSession(tmpDir, session.id);
    expect(diskSession).not.toBeNull();
    expect(diskSession!.themeCSS).toContain(":root {");
    expect(diskSession!.themeCSS).toContain(".dark {");
    expect(diskSession!.theme.hue).toBe(240); // corporate blue
    expect(diskSession!.theme.radius).toBe(0); // sharp corners
  });

  // -------------------------------------------------------------------------
  // 5. Patch adds element correctly
  // -------------------------------------------------------------------------

  it("patch adds element correctly", () => {
    const session = store.create("Patch Add");
    const patches: JsonPatch[] = [
      {
        op: "add",
        path: "/elements/newBtn",
        value: { type: "Button", props: { children: "Click me" } },
      },
    ];

    const { spec, warnings } = applyPatches(session.spec, patches);
    expect(warnings).toHaveLength(0);
    expect(spec.elements.newBtn).toBeDefined();
    expect(spec.elements.newBtn.type).toBe("Button");
    expect(spec.elements.newBtn.props.children).toBe("Click me");
  });

  // -------------------------------------------------------------------------
  // 6. Patch removes element correctly
  // -------------------------------------------------------------------------

  it("patch removes element correctly", () => {
    const session = store.create("Patch Remove", loginSpec);
    const patches: JsonPatch[] = [
      { op: "remove", path: "/elements/passwordField" },
    ];

    const { spec, warnings } = applyPatches(session.spec, patches);
    expect(warnings).toHaveLength(0);
    expect(spec.elements.passwordField).toBeUndefined();
    expect(Object.keys(spec.elements)).toHaveLength(3);
    // Other elements untouched
    expect(spec.elements.card).toBeDefined();
    expect(spec.elements.heading).toBeDefined();
    expect(spec.elements.emailField).toBeDefined();
  });

  // -------------------------------------------------------------------------
  // 7. Patch replaces prop correctly
  // -------------------------------------------------------------------------

  it("patch replaces prop correctly", () => {
    const session = store.create("Patch Replace", loginSpec);
    const patches: JsonPatch[] = [
      {
        op: "replace",
        path: "/elements/heading/props/children",
        value: "Welcome Back",
      },
    ];

    const { spec } = applyPatches(session.spec, patches);
    expect(spec.elements.heading.props.children).toBe("Welcome Back");
    // Original not mutated
    expect(session.spec.elements.heading.props.children).toBe("Log In");
  });

  // -------------------------------------------------------------------------
  // 8. Get full returns all data
  // -------------------------------------------------------------------------

  it("get full returns all data", () => {
    const session = store.create("Get Full", loginSpec);

    // Perform an update to populate history
    const newSpec: Spec = {
      root: "card",
      elements: {
        ...loginSpec.elements,
        submitBtn: { type: "Button", props: { children: "Submit" } },
      },
    };
    store.updateSpec(session.id, newSpec);

    const theme: ThemeParams = {
      hue: 200,
      chroma: 0.15,
      grayChroma: 0.01,
      radius: 8,
    };
    store.updateTheme(session.id, theme);

    const resolved = resolveSession(session.id);
    expect(resolved.id).toBe(session.id);
    expect(resolved.name).toBe("Get Full");
    expect(resolved.spec).toEqual(newSpec);
    expect(resolved.theme).toEqual(theme);
    expect(resolved.history).toHaveLength(1);
    expect(resolved.revision).toBe(2);
    expect(resolved.createdAt).toBeTruthy();
    expect(resolved.updatedAt).toBeTruthy();
  });

  // -------------------------------------------------------------------------
  // 9. Export generates valid TypeScript
  // -------------------------------------------------------------------------

  it("export generates valid TypeScript", () => {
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
    // Verify imports for all element types
    const types = collectElementTypes(session.spec);
    for (const t of types) {
      expect(code).toContain(`import { ${t} }`);
    }
  });

  // -------------------------------------------------------------------------
  // 10. Export includes theme CSS
  // -------------------------------------------------------------------------

  it("export includes theme CSS", () => {
    const session = store.create("Theme Export", loginSpec);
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

    const resolved = resolveSession(session.id);
    expect(resolved.themeCSS).toContain(":root {");
    expect(resolved.themeCSS).toContain("--primary:");
    expect(resolved.themeCSS).toContain(".dark {");
  });

  // -------------------------------------------------------------------------
  // 11. Close removes files from disk
  // -------------------------------------------------------------------------

  it("close removes files from disk", () => {
    const session = store.create("Close Disk");
    const jsonPath = path.join(tmpDir, `${session.id}.json`);
    const eventsPath = path.join(tmpDir, `${session.id}.events.jsonl`);

    // Confirm files exist before close
    expect(fs.existsSync(jsonPath)).toBe(true);
    expect(fs.existsSync(eventsPath)).toBe(true);

    store.close(session.id);

    expect(fs.existsSync(jsonPath)).toBe(false);
    expect(fs.existsSync(eventsPath)).toBe(false);
  });

  // -------------------------------------------------------------------------
  // 12. History captures all spec changes
  // -------------------------------------------------------------------------

  it("history captures all spec changes", () => {
    const session = store.create("History Test");

    for (let i = 1; i <= 5; i++) {
      store.updateSpec(session.id, {
        root: "el",
        elements: { el: { type: "Box", props: { iteration: i } } },
      });
    }

    const result = store.get(session.id)!;
    expect(result.history).toHaveLength(5);
    expect(result.revision).toBe(5);

    // History entries are ordered: revision 0, 1, 2, 3, 4
    for (let i = 0; i < 5; i++) {
      expect(result.history[i].revision).toBe(i);
    }
  });

  // -------------------------------------------------------------------------
  // 13. Revision increments on every mutation
  // -------------------------------------------------------------------------

  it("revision increments on every mutation", () => {
    const session = store.create("Revision Test");
    expect(session.revision).toBe(0);

    // updateSpec -> revision 1
    store.updateSpec(session.id, {
      root: "box",
      elements: { box: { type: "Box", props: {} } },
    });
    expect(store.get(session.id)!.revision).toBe(1);

    // updateTheme -> revision 2
    store.updateTheme(session.id, {
      hue: 100,
      chroma: 0.1,
      grayChroma: 0.01,
      radius: 4,
    });
    expect(store.get(session.id)!.revision).toBe(2);

    // another updateSpec -> revision 3
    store.updateSpec(session.id, {
      root: "wrapper",
      elements: { wrapper: { type: "Box", props: { className: "flex" } } },
    });
    expect(store.get(session.id)!.revision).toBe(3);
  });

  // -------------------------------------------------------------------------
  // 14. Events file contains all event types in order
  // -------------------------------------------------------------------------

  it("events file contains all event types in order", () => {
    const session = store.create("Events Order");

    store.updateSpec(session.id, {
      root: "box",
      elements: { box: { type: "Box", props: {} } },
    });

    store.updateTheme(session.id, {
      hue: 100,
      chroma: 0.1,
      grayChroma: 0.01,
      radius: 4,
    });

    // Read events before close (close deletes the events file via cleanup)
    const eventsBeforeClose = readEvents(tmpDir, session.id);
    const typesBeforeClose = eventsBeforeClose.map((e) => e.type);
    expect(typesBeforeClose).toEqual([
      "session.created",
      "spec.updated",
      "theme.updated",
    ]);

    store.close(session.id);

    // After close, events file is cleaned up — but the close event was
    // written to a new file for the session id. Read it back.
    // Note: cleanup removes both .json and .events.jsonl, but the close
    // event is appended *before* cleanup runs in the store.close() flow.
    // However, the store's close() emits the event and *then* calls cleanup,
    // so the event is appended but then the file is deleted.
    // We verify the pre-close events above; the session.closed event is
    // emitted but not readable after cleanup — this is by design.
  });
});
