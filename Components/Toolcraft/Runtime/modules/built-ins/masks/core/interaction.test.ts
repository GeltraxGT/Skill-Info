import { describe, expect, it } from "vitest";
import { defineToolcraft } from "../../../../schema/define-toolcraft";
import { createProductBaseFixture } from "../../../../schema/resolve-toolcraft-product-definition.test-support";
import { createToolcraftExternalStore, createToolcraftState } from "../../../../composition/public-state";
import { masksModule } from "../masks-module";
import { toolcraftMaskTargets } from "../contracts";
import { createToolcraftMaskInteraction } from "./interaction";

function fixture() {
  const schema = defineToolcraft({ base: createProductBaseFixture(), modules: [masksModule({ spatialFields: "read-only" })] });
  const initial = createToolcraftState(schema);
  const store = createToolcraftExternalStore(initial);
  store.dispatch({ type: "controls.addCollectionItem", target: toolcraftMaskTargets.items });
  store.dispatch({ type: "controls.setValue", target: toolcraftMaskTargets.show, value: true, history: "skip" });
  const item = (store.getState().values[toolcraftMaskTargets.items] as { id: string }[])[0]!;
  const interaction = createToolcraftMaskInteraction({
    readLive: store.getState, subscribeLive: store.subscribe, isEditing: store.authoredEdits.isActive,
    beginEdit: store.authoredEdits.begin, dispatch: store.dispatch,
    reference: () => ({ x: -400, y: -200, width: 800, height: 400 }),
  });
  let sequence = 4;
  const event = (phase: "begin" | "update" | "end" | "cancel", x: number, y: number) => interaction.dispatch({ phase, point: { x, y }, gestureId: "drag", handleId: `${item.id}:move`, sequence: ++sequence });
  return { store, interaction, event, item };
}

describe("mask interaction ownership", () => {
  it("rejects duplicate and older packets while accepting the next packet", () => {
    const f = fixture();
    f.event("begin", 0, 0); f.event("update", 40, 20);
    expect(() => f.interaction.dispatch({ phase: "update", point: { x: 200, y: 200 }, gestureId: "drag", handleId: `${f.item.id}:move`, sequence: 6 })).toThrow(/retired/);
    f.event("end", 40, 20);
    expect(f.store.getCommittedState().values[toolcraftMaskTargets.items]).toMatchObject([{ position: { x: .1, y: -.1 } }]);
  });
  it("previews without a committed write and records one Undo at normal end", () => {
    const f = fixture();
    const before = f.store.getCommittedState(), count = before.history.undo.length;
    f.event("begin", 0, 0);
    f.event("update", 80, -40);
    expect(f.store.getCommittedState().values[toolcraftMaskTargets.items]).toBe(before.values[toolcraftMaskTargets.items]);
    expect(f.interaction.getSnapshot().preview?.values[toolcraftMaskTargets.items]).toMatchObject([{ position: { x: 0.2, y: 0.2 } }]);
    f.event("end", 80, -40);
    expect(f.store.getCommittedState().history.undo).toHaveLength(count + 1);
    expect(f.interaction.getSnapshot().preview).toBeNull();
    f.store.dispatch({ type: "history.undo" });
    expect(f.store.getCommittedState().values[toolcraftMaskTargets.items]).toEqual(before.values[toolcraftMaskTargets.items]);
  });
  it("cancels preview without history and rejects late packets after a competing command", () => {
    const f = fixture(), count = f.store.getCommittedState().history.undo.length;
    f.event("begin", 0, 0); f.event("update", 60, 30); f.event("cancel", 60, 30);
    expect(f.store.getCommittedState().history.undo).toHaveLength(count);
    expect(() => f.event("end", 60, 30)).toThrow(/retired/);
    f.event("begin", 0, 0); f.event("update", 60, 30);
    f.store.dispatch({ type: "history.undo" });
    expect(() => f.event("end", 60, 30)).toThrow(/retired/);
    expect(f.store.getCommittedState().history.undo).toHaveLength(count);
    expect(() => f.event("begin", 0, 0)).not.toThrow();
    f.event("cancel", 0, 0);
  });
  it("uses the same ellipse for guides and radius/rotation handles and hides guides without affecting Apply", () => {
    const f = fixture();
    f.event("begin", 0, 0); f.event("cancel", 0, 0);
    const snapshot = f.interaction.getSnapshot();
    expect(snapshot.guides[0]).toMatchObject({ center: { x: 0, y: 0 }, radiusX: 120, radiusY: 120 });
    expect(snapshot.handles).toHaveLength(4);
    expect(snapshot.handles[1]?.point).toEqual({ x: 120, y: 0 });
    f.store.dispatch({ type: "controls.setValue", target: toolcraftMaskTargets.show, value: false, history: "skip" });
    expect(f.interaction.getSnapshot().handles).toEqual([]);
    expect(f.store.getState().values[toolcraftMaskTargets.apply]).toBe(false);
  });
});
