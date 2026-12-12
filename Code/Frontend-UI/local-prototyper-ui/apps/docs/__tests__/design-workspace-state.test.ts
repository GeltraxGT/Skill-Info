import { describe, expect, it } from "vitest";
import {
  buildSessionSwitchSearch,
  dedupeSessionsById,
  resolveDesignThemeMode,
} from "../app/design/utils/workspace-state";

describe("design workspace state helpers", () => {
  it("uses the resolved site theme when the URL does not explicitly set a mode", () => {
    expect(resolveDesignThemeMode("light", undefined, "dark", false)).toBe(
      "dark",
    );
    expect(resolveDesignThemeMode("light", undefined, "light", false)).toBe(
      "light",
    );
    expect(resolveDesignThemeMode("light", undefined, undefined, false)).toBe(
      "light",
    );
  });

  it("prefers the currently selected site theme before waiting for resolvedTheme", () => {
    expect(resolveDesignThemeMode("light", "dark", undefined, false)).toBe(
      "dark",
    );
    expect(resolveDesignThemeMode("dark", "light", "dark", false)).toBe(
      "light",
    );
  });

  it("prefers the explicit query mode when present", () => {
    expect(resolveDesignThemeMode("dark", "light", "light", true)).toBe("dark");
    expect(resolveDesignThemeMode("light", "dark", "dark", true)).toBe("light");
  });

  it("deduplicates sessions by id while preserving first-seen order", () => {
    const sessions = dedupeSessionsById([
      { id: "a", name: "First" },
      { id: "b", name: "Second" },
      { id: "a", name: "Duplicate first" },
    ]);

    expect(sessions).toEqual([
      { id: "a", name: "First" },
      { id: "b", name: "Second" },
    ]);
  });

  it("only preserves bridge routing params when switching sessions", () => {
    const search = buildSessionSwitchSearch(
      new URLSearchParams(
        "session=old&api=https%3A%2F%2Fbridge.example.com&hue=123&mode=dark&connect=1",
      ),
      "new-session",
    );

    expect(search).toBe(
      "api=https%3A%2F%2Fbridge.example.com&session=new-session",
    );
  });
});
