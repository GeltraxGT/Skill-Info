import { describe, expect, it } from "vitest";
import { createState } from "./reducer-test-utils";
import { createToolcraftExternalStore } from "../composition/public-state";
import { getToolcraftCollectionItemControlAddress } from "./collection-control-address";
import type { ToolcraftState } from "./types";

describe("exact source reset projection", () => {
  it("restores owned keyframes/ranges alongside values while preserving unrelated tracks and Undo", () => {
    const base = createState();
    const group = (id: string, value: number) => ({ controlId: id, label: id, keyframes: [{ id: `${id}:0`, controlId: id, controlLabel: id, timeSeconds: 0, value, valueLabel: String(value) }] });
    const baseline: ToolcraftState = { ...base, values: { ...base.values, "selectedLayer.opacity": 15 }, controlRanges: { "selectedLayer.opacity": { min: 0, max: 50 } }, timeline: { ...base.timeline, keyframeGroups: [group("selectedLayer.opacity", 15)] } };
    const other = group("unrelated", 90);
    const draft: ToolcraftState = { ...base, values: { ...base.values, "selectedLayer.opacity": 80 }, controlRanges: { "selectedLayer.opacity": { min: 0, max: 100 } }, timeline: { ...base.timeline, keyframeGroups: [group("selectedLayer.opacity", 80), other] } };
    const store = createToolcraftExternalStore(draft);
    store.dispatch({ type: "controls.resetTargets", targets: ["selectedLayer.opacity"], baseline });
    expect(store.getState().timeline.keyframeGroups.find(group => group.controlId === "selectedLayer.opacity")).toEqual(baseline.timeline.keyframeGroups[0]);
    expect(store.getState().timeline.keyframeGroups.find(group => group.controlId === "unrelated")).toBe(other);
    expect(store.getState().controlRanges).toEqual(baseline.controlRanges);
    expect(store.getState().values["selectedLayer.opacity"]).toBe(15);
    store.dispatch({ type: "history.undo" });
    expect(store.getState().timeline).toEqual(draft.timeline);
    expect(store.getState().controlRanges).toEqual(draft.controlRanges);
  });
});

it("restores indexed collection keyframes without retaining a removed selection and Undo restores the draft", () => {
  const base = createState();
  const initial: ToolcraftState = { ...base, schema: { ...base.schema, panels: { ...base.schema.panels, controls: {
    title: "Controls", sections: [{ id: "items", controls: { items: {
      type: "collectionActions", target: "test.items", selectionTarget: "test.selection", defaultValue: [],
      applicability: { mode: "always", origin: "explicit" },
      itemControls: { opacity: { type: "slider", min: 0, max: 100, defaultValue: 30, keyframeable: true } },
    } } }],
  } } } };
  const address = getToolcraftCollectionItemControlAddress("test.items", 0, "opacity");
  const group = { controlId: address, label: "Opacity", keyframes: [{ id: "first", controlId: address, controlLabel: "Opacity", timeSeconds: 0, value: 30, valueLabel: "30" }] };
  const baseline: ToolcraftState = { ...initial, values: { ...initial.values, "test.items": [{ opacity: 30 }], "test.selection": null }, timeline: { ...initial.timeline, keyframeGroups: [group] } };
  const draft: ToolcraftState = { ...initial, values: { ...initial.values, "test.items": [{ opacity: 60 }, { opacity: 90 }], "test.selection": 1 } };
  const store = createToolcraftExternalStore(draft);
  store.dispatch({ type: "controls.resetTargets", targets: ["test.items"], baseline });
  expect(store.getState().values["test.items"]).toEqual([{ opacity: 30 }]);
  expect(store.getState().values["test.selection"]).toBeNull();
  expect(store.getState().timeline.keyframeGroups).toEqual([group]);
  store.dispatch({ type: "history.undo" });
  expect(store.getState().values).toEqual(draft.values);
  expect(store.getState().timeline).toEqual(draft.timeline);
});
