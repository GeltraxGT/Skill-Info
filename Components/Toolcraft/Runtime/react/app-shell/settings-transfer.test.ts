import { describe, expect, it } from "vitest";

import { timelineModule } from "../../modules/built-ins/timeline/timeline-module";
import { defineToolcraft } from "../../schema/define-toolcraft";
import { createToolcraftState } from "../../state/create-template-state";
import { toolcraftReducer } from "../../composition/public-state";
import type { ToolcraftCommand, ToolcraftState } from "../../state/types";
import {
  applyToolcraftSettingsPayload,
  createToolcraftSettingsPayload,
  parseToolcraftSettingsPayload,
} from "./settings-transfer";

function createSettingsSchema() {
  return defineToolcraft({
    base: {
      identity: { id: "settings-test", title: "Toolcraft App" },
      canvas: { enabled: true, size: { height: 720, unit: "px", width: 1280 } },
      panels: {
        controls: {
          sections: [
            {
              id: "test-section-1",
              controls: {
                fill: {
                  applicability: { mode: "always" as const },
                  defaultValue: "#112233",
                  label: "Fill",
                  target: "appearance.fill",
                  type: "color",
                },
                prompt: {
                  applicability: { mode: "always" as const },
                  defaultValue: "Initial prompt",
                  label: "Prompt",
                  target: "generation.prompt",
                  type: "text",
                },
                opacity: {
                  applicability: { mode: "always" as const },
                  defaultValue: 75,
                  label: "Opacity",
                  max: 100,
                  min: 0,
                  target: "style.opacity",
                  type: "slider",
                },
              },
              title: "Generation",
            },
          ],
          title: "Settings Test",
        },
      },
      settingsTransfer: {
        additionalValueTargets: ["composition.layout"],
        enabled: true,
      },
    },
    modules: [
      timelineModule({
        mode: "playback",
      }),
    ],
  });
}

function reduceWithCommands(
  initialState: ToolcraftState,
  run: (dispatch: (command: ToolcraftCommand) => void) => void,
): ToolcraftState {
  let state = initialState;

  run((command) => {
    state = toolcraftReducer(state, command);
  });

  return state;
}

describe("settings transfer", () => {
  it("creates and parses a versioned app-specific payload", () => {
    const schema = createSettingsSchema();
    const state = createToolcraftState(schema, {
      values: {
        "composition.layout": {
          elements: [{ id: "title", x: 120, y: 80 }],
        },
        "generation.prompt": "Exported prompt",
        "panels.timeline.extended": true,
        "panels.timeline.visible": false,
        "style.opacity": 24,
        "unknown.target": "Ignored",
      },
    });

    const payload = createToolcraftSettingsPayload(state);

    expect(payload).toMatchObject({
      appId: "settings-test",
      canvas: {
        mode: "finite",
        size: { height: 720, unit: "px", width: 1280 },
      },
      source: "toolcraft-settings",
      values: {
        "composition.layout": {
          elements: [{ id: "title", x: 120, y: 80 }],
        },
        "generation.prompt": "Exported prompt",
        "style.opacity": 24,
      },
      attachments: [],
      version: 3,
    });
    expect(payload.values).not.toHaveProperty("panels.timeline.extended");
    expect(payload.values).not.toHaveProperty("panels.timeline.visible");
    expect(payload.values).not.toHaveProperty("unknown.target");
    expect(parseToolcraftSettingsPayload(schema, payload)).toEqual(payload);
    expect(
      parseToolcraftSettingsPayload(schema, { ...payload, appId: "other-app" }),
    ).toBeNull();
  });

  it.each([
    [
      "missing exportedAt",
      (payload: Record<string, unknown>) => {
        delete payload.exportedAt;
      },
    ],
    [
      "invalid exportedAt",
      (payload: Record<string, unknown>) => {
        payload.exportedAt = "not-an-iso-timestamp";
      },
    ],
    [
      "extra top-level field",
      (payload: Record<string, unknown>) => {
        payload.legacyCanvas = {};
      },
    ],
    [
      "missing values",
      (payload: Record<string, unknown>) => {
        delete payload.values;
      },
    ],
    [
      "missing canvas mode",
      (payload: Record<string, unknown>) => {
        delete (payload.canvas as Record<string, unknown>).mode;
      },
    ],
    [
      "invalid canvas mode",
      (payload: Record<string, unknown>) => {
        (payload.canvas as Record<string, unknown>).mode = "legacy-finite";
      },
    ],
    [
      "extra canvas field",
      (payload: Record<string, unknown>) => {
        (payload.canvas as Record<string, unknown>).legacyMode = "finite";
      },
    ],
    [
      "invalid canvas aspect ratio",
      (payload: Record<string, unknown>) => {
        (payload.canvas as Record<string, unknown>).aspectRatio = {
          height: 9,
          mode: "preset",
          width: 16,
        };
      },
    ],
    [
      "undefined canvas aspect ratio",
      (payload: Record<string, unknown>) => {
        (payload.canvas as Record<string, unknown>).aspectRatio = undefined;
      },
    ],
    [
      "legacy values aspect ratio fallback",
      (payload: Record<string, unknown>) => {
        delete (payload.canvas as Record<string, unknown>).aspectRatio;
        (payload.values as Record<string, unknown>)["canvas.aspectRatio"] = {
          height: 3,
          mode: "preset",
          value: "4:3",
          width: 4,
        };
        delete (payload.canvas as Record<string, unknown>).mode;
      },
    ],
    [
      "missing timeline current time",
      (payload: Record<string, unknown>) => {
        delete (payload.timeline as Record<string, unknown>).currentTimeSeconds;
      },
    ],
    [
      "invalid timeline duration",
      (payload: Record<string, unknown>) => {
        (payload.timeline as Record<string, unknown>).durationSeconds = 0;
      },
    ],
    [
      "invalid timeline expanded",
      (payload: Record<string, unknown>) => {
        (payload.timeline as Record<string, unknown>).expanded = "yes";
      },
    ],
    [
      "invalid timeline looping",
      (payload: Record<string, unknown>) => {
        (payload.timeline as Record<string, unknown>).isLooping = 1;
      },
    ],
    [
      "extra timeline field",
      (payload: Record<string, unknown>) => {
        (payload.timeline as Record<string, unknown>).legacyPlaying = false;
      },
    ],
    [
      "playing timeline snapshot",
      (payload: Record<string, unknown>) => {
        (payload.timeline as Record<string, unknown>).isPlaying = true;
      },
    ],
  ])("rejects a non-current exact-v3 payload: %s", (_label, mutate) => {
    const schema = createSettingsSchema();
    const payload = structuredClone(
      createToolcraftSettingsPayload(createToolcraftState(schema)),
    ) as Record<string, unknown>;
    mutate(payload);

    expect(parseToolcraftSettingsPayload(schema, payload)).toBeNull();
  });

  it("applies imported values, canvas size, and timeline through runtime commands", () => {
    const schema = createSettingsSchema();
    const initialState = createToolcraftState(schema, {
      timeline: {
        currentTimeSeconds: 0,
        durationSeconds: 8,
        expanded: false,
        isLooping: true,
        isPlaying: true,
      },
      values: {
        "generation.prompt": "Initial prompt",
        "style.opacity": 75,
      },
    });
    const payload = {
      ...createToolcraftSettingsPayload(initialState),
      canvas: {
        mode: "finite" as const,
        size: { height: 900, unit: "px" as const, width: 1600 },
      },
      timeline: {
        currentTimeSeconds: 3,
        durationSeconds: 12,
        expanded: true,
        isLooping: false,
        isPlaying: false as const,
      },
      values: {
        "composition.layout": {
          elements: [{ id: "title", x: 420, y: 280 }],
        },
        "generation.prompt": "Imported prompt",
        "unknown.target": "Ignored",
      },
    };

    const state = reduceWithCommands(initialState, (dispatch) => {
      applyToolcraftSettingsPayload(
        { dispatch, state: initialState },
        payload,
        [],
      );
    });

    expect(state.values["generation.prompt"]).toBe("Imported prompt");
    expect(state.values["composition.layout"]).toEqual({
      elements: [{ id: "title", x: 420, y: 280 }],
    });
    expect(state.values["unknown.target"]).toBeUndefined();
    expect(state.values["canvas.aspectRatio"]).toEqual({
      height: 9,
      mode: "custom",
      value: "16:9",
      width: 16,
    });
    expect(state.canvas.size).toEqual({ height: 900, unit: "px", width: 1600 });
    expect(state.timeline).toMatchObject({
      currentTimeSeconds: 3,
      durationSeconds: 12,
      expanded: true,
      isLooping: false,
      isPlaying: false,
    });
    expect(state.history.undo).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          group: "settings.import",
          label: "Import settings",
        }),
      ]),
    );
  });

  it("rejects v1 and atomically imports exact v3 while already infinite", () => {
    const schema = createSettingsSchema();
    const finite = createToolcraftState(schema);
    const infinite = toolcraftReducer(finite, {
      target: "canvas.infinity",
      type: "controls.setValue",
      value: true,
    });
    const legacy = {
      ...createToolcraftSettingsPayload(finite),
      canvas: { size: { height: 600, unit: "px" as const, width: 800 } },
      values: {
        "canvas.aspectRatio": {
          height: 3,
          mode: "preset" as const,
          value: "4:3",
          width: 4,
        },
      },
      version: 1 as const,
    };
    const parsedLegacy = parseToolcraftSettingsPayload(schema, legacy);

    expect(parsedLegacy).toBeNull();

    const imported = reduceWithCommands(infinite, (dispatch) => {
      applyToolcraftSettingsPayload(
        { dispatch, state: infinite },
        {
          ...createToolcraftSettingsPayload(infinite),
          canvas: {
            mode: "infinite",
            size: { height: 900, unit: "px", width: 1600 },
          },
        },
        [],
      );
    });

    expect(imported.canvas).toMatchObject({
      mode: "infinite",
      size: { height: 900, unit: "px", width: 1600 },
    });
    expect(imported.values["canvas.size.width"]).toBe(1600);
    expect(imported.values["canvas.size.height"]).toBe(900);
    expect(imported.history.undo).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          group: "settings.import",
          label: "Import settings",
        }),
      ]),
    );
  });

  it("uses schema defaults for invalid imported control values", () => {
    const schema = createSettingsSchema();
    const initialState = createToolcraftState(schema, {
      values: { "style.opacity": 24 },
    });
    const payload = {
      ...createToolcraftSettingsPayload(initialState),
      values: { "style.opacity": 200 },
    };

    const state = reduceWithCommands(initialState, (dispatch) => {
      applyToolcraftSettingsPayload(
        { dispatch, state: initialState },
        payload,
        [],
      );
    });

    expect(state.values["style.opacity"]).toBe(75);
  });

  it("uses the schema default for a non-canonical settings Color payload", () => {
    const schema = createSettingsSchema();
    const initialState = createToolcraftState(schema);
    const payload = {
      ...createToolcraftSettingsPayload(initialState),
      values: { "appearance.fill": { hex: "#abc" } },
    };

    const state = reduceWithCommands(initialState, (dispatch) => {
      applyToolcraftSettingsPayload(
        { dispatch, state: initialState },
        payload,
        [],
      );
    });

    expect(state.values["appearance.fill"]).toBe("#112233");
  });
});
