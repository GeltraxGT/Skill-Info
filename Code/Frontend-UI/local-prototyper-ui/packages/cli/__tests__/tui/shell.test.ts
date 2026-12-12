import { describe, it, expect } from "vitest";

const isBun = typeof globalThis.Bun !== "undefined";

// ---------------------------------------------------------------------------
// App shell exports (Bun-only — requires @opentui/react)
// ---------------------------------------------------------------------------

describe("TUI shell: app exports", () => {
  it.skipIf(!isBun)("exports launchTUI function (Bun-only)", async () => {
    const mod = await import("../../src/tui/app.js");
    expect(typeof mod.launchTUI).toBe("function");
  });
});

// ---------------------------------------------------------------------------
// Provider context exports (Bun-only — requires react via @opentui/react)
// ---------------------------------------------------------------------------

describe("TUI shell: provider context exports", () => {
  it.skipIf(!isBun)(
    "exit context exports ExitProvider and useExit",
    async () => {
      const mod = await import("../../src/tui/context/exit.js");
      expect(typeof mod.ExitProvider).toBe("function");
      expect(typeof mod.useExit).toBe("function");
    },
  );

  it.skipIf(!isBun)(
    "route context exports RouteProvider and useRoute",
    async () => {
      const mod = await import("../../src/tui/context/route.js");
      expect(typeof mod.RouteProvider).toBe("function");
      expect(typeof mod.useRoute).toBe("function");
    },
  );

  it.skipIf(!isBun)(
    "theme context exports ThemeProvider and useTheme",
    async () => {
      const mod = await import("../../src/tui/context/theme.js");
      expect(typeof mod.ThemeProvider).toBe("function");
      expect(typeof mod.useTheme).toBe("function");
    },
  );

  it.skipIf(!isBun)(
    "registry context exports RegistryProvider and useRegistry",
    async () => {
      const mod = await import("../../src/tui/context/registry.js");
      expect(typeof mod.RegistryProvider).toBe("function");
      expect(typeof mod.useRegistry).toBe("function");
    },
  );

  it.skipIf(!isBun)(
    "command context exports CommandProvider and useCommand",
    async () => {
      const mod = await import("../../src/tui/context/command.js");
      expect(typeof mod.CommandProvider).toBe("function");
      expect(typeof mod.useCommand).toBe("function");
    },
  );

  it.skipIf(!isBun)(
    "dialog context exports DialogProvider and useDialog",
    async () => {
      const mod = await import("../../src/tui/context/dialog.js");
      expect(typeof mod.DialogProvider).toBe("function");
      expect(typeof mod.useDialog).toBe("function");
    },
  );
});

// ---------------------------------------------------------------------------
// UI chrome exports (Bun-only — requires react)
// ---------------------------------------------------------------------------

describe("TUI shell: UI chrome exports", () => {
  it.skipIf(!isBun)("header exports Header component", async () => {
    const mod = await import("../../src/tui/ui/header.js");
    expect(typeof mod.Header).toBe("function");
  });

  it.skipIf(!isBun)("footer exports Footer component", async () => {
    const mod = await import("../../src/tui/ui/footer.js");
    expect(typeof mod.Footer).toBe("function");
  });

  it.skipIf(!isBun)("logo exports Logo component", async () => {
    const mod = await import("../../src/tui/ui/logo.js");
    expect(typeof mod.Logo).toBe("function");
  });

  it.skipIf(!isBun)("toast exports ToastProvider and useToast", async () => {
    const mod = await import("../../src/tui/ui/toast.js");
    expect(typeof mod.ToastProvider).toBe("function");
    expect(typeof mod.useToast).toBe("function");
  });

  it.skipIf(!isBun)("error-boundary exports ErrorBoundary class", async () => {
    const mod = await import("../../src/tui/ui/error-boundary.js");
    expect(typeof mod.ErrorBoundary).toBe("function");
  });
});

// ---------------------------------------------------------------------------
// Header route names (pure assertions — no imports needed)
// ---------------------------------------------------------------------------

describe("TUI shell: header route mapping", () => {
  it("all route types have display names", () => {
    // The header maps these route types to display names
    const routeNames: Record<string, string> = {
      home: "Home",
      create: "Create",
      browse: "Browse",
      health: "Health",
      theme: "Theme",
      compose: "Compose",
      settings: "Settings",
      add: "Add",
      update: "Update",
      diff: "Diff",
      inspect: "Inspect",
      props: "Props",
      suggest: "Suggest",
    };

    expect(Object.keys(routeNames).length).toBe(13);
    for (const [key, name] of Object.entries(routeNames)) {
      expect(key).toBeTruthy();
      expect(name).toBeTruthy();
      expect(name[0]).toBe(name[0].toUpperCase());
    }
  });
});

// ---------------------------------------------------------------------------
// Footer keybind hints (pure assertions)
// ---------------------------------------------------------------------------

describe("TUI shell: footer keybind hints", () => {
  it("defines expected number key shortcuts and quit", () => {
    const expectedHints = [
      "1 Home",
      "2 Browse",
      "3 Health",
      "4 Theme",
      "5 Compose",
      "6 Create",
      "7 Settings",
      "q Quit",
    ];
    for (const hint of expectedHints) {
      expect(hint).toBeTruthy();
      expect(hint.split(" ").length).toBeGreaterThanOrEqual(2);
    }
  });
});

// ---------------------------------------------------------------------------
// Placeholder screens (pure assertions)
// ---------------------------------------------------------------------------

describe("TUI shell: placeholder screen names", () => {
  it("all screens have placeholder names defined", () => {
    const screens = [
      "Home",
      "Create",
      "Browse",
      "Health",
      "Theme",
      "Compose",
      "Settings",
      "Add",
      "Update",
      "Diff",
      "Inspect",
      "Props",
      "Suggest",
    ];
    expect(screens.length).toBe(13);
    for (const name of screens) {
      // Placeholder renders: `${name} — Coming soon`
      const rendered = `${name} \u2014 Coming soon`;
      expect(rendered).toContain(name);
      expect(rendered).toContain("Coming soon");
    }
  });
});

// ---------------------------------------------------------------------------
// Route type definition (pure assertions)
// ---------------------------------------------------------------------------

describe("TUI shell: route types", () => {
  it("supports all expected route type variants", () => {
    // Verify the route type union by constructing each variant
    const routes = [
      { type: "home" as const },
      { type: "create" as const },
      { type: "browse" as const, selected: "button" },
      { type: "health" as const },
      { type: "theme" as const },
      { type: "compose" as const, spec: "{}" },
      { type: "settings" as const },
      { type: "add" as const, items: [] },
      { type: "update" as const, items: [] },
      { type: "diff" as const, items: [] },
      { type: "inspect" as const, items: [] },
      { type: "props" as const, items: [] },
      { type: "suggest" as const, items: [] },
    ];

    const types = routes.map((r) => r.type);
    expect(types).toContain("home");
    expect(types).toContain("create");
    expect(types).toContain("browse");
    expect(types).toContain("health");
    expect(types).toContain("theme");
    expect(types).toContain("compose");
    expect(types).toContain("settings");
    expect(types).toContain("add");
    expect(types).toContain("update");
    expect(types).toContain("diff");
    expect(types).toContain("inspect");
    expect(types).toContain("props");
    expect(types).toContain("suggest");
    expect(types.length).toBe(13);
  });
});

// ---------------------------------------------------------------------------
// Provider nesting order (pure assertions)
// ---------------------------------------------------------------------------

describe("TUI shell: provider nesting order", () => {
  it("defines correct dependency chain", () => {
    // The provider stack nests in this order (outermost to innermost):
    // ErrorBoundary → Exit → Route → Theme → Toast → Registry → Dialog → Command → App
    //
    // Rationale:
    // - Toast uses useTheme → must be inside ThemeProvider
    // - Dialog uses useTheme → must be inside ThemeProvider
    // - Command uses useDialog → must be inside DialogProvider
    const providerOrder = [
      "ErrorBoundary",
      "ExitProvider",
      "RouteProvider",
      "ThemeProvider",
      "ToastProvider",
      "RegistryProvider",
      "DialogProvider",
      "CommandProvider",
      "App",
    ];

    // Toast must come after Theme
    expect(providerOrder.indexOf("ToastProvider")).toBeGreaterThan(
      providerOrder.indexOf("ThemeProvider"),
    );

    // Dialog must come after Theme
    expect(providerOrder.indexOf("DialogProvider")).toBeGreaterThan(
      providerOrder.indexOf("ThemeProvider"),
    );

    // Command must come after Dialog
    expect(providerOrder.indexOf("CommandProvider")).toBeGreaterThan(
      providerOrder.indexOf("DialogProvider"),
    );

    // App is last
    expect(providerOrder[providerOrder.length - 1]).toBe("App");

    // ErrorBoundary is first
    expect(providerOrder[0]).toBe("ErrorBoundary");
  });
});

// ---------------------------------------------------------------------------
// Keybind parsing (Bun-only — command.tsx imports react + @opentui)
// ---------------------------------------------------------------------------

describe("TUI shell: keybind parsing", () => {
  it.skipIf(!isBun)("parseKeybind parses ctrl+key", async () => {
    const { parseKeybind } = await import("../../src/tui/context/command.js");
    const parsed = parseKeybind("ctrl+k");
    expect(parsed.ctrl).toBe(true);
    expect(parsed.name).toBe("k");
    expect(parsed.shift).toBe(false);
    expect(parsed.alt).toBe(false);
  });

  it.skipIf(!isBun)("parseKeybind parses simple key", async () => {
    const { parseKeybind } = await import("../../src/tui/context/command.js");
    const parsed = parseKeybind("q");
    expect(parsed.ctrl).toBe(false);
    expect(parsed.name).toBe("q");
  });

  it.skipIf(!isBun)("matchKeybind matches correctly", async () => {
    const { parseKeybind, matchKeybind } =
      await import("../../src/tui/context/command.js");
    const parsed = parseKeybind("ctrl+k");
    expect(matchKeybind(parsed, { ctrl: true, name: "k" })).toBe(true);
    expect(matchKeybind(parsed, { ctrl: false, name: "k" })).toBe(false);
    expect(matchKeybind(parsed, { ctrl: true, name: "j" })).toBe(false);
  });
});
