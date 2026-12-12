import { describe, expect, it } from "vitest";
import { defineToolcraft } from "../schema/define-toolcraft";
import { createProductBaseFixture } from "../schema/resolve-toolcraft-product-definition.test-support";
import { timelineModule } from "../modules/built-ins/timeline/timeline-module";
import { createToolcraftState, toolcraftReducer } from "../composition/public-state";
import { prepareToolcraftCollectionCommand } from "./collection-command-facade";
import { decodeToolcraftBuiltInControlValue } from "./control-value-codecs";
import { getToolcraftCollectionItemControlAddress, decodeToolcraftCollectionItemControlAddress } from "./collection-control-address";
import { evaluateToolcraftTimelineValue } from "./keyframe-evaluation";

const fields = { opacity: { type: "slider" as const, min: 0, max: 100, defaultValue: 100, keyframeable: true }, enabled: { type: "switch" as const, defaultValue: true } };
const collection = { type: "collectionActions" as const, target: "test.items", selectionTarget: "test.selection", identityField: "id" as const, itemControls: fields, hardMaxItems: 3, defaultValue: [], applicability: { mode: "always" as const } };
function state() {
  const base = createProductBaseFixture();
  return createToolcraftState(defineToolcraft({ base: { ...base, panels: { controls: { title: "Test", sections: [{ id: "test", controls: { items: collection } }] } } }, modules: [timelineModule({ mode: "keyframes" })] }));
}
function twoItems() {
  let current = state();
  for (const id of ["first", "second"]) current = toolcraftReducer(current, prepareToolcraftCollectionCommand(current, { type: "controls.addCollectionItem", target: collection.target }, () => id));
  return current;
}

describe("keyed collections", () => {
  it("creates IDs in the facade, preserves them, and rejects missing/duplicate/overflow imports", () => {
    const initial = state();
    expect(toolcraftReducer(initial, { type: "controls.addCollectionItem", target: collection.target })).toBe(initial);
    const populated = twoItems();
    expect(populated.values[collection.selectionTarget]).toBe("second");
    expect(populated.values[collection.target]).toEqual([{ id: "first", opacity: 100, enabled: true }, { id: "second", opacity: 100, enabled: true }]);
    for (const items of [[{}], [{ id: "a" }, { id: "a" }], [0, 1, 2, 3].map(id => ({ id: String(id) })), [{ id: "\ud800" }]]) expect(decodeToolcraftBuiltInControlValue(collection, items)?.accepted).toBe(false);
    expect(decodeToolcraftBuiltInControlValue(collection, [{ id: "safe", metadata: "retained" }])).toMatchObject({ accepted: true, value: [{ id: "safe", metadata: "retained" }] });
  });

  it("resolves edits/removal at dispatch and never lets stale indices target a surviving item", () => {
    const initial = twoItems();
    expect(toolcraftReducer(initial, { type: "controls.setCollectionItemField", target: collection.target, itemIndex: 0, fieldId: "opacity", value: 1 })).toBe(initial);
    let next = toolcraftReducer(initial, { type: "controls.removeCollectionItem", target: collection.target, itemId: "first" });
    next = toolcraftReducer(next, { type: "controls.setCollectionItemField", target: collection.target, itemId: "second", fieldId: "opacity", value: 40 });
    expect(next.values[collection.target]).toEqual([{ id: "second", enabled: true, opacity: 40 }]);
    expect(next.values[collection.selectionTarget]).toBe("second");
    expect(toolcraftReducer(next, { type: "controls.setCollectionItemField", target: collection.target, itemId: "first", fieldId: "opacity", value: 0 })).toBe(next);
    expect(toolcraftReducer(next, { type: "controls.selectCollectionItem", target: collection.target, itemIndex: 0 })).toBe(next);
    expect(toolcraftReducer(next, { type: "controls.selectCollectionItem", target: collection.target, itemId: null }).values[collection.selectionTarget]).toBeNull();
    expect(toolcraftReducer(next, { type: "history.undo" }).values[collection.target]).toEqual([{ id: "second", enabled: true, opacity: 100 }]);
  });

  it("keeps keyframe identity when a preceding item is removed", () => {
    const controlId = getToolcraftCollectionItemControlAddress(collection.target, "second", "opacity");
    expect(decodeToolcraftCollectionItemControlAddress(controlId)).toEqual({ collectionTarget: collection.target, itemId: "second", fieldId: "opacity" });
    let next = twoItems();
    next = toolcraftReducer(next, { type: "timeline.upsertControlKeyframe", controlId, controlLabel: "Opacity", timeSeconds: 0, value: 25, valueLabel: "25" });
    next = toolcraftReducer(next, { type: "controls.setValue", target: collection.target, value: [...(next.values[collection.target] as unknown[])].reverse() });
    expect(evaluateToolcraftTimelineValue(next, controlId, 0)).toBe(25);
    next = toolcraftReducer(next, { type: "controls.removeCollectionItem", target: collection.target, itemId: "first" });
    expect(evaluateToolcraftTimelineValue(next, collection.target, 0)).toEqual([{ id: "second", enabled: true, opacity: 25 }]);
    expect(evaluateToolcraftTimelineValue(next, controlId, 0)).toBe(25);
    next = toolcraftReducer(next, { type: "controls.removeCollectionItem", target: collection.target, itemId: "second" });
    expect(next.timeline.keyframeGroups).toEqual([]);
  });
});
