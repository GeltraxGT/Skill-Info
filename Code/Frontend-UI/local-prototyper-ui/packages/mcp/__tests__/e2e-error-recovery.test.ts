import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { SessionStore } from "../src/session/store.js";
import { _setStore } from "../src/session/shared.js";
import { resolveSession, applyPatches } from "../src/tools/design-helpers.js";
import { parseNaturalLanguage } from "../src/theme/parse-natural-language.js";
import { readSession, readActivePointer } from "../src/session/ipc.js";
import type { Spec, JsonPatch } from "../src/session/types.js";
import { DEFAULT_SPEC, DEFAULT_THEME } from "../src/session/types.js";

let tmpDir: string;
let store: SessionStore;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "e2e-error-recovery-"));
  store = new SessionStore(tmpDir);
  _setStore(store);
});

afterEach(() => {
  _setStore(null);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

describe("E2E Error Recovery", () => {
  // -------------------------------------------------------------------------
  // 1. updateSpec on nonexistent session throws
  // -------------------------------------------------------------------------

  it("updateSpec on nonexistent session throws", () => {
    expect(() =>
      store.updateSpec("nonexistent-id", { root: "x", elements: {} }),
    ).toThrow("Session not found: nonexistent-id");
  });

  // -------------------------------------------------------------------------
  // 2. updateSpec on closed session throws
  // -------------------------------------------------------------------------

  it("updateSpec on closed session throws", () => {
    const session = store.create("Close Then Update");
    store.close(session.id);

    expect(() =>
      store.updateSpec(session.id, { root: "x", elements: {} }),
    ).toThrow(`Session not found: ${session.id}`);
  });

  // -------------------------------------------------------------------------
  // 3. Get on nonexistent session throws via resolveSession
  // -------------------------------------------------------------------------

  it("resolveSession with nonexistent id throws", () => {
    expect(() => resolveSession("fake-id-that-does-not-exist")).toThrow(
      "Session not found: fake-id-that-does-not-exist",
    );
  });

  // -------------------------------------------------------------------------
  // 4. resolveSession with no active session throws
  // -------------------------------------------------------------------------

  it("resolveSession with no active session and no id throws", () => {
    expect(() => resolveSession()).toThrow(
      "No active session. Create one with design_create first.",
    );
  });

  // -------------------------------------------------------------------------
  // 5. applyPatches with invalid path returns warning
  // -------------------------------------------------------------------------

  it("applyPatches with unsupported path returns warning", () => {
    const spec: Spec = {
      root: "box",
      elements: { box: { type: "Box", props: { className: "flex" } } },
    };

    const patches: JsonPatch[] = [
      { op: "add", path: "/unknownTopLevel/foo", value: "bar" },
    ];

    const { spec: patched, warnings } = applyPatches(spec, patches);
    expect(warnings.length).toBeGreaterThan(0);
    expect(warnings[0]).toContain("Unsupported path");
    // Original spec structure preserved
    expect(patched.root).toBe("box");
  });

  // -------------------------------------------------------------------------
  // 6. applyPatches with unknown element returns warning
  // -------------------------------------------------------------------------

  it("applyPatches with unknown element in prop path returns warning", () => {
    const spec: Spec = {
      root: "box",
      elements: { box: { type: "Box", props: {} } },
    };

    const patches: JsonPatch[] = [
      {
        op: "replace",
        path: "/elements/nonexistent/props/className",
        value: "modified",
      },
    ];

    const { warnings } = applyPatches(spec, patches);
    expect(warnings.length).toBeGreaterThan(0);
    expect(warnings[0]).toContain("Element not found");
  });

  // -------------------------------------------------------------------------
  // 7. parseNaturalLanguage with empty string returns empty ParsedTheme
  // -------------------------------------------------------------------------

  it("parseNaturalLanguage with empty string returns empty ParsedTheme", () => {
    const result = parseNaturalLanguage("");
    expect(result).toEqual({});
  });

  // -------------------------------------------------------------------------
  // 8. parseNaturalLanguage with gibberish returns empty ParsedTheme
  // -------------------------------------------------------------------------

  it("parseNaturalLanguage with gibberish returns empty ParsedTheme", () => {
    const result = parseNaturalLanguage("xyzzy plugh qwerty asdf");
    expect(result).toEqual({});
  });

  // -------------------------------------------------------------------------
  // 9. Session store restores after re-creation
  // -------------------------------------------------------------------------

  it("session store restores after re-creation", () => {
    const s1 = store.create("First");
    const s2 = store.create("Second");

    // Update s1 to make it non-default
    store.updateSpec(s1.id, {
      root: "updated",
      elements: { updated: { type: "Box", props: { value: 42 } } },
    });
    store.setActive(s1.id);

    // Create a new store pointing at the same directory
    const store2 = new SessionStore(tmpDir);
    store2.restore();

    expect(store2.list()).toHaveLength(2);

    const restored1 = store2.get(s1.id);
    expect(restored1).toBeDefined();
    expect(restored1!.name).toBe("First");
    expect(restored1!.revision).toBe(1);
    expect(restored1!.spec.root).toBe("updated");

    const restored2 = store2.get(s2.id);
    expect(restored2).toBeDefined();
    expect(restored2!.name).toBe("Second");

    // Active pointer also restored
    expect(store2.getActive()?.id).toBe(s1.id);
  });

  // -------------------------------------------------------------------------
  // 10. Sessions dir recreation
  // -------------------------------------------------------------------------

  it("sessions dir recreation after removal", () => {
    const session = store.create("Before Delete");
    expect(fs.existsSync(tmpDir)).toBe(true);

    // Remove the entire directory
    fs.rmSync(tmpDir, { recursive: true, force: true });
    expect(fs.existsSync(tmpDir)).toBe(false);

    // Creating a new store should recreate the directory
    const store2 = new SessionStore(tmpDir);
    expect(fs.existsSync(tmpDir)).toBe(true);

    // The new store is empty since the data was deleted
    store2.restore();
    expect(store2.list()).toHaveLength(0);

    // But it should work fine for new sessions
    const newSession = store2.create("After Recreate");
    expect(newSession.id).toBeTruthy();
    expect(store2.list()).toHaveLength(1);
  });

  // -------------------------------------------------------------------------
  // 11. Concurrent rapid updates succeed
  // -------------------------------------------------------------------------

  it("concurrent rapid updates succeed", () => {
    const session = store.create("Rapid Updates");

    for (let i = 1; i <= 10; i++) {
      store.updateSpec(session.id, {
        root: "el",
        elements: { el: { type: "Box", props: { iteration: i } } },
      });
    }

    const result = store.get(session.id)!;
    expect(result.revision).toBe(10);
    expect(result.history).toHaveLength(10);
    expect(result.spec.elements.el.props.iteration).toBe(10);

    // Verify disk state is consistent
    const diskSession = readSession(tmpDir, session.id);
    expect(diskSession).not.toBeNull();
    expect(diskSession!.revision).toBe(10);
  });

  // -------------------------------------------------------------------------
  // 12. updateTheme on nonexistent session throws
  // -------------------------------------------------------------------------

  it("updateTheme on nonexistent session throws", () => {
    expect(() =>
      store.updateTheme("nonexistent-id", { ...DEFAULT_THEME }),
    ).toThrow("Session not found: nonexistent-id");
  });

  // -------------------------------------------------------------------------
  // 13. setActive on nonexistent session throws
  // -------------------------------------------------------------------------

  it("setActive on nonexistent session throws", () => {
    expect(() => store.setActive("nonexistent-id")).toThrow(
      "Session not found: nonexistent-id",
    );
  });

  // -------------------------------------------------------------------------
  // 14. Close on nonexistent session is safe
  // -------------------------------------------------------------------------

  it("close on nonexistent session does not throw", () => {
    expect(() => store.close("nonexistent-id")).not.toThrow();
  });

  // -------------------------------------------------------------------------
  // 15. Patch to remove /root warns
  // -------------------------------------------------------------------------

  it("patch to remove /root returns warning", () => {
    const spec: Spec = {
      root: "box",
      elements: { box: { type: "Box", props: {} } },
    };

    const patches: JsonPatch[] = [{ op: "remove", path: "/root" }];

    const { warnings } = applyPatches(spec, patches);
    expect(warnings.length).toBeGreaterThan(0);
    expect(warnings[0]).toContain("Cannot remove /root");
  });

  // -------------------------------------------------------------------------
  // 16. Deep unsupported path in elements returns warning
  // -------------------------------------------------------------------------

  it("deeply nested unsupported path returns warning", () => {
    const spec: Spec = {
      root: "box",
      elements: { box: { type: "Box", props: { style: { color: "red" } } } },
    };

    const patches: JsonPatch[] = [
      { op: "replace", path: "/elements/box/props/style/color", value: "blue" },
    ];

    const { warnings } = applyPatches(spec, patches);
    expect(warnings.length).toBeGreaterThan(0);
  });
});
