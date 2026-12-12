import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { SessionStore } from "../src/session/store.js";
import { readEvents } from "../src/session/ipc.js";
import type { Spec, ThemeParams } from "../src/session/types.js";
import { DEFAULT_SPEC, DEFAULT_THEME } from "../src/session/types.js";

/** Create a temporary directory for each test */
function makeTmpDir(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "prototyper-store-test-"));
}

describe("SessionStore", () => {
  let tmpDir: string;
  let store: SessionStore;

  beforeEach(() => {
    tmpDir = makeTmpDir();
    store = new SessionStore(tmpDir);
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  // -------------------------------------------------------------------------
  // create
  // -------------------------------------------------------------------------

  it("creates a session with defaults", () => {
    const session = store.create("My Design");
    expect(session.id).toBeTruthy();
    expect(session.name).toBe("My Design");
    expect(session.spec).toEqual(DEFAULT_SPEC);
    expect(session.theme).toEqual(DEFAULT_THEME);
    expect(session.themeCSS).toBe("");
    expect(session.revision).toBe(0);
    expect(session.history).toEqual([]);
    expect(session.createdAt).toBeTruthy();
    expect(session.updatedAt).toBeTruthy();
  });

  it("creates a session with custom spec", () => {
    const customSpec: Spec = {
      root: "box",
      elements: {
        box: { type: "Box", props: { className: "p-4" } },
      },
    };
    const session = store.create("Custom Spec", customSpec);
    expect(session.spec).toEqual(customSpec);
  });

  it("creates a session with custom theme", () => {
    const customTheme: ThemeParams = {
      hue: 180,
      chroma: 0.15,
      grayChroma: 0.005,
      radius: 8,
      font: "Inter",
    };
    const session = store.create("Custom Theme", undefined, customTheme);
    expect(session.theme).toEqual(customTheme);
  });

  // -------------------------------------------------------------------------
  // get
  // -------------------------------------------------------------------------

  it("get returns session by id", () => {
    const session = store.create("Test");
    const retrieved = store.get(session.id);
    expect(retrieved).toBeDefined();
    expect(retrieved!.id).toBe(session.id);
    expect(retrieved!.name).toBe("Test");
  });

  it("get returns undefined for missing id", () => {
    expect(store.get("nonexistent-id")).toBeUndefined();
  });

  // -------------------------------------------------------------------------
  // getActive / setActive
  // -------------------------------------------------------------------------

  it("getActive returns the active session", () => {
    const session = store.create("Active Test");
    const active = store.getActive();
    expect(active).toBeDefined();
    expect(active!.id).toBe(session.id);
  });

  it("setActive switches active session", () => {
    const s1 = store.create("First");
    const s2 = store.create("Second");

    // create() auto-activates, so s2 is active
    expect(store.getActive()!.id).toBe(s2.id);

    store.setActive(s1.id);
    expect(store.getActive()!.id).toBe(s1.id);
  });

  it("setActive throws for unknown id", () => {
    expect(() => store.setActive("nonexistent")).toThrow(
      "Session not found: nonexistent",
    );
  });

  // -------------------------------------------------------------------------
  // updateSpec
  // -------------------------------------------------------------------------

  it("updateSpec increments revision and pushes history", () => {
    const session = store.create("Spec Update Test");
    const originalSpec = structuredClone(session.spec);

    const newSpec: Spec = {
      root: "wrapper",
      elements: {
        wrapper: { type: "Box", props: { className: "flex" } },
      },
    };
    const updated = store.updateSpec(session.id, newSpec);

    expect(updated.revision).toBe(1);
    expect(updated.spec).toEqual(newSpec);
    expect(updated.history).toHaveLength(1);
    expect(updated.history[0].spec).toEqual(originalSpec);
    expect(updated.history[0].revision).toBe(0);
  });

  it("updateSpec caps history at 50", () => {
    const session = store.create("History Cap Test");

    for (let i = 0; i < 55; i++) {
      store.updateSpec(session.id, {
        root: "el",
        elements: {
          el: { type: "Box", props: { iteration: i } },
        },
      });
    }

    const result = store.get(session.id)!;
    expect(result.history).toHaveLength(50);
    expect(result.revision).toBe(55);
  });

  it("updateSpec stores patches in event", () => {
    const session = store.create("Patches Test");
    const patches = [
      {
        op: "replace" as const,
        path: "/elements/heading/props/children",
        value: "Updated",
      },
    ];

    store.updateSpec(
      session.id,
      {
        root: "container",
        elements: {
          container: {
            type: "Card",
            props: { className: "p-6" },
            children: ["heading"],
          },
          heading: {
            type: "Heading",
            props: { level: 2, children: "Updated" },
          },
        },
      },
      patches,
    );

    const events = readEvents(tmpDir, session.id);
    const specEvent = events.find((e) => e.type === "spec.updated");
    expect(specEvent).toBeDefined();
    expect(specEvent!.patches).toEqual(patches);
  });

  it("updateSpec throws for unknown id", () => {
    expect(() =>
      store.updateSpec("nonexistent", { root: "x", elements: {} }),
    ).toThrow("Session not found: nonexistent");
  });

  // -------------------------------------------------------------------------
  // updateTheme
  // -------------------------------------------------------------------------

  it("updateTheme updates theme params", () => {
    const session = store.create("Theme Update Test");
    const newTheme: ThemeParams = {
      hue: 120,
      chroma: 0.3,
      grayChroma: 0.02,
      radius: 12,
    };

    const updated = store.updateTheme(session.id, newTheme);
    expect(updated.theme).toEqual(newTheme);
    expect(updated.themeCSS).toBe("");
    expect(updated.revision).toBe(1);
  });

  it("updateTheme throws for unknown id", () => {
    expect(() =>
      store.updateTheme("nonexistent", { ...DEFAULT_THEME }),
    ).toThrow("Session not found: nonexistent");
  });

  // -------------------------------------------------------------------------
  // list
  // -------------------------------------------------------------------------

  it("list returns all sessions", () => {
    store.create("A");
    store.create("B");
    store.create("C");

    const sessions = store.list();
    expect(sessions).toHaveLength(3);
    const names = sessions.map((s) => s.name).sort();
    expect(names).toEqual(["A", "B", "C"]);
  });

  // -------------------------------------------------------------------------
  // close
  // -------------------------------------------------------------------------

  it("close removes session", () => {
    const session = store.create("Close Me");
    store.close(session.id);
    expect(store.get(session.id)).toBeUndefined();
  });

  it("close cleans up active pointer", () => {
    const session = store.create("Close Active");
    expect(store.getActive()).toBeDefined();

    store.close(session.id);
    expect(store.getActive()).toBeUndefined();
  });

  it("close is safe for nonexistent session", () => {
    expect(() => store.close("nonexistent")).not.toThrow();
  });

  // -------------------------------------------------------------------------
  // persist + restore
  // -------------------------------------------------------------------------

  it("persist and restore round-trip", () => {
    const s1 = store.create("First");
    store.create("Second");
    store.updateSpec(s1.id, {
      root: "updated",
      elements: {
        updated: { type: "Box", props: {} },
      },
    });

    // Create a new store pointed at the same directory
    const store2 = new SessionStore(tmpDir);
    store2.restore();

    expect(store2.list()).toHaveLength(2);
    const restored = store2.get(s1.id);
    expect(restored).toBeDefined();
    expect(restored!.name).toBe("First");
    expect(restored!.revision).toBe(1);
    expect(restored!.spec.root).toBe("updated");
  });

  it("restore reads active pointer", () => {
    const s1 = store.create("First");
    store.create("Second");
    store.setActive(s1.id);

    const store2 = new SessionStore(tmpDir);
    store2.restore();
    expect(store2.getActive()!.id).toBe(s1.id);
  });

  // -------------------------------------------------------------------------
  // Concurrency / edge cases
  // -------------------------------------------------------------------------

  it("concurrent updates don't corrupt", () => {
    const session = store.create("Concurrent");

    // Two rapid updates
    store.updateSpec(session.id, {
      root: "a",
      elements: { a: { type: "Box", props: { v: 1 } } },
    });
    store.updateSpec(session.id, {
      root: "b",
      elements: { b: { type: "Box", props: { v: 2 } } },
    });

    const result = store.get(session.id)!;
    expect(result.revision).toBe(2);
    expect(result.spec.root).toBe("b");
    expect(result.history).toHaveLength(2);
  });

  it("events are appended to JSONL", () => {
    const session = store.create("Events Test");
    store.updateSpec(session.id, {
      root: "x",
      elements: { x: { type: "Box", props: {} } },
    });

    const events = readEvents(tmpDir, session.id);
    expect(events.length).toBeGreaterThanOrEqual(2);

    const types = events.map((e) => e.type);
    expect(types).toContain("session.created");
    expect(types).toContain("spec.updated");
  });

  it("list returns empty array for fresh store", () => {
    expect(store.list()).toEqual([]);
  });

  it("getActive returns undefined for fresh store", () => {
    expect(store.getActive()).toBeUndefined();
  });
});
