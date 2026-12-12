import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { SessionStore } from "../src/session/store.js";
import { _setStore } from "../src/session/shared.js";
import { readEvents } from "../src/session/ipc.js";
import type { Spec } from "../src/session/types.js";

let tmpDir: string;
let store: SessionStore;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "e2e-multi-session-"));
  store = new SessionStore(tmpDir);
  _setStore(store);
});

afterEach(() => {
  _setStore(null);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

const specA: Spec = {
  root: "boxA",
  elements: {
    boxA: { type: "Card", props: { className: "session-a" } },
  },
};

const specB: Spec = {
  root: "boxB",
  elements: {
    boxB: { type: "Card", props: { className: "session-b" } },
  },
};

describe("E2E Multi-Session Isolation", () => {
  // -------------------------------------------------------------------------
  // 1. Create two sessions with different names
  // -------------------------------------------------------------------------

  it("create two sessions with different names", () => {
    const a = store.create("Session A");
    const b = store.create("Session B");

    expect(a.name).toBe("Session A");
    expect(b.name).toBe("Session B");
    expect(store.list()).toHaveLength(2);
  });

  // -------------------------------------------------------------------------
  // 2. Each session has unique id
  // -------------------------------------------------------------------------

  it("each session has unique id", () => {
    const a = store.create("Session A");
    const b = store.create("Session B");

    expect(a.id).not.toBe(b.id);
    expect(a.id).toBeTruthy();
    expect(b.id).toBeTruthy();
  });

  // -------------------------------------------------------------------------
  // 3. Update session A doesn't affect session B
  // -------------------------------------------------------------------------

  it("update session A does not affect session B", () => {
    const a = store.create("Session A", specA);
    const b = store.create("Session B", specB);

    const originalBSpec = structuredClone(b.spec);

    store.updateSpec(a.id, {
      root: "updatedA",
      elements: { updatedA: { type: "Box", props: { changed: true } } },
    });

    const bAfter = store.get(b.id)!;
    expect(bAfter.spec).toEqual(originalBSpec);
    expect(bAfter.revision).toBe(0);
    expect(bAfter.history).toHaveLength(0);
  });

  // -------------------------------------------------------------------------
  // 4. Update session B doesn't affect session A
  // -------------------------------------------------------------------------

  it("update session B does not affect session A", () => {
    const a = store.create("Session A", specA);
    const b = store.create("Session B", specB);

    const originalASpec = structuredClone(a.spec);

    store.updateSpec(b.id, {
      root: "updatedB",
      elements: { updatedB: { type: "Box", props: { changed: true } } },
    });

    const aAfter = store.get(a.id)!;
    expect(aAfter.spec).toEqual(originalASpec);
    expect(aAfter.revision).toBe(0);
    expect(aAfter.history).toHaveLength(0);
  });

  // -------------------------------------------------------------------------
  // 5. Close session A leaves session B intact
  // -------------------------------------------------------------------------

  it("close session A leaves session B intact", () => {
    const a = store.create("Session A", specA);
    const b = store.create("Session B", specB);

    store.close(a.id);

    expect(store.get(a.id)).toBeUndefined();
    expect(store.get(b.id)).toBeDefined();
    expect(store.get(b.id)!.name).toBe("Session B");
    expect(store.get(b.id)!.spec).toEqual(specB);
  });

  // -------------------------------------------------------------------------
  // 6. List shows both sessions, then only B after closing A
  // -------------------------------------------------------------------------

  it("list shows both sessions, then only B after closing A", () => {
    const a = store.create("Session A");
    const b = store.create("Session B");

    expect(store.list()).toHaveLength(2);
    const namesBefore = store
      .list()
      .map((s) => s.name)
      .sort();
    expect(namesBefore).toEqual(["Session A", "Session B"]);

    store.close(a.id);

    expect(store.list()).toHaveLength(1);
    expect(store.list()[0].name).toBe("Session B");
    expect(store.list()[0].id).toBe(b.id);
  });

  // -------------------------------------------------------------------------
  // 7. Active session switches correctly
  // -------------------------------------------------------------------------

  it("active session switches correctly", () => {
    const a = store.create("Session A");
    // create() auto-activates, so A is active
    expect(store.getActive()?.id).toBe(a.id);

    const b = store.create("Session B");
    // Now B is active
    expect(store.getActive()?.id).toBe(b.id);

    // Switch back to A
    store.setActive(a.id);
    expect(store.getActive()?.id).toBe(a.id);

    // Switch to B
    store.setActive(b.id);
    expect(store.getActive()?.id).toBe(b.id);
  });

  // -------------------------------------------------------------------------
  // 8. Sessions have independent revision counters
  // -------------------------------------------------------------------------

  it("sessions have independent revision counters", () => {
    const a = store.create("Session A", specA);
    const b = store.create("Session B", specB);

    // Update A three times
    for (let i = 0; i < 3; i++) {
      store.updateSpec(a.id, {
        root: "el",
        elements: { el: { type: "Box", props: { v: i } } },
      });
    }

    // Update B once
    store.updateSpec(b.id, {
      root: "el",
      elements: { el: { type: "Box", props: { v: 0 } } },
    });

    expect(store.get(a.id)!.revision).toBe(3);
    expect(store.get(b.id)!.revision).toBe(1);
  });

  // -------------------------------------------------------------------------
  // 9. Sessions have independent history stacks
  // -------------------------------------------------------------------------

  it("sessions have independent history stacks", () => {
    const a = store.create("Session A", specA);
    const b = store.create("Session B", specB);

    // Update A five times
    for (let i = 0; i < 5; i++) {
      store.updateSpec(a.id, {
        root: "el",
        elements: { el: { type: "Box", props: { iteration: i } } },
      });
    }

    // Update B twice
    for (let i = 0; i < 2; i++) {
      store.updateSpec(b.id, {
        root: "el",
        elements: { el: { type: "Box", props: { iteration: i } } },
      });
    }

    expect(store.get(a.id)!.history).toHaveLength(5);
    expect(store.get(b.id)!.history).toHaveLength(2);
  });

  // -------------------------------------------------------------------------
  // 10. Sessions have independent event files
  // -------------------------------------------------------------------------

  it("sessions have independent event files", () => {
    const a = store.create("Session A", specA);
    const b = store.create("Session B", specB);

    // Update A
    store.updateSpec(a.id, {
      root: "updated",
      elements: { updated: { type: "Box", props: {} } },
    });

    // Read events for both
    const eventsA = readEvents(tmpDir, a.id);
    const eventsB = readEvents(tmpDir, b.id);

    // A has created + spec.updated
    expect(eventsA.filter((e) => e.type === "spec.updated")).toHaveLength(1);
    // B has only created
    expect(eventsB.filter((e) => e.type === "spec.updated")).toHaveLength(0);

    // All events for A reference A's id
    for (const event of eventsA) {
      expect(event.sessionId).toBe(a.id);
    }
    // All events for B reference B's id
    for (const event of eventsB) {
      expect(event.sessionId).toBe(b.id);
    }
  });

  // -------------------------------------------------------------------------
  // 11. Closing active session does not affect other sessions
  // -------------------------------------------------------------------------

  it("closing active session leaves other sessions usable", () => {
    const a = store.create("Session A", specA);
    const b = store.create("Session B", specB);
    // B is active
    expect(store.getActive()?.id).toBe(b.id);

    // Close B (the active session)
    store.close(b.id);
    expect(store.getActive()).toBeUndefined();

    // A is still there and usable
    expect(store.get(a.id)).toBeDefined();
    store.setActive(a.id);
    expect(store.getActive()?.id).toBe(a.id);

    // Can still update A
    store.updateSpec(a.id, {
      root: "still-works",
      elements: { "still-works": { type: "Box", props: {} } },
    });
    expect(store.get(a.id)!.revision).toBe(1);
  });
});
