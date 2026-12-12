import { describe, expect, it } from "vitest";
import { createToolcraftExternalStore, toolcraftReducer } from "../composition/public-state";
import { createToolcraftExternalStore as createAuthorityStore } from "./toolcraft-external-store";
import { createState } from "./reducer-test-utils";

const opacity = (value: number) => ({ type: "controls.setValue" as const, target: "selectedLayer.opacity", value });

describe("authored edit transactions", () => {
  it("publishes only the final committed state and retains the last valid preview after invalid input", () => {
    const store = createToolcraftExternalStore(createState());
    const edit = store.authoredEdits.begin(); edit.update(opacity(30));
    expect(() => edit.update(opacity(NaN))).toThrow();
    expect(() => edit.update({ ...opacity(30), value: "bad" })).toThrow();
    expect(store.getState().values["selectedLayer.opacity"]).toBe(30);
    const observed: unknown[] = [];
    store.subscribe(() => { if (!store.authoredEdits.isActive()) observed.push(store.getState().values["selectedLayer.opacity"]); });
    edit.end();
    expect(observed).toEqual([30]);
  });
  it("previews through normalization without writing capture or history, then commits one Undo", () => {
    const initial = createState();
    const store = createToolcraftExternalStore(initial);
    const edit = store.authoredEdits.begin();
    edit.update(opacity(20));
    edit.update(opacity(60));
    expect(store.getState().values["selectedLayer.opacity"]).toBe(60);
    expect(store.getCommittedState()).toBe(initial);
    expect(store.getState().history).toBe(initial.history);
    expect(edit.end()).toBe(true);
    expect(store.getCommittedState().values["selectedLayer.opacity"]).toBe(60);
    expect(store.getCommittedState().history.undo).toHaveLength(initial.history.undo.length + 1);
    store.dispatch({ type: "history.undo" });
    expect(store.getState().values).toEqual(initial.values);
    store.dispatch({ type: "history.redo" });
    expect(store.getState().values["selectedLayer.opacity"]).toBe(60);
  });

  it("cancels and retires a lease without overwriting another completed edit", () => {
    const store = createToolcraftExternalStore(createState());
    const edit = store.authoredEdits.begin();
    edit.update(opacity(20));
    store.dispatch(opacity(80));
    expect(edit.end()).toBe(false);
    expect(() => edit.update(opacity(40))).toThrow("retired");
    expect(store.getState().values["selectedLayer.opacity"]).toBe(80);
    expect(store.getState().history.undo).toHaveLength(1);
  });

  it("Undo consumes a live gesture, and Redo cannot race it", () => {
    const store = createToolcraftExternalStore(createState());
    store.dispatch(opacity(70));
    const baseline = store.getCommittedState();
    const edit = store.authoredEdits.begin();
    edit.update(opacity(30));
    expect(() => store.dispatch({ type: "history.redo" })).toThrow("active");
    store.dispatch({ type: "history.undo" });
    expect(store.getCommittedState()).toBe(baseline);
    expect(store.getState()).toBe(baseline);
    expect(edit.end()).toBe(false);
  });

  it("retains preview during playback and does not leak it through transient materialization", () => {
    const store = createToolcraftExternalStore(createState());
    const baseline = store.getCommittedState();
    const edit = store.authoredEdits.begin();
    edit.update(opacity(25));
    store.dispatchTransient({ type: "timeline.setCurrentTime", currentTimeSeconds: 2 });
    expect(store.getState().values["selectedLayer.opacity"]).toBe(25);
    store.commitTransient();
    expect(store.getCommittedState().values).toBe(baseline.values);
    edit.end();
    expect(store.getCommittedState().values["selectedLayer.opacity"]).toBe(25);
    expect(store.getCommittedState().history.undo).toHaveLength(1);
  });

  it("does not lose the final edit while playback is still transient", () => {
    const store = createToolcraftExternalStore(createState());
    const edit = store.authoredEdits.begin();
    edit.update(opacity(25));
    store.dispatchTransient({ type: "timeline.setCurrentTime", currentTimeSeconds: 2 });
    edit.end();
    expect(store.getCommittedState().values["selectedLayer.opacity"]).toBe(25);
    expect(store.getCommittedState().history.undo).toHaveLength(1);
    expect(store.hasTransient("playback")).toBe(true);
  });

  it("navigation and source replacement cancel previews", () => {
    const initial = createState();
    const store = createAuthorityStore(initial, toolcraftReducer);
    const first = store.authoredEdits.begin();
    first.update(opacity(20));
    store.dispatchTransient({ type: "canvas.setOffset", offset: { x: 40, y: 50 } });
    expect(first.end()).toBe(false);
    expect(store.getState().values).toBe(initial.values);
    const second = store.authoredEdits.begin();
    second.update(opacity(30));
    store.synchronize((state) => toolcraftReducer(state, opacity(70)));
    expect(second.end()).toBe(false);
    expect(store.getState().values["selectedLayer.opacity"]).toBe(70);
  });

  it("rejects a second lease and shared-authority previews, and owns submitted values", () => {
    const store = createToolcraftExternalStore(createState());
    const edit = store.authoredEdits.begin();
    expect(() => store.authoredEdits.begin()).toThrow("already active");
    const command = opacity(40);
    edit.update(command);
    command.value = 90;
    edit.end();
    expect(store.getCommittedState().values["selectedLayer.opacity"]).toBe(40);
    const shared = createAuthorityStore(createState(), toolcraftReducer, { beforeDispatch() {} });
    expect(() => shared.authoredEdits.begin()).toThrow("local runtime");
  });
});
