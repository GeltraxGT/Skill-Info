import * as React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, ToolcraftRoot } from "../testing/controls-panel-test-utils";
import { renderCollectionControl } from "../renderers/controls-panel-collection-renderer";
import { createToolcraftMasksSettings } from "../../../modules/built-ins/masks/settings";
import { createToolcraftState } from "../../../composition/public-state";
import { defineToolcraft } from "../../../schema/define-toolcraft";
import { createProductBaseFixture } from "../../../schema/resolve-toolcraft-product-definition.test-support";
import { masksModule } from "../../../modules/built-ins/masks/masks-module";
import { vi } from "vitest";

afterEach(cleanup);
describe("keyed collection presentation", () => {
  it("dispatches stable IDs for row fields, selection and selected removal", () => {
    const control = createToolcraftMasksSettings({ spatialFields: "read-only" }).controls.items!;
    const dispatch = vi.fn();
    const values = ["first", "second"].map(id => ({ id, position: { x: 0, y: 0 }, radius: 30, stretch: 1, rotation: 0, feather: 20, opacity: 100, enabled: true, edgeMetric: "ellipse-distance" }));
    const schema = defineToolcraft({ base: createProductBaseFixture(), modules: [masksModule()] });
    const state = createToolcraftState(schema);
    render(<ToolcraftRoot schema={schema} initialState={state}>{renderCollectionControl({ control, dispatchCommand: dispatch, name: "Masks", selectedIndex: "first", setControlValue: vi.fn(), value: values })}</ToolcraftRoot>);
    const first = document.querySelector('[data-toolcraft-collection-item-id="first"]')!;
    fireEvent.pointerDown(first);
    expect(dispatch).toHaveBeenCalledWith({ type: "controls.selectCollectionItem", target: "masks.items", itemId: "first" });
    fireEvent.click(screen.getByRole("button", { name: "Remove Mask" }));
    expect(dispatch).toHaveBeenCalledWith(expect.objectContaining({ type: "controls.removeCollectionItem", itemId: "first" }));
    expect(screen.queryByRole("button", { name: "Position X/Y pad" })).toBeNull();
    expect(screen.getAllByRole("textbox", { name: "Position X" }).every(input => (input as HTMLInputElement).disabled)).toBe(true);
    fireEvent.click(screen.getAllByRole("switch", { name: "Active" })[1]!);
    expect(dispatch).toHaveBeenCalledWith(expect.objectContaining({ type: "controls.setCollectionItemField", itemId: "second", fieldId: "enabled", value: false }));
  });
});
