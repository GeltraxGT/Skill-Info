import { describe, it, expect, vi } from "vitest";
import {
  QUICK_ACTIONS,
  buildStatsText,
  buildNavCommands,
} from "../../../src/tui/routes/home-data.js";

// ---------------------------------------------------------------------------
// Quick action data
// ---------------------------------------------------------------------------

describe("HomeScreen quick actions", () => {
  it("has correct number of actions", () => {
    expect(QUICK_ACTIONS).toHaveLength(6);
  });

  it("each action has required fields", () => {
    for (const action of QUICK_ACTIONS) {
      expect(typeof action.key).toBe("string");
      expect(typeof action.label).toBe("string");
      expect(typeof action.description).toBe("string");
      expect(typeof action.routeType).toBe("string");
    }
  });

  it("covers create, browse, health, theme, compose, settings routes", () => {
    const routeTypes = QUICK_ACTIONS.map((a) => a.routeType);
    expect(routeTypes).toContain("create");
    expect(routeTypes).toContain("browse");
    expect(routeTypes).toContain("health");
    expect(routeTypes).toContain("theme");
    expect(routeTypes).toContain("compose");
    expect(routeTypes).toContain("settings");
  });

  it("has unique keybinds", () => {
    const keys = QUICK_ACTIONS.map((a) => a.key);
    const unique = new Set(keys);
    expect(unique.size).toBe(keys.length);
  });

  it("keybinds match expected values", () => {
    const keyMap = Object.fromEntries(
      QUICK_ACTIONS.map((a) => [a.routeType, a.key]),
    );
    expect(keyMap.create).toBe("n");
    expect(keyMap.browse).toBe("b");
    expect(keyMap.health).toBe("h");
    expect(keyMap.theme).toBe("t");
    expect(keyMap.compose).toBe("c");
    expect(keyMap.settings).toBe("s");
  });
});

// ---------------------------------------------------------------------------
// Stats text
// ---------------------------------------------------------------------------

describe("buildStatsText", () => {
  it("shows loading text when loading", () => {
    expect(buildStatsText(true, 0)).toBe("Loading...");
  });

  it("shows component count when loaded", () => {
    expect(buildStatsText(false, 43)).toBe("43 components available");
  });

  it("shows zero when no components", () => {
    expect(buildStatsText(false, 0)).toBe("0 components available");
  });

  it("ignores component count when loading", () => {
    expect(buildStatsText(true, 99)).toBe("Loading...");
  });
});

// ---------------------------------------------------------------------------
// Command registration
// ---------------------------------------------------------------------------

describe("buildNavCommands", () => {
  it("generates 6 navigation commands", () => {
    const navigate = vi.fn();
    const commands = buildNavCommands(navigate);
    expect(commands).toHaveLength(6);
  });

  it("all commands have Navigation category", () => {
    const navigate = vi.fn();
    const commands = buildNavCommands(navigate);
    for (const cmd of commands) {
      expect(cmd.category).toBe("Navigation");
    }
  });

  it("values are nav-prefixed", () => {
    const navigate = vi.fn();
    const commands = buildNavCommands(navigate);
    const values = commands.map((c) => c.value);
    expect(values).toContain("nav.create");
    expect(values).toContain("nav.browse");
    expect(values).toContain("nav.health");
    expect(values).toContain("nav.theme");
    expect(values).toContain("nav.compose");
    expect(values).toContain("nav.settings");
  });

  it("onSelect calls navigate with correct route type", () => {
    const navigate = vi.fn();
    const commands = buildNavCommands(navigate);

    for (const cmd of commands) {
      navigate.mockClear();
      cmd.onSelect();
      expect(navigate).toHaveBeenCalledOnce();
      // The route type should match what's after "nav."
      const expectedType = cmd.value.replace("nav.", "");
      expect(navigate).toHaveBeenCalledWith({ type: expectedType });
    }
  });

  it("keybinds match QUICK_ACTIONS keys", () => {
    const navigate = vi.fn();
    const commands = buildNavCommands(navigate);
    const keybinds = commands.map((c) => c.keybind);
    const actionKeys = QUICK_ACTIONS.map((a) => a.key);
    expect(keybinds).toEqual(actionKeys);
  });
});
