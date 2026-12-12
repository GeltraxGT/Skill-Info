import { afterEach, describe, expect, it, vi } from "vitest";
import { defineToolcraft } from "../schema/define-toolcraft";
import { createProductBaseFixture } from "../schema/resolve-toolcraft-product-definition.test-support";
import { createToolcraftState, toolcraftReducer } from "../composition/public-state";
import { masksModule } from "../modules/built-ins/masks/masks-module";
import { applyToolcraftSettingsPayload, createToolcraftSettingsPayload, importToolcraftSettings, parseToolcraftSettingsPayload } from "../react/app-shell/settings-transfer";
import { createToolcraftExternalStore } from "../composition/public-state";

function initialState() {
  const schema = defineToolcraft({ base: createProductBaseFixture({
    seed: { type: "slider", target: "test.seed", min: 0, max: 100, defaultValue: 10, applicability: { mode: "always" } },
    unkeyed: { type: "collectionActions", target: "test.colors", itemControl: { type: "color" }, defaultValue: ["#FF0000"], applicability: { mode: "always" } },
  }), modules: [masksModule()] });
  return toolcraftReducer(createToolcraftState(schema), { type: "controls.addCollectionItem", target: "masks.items", itemId: "retained" });
}
const badCollections = [
  { name: "missing identity", items: [{}] },
  { name: "duplicate identity", items: [{ id: "a" }, { id: "a" }] },
  { name: "overflow", items: Array.from({ length: 17 }, (_, index) => ({ id: String(index) })) },
];
afterEach(() => { vi.restoreAllMocks(); document.body.replaceChildren(); });

describe("keyed collection import admission", () => {
  for (const { name, items } of badCollections) {
    it(`rejects ${name} atomically through controls, settings parsing and application`, () => {
      const initial = initialState();
      const initialBytes = JSON.stringify(initial);
      const payload = createToolcraftSettingsPayload(initial);
      payload.values = { "test.seed": 90, "masks.items": items };
      payload.canvas = { ...payload.canvas, size: { width: 900, height: 600, unit: "px" } };
      expect(toolcraftReducer(initial, { type: "controls.apply", values: payload.values })).toBe(initial);
      expect(parseToolcraftSettingsPayload(initial.schema, payload)).toBeNull();
      const dispatch = vi.fn();
      expect(() => applyToolcraftSettingsPayload({ state: initial, dispatch }, payload, [])).toThrow(/masks.items/);
      expect(dispatch).not.toHaveBeenCalled();
      expect(toolcraftReducer(initial, { type: "settings.apply", settings: { values: payload.values, canvas: payload.canvas, timeline: payload.timeline, assets: [] } })).toBe(initial);
      expect(JSON.stringify(initial)).toBe(initialBytes);
    });
  }

  it("rejects the standalone file import before preparation callbacks or asset access", async () => {
    const runtime = createToolcraftExternalStore(initialState());
    const initial = runtime.getState();
    const payload = createToolcraftSettingsPayload(initial);
    payload.values["masks.items"] = [{ id: "same" }, { id: "same" }];
    vi.spyOn(HTMLInputElement.prototype, "click").mockImplementation(function (this: HTMLInputElement) {
      Object.defineProperty(this, "files", { value: { item: () => ({ text: async () => JSON.stringify(payload) }) } });
      this.dispatchEvent(new Event("change"));
    });
    vi.spyOn(console, "error").mockImplementation(() => {});
    const alert = vi.spyOn(window, "alert").mockImplementation(() => {});
    const beforeApply = vi.fn();
    const resolveSettingsAsset = vi.fn();
    await importToolcraftSettings({ ...runtime, beforeApply, sourceAssetCoordinator: { resolveSettingsAsset } });
    expect(alert).toHaveBeenCalledOnce();
    expect(beforeApply).not.toHaveBeenCalled();
    expect(resolveSettingsAsset).not.toHaveBeenCalled();
    expect(runtime.getState()).toBe(initial);
  });

  it("preserves existing unkeyed fallback behavior", () => {
    const initial = initialState();
    const values = { "test.seed": 70, "test.colors": [{}] };
    const applied = toolcraftReducer(initial, { type: "controls.apply", values });
    expect(applied.values["test.seed"]).toBe(70);
    expect(applied.values["test.colors"]).toEqual(["#FF0000"]);
    const payload = { ...createToolcraftSettingsPayload(initial), values };
    expect(parseToolcraftSettingsPayload(initial.schema, payload)).not.toBeNull();
    const dispatch = vi.fn();
    applyToolcraftSettingsPayload({ state: initial, dispatch }, payload, []);
    expect(dispatch).toHaveBeenCalledWith(expect.objectContaining({ settings: expect.objectContaining({ values: { "test.seed": 70, "test.colors": ["#FF0000"] } }) }));
  });
});
