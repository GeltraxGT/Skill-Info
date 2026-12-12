import { describe, it, expect, vi } from "vitest";

// Import the pure filtering function — no React / @opentui needed
import {
  filterCommands,
  type CommandItem,
} from "../../../src/tui/ui/command-palette-data.js";

// ---------------------------------------------------------------------------
// Test data
// ---------------------------------------------------------------------------

function makeCommand(
  overrides: Partial<CommandItem> & { title: string; value: string },
): CommandItem {
  return {
    onSelect: vi.fn(),
    ...overrides,
  };
}

const SAMPLE_COMMANDS: CommandItem[] = [
  makeCommand({
    title: "Go to Home",
    value: "nav.home",
    keybind: "1",
    category: "Navigation",
  }),
  makeCommand({
    title: "Go to Browse",
    value: "nav.browse",
    keybind: "2",
    category: "Navigation",
  }),
  makeCommand({
    title: "Go to Health",
    value: "nav.health",
    keybind: "3",
    category: "Navigation",
  }),
  makeCommand({
    title: "Toggle Theme",
    value: "sys.theme",
    category: "System",
  }),
  makeCommand({
    title: "Quit",
    value: "sys.quit",
    keybind: "q",
    category: "System",
  }),
  makeCommand({
    title: "Install Button",
    value: "comp.button",
    category: "Components",
  }),
  makeCommand({
    title: "Install Dialog",
    value: "comp.dialog",
    category: "Components",
  }),
];

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("command palette filtering", () => {
  it("empty query returns all commands", () => {
    const result = filterCommands(SAMPLE_COMMANDS, "");
    expect(result).toHaveLength(SAMPLE_COMMANDS.length);
    expect(result).toEqual(SAMPLE_COMMANDS);
  });

  it("filters by title substring", () => {
    const result = filterCommands(SAMPLE_COMMANDS, "browse");
    expect(result).toHaveLength(1);
    expect(result[0].value).toBe("nav.browse");
  });

  it("filters by category", () => {
    const result = filterCommands(SAMPLE_COMMANDS, "system");
    expect(result).toHaveLength(2);
    expect(result.map((c) => c.value)).toEqual(["sys.theme", "sys.quit"]);
  });

  it("is case-insensitive for title matching", () => {
    const result = filterCommands(SAMPLE_COMMANDS, "QUIT");
    expect(result).toHaveLength(1);
    expect(result[0].value).toBe("sys.quit");
  });

  it("is case-insensitive for category matching", () => {
    const result = filterCommands(SAMPLE_COMMANDS, "NAVIGATION");
    expect(result).toHaveLength(3);
  });

  it("matches partial title strings", () => {
    const result = filterCommands(SAMPLE_COMMANDS, "go to");
    expect(result).toHaveLength(3);
    expect(result.every((c) => c.title.startsWith("Go to"))).toBe(true);
  });

  it("returns empty array when no commands match", () => {
    const result = filterCommands(SAMPLE_COMMANDS, "zzz-nonexistent");
    expect(result).toHaveLength(0);
  });

  it("matches against both title and category", () => {
    // "comp" matches "Components" category and also titles containing "comp"
    const result = filterCommands(SAMPLE_COMMANDS, "comp");
    expect(result).toHaveLength(2);
    expect(result.map((c) => c.value)).toEqual(["comp.button", "comp.dialog"]);
  });

  it("handles commands without category", () => {
    const cmds: CommandItem[] = [
      makeCommand({ title: "Alpha", value: "a" }),
      makeCommand({ title: "Beta", value: "b" }),
    ];
    // No category, filter by title only
    const result = filterCommands(cmds, "alpha");
    expect(result).toHaveLength(1);
    expect(result[0].value).toBe("a");
  });

  it("handles empty commands array", () => {
    const result = filterCommands([], "anything");
    expect(result).toHaveLength(0);
  });
});
