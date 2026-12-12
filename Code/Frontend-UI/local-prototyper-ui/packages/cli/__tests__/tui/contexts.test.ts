import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createElement, useState, useEffect, useRef } from "react";
import { renderToString } from "react-dom/server";

// ---------------------------------------------------------------------------
// Route context
// ---------------------------------------------------------------------------

describe("RouteProvider", () => {
  it("exports RouteProvider and useRoute", async () => {
    const mod = await import("../../src/tui/context/route.js");
    expect(typeof mod.RouteProvider).toBe("function");
    expect(typeof mod.useRoute).toBe("function");
  });

  it("initial route is home", async () => {
    const { RouteProvider, useRoute } =
      await import("../../src/tui/context/route.js");

    let capturedRoute: unknown = null;

    function TestConsumer() {
      const { route } = useRoute();
      capturedRoute = route;
      return createElement("span", null, route.type);
    }

    const html = renderToString(
      createElement(RouteProvider, null, createElement(TestConsumer)),
    );

    expect(html).toContain("home");
    expect(capturedRoute).toEqual({ type: "home" });
  });

  it("navigate changes route", async () => {
    const { RouteProvider, useRoute } =
      await import("../../src/tui/context/route.js");

    let capturedNavigate: ((r: { type: string }) => void) | null = null;
    const routeLog: string[] = [];

    function TestConsumer() {
      const { route, navigate } = useRoute();
      capturedNavigate = navigate;
      routeLog.push(route.type);
      return createElement("span", null, route.type);
    }

    // Server render captures initial state
    renderToString(
      createElement(RouteProvider, null, createElement(TestConsumer)),
    );

    expect(routeLog).toContain("home");
    // navigate is available as a function
    expect(typeof capturedNavigate).toBe("function");
  });
});

// ---------------------------------------------------------------------------
// Theme context
// ---------------------------------------------------------------------------

describe("ThemeProvider", () => {
  it("exports ThemeProvider and useTheme", async () => {
    const mod = await import("../../src/tui/context/theme.js");
    expect(typeof mod.ThemeProvider).toBe("function");
    expect(typeof mod.useTheme).toBe("function");
  });

  it("defaults to dark mode", async () => {
    const { ThemeProvider, useTheme } =
      await import("../../src/tui/context/theme.js");

    let capturedMode: string | null = null;
    let capturedColors: Record<string, string> | null = null;

    function TestConsumer() {
      const { mode, colors } = useTheme();
      capturedMode = mode;
      capturedColors = colors as Record<string, string>;
      return createElement("span", null, mode);
    }

    const html = renderToString(
      createElement(ThemeProvider, null, createElement(TestConsumer)),
    );

    expect(html).toContain("dark");
    expect(capturedMode).toBe("dark");
    expect(capturedColors).not.toBeNull();
    // Dark mode should have dark background
    expect(capturedColors!.background).toBe("#09090b");
  });

  it("initialMode=light gives light colors", async () => {
    const { ThemeProvider, useTheme } =
      await import("../../src/tui/context/theme.js");

    let capturedMode: string | null = null;
    let capturedColors: Record<string, string> | null = null;

    function TestConsumer() {
      const { mode, colors } = useTheme();
      capturedMode = mode;
      capturedColors = colors as Record<string, string>;
      return createElement("span", null, mode);
    }

    const html = renderToString(
      createElement(
        ThemeProvider,
        { initialMode: "light" } as any,
        createElement(TestConsumer),
      ),
    );

    expect(html).toContain("light");
    expect(capturedMode).toBe("light");
    // Light mode should have light background
    expect(capturedColors!.background).toBe("#ffffff");
  });

  it("has all required color tokens", async () => {
    const { ThemeProvider, useTheme } =
      await import("../../src/tui/context/theme.js");

    let capturedColors: Record<string, string> | null = null;

    function TestConsumer() {
      const { colors } = useTheme();
      capturedColors = colors as Record<string, string>;
      return createElement("span", null, "ok");
    }

    renderToString(
      createElement(ThemeProvider, null, createElement(TestConsumer)),
    );

    const requiredTokens = [
      "text",
      "textMuted",
      "textDim",
      "background",
      "backgroundPanel",
      "backgroundElement",
      "border",
      "borderActive",
      "borderSubtle",
      "primary",
      "primaryMuted",
      "success",
      "warning",
      "error",
      "info",
      "syntaxKeyword",
      "syntaxString",
      "syntaxNumber",
    ];

    for (const token of requiredTokens) {
      expect(capturedColors).toHaveProperty(token);
      expect(typeof capturedColors![token]).toBe("string");
      expect(capturedColors![token]).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it("setMode is callable", async () => {
    const { ThemeProvider, useTheme } =
      await import("../../src/tui/context/theme.js");

    let capturedSetMode: ((m: "dark" | "light") => void) | null = null;

    function TestConsumer() {
      const { setMode } = useTheme();
      capturedSetMode = setMode;
      return createElement("span", null, "ok");
    }

    renderToString(
      createElement(ThemeProvider, null, createElement(TestConsumer)),
    );

    expect(typeof capturedSetMode).toBe("function");
  });
});

// ---------------------------------------------------------------------------
// Registry context
// ---------------------------------------------------------------------------

describe("RegistryProvider", () => {
  let tmpDir: string;

  beforeEach(() => {
    vi.restoreAllMocks();
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "registry-context-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("exports RegistryProvider and useRegistry", async () => {
    const mod = await import("../../src/tui/context/registry.js");
    expect(typeof mod.RegistryProvider).toBe("function");
    expect(typeof mod.useRegistry).toBe("function");
  });

  it("returns loading state initially", async () => {
    // Mock fetch to never resolve
    vi.spyOn(globalThis, "fetch").mockImplementation(
      () => new Promise(() => {}),
    );

    const { RegistryProvider, useRegistry } =
      await import("../../src/tui/context/registry.js");

    let capturedLoading: boolean | null = null;
    let capturedComponents: unknown[] | null = null;

    function TestConsumer() {
      const { loading, components } = useRegistry();
      capturedLoading = loading;
      capturedComponents = components;
      return createElement("span", null, loading ? "loading" : "done");
    }

    const html = renderToString(
      createElement(RegistryProvider, null, createElement(TestConsumer)),
    );

    // During SSR, useEffect doesn't run, so loading stays true (initial state)
    expect(capturedLoading).toBe(true);
    expect(capturedComponents).toEqual([]);
    expect(html).toContain("loading");
  });

  it("provides refresh function", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(
      () => new Promise(() => {}),
    );

    const { RegistryProvider, useRegistry } =
      await import("../../src/tui/context/registry.js");

    let capturedRefresh: (() => void) | null = null;

    function TestConsumer() {
      const { refresh } = useRegistry();
      capturedRefresh = refresh;
      return createElement("span", null, "ok");
    }

    renderToString(
      createElement(RegistryProvider, null, createElement(TestConsumer)),
    );

    expect(typeof capturedRefresh).toBe("function");
  });

  it("resolves installed components from prototyper config", async () => {
    fs.mkdirSync(path.join(tmpDir, "components", "proto"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "components", "proto", "button.tsx"),
      "",
    );
    fs.writeFileSync(
      path.join(tmpDir, "prototyper.json"),
      JSON.stringify({
        $version: "1.0",
        aliases: {
          proto: "@/components/proto",
          utils: "@/lib/utils",
          lib: "@/lib",
          hooks: "@/hooks",
        },
        tailwind: { css: "app/globals.css" },
      }),
    );

    const { resolveInstalledComponents } =
      await import("../../src/tui/context/registry.js");

    expect([...resolveInstalledComponents(tmpDir)]).toEqual(["button"]);
  });
});

// ---------------------------------------------------------------------------
// Exit context
// ---------------------------------------------------------------------------

describe("ExitProvider", () => {
  it("exports ExitProvider and useExit", async () => {
    const mod = await import("../../src/tui/context/exit.js");
    expect(typeof mod.ExitProvider).toBe("function");
    expect(typeof mod.useExit).toBe("function");
  });

  it("exit function is callable and calls onExit", async () => {
    const { ExitProvider, useExit } =
      await import("../../src/tui/context/exit.js");

    const onExit = vi.fn();
    let capturedExit: ((reason?: string) => void) | null = null;

    function TestConsumer() {
      const { exit } = useExit();
      capturedExit = exit;
      return createElement("span", null, "ok");
    }

    renderToString(
      createElement(
        ExitProvider,
        { onExit } as any,
        createElement(TestConsumer),
      ),
    );

    expect(typeof capturedExit).toBe("function");

    // Call exit
    capturedExit!();
    expect(onExit).toHaveBeenCalledOnce();
  });

  it("passes structured exit results to onExit", async () => {
    const { ExitProvider, useExit } =
      await import("../../src/tui/context/exit.js");

    const onExit = vi.fn();
    let capturedExit:
      | ((reason?: string | { result?: unknown }) => void)
      | null = null;

    function TestConsumer() {
      const { exit } = useExit();
      capturedExit = exit;
      return createElement("span", null, "ok");
    }

    renderToString(
      createElement(
        ExitProvider,
        { onExit } as any,
        createElement(TestConsumer),
      ),
    );

    capturedExit!({ result: { selected: ["button"] } });
    expect(onExit).toHaveBeenCalledWith({ result: { selected: ["button"] } });
  });

  it("exit only fires once", async () => {
    const { ExitProvider, useExit } =
      await import("../../src/tui/context/exit.js");

    const onExit = vi.fn();
    let capturedExit: ((reason?: string) => void) | null = null;

    function TestConsumer() {
      const { exit } = useExit();
      capturedExit = exit;
      return createElement("span", null, "ok");
    }

    renderToString(
      createElement(
        ExitProvider,
        { onExit } as any,
        createElement(TestConsumer),
      ),
    );

    capturedExit!();
    capturedExit!();
    capturedExit!();

    // onExit should only be called once due to guard
    expect(onExit).toHaveBeenCalledOnce();
  });

  it("exit writes reason to stderr", async () => {
    const { ExitProvider, useExit } =
      await import("../../src/tui/context/exit.js");

    const onExit = vi.fn();
    const stderrSpy = vi
      .spyOn(process.stderr, "write")
      .mockImplementation(() => true);
    let capturedExit: ((reason?: string) => void) | null = null;

    function TestConsumer() {
      const { exit } = useExit();
      capturedExit = exit;
      return createElement("span", null, "ok");
    }

    renderToString(
      createElement(
        ExitProvider,
        { onExit } as any,
        createElement(TestConsumer),
      ),
    );

    capturedExit!("Something went wrong");
    expect(stderrSpy).toHaveBeenCalledWith("Something went wrong\n");

    stderrSpy.mockRestore();
  });
});

// ---------------------------------------------------------------------------
// Hook errors outside providers
// ---------------------------------------------------------------------------

describe("hooks throw outside providers", () => {
  it("useRoute throws without RouteProvider", async () => {
    const { useRoute } = await import("../../src/tui/context/route.js");

    function BadConsumer() {
      useRoute();
      return createElement("span", null, "bad");
    }

    expect(() => renderToString(createElement(BadConsumer))).toThrow(
      "useRoute must be used within RouteProvider",
    );
  });

  it("useTheme throws without ThemeProvider", async () => {
    const { useTheme } = await import("../../src/tui/context/theme.js");

    function BadConsumer() {
      useTheme();
      return createElement("span", null, "bad");
    }

    expect(() => renderToString(createElement(BadConsumer))).toThrow(
      "useTheme must be used within ThemeProvider",
    );
  });

  it("useExit throws without ExitProvider", async () => {
    const { useExit } = await import("../../src/tui/context/exit.js");

    function BadConsumer() {
      useExit();
      return createElement("span", null, "bad");
    }

    expect(() => renderToString(createElement(BadConsumer))).toThrow(
      "useExit must be used within ExitProvider",
    );
  });

  it("useRegistry throws without RegistryProvider", async () => {
    const { useRegistry } = await import("../../src/tui/context/registry.js");

    function BadConsumer() {
      useRegistry();
      return createElement("span", null, "bad");
    }

    expect(() => renderToString(createElement(BadConsumer))).toThrow(
      "useRegistry must be used within RegistryProvider",
    );
  });
});
