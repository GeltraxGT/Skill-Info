import { describe, expect, it, vi } from "vitest";
import { defineToolcraft } from "../schema/define-toolcraft";
import { createProductBaseFixture } from "../schema/resolve-toolcraft-product-definition.test-support";
import { createToolcraftAppDefaults, parseToolcraftAppDefaults } from "../schema/app-defaults";
import type { ToolcraftAuthoredStateMigration } from "../schema/authored-state-migration";
import { masksModule } from "../modules/built-ins/masks/masks-module";
import { timelineModule } from "../modules/built-ins/timeline/timeline-module";
import { createToolcraftState, toolcraftReducer } from "../composition/public-state";
import { createToolcraftPersistenceSnapshot, parseToolcraftPersistenceSnapshotResult } from "../composition/public-persistence";
import { applyToolcraftSettingsPayload, createToolcraftSettingsPayload, parseToolcraftSettingsPayload } from "../react/app-shell/settings-transfer";
import { getToolcraftCollectionItemControlAddress } from "./collection-control-address";

const definition = { base: createProductBaseFixture(), modules: [masksModule()] };
const migrate: ToolcraftAuthoredStateMigration = ({ values, canvas }) => {
  if (!Object.hasOwn(values, "masks.enabled")) return { values };
  const { "masks.enabled": enabled, ...remaining } = values;
  if (typeof enabled !== "boolean" || !Array.isArray(values["masks.items"])) throw new Error("Invalid legacy masks.");
  const items = values["masks.items"].map((item, index) => {
    if (!item || typeof item !== "object" || typeof item.radiusPx !== "number") throw new Error("Invalid legacy mask.");
    const { radiusPx, ...fields } = item;
    return { ...fields, id: `legacy-${index}`, edgeMetric: "ellipse-distance", radius: radiusPx / canvas.size.height * 100 };
  });
  return { values: { ...remaining, "masks.apply": enabled, "masks.items": items } };
};

function fixture(authoredStateMigration: ToolcraftAuthoredStateMigration = migrate) {
  const schema = defineToolcraft({ ...definition, authoredStateMigration });
  let state = createToolcraftState(schema);
  state = toolcraftReducer(state, { type: "canvas.applySettings", mode: "finite", size: { width: 960, height: 480, unit: "px" } });
  state = toolcraftReducer(state, { type: "controls.addCollectionItem", target: "masks.items", itemId: "legacy-0" });
  state = toolcraftReducer(state, { type: "controls.setValue", target: "masks.apply", value: true });
  const { id: _id, edgeMetric: _metric, radius, ...fields } = (state.values["masks.items"] as Record<string, unknown>[])[0]!;
  const { "masks.apply": enabled, ...values } = state.values;
  const legacyValues = { ...values, "masks.enabled": enabled, "masks.items": [{ ...fields, radiusPx: (radius as number) / 100 * 480 }] };
  return { schema, state, legacyValues };
}

describe("app-authored state migration", () => {
  it("migrates complete source defaults before canonical decoding and installs the migrated reset baseline", () => {
    const { state, legacyValues } = fixture();
    const saved = createToolcraftAppDefaults(state);
    const legacy = { ...saved, state: { ...saved.state, values: legacyValues } };
    const before = JSON.stringify(legacy);
    const schema = defineToolcraft({ ...definition, authoredStateMigration: migrate, defaults: legacy });
    const restored = createToolcraftState(schema);
    expect(restored.values).toEqual(state.values);
    expect(restored.defaults["masks.items"]).toEqual(state.values["masks.items"]);
    expect(restored.canvas).toEqual(state.canvas);
    expect(JSON.stringify(legacy)).toBe(before);
  });

  it("migrates persistence and settings using saved canvas dimensions without changing other state", () => {
    const { schema, state, legacyValues } = fixture();
    const saved = createToolcraftPersistenceSnapshot(state, schema.persistence)!;
    const restored = parseToolcraftPersistenceSnapshotResult(schema, JSON.stringify({ ...saved, state: { ...saved.state, values: legacyValues } }));
    expect(restored.kind).toBe("current");
    if (restored.kind !== "current") throw new Error("Expected restored state.");
    expect(createToolcraftState(schema, restored.state).values["masks.items"]).toEqual(state.values["masks.items"]);
    expect(restored.state.canvas).toEqual(saved.state.canvas);
    const settings = createToolcraftSettingsPayload(state);
    const { "masks.apply": _apply, ...transferValues } = settings.values;
    const parsed = parseToolcraftSettingsPayload(schema, { ...settings, values: { ...transferValues, "masks.enabled": true, "masks.items": legacyValues["masks.items"] } });
    expect(parsed?.values["masks.items"]).toEqual(state.values["masks.items"]);
    expect(parsed?.canvas).toEqual(settings.canvas);
    const dispatch = vi.fn();
    applyToolcraftSettingsPayload({ state, dispatch }, parsed!, [], true);
    expect(dispatch).toHaveBeenCalledOnce();
    expect(dispatch.mock.calls[0]?.[0].settings.values["masks.apply"]).toBe(true);
  });

  it("retains canonical snapshots and supports version 1 parameter defaults", () => {
    const { schema, state } = fixture();
    const saved = createToolcraftAppDefaults(state);
    expect(parseToolcraftAppDefaults(schema, saved)).toEqual(saved);
    const settings = createToolcraftSettingsPayload(state);
    expect(parseToolcraftSettingsPayload(schema, settings)).toEqual(settings);
    const version1 = { version: 1, appId: schema.identity.id, canvas: null, values: { "masks.enabled": true, "masks.items": [] } };
    expect(parseToolcraftAppDefaults(schema, version1)).toMatchObject({ values: { "masks.apply": true, "masks.items": [] } });
  });

  it("rejects unsupported envelopes before invoking app code", () => {
    const callback = vi.fn(migrate);
    const { schema, state } = fixture(callback);
    const saved = createToolcraftAppDefaults(state);
    const settings = createToolcraftSettingsPayload(state);
    const persisted = createToolcraftPersistenceSnapshot(state, schema.persistence)!;
    callback.mockClear();
    expect(() => parseToolcraftAppDefaults(schema, { ...saved, appId: "other" })).toThrow();
    expect(() => parseToolcraftAppDefaults(schema, { ...saved, version: 9 })).toThrow();
    expect(parseToolcraftSettingsPayload(schema, { ...settings, appId: "other" })).toBeNull();
    expect(parseToolcraftSettingsPayload(schema, { ...settings, version: 2 })).toBeNull();
    expect(parseToolcraftPersistenceSnapshotResult(schema, JSON.stringify({ ...persisted, version: 9 })).kind).toBe("incompatible-version");
    expect(callback).not.toHaveBeenCalled();
  });

  it("retains registered additional targets introduced by a v1 migration in initial and reset state", () => {
    const base = createProductBaseFixture();
    const referenceFrame = { x: 0, y: 0, width: 960, height: 480 };
    const authoredStateMigration: ToolcraftAuthoredStateMigration = ({ values }) => {
      if (!Object.hasOwn(values, "legacy.frame")) return { values };
      const { "legacy.frame": frame, ...remaining } = values;
      return { values: { ...remaining, "product.referenceFrame": frame } };
    };
    const migratedDefinition = { base: {
      ...base,
      persistence: { storage: "localStorage" as const, additionalValueTargets: ["product.referenceFrame"] },
      settingsTransfer: { additionalValueTargets: ["product.referenceFrame"] },
    }, modules: [], authoredStateMigration };
    const defaults = { version: 1, appId: base.identity.id, canvas: null, values: { "product.intensity": 72, "legacy.frame": referenceFrame } };
    const schema = defineToolcraft({ ...migratedDefinition, defaults });
    const initial = createToolcraftState(schema);
    expect(initial.values["product.referenceFrame"]).toEqual(referenceFrame);
    expect(initial.defaults["product.referenceFrame"]).toEqual(referenceFrame);
    expect(initial.values["product.intensity"]).toBe(72);
    expect(schema.sourceDefaults?.theme).toBeUndefined();
    const changed = toolcraftReducer(initial, { type: "controls.apply", values: { "product.referenceFrame": { ...referenceFrame, width: 100 } } });
    expect(changed.values["product.referenceFrame"]).toEqual({ ...referenceFrame, width: 100 });
    const reset = toolcraftReducer({ ...changed, timeline: { ...changed.timeline, currentTimeSeconds: 3 } }, { type: "controls.reset" });
    expect(reset.values["product.referenceFrame"]).toEqual(referenceFrame);
    expect(reset.timeline.currentTimeSeconds).toBe(3);
    expect(createToolcraftSettingsPayload(initial).values["product.referenceFrame"]).toEqual(referenceFrame);
    expect(createToolcraftPersistenceSnapshot(initial, schema.persistence)?.state.values?.["product.referenceFrame"]).toEqual(referenceFrame);
    const canonical = { ...defaults, values: { "product.intensity": 72, "product.referenceFrame": referenceFrame } };
    expect(parseToolcraftAppDefaults(schema, canonical)).toEqual(canonical);
    expect(() => parseToolcraftAppDefaults(schema, { ...canonical, values: { ...canonical.values, "unknown.extra": true } })).toThrow(/unknown.extra/);
    expect(() => parseToolcraftAppDefaults(defineToolcraft({ ...migratedDefinition, authoredStateMigration: undefined }), canonical)).toThrow(/product.referenceFrame/);
  });

  it("lets a migration translate keyframe addresses before the canonical keyed reader prunes obsolete tracks", () => {
    const oldAddress = getToolcraftCollectionItemControlAddress("product.items", 0, "opacity");
    const address = getToolcraftCollectionItemControlAddress("product.items", "legacy-0", "opacity");
    const schema = defineToolcraft({
      base: createProductBaseFixture({ items: { type: "collectionActions", target: "product.items", identityField: "id", defaultValue: [], applicability: { mode: "always" }, itemControls: { opacity: { type: "slider", min: 0, max: 100, defaultValue: 30, keyframeable: true }, enabled: { type: "switch", defaultValue: true } } } }),
      modules: [timelineModule({ mode: "keyframes" })],
      authoredStateMigration: input => ({
        values: { ...input.values, "product.items": (input.values["product.items"] as Record<string, unknown>[]).map((item, index) => ({ ...item, id: item.id ?? `legacy-${index}` })) },
        timeline: input.timeline === undefined ? undefined : JSON.parse(JSON.stringify(input.timeline).replaceAll(oldAddress, address)),
      }),
    });
    const keyframeGroups = [{ controlId: address, label: "Opacity", keyframes: [{ controlId: address, controlLabel: "Opacity", id: "item-opacity", timeSeconds: 0, value: 30, valueLabel: "30" }] }];
    const animated = createToolcraftState(schema, { values: { "product.items": [{ id: "legacy-0", opacity: 30, enabled: true }] }, timeline: { keyframeGroups } });
    const saved = createToolcraftAppDefaults(animated);
    expect(saved.state.timeline.keyframeGroups).toEqual(keyframeGroups);
    const legacyValues = { ...saved.state.values, "product.items": [{ opacity: 30, enabled: true }] };
    const timeline = { ...saved.state.timeline, keyframeGroups: [{ ...keyframeGroups[0]!, controlId: oldAddress, keyframes: keyframeGroups[0]!.keyframes.map(frame => ({ ...frame, controlId: oldAddress })) }] };
    const restored = parseToolcraftAppDefaults(schema, { ...saved, state: { ...saved.state, values: legacyValues, timeline } });
    expect(restored.version).toBe(2);
    if (restored.version !== 2) throw new Error("Expected complete defaults.");
    expect(restored.state.timeline.keyframeGroups).toEqual(keyframeGroups);
    const persisted = createToolcraftPersistenceSnapshot(animated, schema.persistence)!;
    const parsed = parseToolcraftPersistenceSnapshotResult(schema, JSON.stringify({ ...persisted, state: { ...persisted.state, values: legacyValues, timeline } }));
    expect(parsed.kind).toBe("current");
    if (parsed.kind !== "current") throw new Error("Expected restored state.");
    expect(createToolcraftState(schema, parsed.state).timeline.keyframeGroups).toEqual(keyframeGroups);
  });

  it("isolates callback input and rejects non-finite output without changing source bytes", () => {
    const { state } = fixture();
    const settings = createToolcraftSettingsPayload(state);
    const before = JSON.stringify(settings);
    const mutating: ToolcraftAuthoredStateMigration = input => {
      (input.values["masks.items"] as { radius: number }[])[0]!.radius = 99;
      return { values: input.values };
    };
    const nonFinite: ToolcraftAuthoredStateMigration = ({ values }) => ({ values: { ...values, "product.intensity": NaN } });
    for (const authoredStateMigration of [mutating, nonFinite]) {
      const schema = defineToolcraft({ ...definition, authoredStateMigration });
      expect(parseToolcraftSettingsPayload(schema, settings)).toBeNull();
      expect(JSON.stringify(settings)).toBe(before);
    }
  });

  it("rejects failed migration and malformed keyed results before applying settings", () => {
    const { state, legacyValues } = fixture();
    const saved = createToolcraftAppDefaults(state);
    const settings = createToolcraftSettingsPayload(state);
    const persisted = createToolcraftPersistenceSnapshot(state, state.schema.persistence)!;
    for (const callback of [
      (() => { throw new Error("Unsupported legacy state."); }) satisfies ToolcraftAuthoredStateMigration,
      (({ values }) => ({ values: { ...values, "masks.items": [{ id: "duplicate" }, { id: "duplicate" }] } })) satisfies ToolcraftAuthoredStateMigration,
    ]) {
      const schema = defineToolcraft({ ...definition, authoredStateMigration: callback });
      expect(() => parseToolcraftAppDefaults(schema, { ...saved, state: { ...saved.state, values: legacyValues } })).toThrow();
      expect(parseToolcraftSettingsPayload(schema, { ...settings, values: legacyValues })).toBeNull();
      expect(parseToolcraftPersistenceSnapshotResult(schema, JSON.stringify({ ...persisted, state: { ...persisted.state, values: legacyValues } })).kind).toBe("invalid");
    }
  });
});
